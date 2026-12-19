'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';
import {
  MEGA_MENUS,
  NAV_MENUS,
  scrollToSection,
  triggerK12Band,
  triggerLeadNeed,
  triggerMosSubject,
} from '@/lib/programsData';
import MegaMenu from './MegaMenu';
import { CourseCardIcon } from './MegaMenuVisuals';

const EXPLORE_LINKS = [
  { href: '#trai-nghiem', label: 'Trải nghiệm', icon: 'PlayCircle' },
  { href: '#tinh-nang', label: 'Tính năng', icon: 'Sparkle' },
  { href: '#lo-trinh', label: 'Lộ trình', icon: 'Target' },
  { href: '#poster', label: 'Poster & Tin', icon: 'BookOpen' },
  { href: '#tu-van', label: 'Nhận tư vấn', icon: 'ChatCircleDots' },
];

const MENU_ICONS = {
  k12: 'GraduationCap',
  mos: 'Certificate',
  student: 'Student',
  worker: 'Briefcase',
  cert: 'Exam',
};

export function BrandMark({ name = 'GiaSuTinHoc24h', logoUrl }) {
  const logo = logoUrl || '/brand/logo.webp';
  return (
    <span className="inline-flex items-center py-0.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt={name}
        className="h-8 sm:h-9 md:h-10 w-auto max-h-10 object-contain transition-transform duration-200 group-hover:scale-[1.02]"
      />
    </span>
  );
}

