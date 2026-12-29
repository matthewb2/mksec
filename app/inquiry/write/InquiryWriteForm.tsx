'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { createInquiry } from './actions';
import { initialInquiryFormState } from './form-state';

const products = ['MiniPent', 'NodeSence', 'ZeroDayNet', '통합 보안 컨설팅'];

export function InquiryWriteForm({
  initialName = '',
  initialEmail = '',
}: {
  initialName?: string;
  initialEmail?: string;
}) {
  const [state, formAction, isPending] = useActionState(createInquiry, {
    ...initialInquiryFormState,
    values: {
      ...initialInquiryFormState.values,
      name: initialName,
      email: initialEmail,
    },
  });

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
            이름 <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={50}
            defaultValue={state.values.name}
            placeholder="홍길동"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
            이메일 <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            defaultValue={state.values.email}
            placeholder="name@company.com"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="product" className="block text-sm font-medium text-slate-700 mb-1.5">
          관심 솔루션
        </label>
        <select
          id="product"
          name="product"
          defaultValue={state.values.product}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
        >
          <option value="">선택 안 함</option>
          {products.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1.5">
          제목 <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          maxLength={100}
          defaultValue={state.values.title}
          placeholder="문의 제목을 입력해 주세요"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-slate-700 mb-1.5">
          문의 내용 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          name="content"
          rows={10}
          required
          maxLength={5000}
          defaultValue={state.values.content}
          placeholder="도입 환경이나 궁금한 점을 자유롭게 작성해 주세요."
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm leading-relaxed focus:border-slate-900 focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <Link
          href="/inquiry"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          취소
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? '등록 중…' : '문의 등록하기'}
        </button>
      </div>
    </form>
  );
}
