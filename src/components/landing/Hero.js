'use client';

import { DewIcon } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';
import { scrollToSection } from '@/lib/programsData';

const LEGACY_HERO_TITLES = [
  'Học tin học như chơi game, tự tin thành thạo cùng GiaSuTinHoc24h',
  'Thành thạo Tin học từ nền tảng đến chứng chỉ cùng GiaSuTinHoc24h',
];

const LEGACY_HERO_SUBTITLES = [
  'Lộ trình 4 chặng theo từng lớp, video ngắn dễ hiểu và bài tập chấm điểm trực tiếp trên máy tính hoặc điện thoại.',
];

function CloudCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36 92h188c19.9 0 36-14.6 36-32.5 0-16.4-13.5-30-31-32.2C221.4 11.4 203.8 0 183 0c-22.3 0-41.4 13.1-48.9 31.6-5.2-2.6-11.2-4.1-17.6-4.1-19.1 0-34.9 13.2-38 30.5-3.2-.9-6.6-1.4-10.1-1.4C49.4 56.6 36 69.8 36 86v6Z"
        fill="url(#heroCloudGrad)"
      />
      <defs>
        <linearGradient id="heroCloudGrad" x1="130" y1="0" x2="130" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F0F9FF" stopOpacity="0.55" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function OfficeCube({ letter, gradient, shadowColor, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-white/60 text-white font-display text-2xl sm:text-[26px] font-black select-none ${className}`}
      style={{
        background: gradient,
        boxShadow: `0 16px 30px -8px ${shadowColor}, inset 0 2px 4px rgba(255,255,255,0.65), inset 0 -4px 8px rgba(0,0,0,0.2)`,
      }}
    >
      <span className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.22)]">{letter}</span>
    </div>
  );
}

