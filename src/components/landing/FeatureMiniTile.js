'use client';

import {
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Headphones,
  Presentation,
  Users,
} from 'lucide-react';

const MODULE_ICONS = {
  word: FileText,
  ppt: Presentation,
  excel: FileSpreadsheet,
  'cert-check': CheckCircle2,
  mentor: Users,
  support: Headphones,
};

/**
 * Thẻ con kính mờ trong lưới 2x2 của section Học sinh – Sinh viên & Người đi làm.
 */
export default function FeatureMiniTile({ item }) {
  const Icon = MODULE_ICONS[item.iconKey] || FileText;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/95 bg-white/75 p-4 backdrop-blur-sm shadow-[0_8px_20px_-10px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] transition-transform duration-200 hover:-translate-y-0.5">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/60 text-white"
        style={{
          background: item.iconGradient,
          boxShadow: `0 8px 16px -4px ${item.iconShadow || 'rgba(15, 23, 42, 0.22)'}, inset 0 1px 2px rgba(255, 255, 255, 0.65)`,
        }}
      >
        <Icon size={18} strokeWidth={2.2} />
      </span>

      <h4 className="font-display text-[13.5px] font-bold leading-snug text-slate-800 sm:text-[14px]">
        {item.title}
      </h4>
    </div>
  );
}
