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

function redirectToLogin(
  request: NextRequest,
  errorCode: string,
  redirectTo: string
) {
  const url = new URL('/login', request.url);
  url.searchParams.set('oauthError', errorCode);
  if (redirectTo !== '/') {
    url.searchParams.set('redirect', redirectTo);
  }
  const response = NextResponse.redirect(url, 302);
  clearStateCookie(response);
  return response;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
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

  if (params.get('error')) {
    return redirectToLogin(request, 'cancelled', redirectTo);
  }

  const state = params.get('state');
  const idToken = params.get('id_token');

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
