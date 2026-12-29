import React, { Suspense } from 'react';
import Link from 'next/link';
import { getSessionUser } from '../lib/auth';
import { logout } from '../login/actions';

export function MkLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src="/mklogo.svg"
        alt="엠케이시큐리티"
        className="h-8 w-auto shrink-0 brightness-0 invert"
      />
      <span className="font-bold text-lg tracking-tight text-white">
        엠케이시큐리티
      </span>
    </span>
  );
}

async function HeaderAuth() {
  const user = await getSessionUser();

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline text-sm font-medium text-slate-200">
          {user.name}님
        </span>
        <form action={logout}>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
          >
            로그아웃
          </button>
        </form>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
    >
      로그인
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 focus:outline-none">
          <MkLogo />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/#solutions" className="hover:text-white transition-colors">
            제품 및 서비스
          </Link>
          <Link href="/#about" className="hover:text-white transition-colors">
            기업 소개
          </Link>
          <Link href="/inquiry" className="hover:text-white transition-colors">
            도입 문의
          </Link>
        </nav>

        <div className="shrink-0">
          <Suspense
            fallback={
              <span className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900">
                로그인
              </span>
            }
          >
            <HeaderAuth />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
