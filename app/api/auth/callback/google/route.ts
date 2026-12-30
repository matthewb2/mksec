import { NextRequest, NextResponse } from 'next/server';
import { ACCESS_TOKEN_COOKIE, SESSION_MAX_AGE, USER_COOKIE } from '../../../../lib/auth';
import {
  GOOGLE_OAUTH_STATE_COOKIE,
  authenticateGoogleUser,
  sanitizeInternalRedirect,
  verifyGoogleIdToken,
  type GoogleOAuthStatePayload,
} from '../../../../lib/google-oauth';

function clearStateCookie(response: NextResponse) {
  response.cookies.set(GOOGLE_OAUTH_STATE_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

function redirectToLogin(request: NextRequest, errorCode: string, redirectTo: string) {
  const url = new URL('/login', request.url);
  url.searchParams.set('oauthError', errorCode);
  if (redirectTo !== '/') {
    url.searchParams.set('redirect', redirectTo);
  }
  const response = NextResponse.redirect(url, 302);
  clearStateCookie(response);
  return response;
}

function readStateCookie(request: NextRequest) {
  let redirectTo = '/';
  let expectedState: string | null = null;
  let expectedNonce: string | null = null;

  const rawStateCookie = request.cookies.get(GOOGLE_OAUTH_STATE_COOKIE)?.value;
  if (rawStateCookie) {
    try {
      const parsed = JSON.parse(rawStateCookie) as Partial<GoogleOAuthStatePayload>;
      if (typeof parsed.redirectTo === 'string') {
        redirectTo = sanitizeInternalRedirect(parsed.redirectTo);
      }
      if (typeof parsed.state === 'string') expectedState = parsed.state;
      if (typeof parsed.nonce === 'string') expectedNonce = parsed.nonce;
    } catch {
      // malformed state cookie -> treated as invalid state below
    }
  }

  return { redirectTo, expectedState, expectedNonce };
}

async function completeLogin(
  request: NextRequest,
  params: { error?: string | null; state?: string | null; idToken?: string | null }
) {
  const { redirectTo, expectedState, expectedNonce } = readStateCookie(request);

  if (params.error) {
    return redirectToLogin(request, 'cancelled', redirectTo);
  }

  const state = params.state ?? null;
  const idToken = params.idToken ?? null;

  if (!state || !idToken || !expectedState || !expectedNonce || state !== expectedState) {
    return redirectToLogin(request, 'invalid_state', redirectTo);
  }

  const profile = await verifyGoogleIdToken(idToken, expectedNonce);
  if (!profile) {
    return redirectToLogin(request, 'invalid_token', redirectTo);
  }

  const authResult = await authenticateGoogleUser(profile);
  if (!authResult.ok) {
    return redirectToLogin(request, authResult.errorCode, redirectTo);
  }

  const response = NextResponse.redirect(new URL(redirectTo, request.url), 303);
  clearStateCookie(response);
  response.cookies.set(ACCESS_TOKEN_COOKIE, authResult.accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  response.cookies.set(USER_COOKIE, JSON.stringify(authResult.user), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });

  return response;
}

function bridgeHtml(): string {
  // Reads id_token/state/error from URL fragment (or query) and POSTs them to this same URL.
  // This keeps the Google redirect_uri unchanged while ensuring the state cookie is sent
  // via a same-origin POST (avoids cross-site cookie issues).
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>구글 로그인 처리 중...</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; background:#f8fafc; color:#334155; }
    .box { text-align:center; padding:24px; }
    p { margin:8px 0 0; font-size:14px; color:#64748b; }
  </style>
</head>
<body>
  <div class="box">
    <div>구글 로그인 처리 중...</div>
    <p>잠시만 기다려 주세요.</p>
  </div>
  <form id="f" method="POST" action="/api/auth/callback/google">
    <input type="hidden" name="id_token" id="id_token" />
    <input type="hidden" name="state" id="state" />
    <input type="hidden" name="error" id="error" />
  </form>
  <script>
    (function () {
      var hash = location.hash && location.hash.charAt(0) === '#' ? location.hash.slice(1) : '';
      var hp = new URLSearchParams(hash);
      var qp = new URLSearchParams(location.search);
      function pick(name) { return hp.get(name) || qp.get(name) || ''; }
      var token = pick('id_token');
      var state = pick('state');
      var err = pick('error');
      if (!token && !err) {
        // Nothing to process (e.g. direct visit) -> go back to login.
        location.replace('/login?oauthError=invalid_state');
        return;
      }
      document.getElementById('id_token').value = token;
      document.getElementById('state').value = state;
      document.getElementById('error').value = err;
      document.getElementById('f').submit();
    })();
  </script>
</body>
</html>`;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const error = params.get('error');
  const idToken = params.get('id_token');
  const state = params.get('state');

  // If params are present in query (non-fragment flow), handle directly.
  if (error || idToken || state) {
    return completeLogin(request, { error, idToken, state });
  }

  // Implicit flow returns id_token in URL fragment, which the server cannot read.
  // Return a tiny bridge page that forwards fragment params via same-origin POST.
  return new NextResponse(bridgeHtml(), {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const get = (key: string) => {
    const v = form?.get(key);
    return typeof v === 'string' && v ? v : null;
  };

  return completeLogin(request, {
    error: get('error'),
    state: get('state'),
    idToken: get('id_token'),
  });
}