export default function Hero({ site }) {
  const startHref = lmsLink(site?.lmsUrl, 'start');
  const hasCustomTitle =
    site?.heroTitle && !LEGACY_HERO_TITLES.includes(site.heroTitle.trim());
  const hasCustomSubtitle =
    site?.heroSubtitle && !LEGACY_HERO_SUBTITLES.includes(site.heroSubtitle.trim());

  const subtitleText = hasCustomSubtitle
    ? site.heroSubtitle
    : 'Học theo từng chặng ngắn 10–15 phút mỗi ngày với video tương tác, bài tập thực hành và chấm điểm trực tiếp.';

  return (
    <section
      id="hero"
      className="hero-sky-bg relative -mt-[72px] sm:-mt-[82px] overflow-hidden pt-[98px] sm:pt-[116px] lg:pt-[124px] pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Atmosphere Backdrop: Soft Clouds + Dew Bubbles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <CloudCluster className="absolute -left-20 top-24 w-64 sm:w-80 opacity-85" />
        <CloudCluster className="hidden sm:block absolute left-[44%] top-20 w-56 opacity-55" />
        <CloudCluster className="absolute -right-16 top-20 w-72 sm:w-96 opacity-90" />
        <CloudCluster className="absolute -left-10 bottom-10 w-60 opacity-70" />

        {/* Crystal-clear translucent dew bubbles */}
        <span className="hero-dew-bubble absolute left-[38%] top-[86px] h-4 w-4 sm:h-5 sm:w-5" />
        <span className="hero-dew-bubble absolute right-[22%] top-6 h-12 w-12 sm:h-14 sm:w-14 opacity-75" />
        <span className="hero-dew-bubble hidden sm:block absolute right-[6%] top-[44%] h-10 w-10 opacity-85" />
        <span className="hero-dew-bubble absolute -left-4 bottom-24 h-14 w-14 sm:h-16 sm:w-16 opacity-85" />
        <span className="hero-dew-bubble absolute left-[52%] bottom-10 h-10 w-10 sm:h-12 sm:w-12 opacity-90" />
        <span className="hero-dew-bubble absolute right-[6%] bottom-8 h-12 w-12 sm:h-16 sm:w-16 opacity-90" />
      </div>

      {/* Main 2-Column Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center rounded-full border border-emerald-200/85 bg-emerald-50/90 px-4 py-1.5 text-[13px] font-semibold text-emerald-900 shadow-sm backdrop-blur-sm">
              Nền tảng tự học tin học cho mọi lứa tuổi
            </div>

            {hasCustomTitle ? (
              <h1 className="mt-5 font-display text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0F172A] sm:text-[46px] xl:text-[54px] heading-balance">
                {site.heroTitle}
              </h1>
            ) : (
              <h1 className="mt-5 font-display text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0F172A] sm:text-[46px] xl:text-[54px] heading-balance">
                Tự học Tin học{' '}
                <span className="text-[#16A34A]">vững kiến thức, chắc</span>{' '}
                <span className="relative inline-block text-[#16A34A]">
                  chứng chỉ
                  <svg
                    viewBox="0 0 220 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#F59E0B]"
                  >
                    <path
                      d="M3 10.5C64 3.5 148 2.5 217 8.5"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            )}

            <p className="mt-5 max-w-[530px] text-[15.5px] font-medium leading-[1.6] text-slate-700 sm:text-[17px]">
              {subtitleText}
            </p>

            {/* Primary & Secondary Glossy CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={startHref}
                className="hero-btn-emerald inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] whitespace-nowrap"
              >
                <span>Học thử miễn phí ngay</span>
                <DewIcon name="ArrowRight" weight="bold" size={16} />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('lo-trinh')}
                className="hero-btn-white inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] whitespace-nowrap cursor-pointer"
              >
                Xem lộ trình học
              </button>
            </div>

            {/* Compact Trust Metrics Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13.5px] sm:text-[14px]">
              <div className="inline-flex items-center gap-2 leading-tight">
                <DewIcon name="UsersThree" weight="duotone" size={20} color="var(--dew-primary-600)" />
                <div>
                  <div className="font-extrabold text-slate-900">10.000+</div>
                  <div className="font-medium text-slate-700">học viên</div>
                </div>
              </div>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-slate-400/50 sm:block" aria-hidden="true" />
              <div className="inline-flex items-center gap-2 leading-tight">
                <DewIcon name="SealCheck" weight="duotone" size={20} color="var(--dew-primary-600)" />
                <div>
                  <div className="font-extrabold text-slate-900">Chuẩn SGK</div>
                  <div className="font-medium text-slate-700">&amp; MOS</div>
                </div>
              </div>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-slate-400/50 sm:block" aria-hidden="true" />
              <div className="inline-flex items-center gap-2 leading-tight">
                <DewIcon name="Laptop" weight="duotone" size={20} color="var(--dew-primary-600)" />
                <div>
                  <div className="font-medium text-slate-700">Học trên</div>
                  <div className="font-bold text-slate-900">Web &amp; Mobile</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tilted Learning Path Tablet + Mascot + 3D App Cubes + Gamified Badges */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-4 lg:pt-0">
            <div className="relative mx-auto h-[370px] w-full max-w-[540px] sm:h-[430px] lg:h-[445px]">
              {/* 3D Floating Office App Cubes */}
              <OfficeCube
                letter="W"
                gradient="linear-gradient(145deg, #60A5FA 0%, #2563EB 58%, #1D4ED8 100%)"
                shadowColor="rgba(37, 99, 235, 0.36)"
                className="absolute left-[18%] sm:left-[21%] top-[68px] sm:top-[76px] z-10 -rotate-12"
              />
              <OfficeCube
                letter="X"
                gradient="linear-gradient(145deg, #4ADE80 0%, #16A34A 58%, #15803D 100%)"
                shadowColor="rgba(22, 163, 74, 0.36)"
                className="absolute left-[43%] sm:left-[44%] top-1 z-10 -rotate-6"
              />
              <OfficeCube
                letter="P"
                gradient="linear-gradient(145deg, #FDBA74 0%, #F97316 58%, #EA580C 100%)"
                shadowColor="rgba(234, 88, 12, 0.36)"
                className="hidden sm:flex absolute right-[2%] top-[44%] z-20 rotate-12"
              />

              {/* Tilted Tablet Learning Path Card */}
              <button
                type="button"
                onClick={() => scrollToSection('trai-nghiem')}
                aria-label="Khám phá lộ trình 4 chặng tương tác trên GiaSuTinHoc24h"
                className="group absolute right-[5%] sm:right-[14%] top-[64px] sm:top-[68px] z-10 w-[235px] sm:w-[275px] rotate-[6deg] rounded-[28px] bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800 p-[7px] text-left shadow-[0_28px_56px_-14px_rgba(15,23,42,0.34)] transition-transform duration-300 hover:rotate-[4deg] hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#FFFFFF] via-[#F8FBFF] to-[#EEF5FF] px-4 py-4 sm:px-5 sm:py-5">
                  {/* Mockup Top Dots */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="h-1.5 w-16 rounded-full bg-slate-200/80" />
                  </div>

                  {/* 4-Step Interactive Path */}
                  <div className="relative mt-4 space-y-3.5 sm:space-y-4">
                    {/* Path connector line */}
                    <svg
                      viewBox="0 0 200 190"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <path
                        d="M34 22 H136 C152 22 152 54 136 54 H72 C56 54 56 88 72 88 H134 C150 88 150 124 134 124 H58 C42 124 42 158 58 158 H114"
                        stroke="#CBD5E1"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Step 1: Green */}
                    <div className="relative flex items-center gap-2.5">
                      <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-sm font-black text-white shadow-md shadow-emerald-600/25">
                        1
                      </span>
                      <div className="space-y-1.5">
                        <div className="h-2 w-12 rounded-full bg-slate-300/80" />
                        <div className="h-2 w-8 rounded-full bg-emerald-200/90" />
                      </div>
                      <DewIcon name="CheckCircle" weight="fill" size={16} className="ml-auto text-emerald-500 shrink-0" />
                    </div>

                    {/* Step 2: Blue (Right aligned) */}
                    <div className="relative flex items-center justify-end gap-2.5 pr-1">
                      <div className="space-y-1.5 text-right">
                        <div className="ml-auto h-2 w-12 rounded-full bg-slate-300/80" />
                        <div className="ml-auto h-2 w-9 rounded-full bg-sky-200/90" />
                      </div>
                      <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-black text-white shadow-md shadow-blue-600/25">
                        2
                      </span>
                    </div>

                    {/* Step 3: Amber */}
                    <div className="relative flex items-center gap-2.5 pl-4">
                      <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-black text-white shadow-md shadow-amber-500/25">
                        3
                      </span>
                      <div className="space-y-1.5">
                        <div className="h-2 w-14 rounded-full bg-slate-300/80" />
                        <div className="h-2 w-10 rounded-full bg-amber-200/90" />
                      </div>
                    </div>

                    {/* Step 4: Orange Coral (Right aligned) */}
                    <div className="relative flex items-center justify-end gap-2.5 pr-4">
                      <DewIcon name="Sparkle" weight="duotone" size={16} color="#F59E0B" />
                      <div className="space-y-1.5">
                        <div className="h-2 w-10 rounded-full bg-slate-300/80" />
                        <div className="h-2 w-14 rounded-full bg-orange-200/90" />
                      </div>
                      <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 text-sm font-black text-white shadow-md shadow-orange-500/25">
                        4
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Cheerful Dewdrop Mascot Overlapping Bottom-Left of Tablet */}
              <div className="pointer-events-none absolute -left-2 sm:left-2 bottom-2 sm:bottom-0 z-20 w-[160px] sm:w-[215px]">
                <img
                  src="/mascot/cam-xuc-vui.gif"
                  alt="Mascot GiaSuTinHoc24h vui vẻ đồng hành học tin học"
                  width={240}
                  height={240}
                  className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(21,128,61,0.24)]"
                />
              </div>

              {/* Floating Achievement Badge: Top-Right */}
              <div className="absolute right-[2%] sm:right-[4%] top-[24px] sm:top-[22px] z-20 -rotate-3 rounded-2xl border border-white/95 bg-white/90 px-3.5 py-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.16)] backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-bold text-slate-800 whitespace-nowrap">
                  <span>Chuỗi 14 ngày</span>
                  <DewIcon icon="fluent-emoji:fire" size={20} />
                </div>
              </div>

              {/* Floating XP Badge: Bottom-Right */}
              <div className="absolute right-[1%] sm:right-[4%] bottom-4 sm:bottom-6 z-20 rotate-2 rounded-2xl border border-white/95 bg-white/90 px-4 py-2.5 text-center shadow-[0_16px_32px_-8px_rgba(15,23,42,0.18)] backdrop-blur-md">
                <div className="inline-flex items-center justify-center gap-1.5 font-display text-[17px] sm:text-[20px] font-extrabold leading-none text-slate-900">
                  <DewIcon icon="fluent-emoji:trophy" size={18} />
                  <span>+120 XP</span>
                </div>
                <div className="mt-1 text-[12px] sm:text-[13px] font-semibold text-slate-600">
                  hôm nay
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Layer Rolling Green Meadow Hills along Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 130"
          fill="none"
          preserveAspectRatio="none"
          className="block h-[62px] w-full sm:h-[92px] lg:h-[115px]"
        >
          {/* Back pastel meadow */}
          <path
            d="M0 78 C210 26, 450 32, 690 72 C920 110, 1180 28, 1440 58 L1440 130 L0 130 Z"
            fill="#B7EEAE"
            fillOpacity="0.85"
          />
          {/* Mid vibrant meadow */}
          <path
            d="M0 95 C260 44, 520 64, 790 86 C1040 106, 1240 42, 1440 72 L1440 130 L0 130 Z"
            fill="#8BDD7A"
          />
          {/* Foreground lush green hill */}
          <path
            d="M0 108 C220 74, 430 112, 700 84 C980 56, 1220 96, 1440 82 L1440 130 L0 130 Z"
            fill="url(#heroMeadowFront)"
          />
          <defs>
            <linearGradient id="heroMeadowFront" x1="720" y1="60" x2="720" y2="130" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6ECE5E" />
              <stop offset="1" stopColor="#56B949" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
