'use client';

import {
  CalendarClock,
  ClipboardCheck,
  Clock,
  Globe,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { lmsLink } from '@/lib/lms';

const CERT_ICONS = {
  trophy: Trophy,
  globe: Globe,
  shield: ShieldCheck,
  'exam-paper': ClipboardCheck,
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
  const Icon = CERT_ICONS[cert.iconKey] || Trophy;
  const primaryBtnClass =
    cert.ctaVariant === 'sky'
      ? 'cert-btn-sky inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[13.5px] font-bold text-white cursor-pointer'
      : 'dew-btn-primary inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold text-white cursor-pointer';

  return (
    <article className="dew-card group relative flex h-full flex-col overflow-hidden">
      {/* Thanh nhấn 4px trên cùng */}
      <div
        aria-hidden="true"
        className="h-[4px] w-full shrink-0"
        style={{ background: cert.accentGradient || cert.accentColor }}
      />

      <div className="flex flex-1 flex-col p-6">
        {/* Hàng trên: Icon 3D bóng (không lặp) + pill phân loại */}
        <div className="flex items-center justify-between gap-2">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/65 text-white transition-transform duration-200 group-hover:scale-[1.04]"
            style={{
              background: cert.iconGradient,
              boxShadow: `0 12px 22px -6px ${cert.iconShadow}, inset 0 2px 3px rgba(255, 255, 255, 0.65), inset 0 -3px 6px rgba(0, 0, 0, 0.16)`,
            }}
          >
            <Icon size={20} strokeWidth={2.2} />
          </div>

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

        <div className="mt-2 flex items-start gap-1.5 text-[12.5px] font-semibold leading-snug text-slate-600 tabular-nums">
          <Clock size={13} className="mt-0.5 shrink-0 text-slate-500" />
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
            </button>
          ) : (
            <a
              href={lmsLink(lmsUrl, 'start', { track: cert.track })}
              className={primaryBtnClass}
            >
              <span>{cert.ctaLabel}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onRequestConsult(cert.id, cert)}
            className="dew-btn-white inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 cursor-pointer"
          >
            <CalendarClock size={13} className="shrink-0 text-slate-500" />
            <span>Tư vấn lịch &amp; lệ phí thi</span>
          </button>
        </div>
      </div>
    </article>
  );
}
