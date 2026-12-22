'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';
import { DEWSKILL_EVENTS, triggerLeadNeed } from '@/lib/programsData';
import { MOS_ZONE_STAGES, MOS_ZONE_SUBJECTS } from '@/lib/mosZoneData';
import { K12_ROADMAP_GRADES, K12_ROADMAP_STAGES } from '@/lib/k12RoadmapData';
import { CERTIFICATIONS_DATA } from '@/lib/certificationsData';
import { CONSULT_NEEDS } from '@/lib/footerAndConsultData';
import MosSubjectTabs from './MosSubjectTabs';
import MosStageCard from './MosStageCard';
import StageTabs from './StageTabs';
import GradeCard from './GradeCard';
import CertCard from './CertCard';

const PROGRAM_TABS = [
  { id: 'worker', label: 'Người đi làm', icon: 'Briefcase' },
  { id: 'mos', label: 'Luyện thi MOS', icon: 'Certificate' },
  { id: 'k12', label: 'Học sinh Lớp 1–12', icon: 'GraduationCap' },
  { id: 'cert', label: 'Chứng chỉ & THPT', icon: 'Exam' },
];

const WORKER_MODULES = [
  {
    title: 'Excel Báo cáo & Kế toán',
    desc: 'Hàm IF, SUMIFS, COUNTIFS, VLOOKUP / XLOOKUP, Table, PivotTable và tổng hợp báo cáo tự động.',
    icon: 'Exam',
  },
  {
    title: 'Word Chuẩn Nghị định 30',
    desc: 'Căn lề, mục lục tự động, định dạng hợp đồng, công văn hành chính và trộn thư Mail Merge hàng loạt.',
    icon: 'BookOpen',
  },
  {
    title: 'PowerPoint Thuyết trình',
    desc: 'Slide Master, biểu đồ rõ nét, bố cục gọn gàng giúp trình bày số liệu thuyết phục lãnh đạo.',
    icon: 'Desktop',
  },
  {
    title: 'Kèm 1-1 trên file việc thật',
    desc: 'Giảng viên kèm trực tiếp qua Google Meet ca tối / cuối tuần ngay trên bảng lương và báo cáo của bạn.',
    icon: 'CalendarBlank',
  },
];

