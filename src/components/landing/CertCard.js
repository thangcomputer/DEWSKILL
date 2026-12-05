'use client';

import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';

const CERT_EMOJIS = {
  trophy: 'fluent-emoji:trophy',
  globe: 'fluent-emoji:sports-medal',
  shield: 'fluent-emoji:sports-medal',
  'exam-paper': 'fluent-emoji:direct-hit',
};

/**
 * Thẻ kỳ thi chứng chỉ Quốc tế & Trong nước theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function CertCard({
  cert,
  lmsUrl,
  onStartPractice,
  onRequestConsult,
}) {
  const emojiIcon = CERT_EMOJIS[cert.iconKey] || 'fluent-emoji:trophy';
  const primaryBtnClass =
    cert.ctaVariant === 'sky'
      ? 'cert-btn-sky dew-btn-blue inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-bold text-white whitespace-nowrap cursor-pointer'
      : 'dew-btn-primary inline-flex min-h-[42px] w-full items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-bold text-white whitespace-nowrap cursor-pointer';

  return (
    <article className="dew-card group relative flex h-full flex-col overflow-hidden">
      {/* Thanh nhấn 4px trên cùng */}
      <div
        aria-hidden="true"
        className="h-[4px] w-full shrink-0"
        style={{ background: cert.accentGradient || cert.accentColor }}
      />

      <div className="flex flex-1 flex-col p-6">
        {/* Hàng trên: Hộp icon .dew-icon-box (w-14 h-14) + pill phân loại */}
        <div className="flex items-center justify-between gap-2">
          <DewIconBox
            size="lg"
            className="transition-transform duration-200 group-hover:scale-[1.04]"
          >
            <DewIcon icon={emojiIcon} size={32} />
          </DewIconBox>

          <span
            className={`rounded-full border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${cert.pillClass}`}
          >
            {cert.badge}
          </span>
        </div>

        {/* Tiêu đề & Meta */}
        <h3 className="mt-4 font-display text-[19px] font-extrabold leading-snug tracking-tight text-slate-900">
          {cert.title}
        </h3>

        <div className="mt-2 inline-flex items-start gap-2 text-[12.5px] font-semibold leading-snug text-slate-600 tabular-nums">
          <DewIcon
            name="Clock"
            weight="duotone"
            size={16}
            color="var(--dew-primary-600)"
            className="mt-0.5"
          />
          <span>{cert.meta}</span>
        </div>

        {/* Mô tả */}
        <p className="mt-3 text-[13.5px] font-medium leading-[1.6] text-slate-700 lg:min-h-[86px]">
          {cert.desc}
        </p>

        {/* Cụm nút đáy */}
        <div className="mt-auto flex flex-col gap-2.5 pt-5">
          {onStartPractice ? (
            <button
              type="button"
              onClick={() => onStartPractice(cert.id)}
              className={primaryBtnClass}
            >
              <span>{cert.ctaLabel}</span>
              <DewIcon name="ArrowRight" weight="bold" size={16} />
            </button>
          ) : (
            <a
              href={lmsLink(lmsUrl, 'start', { track: cert.track })}
              className={primaryBtnClass}
            >
              <span>{cert.ctaLabel}</span>
              <DewIcon name="ArrowRight" weight="bold" size={16} />
            </a>
          )}

          <button
            type="button"
            onClick={() => onRequestConsult(cert.id, cert)}
            className="dew-btn-white inline-flex min-h-[38px] w-full items-center justify-center gap-2 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <DewIcon name="PhoneCall" weight="duotone" size={16} color="var(--dew-primary-600)" />
            <span>Tư vấn lịch &amp; lệ phí thi</span>
          </button>
        </div>
      </div>
    </article>
  );
}