export default function Header({ site }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMega, setOpenMega] = useState(null);
  const [pointerLeftPx, setPointerLeftPx] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState('k12');
  const [mobileSubBand, setMobileSubBand] = useState('primary');
  const [activeSection, setActiveSection] = useState('');

  const headerRef = useRef(null);
  const navBtnRefs = useRef({});
  const closeHoverTimerRef = useRef(null);

  const updatePointerPosition = useCallback((key) => {
    if (typeof window === 'undefined' || !key) return;
    const btnEl = navBtnRefs.current[key];
    const megaMaxWidth = Math.min(window.innerWidth - 32, 1152);
    const megaLeftEdge = (window.innerWidth - megaMaxWidth) / 2;
    if (btnEl) {
      const rect = btnEl.getBoundingClientRect();
      const center = rect.left + rect.width / 2 - megaLeftEdge;
      setPointerLeftPx(Math.max(36, Math.min(megaMaxWidth - 36, center)));
    }
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (openMega && navBtnRefs.current[openMega]) {
          navBtnRefs.current[openMega].focus();
        }
        setDrawerOpen(false);
        setOpenMega(null);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMega(null);
      }
    };
    const onResize = () => {
      if (openMega) updatePointerPosition(openMega);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('resize', onResize);
      if (closeHoverTimerRef.current) clearTimeout(closeHoverTimerRef.current);
    };
  }, [openMega, updatePointerPosition]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const sectionOrder = NAV_MENUS.map((m) => m.sectionId);
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (window.scrollY < 220) {
          setActiveSection('');
          ticking = false;
          return;
        }
        let found = '';
        for (const id of sectionOrder) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom > 220) {
            found = id;
            break;
          }
        }
        setActiveSection(found);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cancelHoverClose = useCallback(() => {
    if (closeHoverTimerRef.current) {
      clearTimeout(closeHoverTimerRef.current);
      closeHoverTimerRef.current = null;
    }
  }, []);

  const scheduleHoverClose = useCallback(() => {
    cancelHoverClose();
    closeHoverTimerRef.current = setTimeout(() => {
      setOpenMega(null);
    }, 220);
  }, [cancelHoverClose]);

  const openMenuWithPointer = useCallback(
    (key) => {
      cancelHoverClose();
      setOpenMega(key);
      updatePointerPosition(key);
    },
    [cancelHoverClose, updatePointerPosition],
  );

  const handleLogoClick = (e) => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      e.preventDefault();
      setOpenMega(null);
      setDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.location.hash) {
        window.history.pushState(null, '', '/');
      }
    }
  };

  const executeItemAction = useCallback(
    (action) => {
      setOpenMega(null);
      setDrawerOpen(false);
      if (!action) return;
      if (action.type === 'k12') {
        triggerK12Band(action.band, action.gradeId || '');
        return;
      }
      if (action.type === 'mos') {
        triggerMosSubject(action.subject);
        return;
      }
      if (action.type === 'lead') {
        triggerLeadNeed(action.need, action.note || '');
        return;
      }
      if (action.type === 'lms') {
        window.location.href = lmsLink(site?.lmsUrl, action.key || 'start', action.params || null);
        return;
      }
      if (action.type === 'section' && action.sectionId) {
        scrollToSection(action.sectionId);
      }
    },
    [site?.lmsUrl],
  );

  const handlePrimaryCta = useCallback(
    (sectionId, colId) => {
      setOpenMega(null);
      setDrawerOpen(false);
      if (openMega === 'k12' && (colId === 'primary' || colId === 'middle' || colId === 'high')) {
        triggerK12Band(colId);
        return;
      }
      scrollToSection(sectionId);
    },
    [openMega],
  );

  const handleConsultCta = useCallback((leadNeed) => {
    setOpenMega(null);
    setDrawerOpen(false);
    triggerLeadNeed(leadNeed);
  }, []);

  const handleExploreAll = useCallback((sectionId) => {
    setOpenMega(null);
    setDrawerOpen(false);
    scrollToSection(sectionId);
  }, []);

  const activeMegaData = openMega ? MEGA_MENUS[openMega] : null;

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleHoverClose}
        onMouseEnter={cancelHoverClose}
        className="sticky top-0 z-50 pointer-events-none px-4 lg:px-6 pt-2.5 sm:pt-3.5 transition-all duration-200"
      >
        <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-2 lg:gap-3 rounded-full border border-white/95 bg-white/90 px-4 lg:px-6 py-1.5 sm:py-2 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md">
          {/* Left: Hamburger + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenMega(null);
                setDrawerOpen(true);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-[#15803D] active:scale-95 lg:hidden cursor-pointer"
              aria-label="Mở menu điều hướng"
              title="Mở menu"
            >
              <DewIcon name="List" weight="bold" size={20} />
            </button>

            <Link
              href="/"
              onClick={handleLogoClick}
              aria-label={site?.brandName || 'GiaSuTinHoc24h'}
              title="Về đầu trang GiaSuTinHoc24h"
              className="group inline-flex items-center pl-0.5 sm:pl-1 transition-transform duration-200 active:scale-95 cursor-pointer"
            >
              <BrandMark name={site?.brandName || 'GiaSuTinHoc24h'} logoUrl={site?.logoUrl} />
            </Link>
          </div>

          {/* Center Desktop Navigation matching floating pill header reference */}
          <nav className="hidden min-w-0 items-center gap-0.5 lg:flex xl:gap-1" aria-label="Menu chương trình đào tạo GiaSuTinHoc24h">
            {NAV_MENUS.map((item) => {
              const isOpen = openMega === item.key;
              const isCurrent = activeSection === item.sectionId;
              const iconName = MENU_ICONS[item.key] || 'GraduationCap';
              return (
                <button
                  key={item.key}
                  ref={(el) => {
                    navBtnRefs.current[item.key] = el;
                  }}
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? 'dewskill-mega-menu' : undefined}
                  onMouseEnter={() => openMenuWithPointer(item.key)}
                  onClick={() => {
                    if (isOpen) {
                      setOpenMega(null);
                    } else {
                      openMenuWithPointer(item.key);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2 xl:px-3 py-2 text-[13px] xl:text-[13.5px] font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] cursor-pointer ${
                    isOpen
                      ? 'bg-emerald-50 text-[#15803D]'
                      : isCurrent
                        ? 'bg-emerald-50/80 text-[#15803D]'
                        : 'text-slate-800 hover:bg-slate-100/70 hover:text-[#15803D]'
                  }`}
                >
                  <DewIcon
                    name={iconName}
                    weight="duotone"
                    size={20}
                    color="var(--dew-primary-600)"
                  />
                  <span>{item.label}</span>
                  <DewIcon
                    name="CaretDown"
                    weight="bold"
                    size={16}
                    className={`transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#059669]' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Auth Action Buttons -> Straight to LMS FreePortalPage */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={lmsLink(site?.lmsUrl, 'login')}
              className="hero-btn-white hidden sm:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-[13px] whitespace-nowrap"
            >
              Đăng nhập
            </a>
            <a
              href={lmsLink(site?.lmsUrl, 'start')}
              className="hero-btn-emerald inline-flex items-center justify-center px-3.5 sm:px-4 xl:px-5 py-2 text-[13px] whitespace-nowrap"
            >
              <span className="hidden sm:inline">Đăng ký học thử</span>
              <span className="sm:hidden">Học thử</span>
            </a>
          </div>
        </div>

        {/* Backdrop & Floating Centered Mega Menu */}
        {activeMegaData ? (
          <div className="pointer-events-auto">
            <div
              aria-hidden="true"
              onClick={() => setOpenMega(null)}
              onMouseEnter={scheduleHoverClose}
              className="hidden lg:block absolute inset-x-0 top-full h-screen z-40 bg-slate-900/20 backdrop-blur-[1px]"
            />
            <MegaMenu
              menuKey={openMega}
              data={activeMegaData}
              pointerLeftPx={pointerLeftPx}
              onSelectItem={executeItemAction}
              onPrimaryCta={handlePrimaryCta}
              onConsultCta={handleConsultCta}
              onExploreAll={handleExploreAll}
              onCloseMega={() => setOpenMega(null)}
              onMouseEnter={cancelHoverClose}
              onMouseLeave={scheduleHoverClose}
            />
          </div>
        ) : null}
      </header>

      {/* OFF-CANVAS MOBILE / TABLET PORTRAIT DRAWER (< 1024px) */}
      <div
        className={`fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[340px] max-w-[90vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Menu điều hướng di động"
      >
        <div className="flex items-center justify-between border-b border-dew-100 px-4 py-3">
          <Link href="/" onClick={handleLogoClick} className="flex items-center">
            <BrandMark name={site?.brandName || 'GiaSuTinHoc24h'} logoUrl={site?.logoUrl} />
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:scale-95 cursor-pointer"
            aria-label="Đóng menu"
          >
            <DewIcon name="X" weight="bold" size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden px-3.5 py-3.5 space-y-4">
          <div className="space-y-2">
            <p className="px-1 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
              Chương trình đào tạo &amp; Luyện thi
            </p>
            {NAV_MENUS.map((nav) => {
              const iconName = MENU_ICONS[nav.key] || 'GraduationCap';
              const isExpanded = mobileAccordion === nav.key;
              const mega = MEGA_MENUS[nav.key];
              return (
                <div key={nav.key} className="rounded-2xl border border-slate-200/85 bg-slate-50/60 overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => {
                      const nextKey = mobileAccordion === nav.key ? '' : nav.key;
                      setMobileAccordion(nextKey);
                      if (nextKey && MEGA_MENUS[nextKey]?.columns?.[0]?.id) {
                        setMobileSubBand(MEGA_MENUS[nextKey].columns[0].id);
                      }
                    }}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-[13.5px] font-extrabold transition-colors cursor-pointer ${
                      isExpanded ? 'bg-[#EAF8F1] text-[#066E44]' : 'text-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <DewIconBox size="sm" className={isExpanded ? 'border-emerald-300' : ''}>
                        <DewIcon
                          name={iconName}
                          weight="duotone"
                          size={20}
                          color="var(--dew-primary-600)"
                        />
                      </DewIconBox>
                      <span className="truncate">{nav.shortLabel}</span>
                    </span>
                    <DewIcon
                      name="CaretDown"
                      weight="bold"
                      size={16}
                      className={`transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#059669]' : 'text-slate-400'
                      }`}
                    />
                  </button>

                  {isExpanded && mega ? (
                    <div className="border-t border-slate-200/70 bg-white p-2.5 space-y-2">
                      {/* Sub-accordion theo từng cấp học (Tiểu học / THCS / THPT...) */}
                      {mega.columns.map((col) => {
                        const subId = col.id || col.title;
                        const isSubOpen = mobileSubBand === subId;
                        return (
                          <div key={subId} className="rounded-xl border border-slate-200/80 overflow-hidden">
                            <button
                              type="button"
                              aria-expanded={isSubOpen}
                              onClick={() => setMobileSubBand((prev) => (prev === subId ? '' : subId))}
                              className={`flex min-h-[46px] w-full items-center justify-between gap-2 px-3 py-2 text-left transition-colors cursor-pointer ${
                                isSubOpen ? 'bg-[#F2FBF6] text-[#066E44]' : 'bg-slate-50/70 text-slate-800'
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="text-[13px] font-extrabold">{col.name || col.title}</span>
                                {col.range ? (
                                  <span className="ml-1 text-[11.5px] font-semibold text-slate-500">{col.range}</span>
                                ) : null}
                                {col.shortDesc ? (
                                  <p className="text-[11px] font-medium text-slate-500 truncate">{col.shortDesc}</p>
                                ) : null}
                              </div>
                              <DewIcon
                                name="CaretDown"
                                weight="bold"
                                size={16}
                                className={`transition-transform duration-150 ${
                                  isSubOpen ? 'rotate-180 text-[#059669]' : 'text-slate-400'
                                }`}
                              />
                            </button>

                            {isSubOpen ? (
                              <div className="divide-y divide-slate-100 bg-white px-2 py-1">
                                {col.items.map((entry) => (
                                  <div
                                    key={entry.label}
                                    className="flex min-h-[52px] w-full items-center gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-[#F5FBF8]"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => executeItemAction(entry.action)}
                                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                                    >
                                      <CourseCardIcon iconKey={entry.iconKey} />
                                      <div className="min-w-0 flex-1">
                                        <p className="text-[13px] font-bold text-slate-900 leading-tight">
                                          {entry.grade || entry.label}
                                        </p>
                                        {entry.program ? (
                                          <p className="mt-0.5 text-[11.5px] font-medium text-slate-500 truncate">
                                            {entry.program}
                                          </p>
                                        ) : null}
                                      </div>
                                    </button>
                                    {entry.guideSlug ? (
                                      <Link
                                        href={`/bai-viet/${entry.guideSlug}`}
                                        onClick={() => setDrawerOpen(false)}
                                        className="shrink-0 whitespace-nowrap rounded-full border border-emerald-200 bg-[#F0FDF4] px-2.5 py-1 text-[11px] font-semibold text-[#15803D]"
                                      >
                                        Hướng dẫn
                                      </Link>
                                    ) : (
                                      <DewIcon name="ArrowRight" weight="bold" size={16} className="text-slate-400" />
                                    )}
                                  </div>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        );
                      })}

                      {/* Mobile CTA của nhóm chương trình */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handlePrimaryCta(mega.ctaSection, mobileSubBand)}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#088754] px-2.5 py-2 text-[11.5px] font-bold text-white whitespace-nowrap cursor-pointer"
                        >
                          <span className="truncate">{mega.ctaLabel}</span>
                          <DewIcon name="ArrowRight" weight="bold" size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleConsultCta(mega.leadNeed)}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#BFE7D3] bg-[#ECF8F2] px-2.5 py-2 text-[11.5px] font-bold text-[#066E44] whitespace-nowrap cursor-pointer"
                        >
                          <DewIcon name="ChatCircleDots" weight="duotone" size={18} color="var(--dew-primary-600)" />
                          <span className="truncate">Nhận tư vấn</span>
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="space-y-1">
            <p className="px-1 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
              Khám phá nền tảng
            </p>
            {EXPLORE_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  scrollToSection(item.href);
                }}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-dew-50 hover:text-dew-800 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <DewIcon name={item.icon} weight="duotone" size={18} color="var(--dew-primary-600)" />
                  <span>{item.label}</span>
                </span>
                <DewIcon name="ArrowRight" weight="bold" size={16} className="text-slate-300" />
              </button>
            ))}
            <Link
              href="/bai-viet"
              onClick={() => setDrawerOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-bold text-[#15803D] transition hover:bg-[#F0FDF4]"
            >
              <span className="inline-flex items-center gap-2">
                <DewIcon name="BookOpen" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span>Thư viện bài viết &amp; hướng dẫn</span>
              </span>
              <DewIcon name="ArrowRight" weight="bold" size={16} color="var(--dew-primary-600)" />
            </Link>
          </div>
        </div>

        <div className="border-t border-dew-100 p-4 space-y-2 bg-dew-50/30">
          <a
            href={lmsLink(site?.lmsUrl, 'start')}
            onClick={() => setDrawerOpen(false)}
            className="btn-primary w-full !py-2.5 text-sm text-center inline-flex items-center justify-center gap-2 shadow-md whitespace-nowrap"
          >
            <span>Đăng ký học thử 0đ</span>
            <DewIcon name="ArrowRight" weight="bold" size={16} />
          </a>
          <a
            href={lmsLink(site?.lmsUrl, 'login')}
            onClick={() => setDrawerOpen(false)}
            className="btn-ghost w-full !py-2.5 text-sm text-center inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            Đăng nhập tự học GiaSuTinHoc24h
          </a>
          <a
            href={lmsLink(site?.lmsUrl, 'courseLogin')}
            onClick={() => setDrawerOpen(false)}
            className="w-full py-1 text-xs text-center text-slate-500 hover:text-dew-700 font-semibold inline-flex items-center justify-center gap-2 transition"
          >
            <span>Học viên theo khóa? Đăng nhập LMS</span>
            <DewIcon name="ArrowRight" weight="bold" size={16} />
          </a>

          <div className="pt-2 border-t border-dew-100/80 flex flex-col gap-1.5 text-center text-xs text-slate-500">
            {site?.hotline ? (
              <p className="inline-flex items-center justify-center gap-2 font-semibold">
                <DewIcon name="PhoneCall" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span>
                  Hotline: <strong className="text-slate-800">{site.hotline}</strong>
                </span>
              </p>
            ) : null}
            {site?.zaloUrl ? (
              <a
                href={site.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-bold text-dew-700 hover:underline"
              >
                <DewIcon name="ChatCircleDots" weight="duotone" size={18} color="var(--dew-primary-600)" />
                <span>Chat Zalo hỗ trợ 24/7</span>
              </a>
            ) : null}
          </div>
        </div>
      </aside>
    </>
  );
}
