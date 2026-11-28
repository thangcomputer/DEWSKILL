'use client';

import { useEffect, useMemo, useState } from 'react';
import { Code2, Monitor, ShieldCheck, Table2 } from 'lucide-react';
import { DEWSKILL_EVENTS, triggerLeadNeed } from '@/lib/programsData';
import { K12_ROADMAP_GRADES, K12_ROADMAP_STAGES } from '@/lib/k12RoadmapData';
import { useAutoRotateTabs } from '@/lib/useAutoRotateTabs';
import StageTabs from './StageTabs';
import GradeCard from './GradeCard';

const SUMMARY_ICONS = {
  monitor: {
    Icon: Monitor,
    gradient: 'linear-gradient(145deg, #60A5FA 0%, #0EA5E9 60%, #0284C7 100%)',
    shadow: 'rgba(14, 165, 233, 0.34)',
  },
  excel: {
    Icon: Table2,
    gradient: 'linear-gradient(145deg, #4ADE80 0%, #10B981 60%, #059669 100%)',
    shadow: 'rgba(16, 185, 129, 0.34)',
  },
  code: {
    Icon: Code2,
    gradient: 'linear-gradient(145deg, #C084FC 0%, #8B5CF6 60%, #6D28D9 100%)',
    shadow: 'rgba(139, 92, 246, 0.34)',
  },
};

