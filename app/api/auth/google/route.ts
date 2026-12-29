import { NextRequest, NextResponse } from 'next/server';
import {
  GOOGLE_OAUTH_STATE_COOKIE,
  buildGoogleAuthUrl,
  getGoogleClientId,
  sanitizeInternalRedirect,
  type GoogleOAuthStatePayload,
} from '../../../lib/google-oauth';

export async function GET(request: NextRequest) {
  const redirectTo = sanitizeInternalRedirect(
    request.nextUrl.searchParams.get('redirect')
  );

  if (!getGoogleClientId()) {
    const errorUrl = new URL('/login', request.url);
    errorUrl.searchParams.set('oauthError', 'not_configured');
    return NextResponse.redirect(errorUrl, 302);
  }

  const state = crypto.randomUUID();
  const nonce = crypto.randomUUID();
  const payload: GoogleOAuthStatePayload = { state, nonce, redirectTo };

  const response = NextResponse.redirect(buildGoogleAuthUrl(state, nonce), 302);
  response.cookies.set(GOOGLE_OAUTH_STATE_COOKIE, JSON.stringify(payload), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 10,
  });

  return response;
}
