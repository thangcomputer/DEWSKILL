import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';

export default function PageHeroBanner({
  badge = 'GiaSuTinHoc24h',
  badgeIcon = 'GraduationCap',
  title,
  accent,
  subtitle,
  breadcrumbs = [],
  actions = null,
  image = '',
  imageAlt = '',
  stats = [],
}) {
  return (
    <section className="inner-page-hero relative overflow-hidden pt-8 pb-14 sm:pt-9 sm:pb-16 lg:pt-11 lg:pb-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(rgba(153,27,27,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(153,27,27,.045) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 88%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full border-[44px] border-white/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-4 h-56 w-56 rounded-full bg-[#DC2626]/8"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Đường dẫn trang"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-[12.5px] font-semibold text-slate-500"
        >
          <Link href="/" className="hover:text-[#991B1B] transition">
            Trang chủ
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <DewIcon name="CaretRight" weight="bold" size={12} className="text-emerald-500" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#991B1B] transition">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#991B1B] font-bold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className={image ? 'grid items-center gap-8 lg:grid-cols-12' : 'mx-auto max-w-3xl text-center'}>
          <div className={image ? 'text-center lg:col-span-7 lg:text-left' : ''}>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-[12.5px] font-extrabold text-[#991B1B] shadow-[0_8px_24px_-16px_rgba(153,27,27,.5)] backdrop-blur-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DC2626]">
              <DewIcon name={badgeIcon} weight="fill" size={11} className="text-white" />
            </span>
            <span>{badge}</span>
          </span>

          <h1 className="mt-5 font-display heading-balance text-[32px] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#991B1B] sm:text-[42px] lg:text-[48px]">
            {title}{' '}
            {accent ? <span className="text-[#DC2626]">{accent}</span> : null}
          </h1>

          {subtitle ? (
            <p className={`${image ? 'mx-auto lg:mx-0' : 'mx-auto'} mt-3.5 max-w-2xl text-[15px] font-medium leading-[1.65] text-slate-700 sm:text-[16.5px]`}>
              {subtitle}
            </p>
          ) : null}

          {actions ? (
            <div className={`mt-6 flex flex-wrap items-center ${image ? 'justify-center lg:justify-start' : 'justify-center'} gap-3`}>
              {actions}
            </div>
          ) : null}
          </div>

          {image ? (
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[460px]">
                <div aria-hidden="true" className="absolute -bottom-3 -right-3 top-4 left-6 rounded-[24px] bg-gradient-to-br from-[#DC2626] to-[#991B1B]" />
                <div className="edu-photo-frame relative overflow-hidden rounded-[24px] border-4 border-white shadow-[0_24px_50px_-24px_rgba(15,23,42,.38)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={imageAlt}
                    width={960}
                    height={600}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                {stats.length > 0 ? (
                  <div className="absolute -bottom-5 left-4 right-4 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white/95 p-2.5 shadow-[0_16px_34px_-20px_rgba(15,23,42,.45)] backdrop-blur-sm">
                    {stats.map((stat) => (
                      <div key={stat.label} className="text-center">
                        <strong className="block text-[13px] font-black text-emerald-700">{stat.value}</strong>
                        <span className="mt-0.5 block text-[9.5px] font-bold leading-tight text-slate-500">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Organic green wave bottom border matching homepage */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36px] w-full sm:h-[48px]"
      >
        <path
          d="M0 44 C260 82, 560 8, 920 42 C1160 66, 1320 34, 1440 18 L1440 80 L0 80 Z"
          fill="#DC2626"
          fillOpacity="0.16"
        />
        <path
          d="M0 58 C300 84, 660 28, 1020 56 C1220 72, 1340 50, 1440 36 L1440 80 L0 80 Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}
