'use client';

import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { DEWSKILL_CONTACT_INFO } from '@/lib/footerAndConsultData';

export default function ConsultCtaBanner({
  site,
  title = 'Bạn cần tư vấn khóa học?',
  subtitle = 'Hãy liên hệ ngay với chúng tôi, đội ngũ GiaSuTinHoc24h luôn sẵn sàng hỗ trợ!',
}) {
  const phoneDisplay = site?.hotline || DEWSKILL_CONTACT_INFO.hotline;
  const phoneHref = `tel:${phoneDisplay.replace(/\s+/g, '')}`;
  const zaloHref = site?.zaloUrl || 'https://zalo.me/0984623486';

  return (
    <section data-scroll-motion className="reveal-scale relative overflow-hidden bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] py-8 sm:py-10 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 -bottom-16 h-40 w-40 rounded-full bg-white/10"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#B91C1C] shadow-md">
            <DewIcon name="EnvelopeSimple" weight="duotone" size={30} color="#B91C1C" />
          </span>
          <div>
            <h2 className="font-display text-[22px] font-extrabold leading-tight text-white sm:text-[27px]">
              {title}
            </h2>
            <p className="mt-1 text-[14px] font-medium text-emerald-50 sm:text-[15px]">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href={phoneHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[15.5px] font-extrabold text-[#991B1B] shadow-md transition hover:bg-[#FEF2F2] tabular-nums"
          >
            <DewIcon name="PhoneCall" weight="fill" size={18} color="#991B1B" />
            <span>{phoneDisplay}</span>
          </a>

          <a
            href={zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14.5px] font-extrabold text-[#991B1B] shadow-md transition hover:bg-emerald-50 whitespace-nowrap"
          >
            <DewIcon name="ChatCircleDots" weight="fill" size={18} color="#0284C7" />
            <span>Chat Zalo</span>
          </a>

          <Link
            href="/lien-he"
            className="edu-btn-fire ring-2 ring-white/45 inline-flex min-h-[46px] items-center justify-center gap-1.5 px-5 py-2.5 text-[14px]"
          >
            <span>Đặt lịch học thử</span>
            <DewIcon name="ArrowRight" weight="bold" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
