'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { BrandMark } from './Header';
import { lmsLink } from '@/lib/lms';
import { DEWSKILL_CONTACT_INFO } from '@/lib/footerAndConsultData';

const COURSE_SUBMENU = [
  { href: '/khoa-hoc', label: 'Tất cả khóa học', desc: 'Tìm chương trình phù hợp với mục tiêu', icon: 'BookOpen', tag: 'Hệ thống khóa học', tone: 'mint' },
  { href: '/tin-hoc-lop-1-12', label: 'Tin học Lớp 1–12', desc: 'Lộ trình từ Tiểu học đến THPT chuẩn SGK', icon: 'GraduationCap', tag: 'Học sinh', tone: 'sky' },
  { href: '/nguoi-di-lam', label: 'Tin học Người đi làm', desc: 'Excel, Word, PowerPoint thực tế trên file công việc', icon: 'Briefcase', tag: 'Người đi làm', tone: 'amber' },
  { href: '/luyen-thi-mos', label: 'Luyện thi MOS – IC3', desc: 'Luyện Project, thi thử và ôn đúng mục tiêu', icon: 'Certificate', tag: 'Chứng chỉ quốc tế', tone: 'purple' },
];

const MAIN_LINKS = [
  { href: '/', label: 'Trang chủ' },
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/khoa-hoc', label: 'Khóa học', hasDropdown: true },
  { href: '/bai-viet', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/lien-he', label: 'Liên hệ' },
];

const COURSE_PREFIXES = ['/khoa-hoc', '/tin-hoc-lop-1-12', '/nguoi-di-lam', '/luyen-thi-mos'];

export default function WarmTutorHeader({ site }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const phoneDisplay = site?.hotline || DEWSKILL_CONTACT_INFO.hotline;
  const addressDisplay = site?.address || DEWSKILL_CONTACT_INFO.address || '13Q Phan Cát Tựu, P. An Lạc, TP.HCM';
  const fbUrl = site?.facebookUrl || 'https://facebook.com';
  const ytUrl = site?.youtubeUrl || 'https://youtube.com';
  const ttUrl = site?.tiktokUrl || 'https://tiktok.com';

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
    setCoursesOpen(false);
  }, [pathname]);

  const isRouteActive = (href) => {
    if (href === '/') return pathname === '/';
    if (href === '/khoa-hoc') {
      return COURSE_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setDrawerOpen(false);
    if (q) {
      router.push(`/bai-viet?q=${encodeURIComponent(q)}`);
    } else {
      router.push('/bai-viet');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-[0_4px_18px_-10px_rgba(153,27,27,0.18)]">
        {/* Branded red utility bar */}
        <div className="bg-[#991B1B] text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5 text-[12px] sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <span className="hidden md:inline-flex items-center gap-1.5 truncate font-medium text-white/90">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-current text-rose-200" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
                </svg>
                <span className="truncate">{addressDisplay}</span>
              </span>
              <span className="hidden md:block h-3.5 w-px bg-white/25" aria-hidden="true" />
              <a
                href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#FDE047] transition whitespace-nowrap"
              >
                <DewIcon name="PhoneCall" weight="fill" size={13} className="text-rose-200" />
                <span className="tabular-nums">{phoneDisplay}</span>
              </a>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={lmsLink(site?.lmsUrl, 'login')}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FDE047] transition whitespace-nowrap"
              >
                <DewIcon name="GraduationCap" weight="fill" size={14} className="text-rose-200" />
                <span>Đăng nhập LMS</span>
              </a>

              <div className="hidden sm:flex items-center gap-1.5 pl-1">
                <a
                  href={fbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1877F2] text-white text-[10px] font-black hover:opacity-90"
                >
                  f
                </a>
                <a
                  href={ytUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EF4444] text-white hover:opacity-90"
                >
                  <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </a>
                <a
                  href={ttUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white hover:opacity-90"
                >
                  <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current" aria-hidden="true">
                    <path d="M16 3h3a4 4 0 0 0 3 3v3a7 7 0 0 1-3-.7V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V3z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main White Navigation Bar */}
        <div className="mx-auto flex h-[66px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Mở menu điều hướng"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-[#FEF2F2] text-[#991B1B] lg:hidden cursor-pointer"
            >
              <DewIcon name="List" weight="bold" size={19} />
            </button>

            <Link
              href="/"
              aria-label={site?.brandName || 'GiaSuTinHoc24h'}
              className="group inline-flex items-center shrink-0"
            >
              <BrandMark name={site?.brandName || 'GiaSuTinHoc24h'} logoUrl={site?.logoUrl} />
            </Link>
          </div>

          <nav aria-label="Menu chính" className="hidden lg:flex items-center gap-1">
            {MAIN_LINKS.map((item) => {
              const active = isRouteActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setCoursesOpen(true)}
                    onMouseLeave={() => setCoursesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      onFocus={() => setCoursesOpen(true)}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14px] font-bold transition whitespace-nowrap ${
                        active
                          ? 'bg-[#DC2626] text-white shadow-sm'
                          : 'text-slate-700 hover:bg-[#FEF2F2] hover:text-[#991B1B]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <DewIcon
                        name="CaretDown"
                        weight="bold"
                        size={13}
                        className={`transition-transform duration-150 ${coursesOpen ? 'rotate-180' : ''}`}
                      />
                    </Link>

                    {coursesOpen ? (
                      <div className="absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 pt-3">
                        <div
                          onMouseEnter={() => setCoursesOpen(true)}
                          onMouseLeave={() => setCoursesOpen(false)}
                          className="mega-enter overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_28px_70px_-24px_rgba(15,23,42,.48)]"
                        >
                          <div className="grid grid-cols-[260px_1fr]">
                            <div className="relative overflow-hidden bg-gradient-to-br from-[#FEE2E2] via-[#FFF7F7] to-[#EAF4FF] p-5">
                              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full border-[18px] border-white/55" />
                              <span className="relative inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/90 px-3 py-1 text-[11px] font-black text-red-800">
                                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                                Học theo mục tiêu
                              </span>
                              <h3 className="relative mt-4 text-[19px] font-black leading-[1.25] text-[#374151]">
                                Chọn khóa học phù hợp với trình độ
                              </h3>
                              <p className="relative mt-2 text-[12.5px] font-medium leading-relaxed text-slate-600">
                                Học trực tiếp 1-1 qua Google Meet, kết hợp lộ trình tự học LMS.
                              </p>
                              <Link
                                href="/khoa-hoc"
                                onClick={() => setCoursesOpen(false)}
                                className="relative mt-4 inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-2 text-[12.5px] font-black text-white shadow-sm transition hover:bg-red-800"
                              >
                                Xem tất cả khóa học
                                <DewIcon name="ArrowRight" weight="bold" size={13} />
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-2 p-3">
                              {COURSE_SUBMENU.slice(1).map((sub) => {
                                const subActive = pathname === sub.href;
                                return (
                                  <Link
                                    key={sub.href}
                                    href={sub.href}
                                    onClick={() => setCoursesOpen(false)}
                                    className={`group flex min-h-[112px] flex-col rounded-[16px] border p-3.5 transition ${
                                      subActive
                                        ? 'border-red-300 bg-red-50'
                                        : 'border-slate-100 bg-white hover:-translate-y-0.5 hover:border-red-200 hover:bg-[#FFF8F8] hover:shadow-[0_12px_24px_-20px_rgba(15,23,42,.35)]'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-red-50 text-red-700">
                                        <DewIcon name={sub.icon} weight="duotone" size={18} />
                                      </span>
                                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[9.5px] font-black text-slate-500">
                                        {sub.tag}
                                      </span>
                                    </div>
                                    <span className="mt-3 block text-[13.5px] font-black leading-snug text-[#374151] group-hover:text-red-700">
                                      {sub.label}
                                    </span>
                                    <span className="mt-1 line-clamp-2 text-[11.5px] font-medium leading-relaxed text-slate-500">
                                      {sub.desc}
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[14px] font-bold transition whitespace-nowrap ${
                    active
                      ? 'bg-[#DC2626] text-white shadow-sm'
                      : 'text-slate-700 hover:bg-[#FEF2F2] hover:text-[#991B1B]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Search Input + Mobile Quick CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm kiếm..."
                aria-label="Tìm kiếm bài viết tin học"
                className="w-40 xl:w-48 rounded-full border border-red-200/90 bg-[#FEF2F2]/60 py-1.5 pl-3.5 pr-8 text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#DC2626] focus:bg-white focus:ring-2 focus:ring-red-100"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="absolute right-2.5 text-[#991B1B] hover:text-[#DC2626] cursor-pointer"
              >
                <DewIcon name="MagnifyingGlass" weight="bold" size={15} />
              </button>
            </form>

            <Link
              href="/lien-he"
              className="edu-btn-fire inline-flex md:hidden items-center justify-center px-3.5 py-2 text-[12.5px]"
            >
              Tư vấn 1-1
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-[2px] transition-opacity lg:hidden ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        aria-label="Menu di động"
        className={`fixed inset-y-0 left-0 z-50 flex w-[310px] max-w-[86vw] flex-col bg-white shadow-2xl transition-transform duration-200 ease-out lg:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[66px] items-center justify-between border-b border-red-100 px-4">
          <BrandMark name={site?.brandName || 'GiaSuTinHoc24h'} logoUrl={site?.logoUrl} />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Đóng menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 text-[#991B1B] cursor-pointer"
          >
            <DewIcon name="X" weight="bold" size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm bài viết..."
              className="w-full rounded-full border border-red-200 bg-[#FEF2F2] py-2.5 pl-4 pr-10 text-[13.5px] font-medium text-slate-800 outline-none focus:border-[#DC2626] focus:bg-white"
            />
            <button type="submit" aria-label="Tìm" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#991B1B]">
              <DewIcon name="MagnifyingGlass" weight="bold" size={16} />
            </button>
          </form>

          <nav className="space-y-1">
            {MAIN_LINKS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-bold transition ${
                      active ? 'bg-[#FEE2E2] text-[#991B1B]' : 'text-slate-800 hover:bg-[#FEF2F2]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <DewIcon name="ArrowRight" weight="bold" size={14} className="text-red-600" />
                  </Link>

                  {item.hasDropdown ? (
                    <div className="ml-3 mt-1 space-y-0.5 border-l-2 border-red-100 pl-3">
                      {COURSE_SUBMENU.slice(1).map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setDrawerOpen(false)}
                          className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13.5px] font-semibold transition ${
                            pathname === sub.href
                              ? 'bg-[#FEF2F2] text-[#991B1B]'
                              : 'text-slate-600 hover:bg-[#FEF2F2] hover:text-[#991B1B]'
                          }`}
                        >
                          <DewIcon name={sub.icon} weight="duotone" size={15} color="#B91C1C" />
                          <span>{sub.label}</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-red-100 bg-[#FEF2F2] p-4 space-y-2.5">
          <Link
            href="/lien-he"
            onClick={() => setDrawerOpen(false)}
            className="edu-btn-fire flex w-full items-center justify-center gap-2 px-5 py-3 text-[14px]"
          >
            <span>Đặt lịch học thử 1-1</span>
            <DewIcon name="ArrowRight" weight="bold" size={15} />
          </Link>
          <a
            href={lmsLink(site?.lmsUrl, 'login')}
            className="flex w-full items-center justify-center rounded-full border border-red-300 bg-white px-5 py-2.5 text-[14px] font-bold text-[#991B1B]"
          >
            Đăng nhập LMS
          </a>
        </div>
      </aside>
    </>
  );
}
