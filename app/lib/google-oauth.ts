import type { SessionUser } from './auth';

export const GOOGLE_OAUTH_STATE_COOKIE = 'mksec_google_oauth_state';

const API_BASE_URL = process.env.BOARD_API_URL ?? 'http://localhost:8000';
const CLIENT_ID = 'mksec';
const GOOGLE_AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth';

export interface GoogleOAuthStatePayload {
  state: string;
  nonce: string;
  redirectTo: string;
}

export interface GoogleProfile {
  sub: string;
  email: string;
  name: string;
  picture?: string;
}

export function getGoogleClientId(): string {
  return process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? '';
}

export function getGoogleRedirectUri(origin?: string): string {
  if (process.env.GOOGLE_REDIRECT_URI) {
    return process.env.GOOGLE_REDIRECT_URI;
  }
  if (origin) {
    try {
      const url = new URL(origin);
      if (url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
        return `${url.origin}/api/auth/callback/google`;
      }
    } catch {
      // fall back to default localhost URL below
    }
  }
  return 'http://localhost:3000/api/auth/callback/google';
}

export function getGoogleAuthEndpoint(): string {
  return process.env.GOOGLE_AUTH_ENDPOINT ?? GOOGLE_AUTH_ENDPOINT;
}

export function sanitizeInternalRedirect(
  target: string | null | undefined
): string {
  if (target && target.startsWith('/') && !target.startsWith('//')) {
    return target;
  }
  return '/';
}

export function buildGoogleAuthUrl(
  state: string,
  nonce: string,
  origin?: string
): URL {
  const url = new URL(getGoogleAuthEndpoint());
  url.searchParams.set('client_id', getGoogleClientId());
  url.searchParams.set('redirect_uri', getGoogleRedirectUri(origin));
  url.searchParams.set('response_type', 'id_token');
  url.searchParams.set('response_mode', 'fragment');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('state', state);
  url.searchParams.set('nonce', nonce);
  url.searchParams.set('prompt', 'select_account');
  return url;
}

export async function verifyGoogleIdToken(
  idToken: string,
  expectedNonce: string
): Promise<GoogleProfile | null> {
  try {
    const tokenInfoUrl = new URL(
      process.env.GOOGLE_TOKENINFO_URL ??
        'https://oauth2.googleapis.com/tokeninfo'
    );
    tokenInfoUrl.searchParams.set('id_token', idToken);

    const res = await fetch(tokenInfoUrl, { cache: 'no-store' });
    if (!res.ok) return null;

    const data = (await res.json()) as Record<string, unknown>;
    if (!data || data.aud !== getGoogleClientId()) return null;
    if (typeof data.exp !== 'undefined' && Number(data.exp) * 1000 <= Date.now()) {
      return null;
    }

    const parts = idToken.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(
      Buffer.from(parts[1], 'base64url').toString('utf8')
    ) as Record<string, unknown>;

    if (!payload || payload.nonce !== expectedNonce) return null;
    if (typeof payload.sub !== 'string' || !payload.sub || payload.sub !== data.sub) {
      return null;
    }

    const email = typeof data.email === 'string' ? data.email : '';
    const rawName = typeof data.name === 'string' ? data.name.trim() : '';
    const name =
      rawName || (email ? email.split('@')[0] : '구글 사용자') || '구글 사용자';

    return {
      sub: data.sub,
      email,
      name,
      picture:
        typeof data.picture === 'string' && data.picture ? data.picture : undefined,
    };
  } catch {
    return null;
  }
}

interface LoginWithItem {
  _id?: number;
  email?: string;
  name?: string;
  token?: { accessToken?: string; refreshToken?: string };
}

async function loginWithProvider(
  providerAccountId: string
): Promise<{ status: number; item?: LoginWithItem }> {
  const res = await fetch(`${API_BASE_URL}/users/login/with`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'client-id': CLIENT_ID,
    },
    cache: 'no-store',
    body: JSON.stringify({
      provider: 'google',
      providerAccountId,
    }),
  });
  const data = (await res.json().catch(() => null)) as {
    ok?: number;
    item?: LoginWithItem;
  } | null;

  return {
    status: res.status,
    item: data?.ok === 1 ? data.item : undefined,
  };
}

export type GoogleBackendLoginResult =
  | { ok: true; accessToken: string; user: SessionUser }
  | { ok: false; errorCode: 'signup_failed' | 'server_error' };

export async function authenticateGoogleUser(
  profile: GoogleProfile
): Promise<GoogleBackendLoginResult> {
  try {
    let result = await loginWithProvider(profile.sub);

    if (result.status === 404) {
      const signupRes = await fetch(`${API_BASE_URL}/users/signup/oauth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'client-id': CLIENT_ID,
        },
        cache: 'no-store',
        body: JSON.stringify({
          type: 'user',
          loginType: 'google',
          email: profile.email || null,
          name: profile.name || '구글 사용자',
          image: profile.picture ?? null,
          extra: {
            providerAccountId: profile.sub,
            provider: 'google',
          },
        }),
      });

      if (!signupRes.ok) {
        return { ok: false, errorCode: 'signup_failed' };
      }

      result = await loginWithProvider(profile.sub);
    }

    const item = result.item;
    if (result.status !== 200 || !item?.token?.accessToken) {
      return { ok: false, errorCode: 'server_error' };
    }

    return {
      ok: true,
      accessToken: item.token.accessToken,
      user: {
        id: item._id ?? 0,
        name: item.name || profile.name || '구글 사용자',
        email: item.email || profile.email || '',
      },
    };
  } catch {
    return { ok: false, errorCode: 'server_error' };
  }
}
