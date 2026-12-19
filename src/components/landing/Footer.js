'use client';

import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';
import { scrollToSection, triggerK12Band } from '@/lib/programsData';
import {
  DEWSKILL_CONTACT_INFO,
  FOOTER_PLATFORM_LINKS,
  FOOTER_TRAINING_LINKS,
  TRUST_BAR_ITEMS,
} from '@/lib/footerAndConsultData';

function AppleIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 170 170" fill="currentColor" aria-hidden="true">
      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.67-7.88-11.96-14.52-5.74-8.91-10.3-19.16-13.68-30.75-3.38-11.59-5.07-22.78-5.07-33.57 0-14.99 3.56-27.42 10.68-37.28 7.12-9.87 16.32-14.93 27.6-15.19 4.35 0 9.28 1.13 14.79 3.39 5.51 2.26 9.4 3.44 11.66 3.54 2.05-.1 6.07-1.32 12.06-3.67 5.99-2.35 11.03-3.41 15.12-3.17 11.83.67 21.39 4.96 28.68 12.87-10.42 6.33-15.5 15.18-15.24 26.54.26 9.2 3.86 16.89 10.79 23.07 6.94 6.18 15.29 9.61 25.07 10.28-2.35 7.02-5.28 14.19-8.79 21.5zm-32.99-106.87c.13 1.83-.24 3.73-1.12 5.71-.88 1.98-2.17 3.93-3.87 5.86-2.13 2.39-4.7 4.38-7.72 5.96-3.02 1.58-5.99 2.5-8.92 2.76-.26-1.83.17-3.71 1.28-5.63 1.11-1.92 2.45-3.79 4.02-5.61 2.02-2.39 4.54-4.38 7.57-5.96 3.03-1.58 5.95-2.61 8.76-3.09z" />
    </svg>
  );
}

function GooglePlayIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
      <path fill="#4285F4" d="M48.7 13.8C44.3 18.5 41.8 25.6 41.8 35.1v441.8c0 9.5 2.5 16.6 6.9 21.3l1.2 1.2 247.4-247.4v-5.8L50 12.6l-1.3 1.2z" />
      <path fill="#FFBA00" d="M379.8 329.4l-82.5-82.5v-5.8l82.5-82.5 1.9 1.1 97.7 55.5c27.9 15.8 27.9 41.8 0 57.7l-97.7 55.4-1.9 1.1z" />
      <path fill="#EA4335" d="M297.3 241.1L48.7 499.7c8.1 8.6 21.6 9.7 36.8 1.1l296.2-168.3-84.4-91.4z" />
      <path fill="#34A853" d="M297.3 270.9l84.4-91.4L85.5 11.2C70.3 2.6 56.8 3.7 48.7 12.3l248.6 258.6z" />
    </svg>
  );
}

