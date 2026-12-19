'use client';

import { DewIcon } from '@/components/dewskill/DewIcon';

function TabVisualIcon({ tabId, active }) {
  if (tabId === 'path') {
    return <DewIcon icon="fluent-emoji:direct-hit" size={20} />;
  }
  if (tabId === 'video') {
    return (
      <DewIcon
        name="PlayCircle"
        weight="duotone"
        size={20}
        color={active ? '#FFFFFF' : 'var(--dew-primary-600)'}
      />
    );
  }
  return <DewIcon icon="fluent-emoji:video-game" size={20} />;
}

/**
 * Thanh chuyển 3 chế độ xem trải nghiệm dạng Segmented Pill Bar (Dewdrop Glossy 3D).
 */
export default function ExperienceTabs({ tabs, activeTab, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Chọn trải nghiệm học tập trên GiaSuTinHoc24h"
      className="mt-6 inline-flex max-w-full flex-wrap sm:flex-nowrap items-center justify-center gap-1 rounded-3xl sm:rounded-full border border-white/95 bg-white/80 p-1.5 backdrop-blur-md shadow-[0_10px_28px_-8px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]"
    >
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls="platform-preview-panel"
            onClick={() => onChange(tab.id)}
            className={
              active
                ? 'dew-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] sm:text-[14px] font-bold text-white whitespace-nowrap cursor-pointer'
                : 'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] sm:text-[14px] font-semibold text-slate-700 transition-all duration-200 hover:bg-white/85 hover:text-slate-950 whitespace-nowrap cursor-pointer'
            }
          >
            <TabVisualIcon tabId={tab.id} active={active} />
            <span>{tab.shortTitle}</span>
          </button>
        );
      })}
    </div>
  );
}
