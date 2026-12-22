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
      className="warm-section-ivory relative scroll-mt-20 py-10 lg:py-12"
    >
      {/* Giữ anchor #tinh-nang cho điều hướng */}
      <span id="tinh-nang" className="sr-only scroll-mt-24" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header căn giữa */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-[12.5px] font-bold text-stone-800 shadow-xs">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#dc2626]"
            />
            <span>Trải nghiệm hệ thống học LMS song song</span>
          </div>

          <h2 className="mt-4 font-display heading-balance text-[28px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#374151] sm:text-4xl">
            Dùng thử bài giảng tương tác,{' '}
            <span className="text-[#dc2626]">chấm điểm ngay tại chỗ</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-[15px] font-medium leading-[1.6] text-stone-600 sm:text-[16px]">
            Bấm trả lời thử câu hỏi dừng video hoặc sửa công thức Excel ngay bên dưới — không cần đăng nhập.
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

          {/* 3. Khung Showcase 2 cá»™t */}
          <div
            id="platform-preview-panel"
            role="tabpanel"
            className="mx-auto mt-8 grid max-w-6xl grid-cols-1 items-center gap-8 rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_18px_44px_-20px_rgba(17,24,39,0.1)] md:p-10 lg:grid-cols-12"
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

              <h3 className="mt-4 font-display text-[24px] font-extrabold leading-[1.25] tracking-tight text-[#374151] sm:text-[26px]">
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
