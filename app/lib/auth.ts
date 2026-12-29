import { cookies } from 'next/headers';

export const ACCESS_TOKEN_COOKIE = 'mksec_access_token';
export const USER_COOKIE = 'mksec_user';
export const SESSION_MAX_AGE = 60 * 60 * 24; // 백엔드 accessToken 유효기간(24시간)과 일치

export interface SessionUser {
  id: number;
  name: string;
  email: string;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(USER_COOKIE)?.value;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SessionUser>;
    if (typeof parsed.id !== 'number' || typeof parsed.name !== 'string') {
      return null;
    }
    return {
      id: parsed.id,
      name: parsed.name,
      email: typeof parsed.email === 'string' ? parsed.email : '',
    };
  } catch {
    return null;
  }
}

export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_COOKIE)?.value ?? null;
}
