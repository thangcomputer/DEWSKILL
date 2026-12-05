'use client';

import { useEffect, useMemo, useState } from 'react';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { DEWSKILL_EVENTS, LEAD_NEEDS, triggerLeadNeed } from '@/lib/programsData';
import { MOS_ZONE_STAGES, MOS_ZONE_SUBJECTS } from '@/lib/mosZoneData';
import { useAutoRotateTabs } from '@/lib/useAutoRotateTabs';
import MosSubjectTabs from './MosSubjectTabs';
import MosStageCard from './MosStageCard';

/**
 * Section "Chuyên khu MOS – Học MOS, Luyện thi và Thi MOS"
 * Phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function MosZoneSection({ lmsUrl }) {
  const [activeSubject, setActiveSubject] = useState('excel');
  const subjectIds = useMemo(() => MOS_ZONE_SUBJECTS.map((sub) => sub.id), []);

  const { containerRef, pauseHandlers } = useAutoRotateTabs({
    tabIds: subjectIds,
    activeId: activeSubject,
    onChange: setActiveSubject,
    intervalMs: 5000,
  });

  useEffect(() => {
    const onSelectSubject = (event) => {
      const next = event?.detail?.subject;
      if (next && MOS_ZONE_SUBJECTS.some((s) => s.id === next)) {
        setActiveSubject(next);
      }
    };
    window.addEventListener(DEWSKILL_EVENTS.SELECT_MOS_SUBJECT, onSelectSubject);
    return () => window.removeEventListener(DEWSKILL_EVENTS.SELECT_MOS_SUBJECT, onSelectSubject);
  }, []);

  const currentSubject =
    MOS_ZONE_SUBJECTS.find((s) => s.id === activeSubject) || MOS_ZONE_SUBJECTS[1];

  return (
    <section
      id="mos"
      className="mos-dewdrop-section mos-sky-bg relative scroll-mt-20 overflow-hidden py-10 lg:py-14"
    >
      {/* Trang trí giọt sương trong suốt ở rìa */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="hero-dew-bubble absolute left-[35%] top-6 h-4 w-4 opacity-75" />
        <span className="hero-dew-bubble absolute right-[22%] top-6 h-10 w-10 sm:h-12 sm:w-12 opacity-65" />
        <span className="hero-dew-bubble absolute -left-3 top-[28%] h-10 w-10 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute -right-4 top-[18%] h-14 w-14 opacity-80" />
        <span className="hero-dew-bubble absolute left-[10%] bottom-10 h-6 w-6 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute right-8 bottom-12 h-8 w-8 opacity-85" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header 2 bên */}
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-emerald-50/85 px-4 py-1.5 text-[13px] font-semibold text-emerald-900 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12)] backdrop-blur-md">
              <DewIcon name="Certificate" weight="duotone" size={18} color="var(--dew-primary-600)" />
              <span>Chứng chỉ Microsoft Office Specialist</span>
            </div>

            <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-slate-900 md:text-4xl">
              Chuyên khu MOS –{' '}
              <span className="text-[#16A34A]">Học MOS, Luyện thi và Thi MOS</span>
            </h2>

            <p className="mt-3 text-[15px] font-medium leading-[1.6] text-slate-700 sm:text-[16px]">
              Tách rõ 3 giai đoạn từ mất gốc đến thi đậu chứng chỉ Quốc tế Microsoft (2019 / Microsoft 365).
            </p>
          </div>

          <span
            className="inline-flex items-center gap-2 self-start rounded-full border border-amber-300/85 px-4 py-2 text-[13px] font-bold text-amber-950 backdrop-blur-md whitespace-nowrap lg:self-auto"
            style={{
              background: 'linear-gradient(180deg, rgba(254, 249, 195, 0.92) 0%, rgba(253, 230, 138, 0.72) 100%)',
              boxShadow: '0 10px 22px -8px rgba(217, 119, 6, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.9)',
            }}
          >
            <DewIcon name="SealCheck" weight="duotone" size={18} color="#D97706" />
            <span>Chuẩn đầu ra Certiport / IIG</span>
          </span>
        </div>

        <div ref={containerRef} {...pauseHandlers}>
          {/* 2. Thanh lọc môn & thông số */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <MosSubjectTabs
              subjects={MOS_ZONE_SUBJECTS}
              activeSubject={activeSubject}
              onChange={setActiveSubject}
            />

            <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-semibold text-slate-800">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/85 px-3.5 py-2 backdrop-blur-md shadow-xs tabular-nums">
                <DewIcon name="Exam" weight="duotone" size={16} color="#EA580C" />
                <span>{currentSubject.examFormat}</span>
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-3.5 py-2 backdrop-blur-md shadow-xs tabular-nums">
                <DewIcon name="Clock" weight="duotone" size={16} color="var(--dew-primary-600)" />
                <span>Ôn dự kiến: {currentSubject.studyTime}</span>
              </span>
            </div>
          </div>

          {/* 3. Dải mô tả môn đang chọn */}
          <div
            id="mos-subject-panel"
            role="tabpanel"
            key={activeSubject}
            className="roadmap-stage-enter mt-5 flex flex-col gap-3 rounded-2xl border border-emerald-200/80 bg-white/85 px-5 py-3 backdrop-blur-md shadow-[0_10px_26px_-10px_rgba(15,23,42,0.1),inset_0_1px_0_rgba(255,255,255,0.95)] sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-[13.5px] font-medium leading-[1.55] text-slate-700 sm:text-[14.5px]">
              <strong className="font-bold text-slate-900">
                {currentSubject.label} ({currentSubject.version}):
              </strong>{' '}
              {currentSubject.focus}
            </p>

            <button
              type="button"
              onClick={() =>
                triggerLeadNeed(LEAD_NEEDS[2], `Tư vấn lộ trình ${currentSubject.label}`)
              }
              className="dew-btn-white inline-flex shrink-0 items-center justify-center px-4 py-2 text-[13px] font-semibold text-slate-800 whitespace-nowrap cursor-pointer"
            >
              Tư vấn {currentSubject.label}
            </button>
          </div>

          {/* 4. Lưới 3 thẻ giai đoạn */}
          <div
            key={`mos-cards-${activeSubject}`}
            className="roadmap-stage-enter mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {MOS_ZONE_STAGES.map((stage) => (
              <MosStageCard
                key={stage.id}
                stage={stage}
                activeSubject={activeSubject}
                lmsUrl={lmsUrl}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
