'use client';

/**
 * Thanh chuyển 3 cấp học (Segmented Pill Bar) theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */
export default function StageTabs({ stages, activeStage, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Chọn cấp học Lớp 1 đến 12"
      className="inline-flex max-w-full flex-wrap sm:flex-nowrap items-center justify-center gap-1 rounded-3xl sm:rounded-full border border-white/95 bg-white/80 p-1.5 backdrop-blur-md shadow-[0_10px_28px_-8px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]"
    >
      {stages.map((stage) => {
        const isActive = stage.id === activeStage;
        return (
          <button
            key={stage.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls="k12-stage-panel"
            onClick={() => onChange(stage.id)}
            className={
              isActive
                ? 'dew-btn-primary px-4 sm:px-5 py-2.5 text-[13px] sm:text-[14px] font-bold text-white whitespace-nowrap cursor-pointer'
                : 'rounded-full px-4 sm:px-5 py-2.5 text-[13px] sm:text-[14px] font-semibold text-slate-700 transition-all duration-200 hover:bg-white/85 hover:text-slate-950 whitespace-nowrap cursor-pointer'
            }
          >
            <span className="tabular-nums">{stage.tabLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