export default function Footer({ site }) {
  const scrollToTop = (e) => {
    if (typeof window !== 'undefined') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname);
      }
    }
  };

  const phoneDisplay = site?.hotline || DEWSKILL_CONTACT_INFO.hotline;
  const emailDisplay = site?.email || DEWSKILL_CONTACT_INFO.email;
  const supportHours = site?.supportHours || DEWSKILL_CONTACT_INFO.supportHours;
  const zaloHref = site?.zaloUrl || 'https://zalo.me/0984623486';

  return (
    <footer className="relative z-10">
      {/* ─── 2. THANH TRUST BAR ─── */}
      <div className="border-y border-emerald-100 bg-white/85 py-4 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 text-sm font-medium text-slate-700 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-emerald-200/75 lg:px-8">
          {TRUST_BAR_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 lg:px-4 first:lg:pl-0 last:lg:pr-0"
            >
              <DewIcon
                name={item.icon}
                weight="duotone"
                size={20}
                color="var(--dew-primary-600)"
              />
              <span className="leading-snug">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 3. FOOTER 4 CỘT ─── */}
      <div className="bg-gradient-to-b from-white to-[#ECFDF5] py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Cột 1: Logo DewSkill, mô tả & Liên hệ */}
          <div className="flex flex-col gap-3.5 lg:col-span-4">
            <Link
              href="/"
              onClick={scrollToTop}
              aria-label={`Về đầu trang ${site?.brandName || 'GiaSuTinHoc24h'}`}
              title="Bấm để cuộn mượt về đầu trang"
              className="group inline-flex self-start items-center transition-transform duration-200 active:scale-95 cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site?.logoUrl || '/brand/logo.webp'}
                alt={site?.brandName || 'GiaSuTinHoc24h'}
                className="h-11 max-h-12 w-auto object-contain sm:h-12"
              />
            </Link>

            <p className="max-w-sm text-[14px] font-normal leading-[1.6] text-slate-600">
              {site?.footerNote ||
                'GiaSuTinHoc24h là nền tảng tự học tin học qua bài giảng ngắn, bài tập thực hành và chấm điểm trực tiếp.'}
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex w-fit items-center gap-2 text-[14px] font-medium text-slate-700 hover:text-[#16A34A]"
              >
                <DewIcon name="PhoneCall" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span>
                  Hotline:{' '}
                  <strong className="font-bold tabular-nums text-slate-900">
                    {phoneDisplay}
                  </strong>
                </span>
              </a>

              <a
                href={zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[14px] font-medium text-slate-700 hover:text-[#16A34A]"
              >
                <DewIcon name="ChatCircleDots" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span>{DEWSKILL_CONTACT_INFO.zaloLabel}</span>
              </a>

              <a
                href={`mailto:${emailDisplay}`}
                className="inline-flex w-fit items-center gap-2 text-[14px] font-medium text-slate-700 hover:text-[#16A34A]"
              >
                <DewIcon name="EnvelopeSimple" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span>Email: {emailDisplay}</span>
              </a>

              <div className="inline-flex w-fit items-center gap-2 text-[14px] font-medium text-slate-700">
                <DewIcon name="Clock" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span className="tabular-nums">Giờ hỗ trợ: {supportHours}</span>
              </div>
            </div>
          </div>

          {/* Cột 2: CHƯƠNG TRÌNH ĐÀO TẠO */}
          <div className="flex flex-col gap-3.5 lg:col-span-3">
            <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-slate-900">
              CHƯƠNG TRÌNH ĐÀO TẠO
            </p>
            <nav className="flex flex-col gap-2.5 text-[14px] font-medium text-slate-600">
              {FOOTER_TRAINING_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() =>
                    item.type === 'k12'
                      ? triggerK12Band(item.band)
                      : scrollToSection(item.sectionId)
                  }
                  className="text-left transition-colors duration-150 hover:text-[#16A34A] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Cột 3: NỀN TẢNG HỌC TẬP */}
          <div className="flex flex-col gap-3.5 lg:col-span-2">
            <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-slate-900">
              NỀN TẢNG HỌC TẬP
            </p>
            <nav className="flex flex-col gap-2.5 text-[14px] font-medium text-slate-600">
              {FOOTER_PLATFORM_LINKS.map((item) => {
                if (item.kind === 'route') {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="transition-colors duration-150 hover:text-[#16A34A]"
                    >
                      {item.label}
                    </Link>
                  );
                }

                const href =
                  item.kind === 'lms' ? lmsLink(site?.lmsUrl, item.key) : item.href;

                return (
                  <a
                    key={item.label}
                    href={href}
                    className={`inline-flex items-center gap-2 transition-colors duration-150 ${
                      item.highlight
                        ? 'font-bold text-slate-900 hover:text-[#16A34A]'
                        : 'hover:text-[#16A34A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge ? (
                      <span className="rounded-full bg-[#16A34A] px-2 py-0.5 text-[10.5px] font-bold text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Cột 4: ỨNG DỤNG DI ĐỘNG */}
          <div className="flex flex-col gap-3.5 lg:col-span-3">
            <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-slate-900">
              ỨNG DỤNG DI ĐỘNG
            </p>

            <div className="flex flex-col gap-2.5 sm:max-w-[230px]">
              <a
                href={site?.googlePlayUrl || 'https://play.google.com'}
                target="_blank"
                rel="noopener noreferrer"
                title="Tải ứng dụng GiaSuTinHoc24h trên Google Play (Android)"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-b from-slate-800 to-slate-950 px-5 py-3 text-sm font-bold text-white shadow-[0_10px_22px_-8px_rgba(15,23,42,0.45),inset_0_1px_1px_rgba(255,255,255,0.2)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                <GooglePlayIcon className="h-5 w-5 shrink-0" />
                <span>Google Play</span>
              </a>

              <a
                href={site?.appStoreUrl || 'https://apps.apple.com'}
                target="_blank"
                rel="noopener noreferrer"
                title="Tải ứng dụng GiaSuTinHoc24h trên App Store (iOS)"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-b from-slate-800 to-slate-950 px-5 py-3 text-sm font-bold text-white shadow-[0_10px_22px_-8px_rgba(15,23,42,0.45),inset_0_1px_1px_rgba(255,255,255,0.2)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                <AppleIcon className="h-5 w-5 shrink-0 text-white" />
                <span>App Store</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-emerald-200/70 px-4 pt-6 pb-14 text-[13px] text-slate-500 sm:flex-row sm:px-6 sm:pb-0 lg:px-8">
          <span>
            {site?.copyright || '© 2026 GiaSuTinHoc24h. Bản quyền thuộc về Thắng Tin Học.'}
          </span>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/dieu-khoan" className="font-medium hover:text-[#16A34A] hover:underline">
              Điều khoản sử dụng
            </Link>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <Link href="/bao-mat" className="font-medium hover:text-[#16A34A] hover:underline">
              Chính sách bảo mật
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              title="Cuộn mượt lên đầu trang"
              className="dew-btn-white inline-flex items-center gap-2 px-3.5 py-1.5 text-[12.5px] font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
            >
              <span>Lên đầu trang</span>
              <DewIcon name="ArrowUp" weight="bold" size={16} color="var(--dew-primary-600)" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
