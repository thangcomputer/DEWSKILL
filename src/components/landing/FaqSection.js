'use client';

import { useMemo, useState } from 'react';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '@/lib/pricingAndFaqData';

export default function FaqSection({ items, showFilters = false }) {
  const faqItems = Array.isArray(items) && items.length > 0 ? items : FAQ_ITEMS;
  const [activeCategory, setActiveCategory] = useState('all');
  const [openId, setOpenId] = useState(faqItems[0]?.id || '');

  const visibleItems = useMemo(() => {
    if (!showFilters || activeCategory === 'all') return faqItems;
    return faqItems.filter((item) => item.category === activeCategory);
  }, [faqItems, showFilters, activeCategory]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <section
      id="hoi-dap"
      data-scroll-motion
      className="relative scroll-mt-20 bg-white py-14 lg:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-[#FEF2F2] px-4 py-1.5 text-[12.5px] font-bold text-[#991B1B]">
            <DewIcon name="Question" weight="duotone" size={16} color="#B91C1C" />
            <span>Câu hỏi thường gặp</span>
          </div>

          <h2 className="mt-4 font-display heading-balance text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] text-[#991B1B] md:text-4xl">
            Giải đáp nhanh trước khi{' '}
            <span className="text-[#DC2626]">bắt đầu học</span>
          </h2>
        </div>

        {showFilters ? (
          <div
            role="tablist"
            aria-label="Lọc câu hỏi theo chủ đề"
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    const nextFirst =
                      cat.id === 'all'
                        ? faqItems[0]?.id
                        : faqItems.find((i) => i.category === cat.id)?.id;
                    if (nextFirst) setOpenId(nextFirst);
                  }}
                  className={`rounded-full px-4 py-2 text-[13px] font-bold transition whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#DC2626] text-white shadow-sm'
                      : 'border border-emerald-200 bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="reveal-stagger mt-8 space-y-3">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`reveal-fade overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-[#DC2626]/55 bg-[#FEF2F2] shadow-[0_14px_32px_-22px_rgba(153,27,27,.55)]'
                    : 'border-slate-200/90 bg-white hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_10px_24px_-18px_rgba(153,27,27,.45)]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                >
                  <span className="font-display text-[15px] font-bold leading-snug text-[#374151] sm:text-[16px]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-emerald-300 bg-[#FEE2E2] text-[#991B1B]'
                        : 'border-emerald-100 bg-[#FEF2F2] text-emerald-700'
                    }`}
                  >
                    <DewIcon
                      name="CaretDown"
                      weight="bold"
                      size={16}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {isOpen ? (
                  <div
                    id={`panel-${item.id}`}
                    className="border-t border-emerald-100 px-5 py-4 text-[14.5px] font-medium leading-[1.65] text-slate-700"
                  >
                    {item.a}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
