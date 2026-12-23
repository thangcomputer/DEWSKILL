'use client';

import { useState } from 'react';
import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { INSTRUCTOR_TEAM } from '@/lib/pricingAndFaqData';
import { DEWSKILL_CONTACT_INFO } from '@/lib/footerAndConsultData';
import { triggerLeadNeed } from '@/lib/programsData';

const WHY_POINTS = [
  'Phương pháp giảng dạy hiện đại, dễ hiểu',
  'Gia sư kinh nghiệm, nhiệt tình kèm 1-1',
  'Học linh hoạt Google Meet & lộ trình LMS',
  'Hỗ trợ giải đáp đến khi thành thạo',
];

const FILTERS = [
  { id: 'all', label: 'Tất cả (4)' },
  { id: 'worker', label: 'Tin học Văn phòng' },
  { id: 'mos', label: 'MOS / IC3' },
  { id: 'k12', label: 'Lớp 1–12' },
];

export default function InstructorTrustSection({ site, compact = false, team }) {
  const [filter, setFilter] = useState('all');
  const [showRoster, setShowRoster] = useState(!compact);
  const phoneDisplay = site?.hotline || DEWSKILL_CONTACT_INFO.hotline;

  const instructorTeam = Array.isArray(team) && team.length > 0 ? team : INSTRUCTOR_TEAM;
  const visibleTeachers =
    filter === 'all'
      ? instructorTeam
      : instructorTeam.filter((t) => t.category === filter);

  return (
    <section
      id="giang-vien"
      data-scroll-motion
      className="edu-section-mint relative scroll-mt-20 py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Signature 50/50 Split Row matching reference image */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Vì sao chọn GiaSuTinHoc24h? */}
          <div className="edu-card-pro reveal-left flex flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-sm">
                <DewIcon name="Star" weight="fill" size={20} className="text-white" />
              </span>
              <h2 className="font-display text-[22px] font-extrabold leading-tight text-[#991B1B] sm:text-[26px]">
                Vì sao chọn GiaSuTinHoc24h?
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <ul className="space-y-3">
                  {WHY_POINTS.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[14px] font-semibold leading-snug text-slate-700"
                    >
                      <DewIcon name="CheckCircle" weight="fill" size={18} className="mt-0.5 shrink-0 text-[#DC2626]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {compact ? (
                  <Link
                    href="/gioi-thieu"
                    className="edu-btn-bright mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-2.5 text-[14px]"
                  >
                    <span>Tìm hiểu thêm</span>
                    <DewIcon name="ArrowRight" weight="bold" size={14} />
                  </Link>
                ) : (
                  <Link
                    href="/lien-he"
                    className="edu-btn-bright mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-2.5 text-[14px]"
                  >
                    <span>Đặt lịch học thử 1-1</span>
                    <DewIcon name="ArrowRight" weight="bold" size={14} />
                  </Link>
                )}
              </div>

              <div className="relative sm:col-span-5">
                <div className="edu-photo-frame overflow-hidden rounded-2xl border border-emerald-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/showcase/why-choose-laptop.png"
                    alt="Học tin học dễ dàng hơn cùng GiaSuTinHoc24h"
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <span className="absolute bottom-2 right-2 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-[#991B1B] shadow-sm">
                  Học tin học dễ dàng hơn!
                </span>
              </div>
            </div>
          </div>

          {/* Right Card: Đội ngũ gia sư chuyên nghiệp (Group Green Polo Photo) */}
          <div className="edu-card-pro reveal-right flex flex-col overflow-hidden rounded-[24px] p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-sm">
                <DewIcon name="UsersThree" weight="fill" size={20} className="text-white" />
              </span>
              <h2 className="font-display text-[22px] font-extrabold leading-tight text-[#991B1B] sm:text-[26px]">
                Đội ngũ gia sư chuyên nghiệp
              </h2>
            </div>

            <div className="edu-photo-frame mt-4 flex-1 overflow-hidden rounded-2xl border border-emerald-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/showcase/team-group-green.png"
                alt="Đội ngũ gia sư tin học chuyên nghiệp đồng phục xanh GiaSuTinHoc24h"
                width={1024}
                height={576}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-full bg-[#FEE2E2] px-4 py-2 text-[13px] font-bold text-[#991B1B]">
              <span>Tận tâm · Chuyên nghiệp · Đồng hành lâu dài</span>
              {compact ? (
                <Link
                  href="/gioi-thieu#doi-ngu"
                  className="inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#B91C1C] hover:underline whitespace-nowrap"
                >
                  <span>Xem đội ngũ gia sư</span>
                  <DewIcon name="ArrowRight" weight="bold" size={13} />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowRoster((v) => !v)}
                  className="inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#B91C1C] hover:underline cursor-pointer"
                >
                  <span>{showRoster ? 'Ẩn danh sách' : 'Xem 4 thầy/cô'}</span>
                  <DewIcon name="CaretDown" weight="bold" size={14} className={showRoster ? 'rotate-180 transition' : 'transition'} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filterable Individual 4-Instructor Roster */}
        {!compact && showRoster ? (
          <div id="doi-ngu" className="mt-10 scroll-mt-24 rounded-[24px] border border-emerald-200/75 bg-white p-5 sm:p-7 shadow-xs">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-[19px] font-extrabold text-[#991B1B] sm:text-[21px]">
                  Chọn giảng viên kèm 1-1 Google Meet theo chuyên môn
                </h3>
                <p className="mt-0.5 text-[13.5px] font-medium text-slate-600">
                  Mỗi học viên được phân công đúng thầy/cô và sắp lịch học theo khung giờ rảnh.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Lọc giảng viên theo chuyên môn"
                className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-emerald-200 bg-[#FEF2F2] p-1"
              >
                {FILTERS.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(f.id)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#B91C1C] text-white'
                          : 'text-slate-700 hover:bg-white hover:text-[#991B1B]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                visibleTeachers.length <= 2 ? 'lg:grid-cols-2 max-w-3xl' : 'lg:grid-cols-4'
              }`}
            >
              {visibleTeachers.map((teacher) => (
                <article
                  key={teacher.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#DC2626]"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#FEF2F2]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={teacher.image}
                      alt={teacher.imageAlt}
                      width={480}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      className={`absolute left-2.5 top-2.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-xs backdrop-blur-sm ${teacher.badgeClass}`}
                    >
                      {teacher.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-display text-[17px] font-extrabold text-[#374151]">
                        {teacher.name}
                      </h4>
                      <DewIcon name="SealCheck" weight="fill" size={16} className="shrink-0 text-[#DC2626]" />
                    </div>
                    <p className="mt-0.5 text-[12px] font-bold leading-snug text-[#B91C1C]">
                      {teacher.role}
                    </p>

                    <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
                      {teacher.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-1.5 text-[12px] font-medium leading-snug text-slate-600"
                        >
                          <DewIcon name="CheckCircle" weight="fill" size={14} className="mt-0.5 shrink-0 text-[#DC2626]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => triggerLeadNeed(teacher.leadNeed, teacher.leadNote)}
                      className="mt-auto inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full bg-[#FEE2E2] px-3 py-2 text-[12.5px] font-bold text-[#991B1B] transition hover:bg-[#DC2626] hover:text-white whitespace-nowrap cursor-pointer"
                      style={{ marginTop: '1rem' }}
                    >
                      <span>Đặt lịch học 1-1</span>
                      <DewIcon name="ArrowRight" weight="bold" size={13} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-emerald-100 bg-[#FEF2F2] p-4 sm:flex-row">
              <div className="w-full overflow-hidden rounded-xl sm:w-44 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/instructors/meet-1on1-studio.png"
                  alt="Học Online 1 kèm 1 qua Google Meet cùng giảng viên"
                  width={320}
                  height={200}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <p className="font-display text-[15.5px] font-extrabold text-[#991B1B]">
                  Chưa biết chọn giảng viên nào phù hợp?
                </p>
                <p className="mt-0.5 text-[13px] font-medium text-slate-600">
                  Để lại SĐT &amp; khung giờ rảnh, trung tâm sẽ ghép đúng thầy/cô kèm 1-1 Google Meet cho bạn.
                </p>
              </div>
              <a
                href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                className="edu-btn-forest inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-[13.5px]"
              >
                <DewIcon name="PhoneCall" weight="fill" size={15} />
                <span className="tabular-nums">{phoneDisplay}</span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
