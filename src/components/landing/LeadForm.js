'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { DewIcon } from '@/components/dewskill/DewIcon';
import CourseSelectDropdown from './CourseSelectDropdown';
import { DEWSKILL_EVENTS } from '@/lib/programsData';
import {
  CONSULT_NEEDS,
  CONSULT_NEED_OPTIONS,
  DEWSKILL_CONTACT_INFO,
  resolveConsultNeed,
} from '@/lib/footerAndConsultData';

const VN_PHONE_REGEX = /^(?:\+?84|0)(?:3|5|7|8|9)\d{8}$/;

export default function LeadForm({ site, hotline }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    need: CONSULT_NEEDS[0],
    website: '',
  });
  const [state, setState] = useState({ status: 'idle', message: '' });
  const [contextNote, setContextNote] = useState('');
  const [highlighted, setHighlighted] = useState(false);

  const phoneDisplay = hotline || site?.hotline || DEWSKILL_CONTACT_INFO.hotline;
  const phoneHref = `tel:${phoneDisplay.replace(/\s+/g, '')}`;
  const emailDisplay = site?.email || DEWSKILL_CONTACT_INFO.email;
  const supportHours = site?.supportHours || DEWSKILL_CONTACT_INFO.supportHours;
  const zaloHref = site?.zaloUrl || 'https://zalo.me/0984623486';

  useEffect(() => {
    let highlightTimer = null;
    const onSelectLeadNeed = (event) => {
      const mappedNeed = resolveConsultNeed(event?.detail?.need);
      const nextNote = event?.detail?.note || '';
      setForm((prev) => ({ ...prev, need: mappedNeed }));
      setContextNote(nextNote);
      setState({ status: 'idle', message: '' });
      setHighlighted(true);
      if (highlightTimer) clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => setHighlighted(false), 1800);
    };

    window.addEventListener(DEWSKILL_EVENTS.SELECT_LEAD_NEED, onSelectLeadNeed);
    return () => {
      window.removeEventListener(DEWSKILL_EVENTS.SELECT_LEAD_NEED, onSelectLeadNeed);
      if (highlightTimer) clearTimeout(highlightTimer);
    };
  }, []);

  const setField = (key) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    if (state.status === 'error') {
      setState({ status: 'idle', message: '' });
    }
  };

  async function submit(event) {
    event.preventDefault();
    const cleanedName = form.name.trim();
    const normalizedPhone = form.phone.replace(/[\s.-]/g, '');

    if (cleanedName.length < 2) {
      setState({
        status: 'error',
        message: 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).',
      });
      return;
    }

    if (!VN_PHONE_REGEX.test(normalizedPhone)) {
      setState({
        status: 'error',
        message: 'Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 chữ số, VD: 0984 623 486).',
      });
      return;
    }

    setState({ status: 'loading', message: '' });
    try {
      const payload = {
        ...form,
        name: cleanedName,
        phone: form.phone.trim(),
        need: contextNote ? `${form.need} (${contextNote})`.slice(0, 120) : form.need,
      };
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || 'Không gửi được');
      setState({ status: 'done', message: '' });
      setContextNote('');
    } catch (error) {
      setState({ status: 'error', message: error.message });
    }
  }

  return (
    <section
      id="tu-van"
      className="consult-dewdrop-section consult-sky-bg relative z-30 scroll-mt-20 overflow-visible pt-10 pb-14 lg:pt-14 lg:pb-20"
    >
      {/* Trang trí giọt sương 3D và đồi cỏ xanh mờ ở nền ngoài */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="hero-dew-bubble absolute left-6 top-12 h-6 w-6 opacity-80" />
        <span className="hero-dew-bubble absolute right-[18%] top-6 h-10 w-10 sm:h-12 sm:w-12 opacity-65" />
        <span className="hero-dew-bubble absolute -left-4 top-[38%] h-14 w-14 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute -right-4 top-[36%] h-16 w-16 opacity-80" />
        <span className="hero-dew-bubble hidden sm:block absolute right-10 bottom-20 h-10 w-10 opacity-85" />

        {/* Đồi cỏ xanh mờ dưới chân section */}
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[84px] w-full sm:h-[115px]"
        >
          <path
            d="M0 90 C280 28, 580 56, 860 92 C1100 120, 1290 36, 1440 62 L1440 150 L0 150 Z"
            fill="#A7E8AC"
            fillOpacity="0.65"
          />
          <path
            d="M0 112 C260 64, 520 112, 820 82 C1080 56, 1270 100, 1440 86 L1440 150 L0 150 Z"
            fill="url(#consultMeadowGrad)"
          />
          <defs>
            <linearGradient id="consultMeadowGrad" x1="720" y1="60" x2="720" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#86EFAC" stopOpacity="0.82" />
              <stop offset="1" stopColor="#4ADE80" stopOpacity="0.65" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`dew-card relative mx-auto max-w-5xl !rounded-[32px] overflow-visible transition-all duration-300 ${
            highlighted ? 'ring-4 ring-emerald-200 border-emerald-400' : ''
          }`}
        >
          {/* Thanh nhấn 4px gradient xanh ngọc ở cạnh trên cùng */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[4px] overflow-hidden rounded-t-[32px]"
          >
            <div className="h-full w-full bg-gradient-to-r from-[#34D399] via-[#10B981] to-[#16A34A]" />
          </div>

          <div className="grid grid-cols-1 items-center gap-8 p-8 md:p-12 lg:grid-cols-12">
            {/* Cột Trái */}
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left lg:col-span-6">
              {/* Mascot giọt nước 3D DewSkill kèm bóng đèn sáng */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mascot/y-tuong.gif"
                alt="Mascot GiaSuTinHoc24h đồng hành tư vấn lộ trình học"
                width={128}
                height={128}
                className="h-28 w-28 shrink-0 object-contain drop-shadow-[0_14px_24px_rgba(21,128,61,0.22)] sm:h-32 sm:w-32"
              />

              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-[12.5px] font-bold text-emerald-800">
                  Tư vấn miễn phí
                </div>

                <h2 className="mt-3 font-display heading-balance text-[28px] font-extrabold leading-[1.18] tracking-[-0.025em] text-slate-900 sm:text-[32px]">
                  Cần bạn{' '}
                  <span className="relative inline-block text-[#16A34A]">
                    đồng hành?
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

                <p className="mt-3 text-[14.5px] font-medium leading-[1.6] text-slate-700">
                  {site?.leadSubtitle ||
                    'Để lại số điện thoại, chúng tôi sẽ hướng dẫn bạn tạo tài khoản và bắt đầu lộ trình tự học.'}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <a
                    href={phoneHref}
                    className="dew-btn-white inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold text-slate-700 whitespace-nowrap"
                  >
                    <DewIcon name="PhoneCall" weight="duotone" size={18} color="var(--dew-primary-600)" />
                    <span>
                      Hotline:{' '}
                      <strong className="font-extrabold tabular-nums text-slate-900">
                        {phoneDisplay}
                      </strong>
                    </span>
                  </a>

                  <a
                    href={zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dew-btn-white inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold text-slate-700 whitespace-nowrap"
                  >
                    <DewIcon name="ChatCircleDots" weight="duotone" size={18} color="var(--dew-primary-600)" />
                    <span>Chat Zalo</span>
                  </a>
                </div>

                <div className="mt-3.5 flex flex-col gap-1.5 text-[13px] font-medium text-slate-600">
                  <a
                    href={`mailto:${emailDisplay}`}
                    className="inline-flex w-fit items-center gap-2 hover:text-[#16A34A]"
                  >
                    <DewIcon name="EnvelopeSimple" weight="duotone" size={18} color="var(--dew-primary-600)" />
                    <span>Email: {emailDisplay}</span>
                  </a>
                  <div className="inline-flex w-fit items-center gap-2 tabular-nums">
                    <DewIcon name="Clock" weight="duotone" size={18} color="var(--dew-primary-600)" />
                    <span>Giờ hỗ trợ: {supportHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cột Phải */}
            <div className="lg:col-span-6">
              {state.status === 'done' ? (
                <div className="flex flex-col items-center gap-3 rounded-3xl border border-emerald-200 bg-emerald-50/90 px-6 py-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[#16A34A]">
                    <DewIcon name="CheckCircle" weight="fill" size={32} className="text-emerald-500" />
                  </span>
                  <p className="text-[18px] font-extrabold text-slate-900">
                    Đã nhận thông tin của bạn!
                  </p>
                  <p className="max-w-sm text-[14px] font-medium text-slate-600">
                    Cố vấn GiaSuTinHoc24h sẽ liên hệ qua điện thoại / Zalo trong thời gian sớm nhất.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: '', phone: '', need: CONSULT_NEEDS[0], website: '' });
                      setState({ status: 'idle', message: '' });
                    }}
                    className="dew-btn-white mt-2 px-5 py-2 text-[13px] font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Gửi thêm yêu cầu khác
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-3.5">
                  {contextNote ? (
                    <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-2 text-[12.5px] font-semibold text-[#16A34A]">
                      <span className="inline-flex items-center gap-2 truncate">
                        <DewIcon name="Sparkle" weight="duotone" size={16} color="var(--dew-primary-600)" />
                        <span className="truncate">Quan tâm: {contextNote}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setContextNote('')}
                        className="shrink-0 text-[12px] font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Đổi
                      </button>
                    </div>
                  ) : null}

                  <input
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={setField('website')}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="relative">
                    <DewIcon
                      name="User"
                      weight="duotone"
                      size={18}
                      color="var(--dew-primary-600)"
                      className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2"
                    />
                    <input
                      type="text"
                      placeholder="Họ và tên (Học viên / Phụ huynh)"
                      value={form.name}
                      onChange={setField('name')}
                      required
                      className="w-full rounded-full border border-emerald-100/90 bg-white/80 py-3.5 pl-11 pr-5 text-[14px] font-medium text-slate-900 placeholder:text-slate-500 backdrop-blur-md shadow-[inset_0_2px_5px_rgba(14,165,233,0.06),0_1px_0_rgba(255,255,255,0.9)] outline-none transition-all duration-200 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                    />
                  </div>

                  <div className="relative">
                    <DewIcon
                      name="PhoneCall"
                      weight="duotone"
                      size={18}
                      color="var(--dew-primary-600)"
                      className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2"
                    />
                    <input
                      type="tel"
                      placeholder="Số điện thoại / Zalo"
                      inputMode="tel"
                      value={form.phone}
                      onChange={setField('phone')}
                      required
                      className="w-full rounded-full border border-emerald-100/90 bg-white/80 py-3.5 pl-11 pr-5 text-[14px] font-medium text-slate-900 placeholder:text-slate-500 backdrop-blur-md shadow-[inset_0_2px_5px_rgba(14,165,233,0.06),0_1px_0_rgba(255,255,255,0.9)] outline-none transition-all duration-200 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                    />
                  </div>

                  <CourseSelectDropdown
                    options={CONSULT_NEED_OPTIONS}
                    value={form.need}
                    onChange={(nextNeed) => {
                      setForm((prev) => ({ ...prev, need: nextNeed }));
                      if (state.status === 'error') {
                        setState({ status: 'idle', message: '' });
                      }
                    }}
                  />

                  {state.status === 'error' ? (
                    <p
                      role="alert"
                      className="rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-[13px] font-medium text-red-700"
                    >
                      {state.message}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={state.status === 'loading'}
                    className="dew-btn-primary inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-bold text-white whitespace-nowrap disabled:opacity-60 cursor-pointer"
                  >
                    {state.status === 'loading' ? (
                      <DewIcon name="CircleNotch" weight="bold" size={18} className="animate-spin" />
                    ) : null}
                    <span>{site?.leadButtonText || 'Gửi thông tin tư vấn'}</span>
                    <DewIcon name="ArrowRight" weight="bold" size={16} />
                  </button>

                  <p className="pt-0.5 text-center text-[11.5px] leading-relaxed text-slate-600">
                    Bằng việc gửi thông tin, bạn đồng ý với{' '}
                    <Link href="/dieu-khoan" className="font-semibold text-[#16A34A] hover:underline">
                      Điều khoản sử dụng
                    </Link>{' '}
                    &amp;{' '}
                    <Link href="/bao-mat" className="font-semibold text-[#16A34A] hover:underline">
                      Chính sách bảo mật
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
