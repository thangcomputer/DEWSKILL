'use client';

import { useMemo, useState } from 'react';
import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';
import {
  DEFAULT_PREVIEW_TAB,
  PLATFORM_PREVIEW_TABS,
} from '@/lib/platformPreviewData';
import { useAutoRotateTabs } from '@/lib/useAutoRotateTabs';
import ExperienceTabs from './ExperienceTabs';
import LmsMockupPreview from './LmsMockupPreview';

function SoftCloudDecor({ className = '' }) {
  return (
    <svg viewBox="0 0 260 110" fill="none" aria-hidden="true" className={className}>
      <path
        d="M36 92h188c19.9 0 36-14.6 36-32.5 0-16.4-13.5-30-31-32.2C221.4 11.4 203.8 0 183 0c-22.3 0-41.4 13.1-48.9 31.6-5.2-2.6-11.2-4.1-17.6-4.1-19.1 0-34.9 13.2-38 30.5-3.2-.9-6.6-1.4-10.1-1.4C49.4 56.6 36 69.8 36 86v6Z"
        fill="url(#previewCloudGrad)"
      />
      <defs>
        <linearGradient id="previewCloudGrad" x1="130" y1="0" x2="130" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F0F9FF" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Section "Học tin học như chơi game, tiến bộ thấy rõ từng ngày"
 * theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function PlatformExperienceSection({ lmsUrl }) {
  const [activeTab, setActiveTab] = useState(DEFAULT_PREVIEW_TAB);
  const [earnedTabs, setEarnedTabs] = useState({
    path: false,
    video: false,
    ai: false,
  });
  const tabIds = useMemo(() => PLATFORM_PREVIEW_TABS.map((tab) => tab.id), []);

  const { containerRef, pauseHandlers } = useAutoRotateTabs({
    tabIds,
    activeId: activeTab,
    onChange: setActiveTab,
    intervalMs: 5500,
  });

  const handleEarnXp = (tabId) => {
    setEarnedTabs((prev) => (prev[tabId] ? prev : { ...prev, [tabId]: true }));
  };

  const current =
    PLATFORM_PREVIEW_TABS.find((tab) => tab.id === activeTab) ||
    PLATFORM_PREVIEW_TABS[1];

  return (
    <section
      id="trai-nghiem"
      className="preview-dewdrop-section preview-sky-bg relative scroll-mt-20 overflow-hidden py-10 lg:py-14"
    >
      {/* Giữ anchor #tinh-nang cho điều hướng */}
      <span id="tinh-nang" className="sr-only scroll-mt-24" aria-hidden="true" />

      {/* Trang trí mây & giọt sương trong suốt ở rìa */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <SoftCloudDecor className="absolute -right-10 top-14 w-64 sm:w-80 opacity-85" />
        <SoftCloudDecor className="hidden lg:block absolute -left-16 bottom-12 w-56 opacity-65" />
        <span className="hero-dew-bubble absolute left-6 top-16 h-6 w-6 opacity-80" />
        <span className="hero-dew-bubble absolute right-[20%] top-6 h-10 w-10 sm:h-12 sm:w-12 opacity-65" />
        <span className="hero-dew-bubble absolute -left-4 top-[36%] h-14 w-14 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute -right-4 bottom-24 h-12 w-12 opacity-80" />
        <span className="hero-dew-bubble absolute left-8 bottom-8 h-8 w-8 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute right-10 bottom-10 h-10 w-10 opacity-85" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header căn giữa */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/80 px-4 py-1.5 text-[13px] font-semibold text-slate-800 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12)] backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-600 shadow-xs"
            />
            <span>Trải nghiệm học thực tế trên nền tảng</span>
          </div>

          <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-slate-900 md:text-4xl">
            Học tin học như chơi game,
            <br className="hidden sm:block" />{' '}
            <span className="relative inline-block text-[#16A34A]">
              tiến bộ thấy rõ từng ngày
              <svg
                viewBox="0 0 280 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#F59E0B]"
              >
                <path
                  d="M3 10.5C86 3.2 192 2.2 277 8.5"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-medium leading-[1.6] text-slate-700 sm:text-[16px]">
            Giao diện thực tế trên nền tảng: chặng học rõ ràng, bài giảng video ngắn và chấm điểm tự động.
          </p>
        </div>

        <div ref={containerRef} {...pauseHandlers}>
          {/* 2. Thanh 3 tab chuyển chế độ xem */}
          <div className="flex justify-center">
            <ExperienceTabs
              tabs={PLATFORM_PREVIEW_TABS}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
          </div>

          {/* 3. Khung Showcase 2 cột */}
          <div
            id="platform-preview-panel"
            role="tabpanel"
            className="dew-card mx-auto mt-8 grid max-w-6xl grid-cols-1 items-center gap-8 p-8 md:p-10 lg:grid-cols-12"
          >
            {/* Cột Trái */}
            <div key={current.id} className="roadmap-stage-enter lg:col-span-5">
              <div className="flex items-center gap-3">
                <DewIconBox size="md">
                  {current.id === 'path' ? (
                    <DewIcon icon="fluent-emoji:direct-hit" size={28} />
                  ) : current.id === 'video' ? (
                    <DewIcon
                      name="PlayCircle"
                      weight="duotone"
                      size={24}
                      color="var(--dew-primary-600)"
                    />
                  ) : (
                    <DewIcon icon="fluent-emoji:video-game" size={28} />
                  )}
                </DewIconBox>
                <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-[12.5px] font-bold text-emerald-800">
                  {current.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-[24px] font-extrabold leading-[1.25] tracking-tight text-slate-900 sm:text-[26px]">
                {current.title}
              </h3>

              <p className="mt-3 text-[14.5px] font-medium leading-[1.6] text-slate-700 sm:text-[15px]">
                {current.desc}
              </p>

              <ul className="mt-5 space-y-3">
                {current.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-[14px] font-medium leading-snug text-slate-800"
                  >
                    <DewIcon
                      name="CheckCircle"
                      weight="fill"
                      size={18}
                      className="text-emerald-500 shrink-0 mt-0.5"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col items-start gap-2.5">
                <a
                  href={lmsLink(lmsUrl, 'start', { track: `exp-${current.id}` })}
                  className="dew-btn-primary group inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-3 text-[14.5px] font-bold text-white whitespace-nowrap"
                >
                  <span>Trải nghiệm miễn phí ngay</span>
                  <DewIcon name="ArrowRight" weight="bold" size={16} />
                </a>

                <p className="text-[13px] font-medium text-slate-600">
                  {current.ctaNote}
                </p>
              </div>
            </div>

            {/* Cột Phải */}
            <div className="relative lg:col-span-7">
              <LmsMockupPreview
                tab={current}
                completed={Boolean(earnedTabs[current.id])}
                onEarnXp={() => handleEarnXp(current.id)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
