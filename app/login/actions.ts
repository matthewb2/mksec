'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { ACCESS_TOKEN_COOKIE, SESSION_MAX_AGE, USER_COOKIE } from '../lib/auth';
import type { LoginFormState } from './login-state';

const API_BASE_URL = process.env.BOARD_API_URL ?? 'http://localhost:8000';
const CLIENT_ID = 'mksec';

function sanitizeRedirect(target: string) {
  if (target.startsWith('/') && !target.startsWith('//')) {
    return target;
  }
  return '/';
}

export async function login(
  _prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  const emailRaw = formData.get('email');
  const passwordRaw = formData.get('password');
  const redirectRaw = formData.get('redirectTo');

  const email = typeof emailRaw === 'string' ? emailRaw.trim() : '';
  const password = typeof passwordRaw === 'string' ? passwordRaw : '';
  const redirectTo = sanitizeRedirect(
    typeof redirectRaw === 'string' ? redirectRaw : '/'
  );

  if (!email || !password) {
    return {
      error: '이메일과 비밀번호를 입력해 주세요.',
      email,
    };
  }

  let status = 0;
  let data: {
    ok?: number;
    message?: string;
    item?: {
      _id?: number;
      email?: string;
      name?: string;
      token?: { accessToken?: string; refreshToken?: string };
    };
  } | null = null;

  try {
    const res = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'client-id': CLIENT_ID,
      },
      cache: 'no-store',
      body: JSON.stringify({ email, password }),
    });
    status = res.status;
    data = await res.json().catch(() => null);
  } catch {
    return {
      error: '로그인 서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.',
      email,
    };
  }

  if (status !== 200 || data?.ok !== 1 || !data.item?.token?.accessToken) {
    if (status === 403) {
      return {
        error: '이메일 또는 비밀번호가 올바르지 않습니다.',
        email,
      };
    }
    if (status === 422 || status === 400) {
      return {
        error: '이메일과 비밀번호를 올바른 형식으로 입력해 주세요.',
        email,
      };
    }
    return {
      error: data?.message || '로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.',
      email,
    };
  }

  const user = {
    id: data.item._id ?? 0,
    name: data.item.name || email,
    email: data.item.email || email,
  };

  const cookieStore = await cookies();
  const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_MAX_AGE,
  };

  cookieStore.set(ACCESS_TOKEN_COOKIE, data.item.token.accessToken, cookieOptions);
  cookieStore.set(USER_COOKIE, JSON.stringify(user), cookieOptions);

  revalidatePath('/', 'layout');
  redirect(redirectTo);
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN_COOKIE);
  cookieStore.delete(USER_COOKIE);

  revalidatePath('/', 'layout');
  redirect('/');
}
