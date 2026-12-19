'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import DewCardTopAccent from '@/components/landing/DewCardTopAccent';
import Mascot from '@/components/landing/Mascot';
import { resolvePosterTheme } from '@/lib/journeyAndNewsData';

const FILTER_TABS = [
  { id: 'all', label: 'Tất cả bài viết' },
  { id: 'Lớp 1–12', label: 'Lớp 1–12' },
  { id: 'Luyện thi MOS', label: 'MOS' },
  { id: 'HS – Sinh viên', label: 'HS – Sinh viên' },
  { id: 'Người đi làm', label: 'Người đi làm' },
  { id: 'Thi chứng chỉ', label: 'Thi chứng chỉ' },
  { id: 'other', label: 'Mẹo học & Tin mới' },
];

const CORE_CATEGORIES = new Set([
  'Lớp 1–12',
  'Luyện thi MOS',
  'HS – Sinh viên',
  'Người đi làm',
  'Thi chứng chỉ',
]);

function estimateReadMinutes(article) {
  const words = `${article.content || ''} ${article.summary || ''}`
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 200));
}

export default function ArticlesCatalogClient({ articles = [], initialCategory = 'all' }) {
  const validInitial = FILTER_TABS.some((t) => t.id === initialCategory) ? initialCategory : 'all';
  const [activeTab, setActiveTab] = useState(validInitial);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      if (activeTab === 'other') {
        if (CORE_CATEGORIES.has(item.category)) return false;
      } else if (activeTab !== 'all') {
        if (item.category !== activeTab) return false;
      }

      if (!q) return true;
      const haystack = [
        item.title,
        item.summary,
        item.category,
        ...(Array.isArray(item.keywords) ? item.keywords : []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, activeTab, query]);

  return (
    <div>
      {/* Thanh tìm kiếm & bộ lọc theo 5 nhóm chương trình */}
      <div className="dew-card-static mb-8 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <DewIcon
              name="MagnifyingGlass"
              weight="duotone"
              size={18}
              color="var(--dew-primary-600)"
              className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm hướng dẫn Lớp 1–12, MOS Excel, XLOOKUP, IC3..."
              aria-label="Tìm kiếm bài viết hướng dẫn GiaSuTinHoc24h"
              className="dew-input w-full py-3 pl-11 pr-4 text-[14px] text-[#0F172A] placeholder:text-[#64748B] outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Lọc bài viết theo chủ đề">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-b from-[#34D399] via-[#10B981] to-[#059669] text-white shadow-[0_8px_18px_-4px_rgba(5,150,105,0.36),inset_0_1.5px_0_rgba(255,255,255,0.45)]'
                      : 'bg-white/80 text-[#475569] border border-emerald-100/80 hover:border-emerald-300 hover:text-[#15803D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-[13px] font-medium tabular-nums text-[#64748B]">
          Đang hiển thị <strong className="text-[#0F172A]">{filtered.length}</strong> bài hướng dẫn chuẩn SEO
        </p>
      </div>

      {/* Lưới bài viết */}
      {filtered.length === 0 ? (
        <div className="dew-card-static p-12 text-center">
          <Mascot name="cam-xuc-suy-nghi" size={84} className="mx-auto" />
          <p className="mt-4 text-[17px] font-bold text-[#0F172A]">
            Chưa tìm thấy bài viết khớp từ khóa &quot;{query}&quot;
          </p>
          <p className="mt-1.5 text-[14px] text-[#475569]">
            Bạn hãy thử từ khóa ngắn gọn hơn như MOS, Excel, Word, Lớp 10 hoặc IC3 nhé.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveTab('all');
            }}
            className="dew-btn-white mt-5 px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
          >
            Xem toàn bộ bài viết
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const theme = resolvePosterTheme(item, idx);
            const href = `/bai-viet/${item.slug || item.id}`;
            const readMins = estimateReadMinutes(item);

            return (
              <Link key={item.id} href={href} className="block h-full">
                <article className="dew-card group relative flex h-full flex-col overflow-hidden">
                  <DewCardTopAccent tone={theme.topTone || 'emerald'} />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-semibold ${theme.accentClass}`}
                      >
                        <DewIcon name="BookOpen" weight="duotone" size={14} color="var(--dew-primary-600)" />
                        <span>{item.category || 'Hướng dẫn'}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium tabular-nums text-[#64748B]">
                        <DewIcon name="Clock" weight="duotone" size={14} color="var(--dew-primary-600)" />
                        <span>{readMins} phút</span>
                      </span>
                    </div>

                    <h2 className="mt-4 line-clamp-2 text-[18px] font-bold leading-[1.35] text-[#0F172A] transition-colors group-hover:text-[#15803D]">
                      {item.title}
                    </h2>

                    {item.summary ? (
                      <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.6] text-[#475569]">
                        {item.summary}
                      </p>
                    ) : null}

                    {Array.isArray(item.keywords) && item.keywords.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.keywords.slice(0, 3).map((kw) => (
                          <span
                            key={kw}
                            className="inline-flex items-center gap-1 rounded-full bg-slate-100/80 px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
                          >
                            <DewIcon name="Tag" weight="duotone" size={12} color="var(--dew-primary-600)" />
                            <span>{kw}</span>
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-[13px]">
                      <span className="inline-flex items-center gap-1.5 text-[#64748B] tabular-nums">
                        <DewIcon name="CalendarBlank" weight="duotone" size={14} color="var(--dew-primary-600)" />
                        <span>{new Date(item.createdAt).toLocaleDateString('vi-VN')}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#15803D]">
                        <span>Đọc hướng dẫn</span>
                        <DewIcon
                          name="ArrowRight"
                          weight="bold"
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
