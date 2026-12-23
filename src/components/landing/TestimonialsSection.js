'use client';

import { useState } from 'react';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { TESTIMONIALS_DATA } from '@/lib/testimonialsData';

function StarRow({ count = 5, size = 16 }) {
  return (
    <div className="inline-flex items-center gap-0.5 shrink-0" aria-label={`Đánh giá ${count} trên 5 sao`}>
      {Array.from({ length: count }).map((_, idx) => (
        <DewIcon
          key={idx}
          name="Star"
          weight="fill"
          size={size}
          className="text-[#F59E0B] shrink-0"
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection({ items }) {
  const [offset, setOffset] = useState(0);
  const testimonials = Array.isArray(items) && items.length > 0 ? items : TESTIMONIALS_DATA;
  const count = testimonials.length;

  const rotated = testimonials.map((_, idx) => testimonials[(idx + offset) % count]);

  return (
    <section
      id="cam-nhan"
      data-scroll-motion
      className="relative scroll-mt-20 border-t border-emerald-100/80 bg-[#FEF2F2] py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-xs">
              <DewIcon name="ChatCircleDots" weight="fill" size={18} className="text-white" />
            </span>
            <h2 className="font-display text-[24px] font-extrabold tracking-[-0.02em] text-[#991B1B] sm:text-[28px]">
              Cảm nhận từ học viên
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Đánh giá trước"
              onClick={() => setOffset((prev) => (prev - 1 + count) % count)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-white text-[#991B1B] shadow-xs transition hover:bg-[#DC2626] hover:text-white cursor-pointer"
            >
              <DewIcon name="CaretLeft" weight="bold" size={16} />
            </button>
            <button
              type="button"
              aria-label="Đánh giá tiếp theo"
              onClick={() => setOffset((prev) => (prev + 1) % count)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-white text-[#991B1B] shadow-xs transition hover:bg-[#DC2626] hover:text-white cursor-pointer"
            >
              <DewIcon name="CaretRight" weight="bold" size={16} />
            </button>
          </div>
        </div>

        <div className="reveal-stagger mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {rotated.map((item) => (
            <article
              key={item.id}
              className="edu-card-pro reveal flex h-full flex-col justify-between rounded-[20px] p-5 sm:p-6"
            >
              <div className="flex items-start gap-4">
                {item.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.avatarUrl}
                    alt={item.authorName || item.role}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-16 shrink-0 rounded-full border-2 border-emerald-100 object-cover object-top shadow-xs"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-display text-[17px] font-extrabold shadow-xs ring-2 ring-emerald-100 ${item.initialsBg || 'bg-[#B91C1C] text-white'}`}
                  >
                    {item.initials || 'HV'}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-medium italic leading-relaxed text-slate-700">
                    "{item.quote}"
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-50 pt-3.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-[13.5px] font-extrabold text-[#991B1B]">
                    — {item.authorName || item.role},{' '}
                    <span className="font-semibold text-slate-600">{item.role}</span>
                  </p>
                </div>
                <StarRow count={item.rating || 5} size={15} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
