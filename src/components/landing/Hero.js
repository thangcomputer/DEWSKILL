'use client';

import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';

const HERO_POINTS = [
  'Gia sư 1 kèm 1, tận tâm',
  'Lộ trình tự học cá nhân hóa',
  'Lịch học Google Meet linh hoạt',
  'Hỗ trợ đến khi thành thạo',
];

const TRUST_ITEMS = [
  { value: '1 kèm 1', label: 'Kèm trực tiếp', icon: 'UsersThree' },
  { value: 'LMS', label: 'Luyện tập tại nhà', icon: 'Desktop' },
  { value: 'Meet', label: 'Học linh hoạt', icon: 'VideoCamera' },
];

export default function Hero({ site }) {
  const brandTitle = site?.brandName || 'GiaSuTinHoc24h';
  const heroTitle = site?.heroTitle || 'Học tin học đúng lộ trình, tiến bộ mỗi buổi học';
  const heroSubtitle = site?.heroSubtitle || 'Từ tiểu học đến người đi làm, từ cơ bản đến nâng cao';
  const heroBadge = site?.heroBadge || `${brandTitle} · Online 1 kèm 1 & LMS`;
  const primaryCta = 'Học thử miễn phí';
  const secondaryCta = 'Khám phá khóa học';
  const heroImage = site?.heroMascotImage || '/showcase/hero-tutor-student.png';

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#FEF2F2] via-[#FFFFFF] to-[#fff1f2]"
    >
      {/* Organic curved red swoosh ribbons */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[54px] w-full sm:h-[74px]"
      >
        <path
          d="M0 78 C240 128, 520 18, 860 66 C1120 102, 1300 58, 1440 24 L1440 120 L0 120 Z"
          fill="#DC2626"
          fillOpacity="0.2"
        />
        <path
          d="M0 96 C280 132, 620 42, 980 86 C1210 112, 1340 84, 1440 58 L1440 120 L0 120 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Bold right-side emerald arc behind tutor photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-24 -top-16 h-[560px] w-[560px] rounded-full bg-gradient-to-br from-[#DC2626]/18 via-[#B91C1C]/12 to-transparent"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Signature Green Education Headline & 2x2 Bullets */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-4 py-1.5 text-[13px] font-bold text-white shadow-sm">
              <DewIcon name="GraduationCap" weight="fill" size={16} className="text-white" />
              <span>{heroBadge}</span>
            </span>

            <h1 className="mt-4 max-w-[620px] font-display text-[34px] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#991B1B] sm:text-[44px] xl:text-[50px] heading-balance">
              {heroTitle}
            </h1>

            <p className="mt-3.5 text-[16px] font-bold leading-[1.55] text-slate-800 sm:text-[17.5px]">
              {heroSubtitle}
            </p>

            {/* 2x2 Green Checkmark Highlights */}
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
              {HERO_POINTS.map((pt) => (
                <li
                  key={pt}
                  className="flex items-center gap-2 text-[14px] font-semibold text-slate-700"
                >
                  <DewIcon name="CheckCircle" weight="fill" size={18} className="shrink-0 text-[#DC2626]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* 2 Signature CTA Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={lmsLink(site?.lmsUrl, 'start', { track: 'hero-trial' })}
                className="edu-btn-fire inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-[14.5px]"
              >
                <DewIcon name="GraduationCap" weight="fill" size={18} />
                <span>{primaryCta}</span>
                <DewIcon name="ArrowRight" weight="bold" size={15} />
              </Link>

              <Link
                href="/khoa-hoc"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#B91C1C] bg-white px-6 py-3 text-[14.5px] font-bold text-[#991B1B] shadow-xs transition hover:bg-[#FEF2F2] whitespace-nowrap"
              >
                <DewIcon name="BookOpen" weight="duotone" size={18} color="#B91C1C" />
                <span>{secondaryCta}</span>
              </Link>
            </div>

            <div className="mt-7 grid max-w-[520px] grid-cols-3 overflow-hidden rounded-2xl border border-emerald-100 bg-white/80 shadow-[0_10px_30px_-18px_rgba(153,27,27,0.35)] backdrop-blur-sm">
              {TRUST_ITEMS.map((item) => (
                <div
                  key={item.value}
                  className="flex min-h-[72px] items-center gap-2.5 border-r border-emerald-100 px-3 last:border-r-0 sm:px-4"
                >
                  <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEE2E2] text-[#B91C1C] sm:flex">
                    <DewIcon name={item.icon} weight="duotone" size={16} color="#B91C1C" />
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-[13px] font-extrabold text-[#991B1B] sm:text-[14px]">{item.value}</strong>
                    <span className="mt-0.5 block text-[10.5px] font-semibold leading-tight text-slate-500 sm:text-[11.5px]">{item.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Bright Real-Feel Tutor & Student Photo + Floating Tagline */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[580px]">
              {/* Soft tilted organic green backing shape */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 top-4 left-6 rounded-[36px] bg-gradient-to-br from-[#DC2626] to-[#991B1B] opacity-90 -rotate-1"
              />

              <div className="relative overflow-hidden rounded-[32px] border-4 border-white bg-white shadow-[0_24px_56px_-18px_rgba(153,27,27,0.34)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroImage}
                  alt="Gia sư kèm 1-1 cùng học viên trên máy tính tại GiaSuTinHoc24h"
                  width={960}
                  height={600}
                  loading="eager"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              {/* Friendly Tilted Tagline Badge (matches reference) */}
              <div className="absolute -top-3 right-2 sm:-top-4 sm:right-4 rotate-[4deg] rounded-2xl border border-emerald-200 bg-white/95 px-3.5 py-2 text-center shadow-lg backdrop-blur-sm">
                <p className="font-display text-[13px] sm:text-[14px] font-extrabold leading-tight text-[#991B1B]">
                  Tin học tốt hơn
                </p>
                <p className="font-display text-[11.5px] sm:text-[12px] font-bold text-[#DC2626]">
                  Tương lai sáng hơn
                </p>
              </div>

              {/* Bottom Meet Schedule Pill */}
              <div className="absolute -bottom-3 left-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/95 px-4 py-1.5 shadow-md backdrop-blur-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                <span className="text-[12px] font-extrabold text-[#991B1B] whitespace-nowrap">
                  Lịch Google Meet 1-1 &amp; Lộ trình tự học LMS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
