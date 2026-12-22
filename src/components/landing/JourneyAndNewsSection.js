'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import { JOURNEY_DEFAULT_STEPS } from '@/lib/journeyAndNewsData';
import {
  buildNewsCarouselItems,
  resolveNewsCardMeta,
} from '@/lib/newsCarouselData';

function JourneyStepVisual({ idx }) {
  if (idx === 0) {
    return <DewIcon name="UserPlus" weight="duotone" size={22} color="var(--dew-primary-600)" />;
  }
  if (idx === 1) {
    return <DewIcon icon="fluent-emoji:direct-hit" size={26} />;
  }
  if (idx === 2) {
    return <DewIcon icon="fluent-emoji:fire" size={26} />;
  }
  return <DewIcon icon="fluent-emoji:trophy" size={26} />;
}

function SoftCloudDecor({ className = '' }) {
  return (
    <svg viewBox="0 0 260 110" fill="none" aria-hidden="true" className={className}>
      <path
        d="M36 92h188c19.9 0 36-14.6 36-32.5 0-16.4-13.5-30-31-32.2C221.4 11.4 203.8 0 183 0c-22.3 0-41.4 13.1-48.9 31.6-5.2-2.6-11.2-4.1-17.6-4.1-19.1 0-34.9 13.2-38 30.5-3.2-.9-6.6-1.4-10.1-1.4C49.4 56.6 36 69.8 36 86v6Z"
        fill="url(#newsCloudGrad)"
      />
      <defs>
        <linearGradient id="newsCloudGrad" x1="130" y1="0" x2="130" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F0F9FF" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function JourneyBlock({ site }) {
  const steps =
    Array.isArray(site?.journeySteps) && site.journeySteps.length > 0
      ? site.journeySteps
      : JOURNEY_DEFAULT_STEPS;

  return (
    <section
      id="lo-trinh"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="reveal mx-auto max-w-3xl text-center">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#b91c1c]">
          QUY TRÌNH BẮT ĐẦU
        </p>
        <h2 className="heading-balance mt-2 text-[28px] font-bold leading-[1.22] tracking-[-0.015em] text-[#374151] sm:text-[32px] lg:text-[36px]">
          {site?.journeyTitle || `Hành trình của bạn cùng ${site?.brandName || 'GiaSuTinHoc24h'}`}
        </h2>
        <p className="mt-3 text-[15px] font-normal leading-[1.6] text-[#475569] sm:text-[16px]">
          {site?.journeySubtitle ||
            'Lộ trình 4 bước đơn giản từ người mới bắt đầu đến thành thạo tin học văn phòng.'}
        </p>
      </div>

      <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <li
            key={step.n || idx + 1}
            className="dew-card flex flex-col p-6"
          >
            <div className="flex items-center justify-between">
              <DewIconBox size="md">
                <JourneyStepVisual idx={idx} />
              </DewIconBox>
              <span className="font-mono text-[12px] font-bold tabular-nums text-slate-400">
                0{step.n || idx + 1}
              </span>
            </div>

            <h3 className="mt-4 text-[17.5px] font-bold leading-[1.35] tracking-tight text-[#374151]">
              {step.title}
            </h3>
            <p className="mt-2 text-[14px] font-normal leading-[1.6] text-[#475569]">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function NewsThumbVisual({ themeKey, mascotSrc, title }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Vật thể 3D minh họa phía sau bên trái & phải */}
      {themeKey === 'excel-chart' ? (
        <>
          <div
            aria-hidden="true"
            className="flex h-16 w-16 -translate-x-10 translate-y-1 -rotate-6 items-center justify-center rounded-2xl border border-white/70 font-display text-3xl font-black text-white"
            style={{
              background: 'linear-gradient(145deg, #f87171 0%, #dc2626 60%, #b91c1c 100%)',
              boxShadow: '0 14px 24px -8px rgba(185, 28, 28, 0.45), inset 0 2px 4px rgba(255,255,255,0.6)',
            }}
          >
            X
          </div>
          <div
            aria-hidden="true"
            className="flex h-16 w-20 translate-x-12 -translate-y-1 rotate-6 items-end justify-center gap-1.5 rounded-2xl border border-white/95 bg-white/90 p-2.5 shadow-lg"
          >
            <span className="h-5 w-3 rounded-t-md bg-emerald-400" />
            <span className="h-8 w-3 rounded-t-md bg-sky-400" />
            <span className="h-11 w-3 rounded-t-md bg-orange-400" />
          </div>
        </>
      ) : themeKey === 'grading-bulb' ? (
        <>
          <div
            aria-hidden="true"
            className="flex h-16 w-14 -translate-x-11 translate-y-1 -rotate-6 flex-col items-center justify-center gap-1 rounded-2xl border border-white/95 bg-white/95 p-2 shadow-lg"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50">
              <DewIcon name="CheckCircle" weight="fill" size={20} className="text-emerald-500" />
            </span>
            <span className="h-1.5 w-8 rounded-full bg-slate-200" />
          </div>
          <div
            aria-hidden="true"
            className="flex h-14 w-14 translate-x-12 -translate-y-2 rotate-6 items-center justify-center rounded-full border border-white/80 text-white shadow-lg"
            style={{
              background: 'linear-gradient(145deg, #FDE047 0%, #F59E0B 65%, #D97706 100%)',
              boxShadow: '0 12px 24px -6px rgba(245, 158, 11, 0.48), inset 0 2px 4px rgba(255,255,255,0.75)',
            }}
          >
            <DewIcon name="Lightbulb" weight="duotone" size={24} color="#FFFFFF" />
          </div>
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="flex h-14 w-16 -translate-x-11 translate-y-1 -rotate-6 items-center justify-center rounded-2xl border border-white/75 text-white"
            style={{
              background: 'linear-gradient(145deg, #60A5FA 0%, #3B82F6 60%, #1D4ED8 100%)',
              boxShadow: '0 14px 24px -8px rgba(37, 99, 235, 0.45), inset 0 2px 4px rgba(255,255,255,0.65)',
            }}
          >
            <DewIcon name="PlayCircle" weight="duotone" size={24} color="#FFFFFF" />
          </div>
          <div
            aria-hidden="true"
            className="flex h-14 w-14 translate-x-12 -translate-y-2 rotate-6 flex-col items-center justify-center rounded-full border-[3px] border-indigo-400/75 bg-white/95 text-[#374151] shadow-lg"
          >
            <span className="font-display text-[15px] font-black leading-none">5</span>
            <span className="text-[9.5px] font-bold text-slate-600">min</span>
          </div>
        </>
      )}

      {/* Mascot DewSkill 3D trung tâm */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={mascotSrc}
        alt={title}
        width={104}
        height={104}
        loading="lazy"
        decoding="async"
        className="relative z-10 h-24 w-24 sm:h-28 sm:w-28 object-contain drop-shadow-[0_14px_20px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}

function NewsCard({ poster, idx, lmsUrl }) {
  const meta = resolveNewsCardMeta(poster, idx);
  const customLink = (poster.link || '').trim();
  const internalArticleUrl =
    poster.content || poster.slug ? `/bai-viet/${poster.slug || poster.id}` : '/bai-viet';
  const href = customLink || internalArticleUrl;

  const cardBody = (
    <article className="dew-card group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1.5">
      {/* Thumbnail pastel với mascot 3D & các pill nổi */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden p-4"
        style={!poster.image ? { background: meta.bgStyle } : undefined}
      >
        {poster.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster.image}
            alt={poster.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <NewsThumbVisual
            themeKey={meta.themeKey}
            mascotSrc={meta.mascotSrc}
            title={poster.title}
          />
        )}

        {/* Góc trên trái: pill phân loại */}
        <span className="absolute left-3.5 top-3.5 z-20 rounded-full border border-white bg-white/95 px-3 py-1 text-[11.5px] font-bold text-slate-800 shadow-xs backdrop-blur-sm">
          {poster.category || 'Tin má»›i'}
        </span>

        {/* Góc trên phải: badge sao tròn vàng */}
        <span
          aria-hidden="true"
          className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white bg-white/95 shadow-xs"
        >
          <DewIcon name="Star" weight="fill" size={16} className="text-amber-400" />
        </span>

        {/* Góc dưới trái: pill chủ đề */}
        <span className="absolute bottom-3.5 left-3.5 z-20 rounded-full border border-white bg-white/95 px-3 py-1 text-[11.5px] font-semibold text-slate-700 shadow-xs backdrop-blur-sm">
          {meta.topicPill}
        </span>
      </div>

      {/* Ná»™i dung */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 font-display text-[17px] font-bold leading-[1.35] text-[#374151] transition-colors group-hover:text-[#dc2626]">
          {poster.title}
        </h3>
        {poster.summary ? (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {poster.summary}
          </p>
        ) : null}

        <div className="mt-auto flex items-center justify-between pt-4 text-[13.5px] font-semibold text-[#dc2626]">
          <span>Xem hướng dẫn chi tiết</span>
          <DewIcon
            name="ArrowRight"
            weight="bold"
            size={16}
            color="var(--dew-primary-600)"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </div>
      </div>
    </article>
  );

  const isExternal = href.startsWith('http');
  const isLmsRelative = !isExternal && href.startsWith('/') && !href.startsWith('/bai-viet');
  const target = isLmsRelative ? `${String(lmsUrl || '').replace(/\/+$/, '')}${href}` : href;

  return (
    <a
      href={target}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="block h-full w-full"
    >
      {cardBody}
    </a>
  );
}

export function NewsCarouselBlock({ posters = [], lmsUrl }) {
  const items = buildNewsCarouselItems(posters);
  const totalArticles = Math.max(Array.isArray(posters) ? posters.length : 0, 29);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const isPausedRef = useRef(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    function updateItemsPerPage() {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    }
    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  const maxIndex = Math.max(0, items.length - itemsPerPage);
  const totalDots = maxIndex + 1;
  const safeIndex = Math.min(currentIndex, maxIndex);

  const nextSlide = useCallback(() => {
    if (maxIndex <= 0) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    if (maxIndex <= 0) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (maxIndex <= 0) return;
    const interval = setInterval(() => {
      if (!isPausedRef.current) {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      }
    }, 5500);
    return () => clearInterval(interval);
  }, [maxIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    else if (diff < -50) prevSlide();
    touchStartX.current = null;
  };

  return (
    <section
      id="poster"
      className="news-dewdrop-section news-sky-bg relative scroll-mt-20 overflow-hidden py-10 lg:py-14"
    >
      {/* Trang trí mây & giọt sương trong suốt ở rìa */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <SoftCloudDecor className="absolute -right-10 top-14 w-64 sm:w-80 opacity-85" />
        <SoftCloudDecor className="hidden lg:block absolute -left-14 bottom-10 w-60 opacity-75" />
        <span className="hero-dew-bubble absolute left-6 top-16 h-6 w-6 opacity-80" />
        <span className="hero-dew-bubble absolute right-[18%] top-6 h-10 w-10 sm:h-12 sm:w-12 opacity-65" />
        <span className="hero-dew-bubble absolute -left-4 top-[36%] h-14 w-14 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute -right-4 bottom-24 h-12 w-12 opacity-80" />
        <span className="hero-dew-bubble absolute left-[36%] bottom-6 h-8 w-8 opacity-80" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Header căn giữa */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-[#374151] md:text-4xl">
            Poster và{' '}
            <span className="relative inline-block text-[#dc2626]">
              tin má»›i
              <svg
                viewBox="0 0 150 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#F59E0B]"
              >
                <path
                  d="M3 10.5C46 3.2 104 2.2 147 8.5"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-3 text-[15px] font-medium leading-[1.6] text-slate-700 sm:text-[16px]">
            Ưu đãi, mẹo học và thông báo mới nhất.
          </p>
        </div>

        {/* 2. Carousel 3 thẻ */}
        <div
          className="relative mx-auto mt-10 max-w-6xl"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {totalDots > 1 ? (
            <>
              <button
                type="button"
                aria-label="Bài viết trước"
                onClick={prevSlide}
                className="absolute -left-2 top-[44%] z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white/95 text-slate-700 shadow-lg backdrop-blur-md transition-colors hover:bg-emerald-50 hover:text-[#dc2626] sm:inline-flex xl:-left-14 cursor-pointer"
              >
                <DewIcon name="CaretLeft" weight="bold" size={20} />
              </button>

              <button
                type="button"
                aria-label="Bài viết tiếp theo"
                onClick={nextSlide}
                className="absolute -right-2 top-[44%] z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white/95 text-slate-700 shadow-lg backdrop-blur-md transition-colors hover:bg-emerald-50 hover:text-[#dc2626] sm:inline-flex xl:-right-14 cursor-pointer"
              >
                <DewIcon name="CaretRight" weight="bold" size={20} />
              </button>
            </>
          ) : null}

          <div className="overflow-hidden py-3">
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${safeIndex * (100 / itemsPerPage)}%)`,
              }}
            >
              {items.map((poster, idx) => (
                <div
                  key={poster.id || poster.slug || idx}
                  className="flex shrink-0 px-3"
                  style={{ width: `${100 / itemsPerPage}%` }}
                >
                  <NewsCard poster={poster} idx={idx} lmsUrl={lmsUrl} />
                </div>
              ))}
            </div>
          </div>

          {/* Chân Carousel: Pagination Dots + CTA Xem toàn bộ */}
          {totalDots > 1 ? (
            <div className="mt-5 flex items-center justify-center gap-2">
              {Array.from({ length: totalDots }).map((_, idx) => {
                const active = safeIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Trang ${idx + 1}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      active
                        ? 'w-7 bg-[#dc2626]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>
          ) : null}

          <div className="mt-6 flex justify-center">
            <Link
              href="/bai-viet"
              className="dew-btn-white inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-bold text-slate-800 whitespace-nowrap"
            >
              <span>Xem toàn bộ {totalArticles} bài viết &amp; hướng dẫn</span>
              <DewIcon name="ArrowRight" weight="bold" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Wrapper tổng hợp (giữ tương thích nếu nơi khác import default).
 */
export default function JourneyAndNewsSection({ site, posters = [], lmsUrl }) {
  return (
    <>
      <div className="border-t border-slate-200/80 bg-white py-16 lg:py-20">
        <JourneyBlock site={site} />
      </div>
      <NewsCarouselBlock site={site} posters={posters} lmsUrl={lmsUrl} />
    </>
  );
}
