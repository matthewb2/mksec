import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock, Mail, Building2, ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import { LoginForm } from './LoginForm';

export const metadata: Metadata = {
  title: '로그인 | 엠케이시큐리티',
  description: '엠케이시큐리티 로그인 페이지입니다.',
};

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  cancelled: '구글 로그인이 취소되었습니다. 다시 시도해 주세요.',
  invalid_state: '로그인 요청이 만료되었습니다. 다시 시도해 주세요.',
  invalid_token: '구글 인증 정보를 확인할 수 없습니다. 다시 시도해 주세요.',
  signup_failed: '구글 계정 등록에 실패했습니다. 잠시 후 다시 시도해 주세요.',
  server_error: '로그인 서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.',
  not_configured: '구글 로그인 설정이 완료되지 않았습니다.',
};

async function LoginFormSection({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawRedirect = typeof params.redirect === 'string' ? params.redirect : '/';
  const redirectTo =
    rawRedirect.startsWith('/') && !rawRedirect.startsWith('//')
      ? rawRedirect
      : '/';
  const oauthError =
    typeof params.oauthError === 'string'
      ? OAUTH_ERROR_MESSAGES[params.oauthError] ??
        '구글 로그인 중 오류가 발생했습니다. 다시 시도해 주세요.'
      : null;

  return (
    <>
      {oauthError && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {oauthError}
        </div>
      )}
      <LoginForm redirectTo={redirectTo} />
    </>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-slate-900 selection:text-white">
      <Header />

      <main className="flex-1 bg-slate-50">
        <section className="pt-12 pb-24 md:pt-16 md:pb-28">
          <div className="max-w-md mx-auto px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              메인으로 돌아가기
            </Link>

            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                로그인
              </h1>
              <p className="mt-3 text-slate-600">
                엠케이시큐리티 계정으로 로그인해 주세요.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <Suspense fallback={<LoginForm redirectTo="/" />}>
                <LoginFormSection searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <Lock className="w-4 h-4" />
            <span>엠케이시큐리티</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              contact@mksecurity.io
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              경기도 성남시
            </span>
          </div>
          <p>© 2026 엠케이시큐리티. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
