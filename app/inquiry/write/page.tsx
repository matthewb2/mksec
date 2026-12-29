import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock, Mail, Building2, ArrowLeft } from 'lucide-react';
import Header from '../../components/Header';
import { getSessionUser } from '../../lib/auth';
import { InquiryWriteForm } from './InquiryWriteForm';

export const metadata: Metadata = {
  title: '문의 작성 | 엠케이시큐리티',
  description: '엠케이시큐리티 제품 도입 및 기술 문의를 작성하는 페이지입니다.',
};

async function PrefilledInquiryForm() {
  const user = await getSessionUser();
  return (
    <InquiryWriteForm
      initialName={user?.name ?? ''}
      initialEmail={user?.email ?? ''}
    />
  );
}

function InquiryFormSkeleton() {
  return <div className="h-96 animate-pulse rounded-lg bg-slate-100" aria-label="문의 작성 폼을 불러오는 중" />;
}

export default function InquiryWritePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-slate-900 selection:text-white">
      {/* Header / Navigation */}
      <Header />

      {/* Write Form */}
      <main className="flex-1 bg-slate-50">
        <section className="pt-12 pb-24 md:pt-16 md:pb-28">
          <div className="max-w-3xl mx-auto px-6">
            <Link
              href="/inquiry"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              게시판으로 돌아가기
            </Link>

            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                문의 작성
              </h1>
              <p className="mt-3 text-slate-600">
                제품 도입 및 기술 문의를 작성해 주세요. 확인 후 등록된 글은 문의 게시판에 표시됩니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <Suspense fallback={<InquiryFormSkeleton />}>
                <PrefilledInquiryForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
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
