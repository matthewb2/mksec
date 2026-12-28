import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Lock, Mail, Building2, ArrowLeft } from 'lucide-react';
import { ContactBoard, ContactBoardFallback } from '../components/ContactBoard';

export const metadata: Metadata = {
  title: '도입 문의 | 엠케이시큐리티',
  description: '엠케이시큐리티 제품 도입 및 기술 문의 게시판입니다.',
};

export default function InquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-slate-900 selection:text-white">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white">
            <img src="/mklogo.svg" alt="엠케이시큐리티" className="h-8 w-auto shrink-0 brightness-0 invert" />
            <span>엠케이시큐리티</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="/#solutions" className="hover:text-white transition-colors">
              제품 및 서비스
            </a>
            <a href="/#about" className="hover:text-white transition-colors">
              기업 소개
            </a>
            <a href="/inquiry" className="text-white transition-colors">
              도입 문의
            </a>
          </nav>
        </div>
      </header>

      {/* Inquiry Board */}
      <main className="flex-1 bg-slate-50">
        <section className="pt-12 pb-24 md:pt-16 md:pb-28">
          <div className="max-w-5xl mx-auto px-6">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              메인으로 돌아가기
            </a>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                  도입 문의 게시판
                </h1>
                <p className="mt-3 text-slate-600">
                  제품 도입 및 기술 문의를 남겨주세요. 담당자가 확인 후 안내드립니다.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors shrink-0"
              >
                문의 작성
              </button>
            </div>

            <Suspense fallback={<ContactBoardFallback />}>
              <ContactBoard searchParams={searchParams} />
            </Suspense>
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
