'use client';

import { DewIcon } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';
import { triggerLeadNeed } from '@/lib/programsData';
import { PRICING_PLANS } from '@/lib/pricingAndFaqData';
import { trackEvent } from '@/lib/tracking';
import { PRICING_PLANS as DEFAULT_PRICING_PLANS } from '@/lib/pricingAndFaqData';

export default function PricingAndModesSection({ lmsUrl, title, subtitle, plans }) {
  const pricingPlans = Array.isArray(plans) && plans.length > 0 ? plans : DEFAULT_PRICING_PLANS;
  return (
    <section
      id="hoc-phi"
      className="warm-section-white relative scroll-mt-20 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/85 bg-emerald-50/90 px-4 py-1.5 text-[12.5px] font-bold text-emerald-800">
            <DewIcon name="Tag" weight="duotone" size={16} color="var(--dew-primary-600)" />
            <span>Minh bạch hình thức học &amp; học phí</span>
          </div>

          <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-[#374151] md:text-4xl">
            {title || (
              <>
                Chọn hình thức học{' '}
                <span className="text-[#dc2626]">phù hợp với bạn</span>
              </>
            )}
          </h2>

          <p className="mt-3 text-[15px] font-medium leading-[1.6] text-slate-600 sm:text-[16px]">
            {subtitle ||
              'Rõ ràng ngay từ đầu giữa Tự học trên nền tảng (LMS) và Kèm 1-1 trực tuyến cùng giảng viên qua Google Meet.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {pricingPlans.map((plan) => {
            const ctaClass =
              plan.ctaVariant === 'primary'
                ? 'edu-btn-fire inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-3 text-[14px] font-bold text-white whitespace-nowrap cursor-pointer'
                : plan.ctaVariant === 'dark'
                  ? 'mos-btn-dark inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-3 text-[14px] font-bold text-white whitespace-nowrap cursor-pointer'
                  : 'dew-btn-white inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-3 text-[14px] font-bold text-slate-800 whitespace-nowrap cursor-pointer';

            return (
              <article
                key={plan.id}
                className={`edu-card-pro reveal relative flex h-full flex-col overflow-hidden rounded-[24px] ${
                  plan.featured
                    ? 'border-2 border-[#F97316]/75 shadow-[0_24px_52px_-16px_rgba(234,88,12,0.22)]'
                    : 'border border-slate-200 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="h-[4px] w-full shrink-0"
                  style={{ background: plan.accentGradient }}
                />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11.5px] font-bold whitespace-nowrap ${plan.pillClass}`}
                    >
                      {plan.badge}
                    </span>
                    {plan.featured ? (
                      <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#C2410C]">
                        <DewIcon name="Star" weight="fill" size={14} className="text-[#F97316]" />
                        <span>Tiết kiệm nhất</span>
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 font-display text-[21px] font-extrabold tracking-tight text-[#374151]">
                    {plan.title}
                  </h3>

                  <div className="mt-3">
                    <p className="font-display text-[26px] font-extrabold leading-none tracking-tight text-[#374151] sm:text-[28px] tabular-nums">
                      {plan.price}
                    </p>
                    <p className="mt-1.5 text-[12.5px] font-semibold text-slate-500">
                      {plan.priceNote}
                    </p>
                  </div>

                  <p className="mt-4 text-[14px] font-medium leading-[1.6] text-slate-600">
                    {plan.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13.5px] font-medium leading-snug text-slate-700"
                      >
                        <DewIcon
                          name="CheckCircle"
                          weight="fill"
                          size={18}
                          className="mt-0.5 shrink-0 text-emerald-500"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-2.5 pt-7">
                    {plan.ctaType === 'lms' ? (
                      <a
                        href={lmsLink(lmsUrl, 'start', { track: plan.ctaTrack })}
                        onClick={() => trackEvent('InitiateTrial', { location: 'pricing', plan: plan.id })}
                        className={ctaClass}
                      >
                        <span>{plan.ctaLabel}</span>
                        <DewIcon name="ArrowRight" weight="bold" size={16} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          trackEvent('SelectPlan', { plan: plan.id });
                          triggerLeadNeed(plan.ctaNeed, plan.ctaNote);
                        }}
                        className={ctaClass}
                      >
                        <span>{plan.ctaLabel}</span>
                        <DewIcon name="ArrowRight" weight="bold" size={16} />
                      </button>
                    )}

                    {plan.secondaryLabel ? (
                      plan.secondaryType === 'lms' ? (
                        <a
                          href={lmsLink(lmsUrl, 'start', { track: plan.secondaryTrack || `${plan.id}-lms` })}
                          onClick={() => trackEvent('InitiateTrial', { location: 'pricing_secondary', plan: plan.id })}
                          className="dew-btn-white inline-flex min-h-[40px] w-full items-center justify-center px-4 py-2 text-[13px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          {plan.secondaryLabel}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            triggerLeadNeed(plan.secondaryNeed, plan.secondaryNote || plan.title)
                          }
                          className="dew-btn-white inline-flex min-h-[40px] w-full items-center justify-center px-4 py-2 text-[13px] font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
                        >
                          {plan.secondaryLabel}
                        </button>
                      )
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[12.5px] font-medium text-slate-500">
          Vào học thử 0đ hoàn toàn miễn phí — không cần thẻ ngân hàng, không tự động trừ tiền.
        </p>
      </div>
    </section>
  );
}
