'use client';

import { DewIcon } from '@/components/dewskill/DewIcon';
import { INSTRUCTOR_PROFILE, STUDENT_REVIEW_SLOTS } from '@/lib/trustAndReviewsData';
import { scrollToSection } from '@/lib/programsData';

/**
 * Khối Đội ngũ Giảng dạy (Thắng Tin Học) & Khung Phản hồi Học viên.
 * Bố cục bất đối xứng 2 phần trên nền trắng sạch sẽ.
 */
export default function TrustAndReviewsSection() {
  return (
    <section className="relative border-t border-slate-200/80 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ─── PHẦN 1: ĐỘI NGŨ GIẢNG VIÊN ─── */}
        <div
          id="giang-vien"
          className="grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          {/* Cột trái: Vị trí ảnh giảng viên thật + ảnh giao diện lộ trình thật */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:grid-cols-1">
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-6 text-center sm:col-span-7 lg:col-span-1">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
                  <DewIcon name="Camera" weight="duotone" size={22} color="var(--dew-primary-600)" />
                </span>
                <p className="font-display mt-3 text-[14px] font-bold text-[#0A0F1C]">
                  {INSTRUCTOR_PROFILE.name}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#64748B]">
                  Vị trí ảnh chân dung giảng viên hoặc buổi hướng dẫn lớp thực tế (chờ cập nhật ảnh thật)
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 sm:col-span-5 lg:hidden xl:flex xl:items-center xl:gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/screenshots/lo-trinh-chang.png"
                  alt="Ảnh chụp màn hình lộ trình học theo chặng trên hệ thống Thắng Tin Học"
                  className="h-24 w-full rounded-lg object-cover object-top xl:h-16 xl:w-28 xl:shrink-0"
                />
                <div className="pt-2 xl:pt-0">
                  <p className="font-display text-[12.5px] font-bold text-[#0A0F1C]">Hệ thống Thắng Tin Học</p>
                  <p className="text-[12px] text-[#64748B]">Giáo trình &amp; bài tập phân theo từng chặng thực tế</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải: Nội dung chuyên môn */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#15803D]">
              ĐỘI NGŨ GIẢNG DẠY · THẮNG TIN HỌC
            </p>

            <h2 className="font-display heading-balance mt-2.5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0A0F1C] sm:text-[32px] lg:text-[36px]">
              Được xây dựng bởi giảng viên tin học thực chiến
            </h2>

            <p className="mt-3 text-[15px] leading-[1.65] text-[#475569] sm:text-[16px]">
              {INSTRUCTOR_PROFILE.summary}
            </p>

            <ul className="mt-5 space-y-3">
              {INSTRUCTOR_PROFILE.credentials.map((line) => (
                <li key={line} className="flex items-start gap-2 text-[14.5px] font-medium text-[#0A0F1C]">
                  <DewIcon
                    name="CheckCircle"
                    weight="fill"
                    size={18}
                    className="text-emerald-500 shrink-0 mt-0.5"
                  />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('tu-van')}
                className="dew-btn-white inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
              >
                <DewIcon name="UsersThree" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span>Nhận tư vấn lộ trình cùng giảng viên</span>
                <DewIcon name="ArrowRight" weight="bold" size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* ─── PHẦN 2: CẢM NHẬN HỌC VIÊN & PHỤ HUYNH ─── */}
        <div
          id="cam-nhan"
          className="mt-16 scroll-mt-24 border-t border-slate-200/80 pt-14"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#15803D]">
                PHẢN HỒI THỰC TẾ
              </p>
              <h2 className="font-display heading-balance mt-2 text-[26px] font-bold leading-[1.22] tracking-[-0.02em] text-[#0A0F1C] sm:text-[32px]">
                Học viên và phụ huynh nói gì về GiaSuTinHoc24h
              </h2>
            </div>

            <p className="text-[13px] font-medium text-[#64748B]">
              Khung sẵn sàng cập nhật trích dẫn và ảnh chứng chỉ học viên thật
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STUDENT_REVIEW_SLOTS.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-medium text-slate-700">
                    {slot.audience}
                  </span>
                  <div className="inline-flex items-center gap-0.5 shrink-0" aria-label="Đánh giá 5 trên 5 sao">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <DewIcon key={idx} name="Star" weight="fill" size={16} className="text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="mt-4 flex-1 text-[14px] italic leading-[1.65] text-[#475569]">
                  “{slot.quoteSlot}”
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-slate-200/80 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dashed border-slate-300 bg-white text-[11px] font-semibold text-slate-400">
                    Ảnh
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-bold text-[#0F172A]">
                      {slot.placeholderName}
                    </p>
                    <p className="truncate text-[12px] text-[#64748B]">
                      {slot.placeholderMeta}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
