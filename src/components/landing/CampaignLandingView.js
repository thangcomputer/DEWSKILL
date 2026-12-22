'use client';

import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import WarmTutorHeader from './WarmTutorHeader';
import PricingAndModesSection from './PricingAndModesSection';
import FaqSection from './FaqSection';
import LeadForm from './LeadForm';
import Footer from './Footer';
import AiChatWidget from './AiChatWidget';
import { lmsLink } from '@/lib/lms';
import { scrollToSection } from '@/lib/programsData';
import { trackEvent } from '@/lib/tracking';

export default function CampaignLandingView({ site, config, children }) {
  const startHref = lmsLink(site?.lmsUrl, 'start', { track: config.lmsTrack });

  return (
    <div className="min-h-screen bg-white text-[#374151]">
      <WarmTutorHeader site={site} />

      <main>
        {/* Professional education campaign hero */}
        <section
          className="relative isolate overflow-hidden border-b border-slate-200/80 bg-[#F7FAF8] py-8 sm:py-10 lg:py-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(153,27,27,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(153,27,27,.055) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
              maskImage: 'linear-gradient(to right, black 0%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[56px] border-emerald-100/70"
          />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="hidden lg:block lg:col-span-6">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500 transition hover:text-emerald-700"
                >
                  <DewIcon name="ArrowLeft" weight="bold" size={13} />
                  <span>Trang chủ GiaSuTinHoc24h</span>
                </Link>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-[12px] font-black text-emerald-800 shadow-sm">
                  <DewIcon name={config.badgeIcon || 'ShieldCheck'} weight="duotone" size={16} color="var(--dew-primary-600)" />
                  <span>{config.badge}</span>
                </div>

                <h1 className="mt-5 max-w-[680px] font-display heading-balance text-[38px] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#374151] sm:text-[48px] lg:text-[56px]">
                  {config.headlineStart}{' '}
                  <span className="text-emerald-600">{config.headlineAccent}</span>
                </h1>

                <p className="mt-5 max-w-xl text-[15.5px] font-medium leading-[1.75] text-slate-600 sm:text-[17px]">
                  {config.subtitle}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
                  {config.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] font-bold text-slate-700"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <DewIcon name="CheckCircle" weight="fill" size={12} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={startHref}
                    onClick={() => trackEvent('InitiateTrial', { location: 'campaign_hero', campaign: config.slug })}
                    className="edu-btn-fire inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px]"
                  >
                    <span>{config.primaryCtaLabel}</span>
                    <DewIcon name="ArrowRight" weight="bold" size={16} />
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection('hoc-phi')}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-[14.5px] font-black text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    <span>Xem bảng gói học</span>
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-black text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Kèm 1-1 Google Meet
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-black text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-[#991B1B]" />
                    LMS Web & Mobile
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-black text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                    Học thử miễn phí
                  </span>
                </div>
              </div>

              {/* Real-photo visual and learning journey */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-[560px]">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-4 -right-4 top-5 left-8 rounded-[28px] bg-emerald-600"
                  />
                  <div className="edu-photo-frame relative overflow-hidden rounded-[28px] border-4 border-white shadow-[0_28px_60px_-28px_rgba(15,23,42,.45)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={config.heroImage || '/showcase/hero-tutor-student.png'}
                      alt={config.heroImageAlt || 'Giảng viên kèm học viên học tin học qua Google Meet'}
                      width={960}
                      height={600}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>

                  <div className="absolute -left-3 top-5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-[0_16px_34px_-20px_rgba(15,23,42,.5)] backdrop-blur-sm sm:-left-6">
                    <p className="text-[10.5px] font-black uppercase tracking-[0.08em] text-emerald-700">Buổi học trực tiếp</p>
                    <p className="mt-1 text-[13px] font-black text-[#374151]">Google Meet 1 kèm 1</p>
                  </div>

                  <div className="absolute -bottom-5 right-3 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_18px_38px_-20px_rgba(15,23,42,.55)] backdrop-blur-sm sm:right-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                        <DewIcon name="Laptop" weight="duotone" size={20} />
                      </span>
                      <div>
                        <p className="text-[10.5px] font-black uppercase tracking-[0.08em] text-sky-700">Luyện tập tại nhà</p>
                        <p className="mt-0.5 text-[12.5px] font-black text-[#374151]">Video + bài tập LMS</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {config.modules.slice(0, 4).map((mod, idx) => (
                    <div
                      key={mod.title}
                      className="edu-card-pro rounded-2xl p-3.5"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 font-mono text-[11px] font-black text-emerald-700">
                        0{idx + 1}
                      </span>
                      <p className="mt-2 text-[11.5px] font-black leading-snug text-[#374151]">{mod.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slot for specialized sections (MOS Zone / K12 Roadmap / Experience) */}
        {children}

        <PricingAndModesSection lmsUrl={site?.lmsUrl} />
        <FaqSection />
        <LeadForm
          site={site}
          hotline={site?.hotline}
          defaultNeed={config.defaultNeed}
        />
      </main>

      <Footer site={site} />
      <AiChatWidget lmsUrl={site?.lmsUrl} />
    </div>
  );
}
