import Link from 'next/link';

const API_BASE_URL = process.env.BOARD_API_URL ?? 'http://localhost:8000';
const CLIENT_ID = 'mksec';
const PAGE_SIZE = 5;

interface BoardPost {
  _id: number;
  title: string;
  createdAt: string;
  user?: {
    _id: number;
    name: string;
  };
}

interface PostListResponse {
  ok: number;
  item: BoardPost[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

function formatDate(value: string) {
  if (!value) return '';
  return value.slice(0, 10).replace(/-/g, '.');
}

async function getContactPosts(page: number): Promise<PostListResponse | null> {
  try {
    const url = new URL(`${API_BASE_URL}/posts/`);
    url.searchParams.set('type', 'contact');
    url.searchParams.set('page', String(page));
    url.searchParams.set('limit', String(PAGE_SIZE));

    const res = await fetch(url.toString(), {
      headers: {
        'client-id': CLIENT_ID,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as PostListResponse;
  } catch {
    return null;
  }
}

export function ContactBoardFallback() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="md:hidden divide-y divide-slate-100">
        <div className="px-5 py-4">
          <div className="h-4 w-3/4 rounded bg-slate-100" />
          <div className="mt-2 h-3 w-1/3 rounded bg-slate-100" />
        </div>
        <div className="px-5 py-4">
          <div className="h-4 w-2/3 rounded bg-slate-100" />
          <div className="mt-2 h-3 w-1/3 rounded bg-slate-100" />
        </div>
        <div className="px-5 py-4">
          <div className="h-4 w-4/5 rounded bg-slate-100" />
          <div className="mt-2 h-3 w-1/3 rounded bg-slate-100" />
        </div>
      </div>

      <div className="hidden md:block">
        <div className="bg-slate-50 px-6 py-4 text-sm font-semibold text-slate-600">
          번호 · 제목 · 작성자 · 등록일
        </div>
        <p className="px-6 py-16 text-center text-sm text-slate-500">
          게시글을 불러오는 중입니다…
        </p>
      </div>
    </div>
  );
}

export async function ContactBoard({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawPage = typeof params.page === 'string' ? Number(params.page) : 1;
  const requestedPage =
    Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  const data = await getContactPosts(requestedPage);
  const items = data?.item ?? [];
  const total = data?.pagination.total ?? 0;
  const totalPages = Math.max(1, data?.pagination.totalPages ?? 1);
  const currentPage = Math.min(Math.max(1, data?.pagination.page ?? 1), totalPages);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="md:hidden divide-y divide-slate-100">
          {data === null ? (
            <p className="px-5 py-14 text-center text-sm text-slate-500">
              게시글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
            </p>
          ) : items.length === 0 ? (
            <p className="px-5 py-14 text-center text-sm text-slate-500">
              등록된 문의가 없습니다.
            </p>
          ) : (
            items.map((post, index) => {
              const number = total - (currentPage - 1) * PAGE_SIZE - index;
              return (
                <div key={post._id} className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 text-xs font-medium text-slate-400 tabular-nums">
                      {number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-900 break-words">
                        {post.title}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                        <span>{post.user?.name ?? '익명'}</span>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span>{formatDate(post.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-600">
                <th className="px-6 py-4 font-semibold w-20">번호</th>
                <th className="px-6 py-4 font-semibold">제목</th>
                <th className="px-6 py-4 font-semibold w-32">작성자</th>
                <th className="px-6 py-4 font-semibold w-32">등록일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data === null ? (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center text-slate-500">
                    게시글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center text-slate-500">
                    등록된 문의가 없습니다.
                  </td>
                </tr>
              ) : (
                items.map((post, index) => (
                  <tr key={post._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-slate-500">
                      {total - (currentPage - 1) * PAGE_SIZE - index}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {post.title}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {post.user?.name ?? '익명'}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {formatDate(post.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>총 {total}건</p>
          <div className="flex items-center gap-2">
            {currentPage > 1 ? (
              <Link
                href={`/inquiry?page=${currentPage - 1}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                aria-label="이전 페이지"
              >
                ‹
              </Link>
            ) : (
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-300"
                aria-disabled="true"
                aria-label="이전 페이지"
              >
                ‹
              </span>
            )}

            {pageNumbers.map((p) =>
              p === currentPage ? (
                <span
                  key={p}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-white font-medium"
                  aria-current="page"
                >
                  {p}
                </span>
              ) : (
                <Link
                  key={p}
                  href={`/inquiry?page=${p}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                >
                  {p}
                </Link>
              )
            )}

            {currentPage < totalPages ? (
              <Link
                href={`/inquiry?page=${currentPage + 1}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                aria-label="다음 페이지"
              >
                ›
              </Link>
            ) : (
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-300"
                aria-disabled="true"
                aria-label="다음 페이지"
              >
                ›
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
