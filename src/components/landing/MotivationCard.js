'use client';

import Link from 'next/link';
import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import { MotivationCardIcon3D } from './MotivationIcons3D';
import DewCardTopAccent from './DewCardTopAccent';

const CATEGORY_ICONS = {
  compass: 'Target',
  trophy: 'Trophy',
  gradcap: 'PlayCircle',
  sparkles: 'Sparkle',
  check: 'CheckCircle',
};

const TONE_THEMES = {
  emerald: {
    badge: 'border-[#BBF7D0] bg-[#F0FDF4]/90 text-[#15803D]',
    dot: 'bg-[#15803D]',
  },
  orange: {
    badge: 'border-amber-200/80 bg-amber-50/90 text-amber-800',
    dot: 'bg-amber-500',
  },
  sky: {
    badge: 'border-sky-200/80 bg-sky-50/90 text-sky-700',
    dot: 'bg-sky-600',
  },
  violet: {
    badge: 'border-indigo-200/80 bg-indigo-50/90 text-indigo-700',
    dot: 'bg-indigo-600',
  },
};

/**
 * Card tính năng trong lưới 2x2 của Section "Tự học mà vẫn có động lực".
 */
export default function MotivationCard({ item }) {
  const theme = TONE_THEMES[item.tone] || TONE_THEMES.emerald;
  const badgeIconName = CATEGORY_ICONS[item.categoryIcon] || 'Sparkle';
  const articleUrl = `/bai-viet/${item.slug || 'lo-trinh-hoc-tin-hoc-theo-tung-chang'}`;

  return (
    <article className="dew-card group relative flex h-full flex-col overflow-hidden">
      <DewCardTopAccent tone={item.tone} accentBar={item.accentBar} />

      <div className="flex flex-1 flex-col p-6">
        {/* Hàng đầu: Khối icon .dew-icon-box (w-14 h-14) + Pill badge phân loại */}
        <div className="flex items-center justify-between gap-3">
          <Link
            href={articleUrl}
            title={`Đọc bài viết: ${item.title}`}
            className="inline-flex shrink-0 rounded-2xl transition-transform duration-200 group-hover:scale-[1.04]"
          >
            {item.iconUrl ? (
              <DewIconBox size="lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.iconUrl} alt={item.title} className="h-8 w-8 object-contain" />
              </DewIconBox>
            ) : (
              <MotivationCardIcon3D iconKey={item.iconKey} />
            )}
          </Link>

          <Link
            href={articleUrl}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium transition-opacity hover:opacity-85 ${theme.badge}`}
          >
            <DewIcon name={badgeIconName} weight="duotone" size={16} color="var(--dew-primary-600)" />
            <span>{item.category}</span>
          </Link>
        </div>

        {/* Tiêu đề & mô tả ngắn */}
        <h3 className="mt-4 text-[19px] font-bold leading-[1.35] tracking-tight text-[#0F172A]">
          <Link
            href={articleUrl}
            className="transition-colors group-hover:text-[#15803D]"
          >
            {item.title}
          </Link>
        </h3>
        <p className="mt-2 text-[14px] font-normal leading-[1.6] text-[#475569]">
          {item.text}
        </p>

        {/* 3 gạch đầu dòng */}
        <ul className="mt-4 space-y-2">
          {item.points.map((pt) => (
            <li
              key={pt}
              className="flex items-start gap-2 text-[13.5px] font-medium text-[#0F172A]"
            >
              <DewIcon
                name="CheckCircle"
                weight="fill"
                size={18}
                className="text-emerald-500 shrink-0 mt-0.5"
              />
              <span className="leading-snug">{pt}</span>
            </li>
          ))}
        </ul>

        {/* Thanh chân card */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-[13px]">
            <span className="inline-flex items-center gap-2 font-medium text-[#64748B]">
              <span className={`h-2 w-2 shrink-0 rounded-full ${theme.dot}`} />
              <span>{item.meta}</span>
            </span>

            <Link
              href={articleUrl}
              title={`Đọc bài viết chi tiết về ${item.title}`}
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-[#15803D] transition-transform duration-200 group-hover:translate-x-0.5 hover:underline whitespace-nowrap"
            >
              <span>Tìm hiểu thêm</span>
              <DewIcon name="ArrowRight" weight="bold" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
