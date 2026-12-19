'use client';

import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import Mascot from './Mascot';
import { lmsLink } from '@/lib/lms';
import { JOURNEY_DEFAULT_STEPS } from '@/lib/journeyAndNewsData';

function StepVisualIcon({ idx }) {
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

function renderCtaHeadline(rawTitle) {
  const defaultTitle = 'Học thử miễn phí ngay hôm nay!';
  if (rawTitle && rawTitle !== defaultTitle) {
    return rawTitle;
  }

  return 'Học thử miễn phí ngay hôm nay';
}

/**
 * Dải CTA nền tối kiến trúc (.bg-modern-dark) + Lộ trình 4 bước gọn (#lo-trinh).
 */
export default function FreeTrialCtaSection({ site, lmsUrl }) {
  const badgeText = site?.ctaBadge || 'BẮT ĐẦU MIỄN PHÍ KHÔNG RỦI RO';
  const points =
    Array.isArray(site?.ctaPoints) && site.ctaPoints.length > 0
      ? site.ctaPoints
      : [
          'Miễn phí 100% tài khoản học thử',
          'Tự do luyện tập câu hỏi mỗi ngày',
          'Tích điểm XP và đồng bộ tiến độ Web/Mobile',
        ];
  const steps =
    Array.isArray(site?.journeySteps) && site.journeySteps.length > 0
      ? site.journeySteps
      : JOURNEY_DEFAULT_STEPS;

  return (
    <section className="bg-modern-dark relative border-t border-slate-800 py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Khối CTA chính */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Cột Trái */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-emerald-400">
              {badgeText}
            </p>

            <h2 className="font-display heading-balance mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
              {renderCtaHeadline(site?.ctaTitle)}
            </h2>

            <p className="mt-4 max-w-xl text-[15px] font-normal leading-[1.6] text-slate-300 sm:text-[16px]">
              {site?.ctaSubtitle ||
                'Tạo tài khoản nhanh bằng số điện thoại để học thử các chặng đầu tiên, xem video hướng dẫn và làm bài tập thực hành miễn phí.'}
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-medium text-slate-200">
              {points.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <DewIcon name="CheckCircle" weight="fill" size={18} className="text-emerald-400 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={lmsLink(lmsUrl, 'start')}
                className="dew-btn-primary group inline-flex min-h-[46px] items-center justify-center gap-2 px-7 py-3 text-[14.5px] whitespace-nowrap"
              >
                <span>{site?.ctaPrimaryText || 'Đăng ký học miễn phí ngay'}</span>
                <DewIcon
                  name="ArrowRight"
                  weight="bold"
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href={lmsLink(lmsUrl, 'login')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap"
              >
                <span>{site?.ctaSecondaryText || 'Đã có tài khoản? Đăng nhập'}</span>
              </a>
            </div>
          </div>

          {/* Cột Phải: Linh vật duy nhất trên trang chủ đặt gọn trong khung tối */}
          <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
            <div className="flex w-full max-w-[340px] flex-col items-center rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-center">
              {site?.ctaMascotImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={site.ctaMascotImage}
                  alt="Linh vật GiaSuTinHoc24h học thử miễn phí"
                  className="h-36 w-36 object-contain"
                />
              ) : (
                <Mascot name="tot-nghiep-vui-ve" size={140} />
              )}

              <p className="mt-4 text-[13px] font-medium tabular-nums text-slate-300">
                {site?.ctaFooterNote || 'Hơn 1.000+ học viên đã tham gia tự học mỗi ngày'}
              </p>
            </div>
          </div>
        </div>

        {/* Dải 4 bước hành trình gọn tích hợp ngay bên dưới (giữ neo #lo-trinh) */}
        <div id="lo-trinh" className="mt-12 scroll-mt-24 border-t border-slate-800 pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-emerald-400">
                QUY TRÌNH BẮT ĐẦU
              </p>
              <h3 className="font-display heading-balance mt-1 text-[20px] font-bold tracking-tight text-white sm:text-[22px]">
                {site?.journeyTitle || 'Hành trình 4 bước cùng GiaSuTinHoc24h'}
              </h3>
            </div>
            <p className="max-w-md text-[13.5px] text-slate-400">
              {site?.journeySubtitle ||
                'Lộ trình 4 bước đơn giản từ người mới bắt đầu đến thành thạo tin học văn phòng.'}
            </p>
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => {
              const stepNum = String(step.n || idx + 1).padStart(2, '0');
              return (
                <li
                  key={step.n || idx + 1}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <div className="flex items-center justify-between">
                    <DewIconBox size="md">
                      <StepVisualIcon idx={idx} />
                    </DewIconBox>
                    <span className="font-mono text-[12px] font-bold tabular-nums text-slate-400">
                      BƯỚC {stepNum}
                    </span>
                  </div>
                  <h4 className="font-display mt-3.5 text-[15.5px] font-bold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-300">
                    {step.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
