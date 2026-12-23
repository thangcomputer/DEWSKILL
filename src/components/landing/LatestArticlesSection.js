'use client';

import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';

const CURATED_BLOGS = [
  {
    id: 'blog-excel',
    tag: 'Excel',
    title: '10 hàm Excel cơ bản người đi làm cần biết',
    date: '10/12/2026',
    readTime: '5 phút đọc',
    image: '/showcase/blog-excel.png',
    slug: 'excel-cho-nguoi-di-lam-xlookup-sumifs-ke-toan-hr',
  },
  {
    id: 'blog-word',
    tag: 'Word',
    title: 'Soạn Word chuẩn Nghị định 30 & Mail Merge',
    date: '09/12/2026',
    readTime: '5 phút đọc',
    image: '/showcase/blog-word.png',
    slug: 'word-nghi-dinh-30-mail-merge-va-powerpoint-kpi',
  },
  {
    id: 'blog-ai',
    tag: 'Công nghệ',
    title: 'Ứng dụng AI và chấm điểm tự động trong học tập',
    date: '08/12/2026',
    readTime: '6 phút đọc',
    image: '/showcase/blog-ai.png',
    slug: 'cham-diem-va-goi-y-tuc-thi-cong-nghe-ai',
  },
  {
    id: 'blog-ppt',
    tag: 'PowerPoint',
    title: 'Thiết kế Slide PowerPoint chuyên nghiệp chuẩn Slide Master',
    date: '07/12/2026',
    readTime: '5 phút đọc',
    image: '/showcase/blog-ppt.png',
    slug: 'bi-quyet-luyen-thi-mos-powerpoint-slide-master',
  },
];

export default function LatestArticlesSection({ posters = [] }) {
  const validSlugs = new Set(
    Array.isArray(posters) ? posters.map((p) => p?.slug).filter(Boolean) : [],
  );

  const items = CURATED_BLOGS.map((card) => ({
    ...card,
    href: validSlugs.has(card.slug) ? `/bai-viet/${card.slug}` : '/bai-viet',
  }));

  return (
    <section
      id="bai-viet-moi"
      data-scroll-motion
      className="relative scroll-mt-20 border-t border-emerald-100/80 bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEE2E2] text-[#B91C1C]">
              <DewIcon name="BookOpen" weight="duotone" size={20} color="#B91C1C" />
            </span>
            <h2 className="font-display text-[24px] font-extrabold tracking-[-0.02em] text-[#991B1B] sm:text-[28px]">
              Bài viết tin học mới nhất
            </h2>
          </div>

          <Link
            href="/bai-viet"
            className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#B91C1C] hover:text-[#991B1B] whitespace-nowrap"
          >
            <span>Xem tất cả bài viết</span>
            <DewIcon name="ArrowRight" weight="bold" size={14} />
          </Link>
        </div>

        <div className="reveal-stagger mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <Link
              key={item.id}
              href={item.href}
              className="edu-card-pro reveal group flex h-full flex-col overflow-hidden rounded-[20px]"
              style={{ transitionDelay: `${70 * (idx + 1)}ms` }}
            >
              <div className="edu-card-topline" />
              <div className="edu-photo-frame relative aspect-[16/10] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#DC2626] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-xs">
                  {item.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-2 font-display text-[15.5px] font-extrabold leading-snug text-[#374151] group-hover:text-[#991B1B]">
                  {item.title}
                </h3>
                <div className="mt-auto flex items-center gap-2 pt-3 text-[12px] font-medium text-slate-500 tabular-nums">
                  <DewIcon name="CalendarBlank" weight="duotone" size={14} color="#B91C1C" />
                  <span>{item.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
