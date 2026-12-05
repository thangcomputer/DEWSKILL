'use client';

import { DewIcon } from '@/components/dewskill/DewIcon';

const SUBJECT_ICONS = {
  word: 'fluent-emoji:page-facing-up',
  excel: 'fluent-emoji:bar-chart',
  ppt: 'fluent-emoji:clapper-board',
  combo: 'fluent-emoji:trophy',
};

/**
 * Thanh chọn môn MOS dạng Segmented Pill kính mờ (Dewdrop Glossy 3D).
 */
export default function MosSubjectTabs({ subjects, activeSubject, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Chọn môn MOS"
      className="inline-flex max-w-full flex-wrap sm:flex-nowrap items-center gap-1 rounded-3xl sm:rounded-full border border-white/95 bg-white/85 p-1.5 backdrop-blur-md shadow-[0_10px_28px_-8px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]"
    >
      {subjects.map((sub) => {
        const active = sub.id === activeSubject;
        const emojiIcon = SUBJECT_ICONS[sub.id] || 'fluent-emoji:page-facing-up';
        return (
          <button
            key={sub.id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls="mos-subject-panel"
            onClick={() => onChange(sub.id)}
            className={
              active
                ? 'dew-btn-primary inline-flex items-center gap-2 px-4 sm:px-5 py-2 text-[13px] sm:text-[14px] font-bold text-white whitespace-nowrap cursor-pointer'
                : 'inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-[13px] sm:text-[14px] font-semibold text-slate-700 transition-all duration-200 hover:bg-white/85 hover:text-slate-950 whitespace-nowrap cursor-pointer'
            }
          >
            <DewIcon icon={emojiIcon} size={20} />
            <span>{sub.label}</span>
          </button>
        );
      })}
    </div>
  );
}