function SoftCloudDecor({ className = '' }) {
  return (
    <svg viewBox="0 0 260 110" fill="none" aria-hidden="true" className={className}>
      <path
        d="M36 92h188c19.9 0 36-14.6 36-32.5 0-16.4-13.5-30-31-32.2C221.4 11.4 203.8 0 183 0c-22.3 0-41.4 13.1-48.9 31.6-5.2-2.6-11.2-4.1-17.6-4.1-19.1 0-34.9 13.2-38 30.5-3.2-.9-6.6-1.4-10.1-1.4C49.4 56.6 36 69.8 36 86v6Z"
        fill="url(#k12CloudGrad)"
      />
      <defs>
        <linearGradient id="k12CloudGrad" x1="130" y1="0" x2="130" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F0F9FF" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Section "Lộ trình Tin học Lớp 1–12 chuẩn SGK Kết nối tri thức"
 * Phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function RoadmapSection({ lmsUrl }) {
  const [activeStage, setActiveStage] = useState('middle');
  const [focusedGradeId, setFocusedGradeId] = useState('');
  const stageIds = useMemo(() => K12_ROADMAP_STAGES.map((stage) => stage.id), []);

  const { containerRef, pauseHandlers } = useAutoRotateTabs({
    tabIds: stageIds,
    activeId: activeStage,
    onChange: setActiveStage,
    intervalMs: 5000,
  });

  useEffect(() => {
    let highlightTimer = null;
    const onSelectBand = (event) => {
      const nextBand = event?.detail?.band;
      const nextGradeId = event?.detail?.gradeId || '';
      if (nextBand && K12_ROADMAP_GRADES[nextBand]) {
        setActiveStage(nextBand);
      }
      if (nextGradeId) {
        setFocusedGradeId(nextGradeId);
        if (highlightTimer) clearTimeout(highlightTimer);
        highlightTimer = setTimeout(() => setFocusedGradeId(''), 2400);
      }
    };
    window.addEventListener(DEWSKILL_EVENTS.SELECT_K12_BAND, onSelectBand);
    return () => {
      window.removeEventListener(DEWSKILL_EVENTS.SELECT_K12_BAND, onSelectBand);
      if (highlightTimer) clearTimeout(highlightTimer);
    };
  }, []);

  const currentStage =
    K12_ROADMAP_STAGES.find((stage) => stage.id === activeStage) || K12_ROADMAP_STAGES[1];
  const grades = K12_ROADMAP_GRADES[activeStage] || K12_ROADMAP_GRADES.middle;
  const summaryMeta = SUMMARY_ICONS[currentStage.summaryIcon] || SUMMARY_ICONS.excel;
  const SummaryIcon = summaryMeta.Icon;

  return (
    <section
      id="lop-1-12"
      className="k12-dewdrop-section k12-sky-bg relative scroll-mt-20 overflow-hidden py-10 lg:py-14"
    >
      {/* Giữ anchor #lo-trinh cho nút Xem lộ trình học và drawer điều hướng */}
      <span id="lo-trinh" className="sr-only scroll-mt-24" aria-hidden="true" />

      {/* Trang trí mây & giọt sương trong suốt */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <SoftCloudDecor className="absolute -right-12 top-16 w-64 sm:w-80 opacity-85" />
        <SoftCloudDecor className="hidden lg:block absolute -left-16 bottom-12 w-60 opacity-65" />
        <span className="hero-dew-bubble absolute left-6 top-16 h-6 w-6 sm:h-8 sm:w-8 opacity-80" />
        <span className="hero-dew-bubble absolute -left-3 top-[38%] h-12 w-12 sm:h-14 sm:w-14 opacity-75" />
        <span className="hero-dew-bubble absolute right-[18%] top-6 h-10 w-10 opacity-65" />
        <span className="hero-dew-bubble hidden sm:block absolute right-6 bottom-20 h-10 w-10 opacity-85" />
        <span className="hero-dew-bubble absolute left-4 bottom-6 h-12 w-12 opacity-80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header căn giữa */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-emerald-50/85 px-4 py-1.5 text-[13px] font-semibold text-emerald-900 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12)] backdrop-blur-md">
            <ShieldCheck size={15} className="shrink-0 text-[#16A34A]" />
            <span>Chương trình Tin học Phổ thông theo GDPT 2018</span>
          </div>

          <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-slate-900 md:text-4xl">
            Lộ trình Tin học Lớp 1–12 chuẩn{' '}
            <span className="relative inline-block text-[#16A34A]">
              SGK Kết nối tri thức
              <svg
                viewBox="0 0 260 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#F59E0B]"
              >
                <path
                  d="M3 10.5C78 3.2 178 2.2 257 8.5"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-4 text-[15px] font-medium leading-[1.6] text-slate-700 sm:text-[16px]">
            Bám sát chương trình GDPT 2018 và bộ sách Kết nối tri thức với cuộc sống (Lớp 1–12).
          </p>
        </div>

        <div ref={containerRef} {...pauseHandlers}>
          {/* 2. Thanh chuyển cấp (Segmented Pill Bar) */}
          <div className="mt-7 flex justify-center">
            <StageTabs
              stages={K12_ROADMAP_STAGES}
              activeStage={activeStage}
              onChange={setActiveStage}
            />
          </div>

          {/* 3. Dải tóm tắt cấp học */}
          <div
            key={`summary-${activeStage}`}
            className="roadmap-stage-enter mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-between gap-3 rounded-3xl sm:rounded-full border border-white/95 bg-white/85 px-5 py-3 backdrop-blur-md shadow-[0_10px_26px_-10px_rgba(15,23,42,0.1),inset_0_1px_0_rgba(255,255,255,0.95)] sm:px-6"
          >
            <div className="flex items-center gap-3 text-[13.5px] sm:text-[14.5px] font-semibold text-slate-800">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/70 text-white"
                style={{
                  background: summaryMeta.gradient,
                  boxShadow: `0 6px 14px -4px ${summaryMeta.shadow}, inset 0 1px 2px rgba(255, 255, 255, 0.65)`,
                }}
              >
                <SummaryIcon size={16} strokeWidth={2.2} />
              </span>
              <span>{currentStage.summary}</span>
            </div>

            <span className="rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-[12px] sm:text-[12.5px] font-semibold text-emerald-800 whitespace-nowrap">
              {currentStage.subBadge}
            </span>
          </div>

          {/* 4. Lưới 4 thẻ lớp học */}
          <div
            id="k12-stage-panel"
            role="tabpanel"
            key={activeStage}
            className="roadmap-stage-enter mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {grades.map((item) => (
              <GradeCard
                key={item.id}
                item={item}
                lmsUrl={lmsUrl}
                isFocused={focusedGradeId === item.id}
                onSelectLead={(gradeItem) =>
                  triggerLeadNeed(
                    gradeItem.leadNeed,
                    `Tư vấn lộ trình Tin học ${gradeItem.grade}`,
                  )
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
