'use client';

import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';

function StageBoxVisual({ stageKey, activeSubject }) {
  if (stageKey === 'learn') {
    if (activeSubject === 'ppt') {
      return (
        <DewIcon
          name="PresentationChart"
          weight="duotone"
          size={28}
          color="var(--dew-primary-600)"
        />
      );
    }
    const emoji =
      activeSubject === 'word'
        ? 'fluent-emoji:page-facing-up'
        : activeSubject === 'excel'
          ? 'fluent-emoji:bar-chart'
          : 'fluent-emoji:books';
    return <DewIcon icon={emoji} size={30} />;
  }

  if (stageKey === 'practice') {
    return <DewIcon icon="fluent-emoji:direct-hit" size={30} />;
  }

  return <DewIcon icon="fluent-emoji:trophy" size={30} />;
}

/**
 * Thẻ giai đoạn trong Chuyên khu MOS theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function MosStageCard({
  stage,
  activeSubject,
  lmsUrl,
}) {
  const isFeatured = Boolean(stage.featured);

  let ctaClass =
    'dew-btn-white inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-5 py-2.5 text-[13.5px] font-bold text-slate-800 whitespace-nowrap';
  if (stage.ctaVariant === 'primary') {
    ctaClass =
      'dew-btn-primary inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-5 py-2.5 text-[13.5px] font-bold text-white whitespace-nowrap';
  } else if (stage.ctaVariant === 'dark') {
    ctaClass =
      'mos-btn-dark inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-slate-800 to-slate-950 px-5 py-2.5 text-[13.5px] font-bold text-white whitespace-nowrap';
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
        {/* Hàng trên: Hộp icon .dew-icon-box (w-14 h-14) + Badge giai đoạn */}
        <div className="flex items-center justify-between gap-3">
          <DewIconBox
            size="lg"
            className="transition-transform duration-200 group-hover:scale-[1.04]"
          >
            <StageBoxVisual stageKey={stage.iconKey} activeSubject={activeSubject} />
          </DewIconBox>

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

        {/* 3 ý tick xanh ngọc chuẩn CheckCircle */}
        <ul className="mt-4 space-y-2.5 border-t border-slate-200/60 pt-4">
          {stage.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-[13.5px] font-medium leading-snug text-slate-700"
            >
              <DewIcon
                name="CheckCircle"
                weight="fill"
                size={18}
                className="text-emerald-500 shrink-0 mt-0.5"
              />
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
            <DewIcon name="ArrowRight" weight="bold" size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
