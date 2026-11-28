import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import DewBubbles from '@/components/landing/DewBubbles';
import { lmsLink } from '@/lib/lms';
import {
  LEGAL_DOCUMENTS,
  LEGAL_META,
  getLegalDocument,
} from '../../../../shared/legal/termsAndPrivacy.mjs';

export default function LegalDocumentView({ type = 'terms', site }) {
  const activeTab = type === 'privacy' ? 'privacy' : 'terms';
  const doc = getLegalDocument(activeTab);
  const registerUrl = lmsLink(site?.lmsUrl, 'start');
  const loginUrl = lmsLink(site?.lmsUrl, 'login');

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#F0F9FF] via-[#F7FCFA] to-[#ECFDF5] text-[#0F172A]">
      <DewBubbles variant="a" />

      {/* Header gọn đồng bộ với /bai-viet */}
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="dew-btn-white inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
            >
              <ArrowLeft size={15} />
              <span>Trang chủ</span>
            </Link>
            <Link href="/" className="hidden sm:inline-flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site?.logoUrl || '/brand/logo.webp'}
                alt={site?.brandName || 'DewSkill'}
                className="h-8 object-contain"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <nav
              aria-label="Chuyển tài liệu pháp lý"
              className="inline-flex rounded-full border border-emerald-100 bg-white/90 p-1 shadow-sm"
            >
              <Link
                href="/dieu-khoan"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                  activeTab === 'terms'
                    ? 'bg-[#15803D] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#15803D]'
                }`}
              >
                <Scale size={13} />
                <span>Điều khoản</span>
              </Link>
              <Link
                href="/bao-mat"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                  activeTab === 'privacy'
                    ? 'bg-[#15803D] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#15803D]'
                }`}
              >
                <ShieldCheck size={13} />
                <span>Bảo mật</span>
              </Link>
            </nav>

            <a
              href={registerUrl}
              className="dew-btn-primary hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-[13px]"
            >
              <Sparkles size={14} />
              <span>Học thử miễn phí</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cột mục lục bên trái */}
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-24">
              <div className="dew-card rounded-[24px] p-5">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-slate-500">
                  Mục lục tài liệu
                </p>
                <ul className="mt-3 space-y-1.5">
                  {doc.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block rounded-xl px-3 py-2 text-[13px] font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-[#15803D]"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border border-emerald-200/80 bg-[#F0FDF4]/90 p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-bold text-[#15803D]">
                  <Phone size={15} />
                  <span>Liên hệ &amp; Giải đáp</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Mọi thắc mắc về quyền lợi học viên, bảo mật dữ liệu hoặc yêu cầu xóa tài khoản được hỗ trợ trực tiếp:
                </p>
                <div className="mt-3 space-y-1.5 text-[13px] font-semibold text-[#0F172A]">
                  <div>Hỗ trợ kỹ thuật LMS: {LEGAL_META.supportHotline}</div>
                  <div>Tư vấn lộ trình: {site?.hotline || LEGAL_META.consultHotline}</div>
                </div>
              </div>
            </div>
          </aside>

          {/* Cột nội dung chính */}
          <article className="lg:col-span-8">
            <div className="dew-card rounded-[28px] p-6 sm:p-10">
              <div className="border-b border-emerald-100/80 pb-6">
                <span className="dew-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-semibold text-[#15803D]">
                  {activeTab === 'privacy' ? <ShieldCheck size={14} /> : <FileText size={14} />}
                  <span>
                    Hiệu lực từ {doc.updatedAt} · Phiên bản {LEGAL_META.version}
                  </span>
                </span>

                <h1 className="mt-4 text-[26px] font-extrabold leading-[1.2] tracking-tight text-[#0F172A] sm:text-[34px]">
                  {doc.title}
                </h1>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569]">
                  {doc.subtitle}
                </p>

                <div className="mt-5 rounded-2xl border border-emerald-100 bg-white/80 p-4 sm:p-5">
                  <p className="text-[11.5px] font-bold uppercase tracking-wider text-slate-500">
                    Điểm cốt lõi cần biết
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {doc.summaryBullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#0F172A]"
                      >
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#15803D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 space-y-8">
                {doc.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2 className="text-[18px] font-bold tracking-tight text-[#0F172A] sm:text-[20px]">
                      {section.title}
                    </h2>
                    <div className="mt-2.5 space-y-3 text-[15px] leading-[1.7] text-[#475569]">
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {Array.isArray(section.bullets) && section.bullets.length > 0 ? (
                      <ul className="mt-3 space-y-2 rounded-2xl border border-slate-200/70 bg-slate-50/75 p-4">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-slate-700"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-100/80 pt-6">
                <p className="text-[12.5px] text-[#64748B]">
                  {site?.copyright || `© 2026 ${LEGAL_META.brandName}. Bản quyền thuộc về Thắng Tin Học.`}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={activeTab === 'terms' ? '/bao-mat' : '/dieu-khoan'}
                    className="dew-btn-white px-4 py-2 text-[13px] font-semibold"
                  >
                    Xem{' '}
                    {activeTab === 'terms'
                      ? LEGAL_DOCUMENTS.privacy.title
                      : LEGAL_DOCUMENTS.terms.title}
                  </Link>
                  <a href={loginUrl} className="dew-btn-primary px-4 py-2 text-[13px]">
                    Đăng nhập học tập
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
