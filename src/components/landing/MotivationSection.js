'use client';

import { MOTIVATION_CARDS } from '@/lib/motivationData';
import MotivationCard from './MotivationCard';
import DewBubbles from './DewBubbles';

function renderMotivationHeadline(customTitle) {
  const defaultTitle = 'Tự học mà vẫn có động lực';
  if (customTitle && customTitle !== defaultTitle) {
    return customTitle;
  }

  return (
    <>
      Tự học mà vẫn{' '}
      <span className="text-[#15803D]">có động lực</span>
    </>
  );
}

/**
 * Section "Tự học mà vẫn có động lực".
 * Nền trắng sạch, bố cục lưới 2x2 cân đối, giữ chữ rõ nét dễ đọc.
 */
export default function MotivationSection({ site }) {
  const cards = (
    site?.featuresCards && site.featuresCards.length > 0
      ? site.featuresCards
      : MOTIVATION_CARDS
  ).map((item, idx) => {
    const base = MOTIVATION_CARDS[idx] || MOTIVATION_CARDS[0];
    return {
      ...base,
      ...item,
      points:
        Array.isArray(item.points) && item.points.length > 0
          ? item.points
          : base.points,
    };
  });

  return (
    <section
      id="tinh-nang"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/80 bg-gradient-to-b from-[#F0F9FF] via-[#F7FCFA] to-[#ECFDF5] py-16 lg:py-24"
    >
      <DewBubbles variant="b" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header căn giữa */}
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 className="text-[28px] font-bold leading-[1.25] tracking-[-0.015em] text-[#0F172A] sm:text-[32px] lg:text-[36px]">
            {renderMotivationHeadline(site?.featuresTitle)}
          </h2>

          <p className="mt-3 text-[15px] font-normal leading-[1.6] text-[#475569] sm:text-[16px]">
            {site?.featuresSubtitle ||
              'Mỗi ngày 10–15 phút để nắm chắc kiến thức và thực hành đều đặn.'}
          </p>
        </div>

        {/* Lưới 2x2 Card Tính năng */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((item) => (
            <MotivationCard key={item.slug || item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
