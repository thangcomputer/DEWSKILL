'use client';

import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';

function TileIconVisual({ iconKey }) {
  switch (iconKey) {
    case 'word':
      return <DewIcon icon="fluent-emoji:page-facing-up" size={28} />;
    case 'excel':
      return <DewIcon icon="fluent-emoji:bar-chart" size={28} />;
    case 'ppt':
      return (
        <DewIcon
          name="PresentationChart"
          weight="duotone"
          size={24}
          color="var(--dew-primary-600)"
        />
      );
    case 'cert-check':
      return <DewIcon icon="fluent-emoji:sports-medal" size={28} />;
    case 'mentor':
      return (
        <DewIcon
          name="UsersThree"
          weight="duotone"
          size={22}
          color="var(--dew-primary-600)"
        />
      );
    case 'support':
    default:
      return (
        <DewIcon
          name="ChatCircleDots"
          weight="duotone"
          size={22}
          color="var(--dew-primary-600)"
        />
      );
  }
}

/**
 * Thẻ con kính mờ trong lưới 2x2 của section Học sinh – Sinh viên & Người đi làm.
 */
export default function FeatureMiniTile({ item }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/95 bg-white/75 p-4 backdrop-blur-sm shadow-[0_8px_20px_-10px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] transition-transform duration-200 hover:-translate-y-0.5">
      <DewIconBox size="md">
        <TileIconVisual iconKey={item.iconKey} />
      </DewIconBox>

      <h4 className="font-display text-[13.5px] font-bold leading-snug text-slate-800 sm:text-[14px]">
        {item.title}
      </h4>
    </div>
  );
}
