'use client';

import { DewIcon } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';
import { triggerLeadNeed } from '@/lib/programsData';
import { CERTIFICATIONS_DATA } from '@/lib/certificationsData';
import CertCard from './CertCard';

/**
 * Section "Thi chứng chỉ Quốc tế & Trong nước"
 * theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function CertPrepSection({
  lmsUrl,
  onEnterExamRoom,
  onStartPractice,
  onRequestConsult,
}) {
  const handleConsult = (certId, cert) => {
    if (onRequestConsult) {
      onRequestConsult(certId, cert);
      return;
    }
    triggerLeadNeed(cert.leadNeed, `Tư vấn ôn & thi ${cert.title}`);
  };

  return (
    <section
      id="thi-chung-chi"
      className="cert-dewdrop-section cert-sky-bg relative scroll-mt-20 overflow-hidden py-10 lg:py-14"
    >
      {/* Trang trí giọt sương trong suốt ở rìa */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="hero-dew-bubble absolute left-[32%] top-6 h-4 w-4 opacity-75" />
        <span className="hero-dew-bubble absolute right-[18%] top-6 h-10 w-10 sm:h-12 sm:w-12 opacity-65" />
        <span className="hero-dew-bubble absolute -left-4 top-[26%] h-12 w-12 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute -right-4 top-[18%] h-14 w-14 opacity-80" />
        <span className="hero-dew-bubble absolute left-6 bottom-8 h-6 w-6 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute right-8 bottom-8 h-8 w-8 opacity-85" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header 2 bên */}
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-emerald-50/85 px-4 py-1.5 text-[13px] font-semibold text-emerald-900 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12)] backdrop-blur-md">
              <DewIcon name="Exam" weight="duotone" size={18} color="var(--dew-primary-600)" />
              <span>Trung tâm luyện thi &amp; Mô phỏng</span>
            </div>

            <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-slate-900 md:text-4xl">
              Thi chứng chỉ{' '}
              <span className="text-[#16A34A]">Quốc tế &amp; Trong nước</span>
            </h2>

            <p className="mt-3 text-[15px] font-medium leading-[1.6] text-slate-700 sm:text-[16px]">
              Phòng thi thử trực tuyến bấm giờ chuẩn cấu trúc đề thật, chấm điểm tự động và chỉ rõ kỹ năng cần ôn tập.
            </p>
          </div>

          {onEnterExamRoom ? (
            <button
              type="button"
              onClick={onEnterExamRoom}
              className="dew-btn-white inline-flex shrink-0 items-center justify-center gap-2 self-start px-5 py-3 text-[14px] font-bold text-slate-800 whitespace-nowrap lg:self-auto cursor-pointer"
            >
              <span>Vào phòng thi thử miễn phí</span>
            </button>
          ) : (
            <a
              href={lmsLink(lmsUrl, 'start', { track: 'cert-prep-hub' })}
              className="dew-btn-white inline-flex shrink-0 items-center justify-center gap-2 self-start px-5 py-3 text-[14px] font-bold text-slate-800 whitespace-nowrap lg:self-auto"
            >
              <span>Vào phòng thi thử miễn phí</span>
            </a>
          )}
        </div>

        {/* 2. Lưới 4 thẻ chứng chỉ */}
        <div className="mx-auto mt-9 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS_DATA.map((cert) => (
            <CertCard
              key={cert.id}
              cert={cert}
              lmsUrl={lmsUrl}
              onStartPractice={onStartPractice}
              onRequestConsult={handleConsult}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
