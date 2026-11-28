'use client';

import { Briefcase, GraduationCap } from 'lucide-react';
import { lmsLink } from '@/lib/lms';
import FeatureMiniTile from './FeatureMiniTile';

/**
 * Thẻ phân luồng đối tượng lớn (Học sinh – Sinh viên / Người đi làm)
 * theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function AudienceTrackCard({
  track,
  lmsUrl,
  onStartTrial,
  onRequestConsult,
}) {
  const isStudent = track.heroIconKey === 'grad-cap';
  const HeaderIcon = isStudent ? GraduationCap : Briefcase;
  const primaryBtnClass =
    track.primaryVariant === 'indigo'
      ? 'audience-btn-indigo inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#6366F1] to-[#4338CA] px-4 py-2.5 text-[13.5px] font-bold text-white cursor-pointer'
      : 'dew-btn-primary inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold text-white cursor-pointer';

  return (
    <article
      id={track.id}
      className="dew-card group relative flex h-full scroll-mt-28 flex-col overflow-hidden"
    >
      {/* Thanh nhấn trên cùng 4px (#4F46E5 hoặc #10B981) */}
      <div
        aria-hidden="true"
        className="h-[4px] w-full shrink-0"
        style={{ background: track.accentGradient || track.accentColor }}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {/* Hàng đầu: Icon 3D + Pill đối tượng bên trái, nhãn bên phải */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 text-white"
              style={{
                background: track.heroIconGradient,
                boxShadow: `0 10px 20px -6px ${track.heroIconShadow}, inset 0 2px 3px rgba(255, 255, 255, 0.6)`,
              }}
            >
              <HeaderIcon size={18} strokeWidth={2.2} />
            </span>

            <span
              className={`rounded-full border px-3.5 py-1 text-[12.5px] font-bold whitespace-nowrap ${track.pillClass}`}
            >
              {track.badge}
            </span>
          </div>

          <span className="text-[13px] font-semibold text-slate-600">
            {track.tag}
          </span>
        </div>

        {/* Tiêu đề & mô tả */}
        <h3 className="mt-5 font-display text-[22px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[24px]">
          {track.title}
        </h3>
        <p className="mt-2.5 text-[14.5px] font-medium leading-[1.6] text-slate-700 lg:min-h-[70px]">
          {track.desc}
        </p>

        {/* Lưới 2x2 thẻ con kính mờ */}
        <div className="my-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {track.modules.map((mod) => (
            <FeatureMiniTile key={mod.title} item={mod} />
          ))}
        </div>

        {/* Hàng nút đáy */}
        <div className="mt-auto grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          {onStartTrial ? (
            <button
              type="button"
              onClick={() => onStartTrial(track)}
              className={primaryBtnClass}
            >
              <span>{track.primaryLabel}</span>
            </button>
          ) : (
            <a
              href={lmsLink(lmsUrl, 'start', { track: track.lmsTrack })}
              className={primaryBtnClass}
            >
              <span>{track.primaryLabel}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onRequestConsult(track)}
            className="dew-btn-white inline-flex min-h-[44px] w-full items-center justify-center px-4 py-2.5 text-[13.5px] font-semibold text-slate-800 whitespace-nowrap cursor-pointer"
          >
            {track.secondaryLabel}
          </button>
        </div>
      </div>
    </article>
  );
}
