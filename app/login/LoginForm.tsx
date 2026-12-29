'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { login } from './actions';
import { initialLoginState } from './login-state';
import { GoogleLoginButton } from './GoogleLoginButton';

export function LoginForm({ redirectTo = '/' }: { redirectTo?: string }) {
  const [state, formAction, isPending] = useActionState(login, initialLoginState);

  return (
    <>
      <form action={formAction} className="space-y-5">
        <input type="hidden" name="redirectTo" value={redirectTo} />

        {state.error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {state.error}
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
            이메일 <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state.email}
            placeholder="name@company.com"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
            비밀번호 <span className="text-red-500">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="비밀번호를 입력해 주세요"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? '로그인 중…' : '로그인'}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400">또는</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <GoogleLoginButton redirectTo={redirectTo} />

      <p className="text-center text-xs text-slate-500 pt-5">
        문의 게시글은 로그인 없이도 작성할 수 있습니다.{' '}
        <Link href="/inquiry/write" className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-900">
          문의 작성하기
        </Link>
      </p>
    </>
  );
}
