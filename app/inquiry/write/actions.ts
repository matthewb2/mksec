'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { InquiryFormState, InquiryFormValues } from './form-state';
import { getAccessToken } from '../../lib/auth';

const API_BASE_URL = process.env.BOARD_API_URL ?? 'http://localhost:8000';
const CLIENT_ID = 'mksec';

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

export async function createInquiry(
  _prevState: InquiryFormState,
  formData: FormData
): Promise<InquiryFormState> {
  const name = getString(formData, 'name');
  const email = getString(formData, 'email');
  const product = getString(formData, 'product');
  const title = getString(formData, 'title');
  const content = getString(formData, 'content');

  const values: InquiryFormValues = { name, email, product, title, content };

  if (!name || !email || !title || !content) {
    return {
      error: '이름, 이메일, 제목, 문의 내용을 모두 입력해 주세요.',
      values,
    };
  }

  if (name.length > 50 || title.length > 100 || content.length > 5000) {
    return {
      error: '입력 길이를 초과했습니다. 이름은 50자, 제목은 100자, 내용은 5000자 이내로 입력해 주세요.',
      values,
    };
  }

  let failed = false;

  try {
    const accessToken = await getAccessToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'client-id': CLIENT_ID,
    };
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }

    const res = await fetch(`${API_BASE_URL}/posts/`, {
      method: 'POST',
      headers,
      cache: 'no-store',
      body: JSON.stringify({
        type: 'contact',
        title,
        content,
        tag: product || null,
        extra: {
          name,
          email,
          product: product || null,
        },
      }),
    });

    if (!res.ok) {
      failed = true;
    }
  } catch {
    failed = true;
  }

  if (failed) {
    return {
      error: '문의 등록에 실패했습니다. 잠시 후 다시 시도해 주세요.',
      values,
    };
  }

  revalidatePath('/inquiry');
  redirect('/inquiry');
}
