'use client';

import { Briefcase, GraduationCap, Star, UserRound } from 'lucide-react';
import { TESTIMONIALS_DATA } from '@/lib/testimonialsData';

const AVATAR_ICONS = {
  user: UserRound,
  'grad-cap': GraduationCap,
  briefcase: Briefcase,
};

const AVATAR_STYLES = {
  emerald: 'bg-emerald-50/90 text-emerald-700 border-emerald-200/80',
  sky: 'bg-sky-50/90 text-sky-700 border-sky-200/80',
  amber: 'bg-amber-50/90 text-amber-700 border-amber-200/80',
};

function StarRow({ count = 5, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Đánh giá ${count} trên 5 sao`}>
      {Array.from({ length: count }).map((_, idx) => (
        <Star
          key={idx}
          size={size}
          className="fill-amber-400 text-amber-500 shrink-0"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/**
 * Section "Học viên và phụ huynh nói gì về DewSkill"
 * theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function TestimonialsSection() {
  return (
    <section
      id="cam-nhan"
      className="testimonials-dewdrop-section testimonials-sky-bg relative scroll-mt-20 overflow-hidden py-10 lg:py-14"
    >
      {/* Các hạt giọt nước 3D mờ trang trí ở góc */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="hero-dew-bubble absolute left-6 top-14 h-6 w-6 opacity-80" />
        <span className="hero-dew-bubble absolute right-[20%] top-6 h-10 w-10 sm:h-12 sm:w-12 opacity-65" />
        <span className="hero-dew-bubble absolute -left-4 top-[40%] h-14 w-14 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute -right-4 bottom-24 h-12 w-12 opacity-80" />
        <span className="hero-dew-bubble absolute left-10 bottom-8 h-8 w-8 opacity-80" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header 2 bên */}
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-emerald-50/85 px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-emerald-800 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12)] backdrop-blur-md">
              <span>PHẢN HỒI THỰC TẾ</span>
            </div>

            <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-slate-900 md:text-4xl">
              Học viên và phụ huynh nói gì về{' '}
              <span className="relative inline-block text-[#16A34A]">
                DewSkill
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#F59E0B]"
                >
                  <path
                    d="M3 10.5C56 3.2 124 2.2 177 8.5"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="inline-flex flex-col items-start gap-1 self-start rounded-2xl border border-white/95 bg-white/90 px-4 py-2.5 backdrop-blur-md shadow-[0_10px_24px_-8px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] md:items-end md:self-auto">
            <StarRow count={5} size={15} />
            <span className="text-[12.5px] font-semibold text-slate-600">
              Đánh giá từ học viên &amp; phụ huynh
            </span>
          </div>
        </div>

        {/* Lưới 3 thẻ phản hồi */}
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS_DATA.map((item) => {
            const AvatarIcon = AVATAR_ICONS[item.avatarIcon] || UserRound;
            const avatarToneClass = AVATAR_STYLES[item.avatarTone] || AVATAR_STYLES.emerald;

            return (
              <article
                key={item.id}
                className="dew-card group flex h-full flex-col overflow-hidden"
              >
                {/* Thanh màu nhấn 4px cạnh trên */}
                <div
                  aria-hidden="true"
                  className="h-[4px] w-full shrink-0"
                  style={{ background: item.accentGradient || item.accentColor }}
                />

                <div className="flex flex-1 flex-col p-6">
                  {/* Pill nhóm + 5 sao vàng */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11.5px] font-bold ${item.pillClass}`}
                    >
                      {item.pill}
                    </span>

                    <StarRow count={item.rating || 5} size={14} />
                  </div>

                  {/* Trích dẫn chữ đứng dễ đọc */}
                  <p className="mt-4 text-[14.5px] font-normal leading-relaxed text-slate-800">
                    “{item.quote}”
                  </p>

                  {/* Ảnh chứng chỉ / kết quả thực tế (tự hiển thị khi điền URL) */}
                  {item.certificateImageUrl ? (
                    <div className="mt-4 overflow-hidden rounded-2xl border border-white/90 bg-white/75 shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.certificateImageUrl}
                        alt={item.certificateAlt || item.program}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                  ) : null}

                  {/* Dải tóm tắt kết quả */}
                  <div
                    className={`mt-5 rounded-2xl px-4 py-2.5 text-center text-sm font-medium ${item.resultClass}`}
                  >
                    {item.resultStrip}
                  </div>

                  {/* Chân card: Avatar tròn kính mờ 44x44px + Vai trò & tên chương trình */}
                  <div className="mt-auto flex items-center gap-3 border-t border-slate-200/60 pt-5 mt-5">
                    {item.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.avatarUrl}
                        alt={item.role}
                        width={44}
                        height={44}
                        className="h-11 w-11 shrink-0 rounded-full border border-white object-cover shadow-sm"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-[inset_0_1px_1px_#fff] backdrop-blur-sm ${avatarToneClass}`}
                      >
                        <AvatarIcon size={20} strokeWidth={2} />
                      </span>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-[14px] font-bold text-slate-900">
                        {item.role}
                      </p>
                      <p className="truncate text-[12.5px] font-medium text-slate-600">
                        {item.program}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