export default function UnifiedProgramsSection({ lmsUrl, initialTab = 'worker' }) {
  const validInitial = PROGRAM_TABS.some((t) => t.id === initialTab) ? initialTab : 'worker';
  const [activeTab, setActiveTab] = useState(validInitial);
  const [mosSubject, setMosSubject] = useState('excel');
  const [k12Stage, setK12Stage] = useState('middle');
  const [focusedGradeId, setFocusedGradeId] = useState('');

  useEffect(() => {
    const onTab = (event) => {
      const next = event?.detail?.tab;
      if (next && PROGRAM_TABS.some((t) => t.id === next)) {
        setActiveTab(next);
      }
    };
    const onK12 = (event) => {
      setActiveTab('k12');
      const band = event?.detail?.band;
      if (band && K12_ROADMAP_GRADES[band]) setK12Stage(band);
      if (event?.detail?.gradeId) {
        setFocusedGradeId(event.detail.gradeId);
        setTimeout(() => setFocusedGradeId(''), 2400);
      }
    };
    const onMos = (event) => {
      setActiveTab('mos');
      const sub = event?.detail?.subject;
      if (sub && MOS_ZONE_SUBJECTS.some((s) => s.id === sub)) setMosSubject(sub);
    };

    window.addEventListener(DEWSKILL_EVENTS.SELECT_PROGRAM_TAB, onTab);
    window.addEventListener(DEWSKILL_EVENTS.SELECT_K12_BAND, onK12);
    window.addEventListener(DEWSKILL_EVENTS.SELECT_MOS_SUBJECT, onMos);
    return () => {
      window.removeEventListener(DEWSKILL_EVENTS.SELECT_PROGRAM_TAB, onTab);
      window.removeEventListener(DEWSKILL_EVENTS.SELECT_K12_BAND, onK12);
      window.removeEventListener(DEWSKILL_EVENTS.SELECT_MOS_SUBJECT, onMos);
    };
  }, []);

  const currentMos = MOS_ZONE_SUBJECTS.find((s) => s.id === mosSubject) || MOS_ZONE_SUBJECTS[1];
  const currentK12Grades = K12_ROADMAP_GRADES[k12Stage] || K12_ROADMAP_GRADES.middle;

  return (
    <section
      id="chuong-trinh"
      className="warm-section-white relative scroll-mt-20 py-16 lg:py-20"
    >
      {/* Anchor compatibility for footer / legacy deep links */}
      <span id="lo-trinh" className="sr-only scroll-mt-24" aria-hidden="true" />
      <span id="lop-1-12" className="sr-only scroll-mt-24" aria-hidden="true" />
      <span id="mos" className="sr-only scroll-mt-24" aria-hidden="true" />
      <span id="hoc-sinh-sinh-vien" className="sr-only scroll-mt-24" aria-hidden="true" />
      <span id="nguoi-di-lam" className="sr-only scroll-mt-24" aria-hidden="true" />
      <span id="thi-chung-chi" className="sr-only scroll-mt-24" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[12.5px] font-bold text-emerald-800">
            <DewIcon name="BookOpen" weight="duotone" size={15} color="var(--dew-primary-600)" />
            <span>Chương trình đào tạo theo mục tiêu</span>
          </span>

          <h2 className="mt-4 font-display heading-balance text-[28px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#374151] sm:text-4xl">
            Chọn đúng lộ trình cho{' '}
            <span className="text-[#dc2626]">công việc &amp; học tập</span>
          </h2>

          <p className="mt-3 text-[15px] font-medium leading-[1.6] text-stone-600 sm:text-[16px]">
            Gọn gàng trong 1 khung duy nhất — chọn đúng nhóm đối tượng của bạn để xem chi tiết nội dung học.
          </p>
        </div>

        {/* 4 Unified Program Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Chọn chương trình học"
            className="inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-stone-200 bg-[#FAFAF9] p-1.5"
          >
            {PROGRAM_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-bold transition whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#dc2626] text-white shadow-sm'
                      : 'text-stone-700 hover:bg-white hover:text-stone-950'
                  }`}
                >
                  <DewIcon
                    name={tab.icon}
                    weight="duotone"
                    size={17}
                    color={isSelected ? '#FFFFFF' : '#dc2626'}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Panel */}
        <div className="mt-8 rounded-[28px] border border-stone-200 bg-[#FAFAF9] p-5 sm:p-8">
          {activeTab === 'worker' ? (
            <div className="roadmap-stage-enter">
              <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <h3 className="font-display text-[22px] font-extrabold text-[#374151] sm:text-[26px]">
                    Tin học Văn phòng thực chiến cho Người đi làm
                  </h3>
                  <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-stone-600">
                    Thiết kế riêng cho Kế toán, Nhân sự, Hành chính và Kinh doanh — học xong áp dụng ngay vào báo cáo và văn bản hằng ngày.
                  </p>
                </div>
                <Link
                  href="/nguoi-di-lam"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold text-[#dc2626] hover:text-[#b91c1c] whitespace-nowrap"
                >
                  <span>Xem trang chi tiết Người đi làm</span>
                  <DewIcon name="ArrowRight" weight="bold" size={14} />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {WORKER_MODULES.map((mod) => (
                  <div
                    key={mod.title}
                    className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#dc2626]">
                      <DewIcon name={mod.icon} weight="duotone" size={20} color="var(--dew-primary-600)" />
                    </div>
                    <h4 className="mt-3.5 font-display text-[15.5px] font-extrabold text-[#374151]">
                      {mod.title}
                    </h4>
                    <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-stone-600">
                      {mod.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => triggerLeadNeed(CONSULT_NEEDS[3], 'Đăng ký Kèm 1-1 Tin học Văn phòng')}
                  className="dew-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-3 text-[14px] font-bold text-white whitespace-nowrap cursor-pointer"
                >
                  <span>Đặt lịch Kèm 1-1 Tin học Văn phòng</span>
                  <DewIcon name="ArrowRight" weight="bold" size={16} />
                </button>
                <a
                  href={lmsLink(lmsUrl, 'start', { track: 'office-worker' })}
                  className="dew-btn-white inline-flex min-h-[46px] items-center justify-center px-5 py-3 text-[14px] font-semibold text-stone-800 whitespace-nowrap"
                >
                  Vào học thử trên LMS
                </a>
              </div>
            </div>
          ) : null}

          {activeTab === 'mos' ? (
            <div className="roadmap-stage-enter mos-dewdrop-section">
              <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-5 lg:flex-row lg:items-center">
                <MosSubjectTabs
                  subjects={MOS_ZONE_SUBJECTS}
                  activeSubject={mosSubject}
                  onChange={setMosSubject}
                />
                <Link
                  href="/luyen-thi-mos"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold text-[#dc2626] hover:text-[#b91c1c] whitespace-nowrap"
                >
                  <span>Xem trang chuyên sâu MOS</span>
                  <DewIcon name="ArrowRight" weight="bold" size={14} />
                </Link>
              </div>

              <p className="mt-4 text-[14px] font-medium text-stone-700">
                <strong className="font-bold text-[#374151]">
                  {currentMos.label} ({currentMos.version}):
                </strong>{' '}
                {currentMos.focus} · Ôn dự kiến: <strong>{currentMos.studyTime}</strong>
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
                {MOS_ZONE_STAGES.map((stage) => (
                  <MosStageCard
                    key={stage.id}
                    stage={stage}
                    activeSubject={mosSubject}
                    lmsUrl={lmsUrl}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {activeTab === 'k12' ? (
            <div className="roadmap-stage-enter k12-dewdrop-section">
              <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-5 lg:flex-row lg:items-center">
                <StageTabs
                  stages={K12_ROADMAP_STAGES}
                  activeStage={k12Stage}
                  onChange={setK12Stage}
                />
                <Link
                  href="/tin-hoc-lop-1-12"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold text-[#dc2626] hover:text-[#b91c1c] whitespace-nowrap"
                >
                  <span>Xem trang Tin học Lớp 1–12</span>
                  <DewIcon name="ArrowRight" weight="bold" size={14} />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {currentK12Grades.map((item) => (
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
          ) : null}

          {activeTab === 'cert' ? (
            <div className="roadmap-stage-enter cert-dewdrop-section">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <CertCard
                    key={cert.id}
                    cert={cert}
                    lmsUrl={lmsUrl}
                    onRequestConsult={(_id, item) =>
                      triggerLeadNeed(item.leadNeed, `Tư vấn ôn & thi ${item.title}`)
                    }
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
