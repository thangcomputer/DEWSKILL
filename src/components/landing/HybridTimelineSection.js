'use client';

import { DewIcon } from '@/components/dewskill/DewIcon';
import { HYBRID_PILLARS, WEEKLY_LEARNING_TIMELINE } from '@/lib/pricingAndFaqData';
import { triggerLeadNeed } from '@/lib/programsData';

export default function HybridTimelineSection() {
  return (
    <section
      id="cach-hoc"
      data-scroll-motion
      className="warm-section-white scroll-mt-20 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#FFF7ED] px-4 py-1.5 text-[12.5px] font-bold text-[#C2410C]">
            <DewIcon name="Sparkle" weight="duotone" size={15} color="#EA580C" />
            <span>Mô hình kết hợp 2 trong 1</span>
          </span>

          <h2 className="mt-4 font-display heading-balance text-[28px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#991B1B] sm:text-4xl">
            Không tự bơi một mình —{' '}
            <span className="text-[#DC2626]">Kèm 1-1</span> kết hợp tự học thông minh
          </h2>

          <p className="mt-3 text-[15px] font-medium leading-[1.65] text-stone-600 sm:text-[16px]">
            Học trực tiếp cùng thầy cô qua Google Meet giúp tháo gỡ nhanh chỗ khó, đồng thời lộ trình video ngắn và bài tập tự động trên LMS giúp bạn luyện đều tay cả tuần.
          </p>
        </div>

        {/* 2 Bento Pillars with real visual previews */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {HYBRID_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`edu-card-pro ${idx === 0 ? 'reveal-left' : 'reveal-right'} overflow-hidden rounded-[24px] ${
                idx === 0
                  ? 'border border-emerald-200/90 bg-[#FEF2F2]'
                  : 'border border-emerald-100 bg-white'
              }`}
            >
              <div className="edu-card-topline" />
              <div className="edu-photo-frame relative aspect-[16/10] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={idx === 0 ? '/instructors/meet-1on1-studio.png' : '/screenshots/tong-quan-luyen-tap.png'}
                  alt={idx === 0 ? 'Buổi học Online 1 kèm 1 qua Google Meet cùng giảng viên' : 'Giao diện lộ trình tự học và luyện tập trên LMS GiaSuTinHoc24h'}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-extrabold text-white shadow-sm ${
                    idx === 0 ? 'bg-[#991B1B]' : 'bg-[#EA580C]'
                  }`}
                >
                  <DewIcon name={pillar.icon} weight="fill" size={13} className="text-white" />
                  <span>{idx === 0 ? 'Google Meet 1-1' : 'Tự học LMS 24/7'}</span>
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-[19px] font-extrabold text-[#991B1B]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[14.5px] font-medium leading-[1.65] text-slate-600">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 1-Week Sample Timeline */}
        <div className="mt-8 rounded-[28px] border border-stone-200 bg-[#FAFAF9] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#dc2626]">
                Nhịp học mẫu trong 1 tuần
              </p>
              <h3 className="mt-1 font-display text-[20px] font-extrabold text-[#374151] sm:text-[23px]">
                Một tuần học của học viên diễn ra thế nào?
              </h3>
            </div>
            <p className="text-[13px] font-medium text-stone-500">
              Lịch học linh hoạt ca sáng, tối &amp; cuối tuần
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WEEKLY_LEARNING_TIMELINE.map((step) => (
              <div
                key={step.day}
                className={`flex h-full flex-col rounded-2xl border p-4 sm:p-5 transition-colors ${
                  step.highlight
                    ? 'border-[#F97316]/60 bg-white shadow-sm ring-1 ring-orange-200'
                    : 'border-emerald-100 bg-white/90'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${
                      step.highlight
                        ? 'bg-[#EA580C] text-white'
                        : 'bg-[#FEE2E2] text-[#991B1B]'
                    }`}
                  >
                    {step.day}
                  </span>
                  <DewIcon
                    name={step.icon}
                    weight="duotone"
                    size={20}
                    color={step.highlight ? '#EA580C' : '#B91C1C'}
                  />
                </div>

                <p
                  className={`mt-3 text-[11.5px] font-bold uppercase tracking-wide ${
                    step.highlight ? 'text-[#EA580C]' : 'text-[#B91C1C]'
                  }`}
                >
                  {step.mode}
                </p>
                <h4 className="mt-1 font-display text-[15.5px] font-extrabold leading-snug text-[#374151]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-stone-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 pt-5">
            <p className="text-[13.5px] font-medium text-stone-600">
              Bạn bận đột xuất? Chỉ cần báo trước để giảng viên dời buổi Meet phù hợp và vẫn giữ nguyên tiến độ LMS.
            </p>
            <button
              type="button"
              onClick={() => triggerLeadNeed('Kèm 1-1 trực tuyến theo yêu cầu', 'Sắp lịch học thử 1-1 theo khung giờ rảnh')}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#dc2626] hover:text-[#b91c1c] whitespace-nowrap cursor-pointer"
            >
              <span>Đặt lịch học thử 1-1 theo giờ bạn rảnh</span>
              <DewIcon name="ArrowRight" weight="bold" size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
