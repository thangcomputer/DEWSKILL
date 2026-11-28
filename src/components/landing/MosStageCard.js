'use client';

import { BookOpen, Check, Target, Timer } from 'lucide-react';
import { lmsLink } from '@/lib/lms';

const STAGE_ICONS = {
  learn: BookOpen,
  practice: Target,
  exam: Timer,
};

/**
 * Thẻ giai đoạn trong Chuyên khu MOS theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function MosStageCard({
  stage,
  activeSubject,
  lmsUrl,
}) {
  const isFeatured = Boolean(stage.featured);
  const Icon = STAGE_ICONS[stage.iconKey] || BookOpen;

  let ctaClass =
    'dew-btn-white inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 px-5 py-2.5 text-[13.5px] font-bold text-slate-800';
  if (stage.ctaVariant === 'primary') {
    ctaClass =
      'dew-btn-primary inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 px-5 py-2.5 text-[13.5px] font-bold text-white';
  } else if (stage.ctaVariant === 'dark') {
    ctaClass =
      'mos-btn-dark inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-slate-800 to-slate-950 px-5 py-2.5 text-[13.5px] font-bold text-white';
  }

  return (
    <article
      className={`dew-card group relative flex h-full flex-col overflow-hidden ${
        isFeatured ? 'mos-card-featured' : ''
      }`}
    >
      {/* Thanh nhấn trên cùng 4px riêng từng giai đoạn */}
      <div
        aria-hidden="true"
        className="h-[4px] w-full shrink-0"
        style={{ background: stage.accentGradient || stage.accentColor || '#10B981' }}
      />

      <div className="flex flex-1 flex-col p-6">
        {/* Hàng trên: Hộp icon 3D nhẹ + Badge giai đoạn */}
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-sm ${stage.iconBoxClass}`}
          >
            <Icon size={18} strokeWidth={2.2} />
          </span>

          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11.5px] font-bold tracking-wide whitespace-nowrap ${stage.pillClass}`}
          >
            {stage.pill}
          </span>
        </div>

        {/* Tiêu đề giai đoạn */}
        <h3 className="mt-4 font-display text-[19.5px] font-extrabold leading-[1.3] tracking-tight text-slate-900">
          {stage.title}
        </h3>

        {/* 3 ý tick tròn xanh */}
        <ul className="mt-4 space-y-2.5 border-t border-slate-200/60 pt-4">
          {stage.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-[13.5px] font-medium leading-snug text-slate-700"
            >
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#16A34A]">
                <Check size={11} strokeWidth={2.75} />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Nút CTA ở đáy card */}
        <div className="mt-auto pt-6">
          <a
            href={lmsLink(lmsUrl, 'start', { track: `${stage.track}-${activeSubject}` })}
            className={ctaClass}
          >
            <span>{stage.ctaLabel}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
