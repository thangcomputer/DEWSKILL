'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight, Headphones, Star } from 'lucide-react';
import { CategoryVisual, CourseCardIcon } from './MegaMenuVisuals';

const TAG_TONE_CLASSES = {
  mint: 'bg-[#E6F7EE] text-[#047857]',
  sky: 'bg-[#E7F2FE] text-[#1D4ED8]',
  purple: 'bg-[#F3E8FF] text-[#7E22CE]',
  amber: 'bg-[#FEF3C7] text-[#B45309]',
  indigo: 'bg-[#EEF2FF] text-[#4338CA]',
};

/**
 * Mega Menu 3 cột chuẩn phong cách Giọt Nước 3D (Dewdrop Glossy) dùng chung cho cả 5 tab trên Header.
 */
export default function MegaMenu({
  menuKey,
  data,
  pointerLeftPx,
  onSelectItem,
  onPrimaryCta,
  onConsultCta,
  onExploreAll,
  onCloseMega,
  onMouseEnter,
  onMouseLeave,
}) {
  const [activeCatIdx, setActiveCatIdx] = useState(0);

  useEffect(() => {
    setActiveCatIdx(0);
  }, [menuKey]);

  if (!data || !Array.isArray(data.columns) || data.columns.length === 0) {
    return null;
  }

  const safeIdx = activeCatIdx < data.columns.length ? activeCatIdx : 0;
  const activeCol = data.columns[safeIdx];
  const itemCount = Array.isArray(activeCol.items) ? activeCol.items.length : 0;
  const mascotSrc = `/mascot/${data.featuredMascot || 'doc-sach'}.gif`;

  const handleCategoryKeyDown = (e, idx) => {
    const total = data.columns.length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveCatIdx((idx + 1) % total);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveCatIdx((idx - 1 + total) % total);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveCatIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveCatIdx(total - 1);
    }
  };

  return (
    <div
      id="dewskill-mega-menu"
      role="region"
      aria-label={data.eyebrow || 'Danh mục chương trình DewSkill'}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] z-50 w-[calc(100vw-2rem)] max-w-6xl before:content-[''] before:absolute before:-top-3.5 before:inset-x-0 before:h-3.5"
    >
      <div className="mega-enter relative">
        {/* Mũi nhọn trỏ lên tab đang mở trên Header */}
        {typeof pointerLeftPx === 'number' && pointerLeftPx > 24 ? (
          <span
            aria-hidden="true"
            style={{ left: `${pointerLeftPx}px` }}
            className="pointer-events-none absolute -top-[7px] z-20 h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-tl-[3px] border-l border-t border-slate-200/70 bg-white"
          />
        ) : null}

        {/* Khung chính chất liệu kính giọt nước 3D */}
        <div className="dew-mega-surface relative z-10 overflow-hidden rounded-[28px] border border-white/95">
          {/* Bố cục 3 cột chuẩn: Trái (245px) | Giữa (flex-1) | Phải (275px) */}
          <div className="grid gap-6 p-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[245px_minmax(0,1fr)_275px]">
            {/* ─── CỘT TRÁI (245px): TAB DANH MỤC CON ─── */}
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Chọn danh mục chương trình"
              className="flex flex-col gap-2 lg:border-r lg:border-emerald-100/80 lg:pr-5"
            >
              {data.columns.map((col, idx) => {
                const isSelected = idx === safeIdx;
                const descLine = col.tabDesc || col.shortDesc || col.range || '';

                return (
                  <button
                    key={col.id || col.title}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onMouseEnter={() => setActiveCatIdx(idx)}
                    onFocus={() => setActiveCatIdx(idx)}
                    onClick={() => setActiveCatIdx(idx)}
                    onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
                    className={`group relative flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-50/95 border-emerald-200/90 shadow-[0_8px_18px_-8px_rgba(16,185,129,0.2),inset_0_1px_0_#fff]'
                        : 'border-transparent bg-transparent hover:bg-slate-100/75'
                    }`}
                  >
                    {/* Thanh dọc xanh lá bên trái */}
                    <span
                      aria-hidden="true"
                      className={`h-10 w-1 shrink-0 rounded-full transition-colors duration-200 ${
                        isSelected ? 'bg-[#16A34A]' : 'bg-transparent'
                      }`}
                    />

                    {/* Icon 3D 40x40px đúng chủ đề */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                      <CategoryVisual visualKey={col.visualKey} className="h-10 w-10" />
                    </div>

                    {/* Tiêu đề 1 dòng + Mô tả tối đa 2 dòng */}
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block whitespace-nowrap text-[14px] leading-snug ${
                          isSelected
                            ? 'font-bold text-[#15803D]'
                            : 'font-semibold text-slate-900 group-hover:text-[#15803D]'
                        }`}
                      >
                        {col.name || col.title}
                      </span>
                      {descLine ? (
                        <p className="mt-0.5 line-clamp-2 text-[12px] font-normal leading-snug text-slate-600">
                          {descLine}
                        </p>
                      ) : null}
                    </div>

                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0.5 text-[#16A34A]'
                          : 'text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* ─── CỘT GIỮA (flex-1): DANH SÁCH KHÓA HỌC ─── */}
            <div role="tabpanel" className="min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-5 w-1 rounded-full bg-[#16A34A]" />
                  <h3 className="font-display text-[19px] font-extrabold tracking-tight text-slate-900">
                    {activeCol.heading || activeCol.title}
                  </h3>
                </div>
                <p className="mt-1 pl-3.5 text-[14px] font-medium text-slate-600">
                  {activeCol.subtitle}
                </p>

                {/* Lưới card: 4 mục -> 2x2; 3 mục -> card thứ 3 trải ngang col-span-2 */}
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {activeCol.items.map((item, idx) => {
                    const primaryTag =
                      Array.isArray(item.tags) && item.tags.length > 0
                        ? item.tags[0]
                        : item.pill
                          ? { text: item.pill, tone: 'sky' }
                          : null;
                    const stretchFull = itemCount === 3 && idx === 2;

                    return (
                      <div
                        key={item.label}
                        className={`group flex flex-col justify-between gap-2.5 rounded-2xl bg-white border border-slate-200/80 p-4 text-left shadow-[0_8px_22px_-10px_rgba(15,23,42,0.10),inset_0_1px_0_#fff] transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_14px_28px_-10px_rgba(16,185,129,0.18)] ${
                          stretchFull ? 'col-span-2' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectItem(item.action)}
                          className="flex w-full items-start gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] cursor-pointer"
                        >
                          {/* Hộp icon 3D bo tròn 44x44px */}
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white bg-slate-50/90 shadow-xs transition-colors group-hover:bg-white">
                            <CourseCardIcon iconKey={item.iconKey} className="h-9 w-9" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-[14.5px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#16A34A]">
                              {item.grade || item.label}
                            </p>
                            {item.program ? (
                              <p className="mt-0.5 line-clamp-2 text-[12.5px] font-normal leading-snug text-slate-600">
                                {item.program}
                              </p>
                            ) : null}
                          </div>
                        </button>

                        {(primaryTag || item.guideSlug) ? (
                          <div className="flex items-center justify-between gap-2 border-t border-slate-100/90 pt-2">
                            {primaryTag ? (
                              <span
                                className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-tight ${
                                  TAG_TONE_CLASSES[primaryTag.tone] || TAG_TONE_CLASSES.sky
                                }`}
                              >
                                {primaryTag.text}
                              </span>
                            ) : (
                              <span />
                            )}

                            {item.guideSlug ? (
                              <Link
                                href={`/bai-viet/${item.guideSlug}`}
                                onClick={() => onCloseMega?.()}
                                title={`Đọc bài hướng dẫn: ${item.grade || item.label}`}
                                className="inline-flex shrink-0 items-center whitespace-nowrap text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                              >
                                <span>Xem hướng dẫn</span>
                              </Link>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Thanh nổi bật gọn cho màn Tablet ngang 1024px-1279px */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-emerald-100/90 bg-gradient-to-r from-[#E0F2FE]/80 via-[#F0FDF4]/90 to-[#D1FAE5]/80 px-4 py-3 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95)] xl:hidden">
                <div className="flex min-w-0 items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mascotSrc}
                    alt={data.featuredTitle || 'DewSkill Mascot'}
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 object-contain drop-shadow-sm"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-[14px] font-extrabold text-slate-900">
                      {data.featuredTitle || 'Lộ trình học tập bài bản'}
                    </p>
                    <p className="truncate text-[12px] font-medium text-slate-600">
                      {data.featuredDesc || 'Khám phá chương trình phù hợp theo từng độ tuổi'}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onConsultCta(data.leadNeed)}
                    className="dew-btn-white inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-semibold text-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    <Headphones size={13} className="text-[#16A34A]" />
                    <span>Nhận tư vấn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onPrimaryCta(data.ctaSection, activeCol.id)}
                    className="dew-btn-primary inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 text-[12px] font-bold text-white cursor-pointer"
                  >
                    <span>{data.ctaLabel}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ─── CỘT PHẢI (275px): THẺ KÍNH MASCOT 3D NỔI BẬT ─── */}
            <aside className="hidden xl:flex flex-col items-center justify-between rounded-[24px] bg-gradient-to-b from-[#E0F2FE]/80 via-[#F0FDF4]/90 to-[#D1FAE5]/80 border border-emerald-100/90 shadow-[0_14px_32px_-12px_rgba(16,185,129,0.14),inset_0_2px_0_rgba(255,255,255,0.95)] p-6 text-center">
              <div className="flex flex-col items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mascotSrc}
                  alt={data.featuredTitle || 'DewSkill Mascot'}
                  width={112}
                  height={112}
                  className="mx-auto h-28 w-28 object-contain drop-shadow-md"
                />

                <h4 className="font-display mt-3 text-[17px] font-extrabold leading-snug text-slate-900">
                  {data.featuredTitle || 'Lộ trình học tập bài bản'}
                </h4>
                <p className="mt-1.5 line-clamp-2 text-[13px] font-medium leading-relaxed text-slate-600">
                  {data.featuredDesc || 'Khám phá chương trình phù hợp theo từng độ tuổi'}
                </p>
              </div>

              <div className="mt-5 w-full space-y-2.5">
                <button
                  type="button"
                  onClick={() => onPrimaryCta(data.ctaSection, activeCol.id)}
                  className="dew-btn-primary inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap px-5 py-3 text-sm font-bold text-white cursor-pointer"
                >
                  <span>{data.ctaLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onConsultCta(data.leadNeed)}
                  className="inline-flex w-full items-center justify-center gap-1.5 py-1.5 text-[13px] font-semibold text-slate-700 transition-colors hover:text-[#16A34A] hover:underline cursor-pointer"
                >
                  <Headphones size={14} className="shrink-0 text-[#16A34A]" />
                  <span>Nhận tư vấn lộ trình</span>
                </button>
              </div>
            </aside>
          </div>

          {/* ─── THANH ĐÁY MEGA MENU ─── */}
          <div className="flex flex-wrap items-center justify-center gap-4 border-t border-emerald-100/90 bg-emerald-50/85 px-6 py-3.5 text-center backdrop-blur-md">
            <button
              type="button"
              onClick={() => onExploreAll(data.ctaSection)}
              className="group inline-flex items-center justify-center gap-2 rounded-full px-3 py-0.5 text-sm font-bold text-slate-900 transition-colors hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] cursor-pointer"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white">
                <Star size={11} className="fill-white" />
              </span>
              <span>{data.bottomBarLabel || 'Khám phá tất cả chương trình'}</span>
            </button>

            <Link
              href={
                data.guideCategory
                  ? `/bai-viet?nhom=${encodeURIComponent(data.guideCategory)}`
                  : '/bai-viet'
              }
              onClick={() => onCloseMega?.()}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-[0_6px_16px_-6px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] transition hover:bg-white hover:text-[#16A34A]"
            >
              <BookOpen size={13} className="text-[#16A34A]" />
              <span>Đọc bài hướng dẫn nhóm này</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
