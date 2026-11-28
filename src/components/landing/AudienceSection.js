'use client';

import { triggerLeadNeed } from '@/lib/programsData';
import { AUDIENCE_TRACKS_DATA } from '@/lib/audienceTracksData';
import AudienceTrackCard from './AudienceTrackCard';

function SoftCloudDecor({ className = '' }) {
  return (
    <svg viewBox="0 0 260 110" fill="none" aria-hidden="true" className={className}>
      <path
        d="M36 92h188c19.9 0 36-14.6 36-32.5 0-16.4-13.5-30-31-32.2C221.4 11.4 203.8 0 183 0c-22.3 0-41.4 13.1-48.9 31.6-5.2-2.6-11.2-4.1-17.6-4.1-19.1 0-34.9 13.2-38 30.5-3.2-.9-6.6-1.4-10.1-1.4C49.4 56.6 36 69.8 36 86v6Z"
        fill="url(#audienceCloudGrad)"
      />
      <defs>
        <linearGradient id="audienceCloudGrad" x1="130" y1="0" x2="130" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F0F9FF" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Section "Tin học cho Học sinh – Sinh viên & Người đi làm"
 * theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function AudienceSection({
  lmsUrl,
  onStartTrial,
  onRequestConsult,
}) {
  const handleConsult = (track) => {
    if (onRequestConsult) {
      onRequestConsult(track);
      return;
    }
    triggerLeadNeed(track.leadNeed, track.title);
  };

  return (
    <section
      id="doi-tuong"
      className="audience-dewdrop-section audience-sky-bg relative scroll-mt-20 overflow-hidden py-10 lg:py-14"
    >
      {/* Trang trí mây & giọt sương trong suốt ở rìa */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <SoftCloudDecor className="absolute -right-10 top-14 w-64 sm:w-80 opacity-85" />
        <SoftCloudDecor className="hidden lg:block absolute -left-14 bottom-12 w-56 opacity-65" />
        <span className="hero-dew-bubble absolute left-8 top-14 h-5 w-5 opacity-80" />
        <span className="hero-dew-bubble absolute right-[18%] top-6 h-10 w-10 sm:h-12 sm:w-12 opacity-65" />
        <span className="hero-dew-bubble absolute -left-4 top-[42%] h-14 w-14 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute -right-4 bottom-24 h-12 w-12 opacity-80" />
        <span className="hero-dew-bubble absolute left-6 bottom-6 h-10 w-10 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute right-10 bottom-8 h-8 w-8 opacity-85" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header căn giữa */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/80 px-4 py-1.5 text-[13px] font-semibold text-slate-800 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12)] backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-600 shadow-xs"
            />
            <span>Phân luồng theo nhu cầu thực tế</span>
          </div>

          <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-slate-900 md:text-4xl">
            Tin học cho{' '}
            <span className="text-[#16A34A]">
              Học sinh – Sinh viên &amp;{' '}
              <span className="relative inline-block">
                Người đi làm
                <svg
                  viewBox="0 0 210 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#F59E0B]"
                >
                  <path
                    d="M3 10.5C64 3.2 146 2.2 207 8.5"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-medium leading-[1.6] text-slate-700 sm:text-[16px]">
            Mỗi đối tượng có giáo trình, bài tập tình huống và hình thức kèm cặp riêng để học xong áp dụng ngay.
          </p>
        </div>

        {/* 2. Lưới 2 thẻ lớn đối xứng */}
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
          {AUDIENCE_TRACKS_DATA.map((track) => (
            <AudienceTrackCard
              key={track.id}
              track={track}
              lmsUrl={lmsUrl}
              onStartTrial={onStartTrial}
              onRequestConsult={handleConsult}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
