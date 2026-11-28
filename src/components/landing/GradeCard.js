'use client';

import {
  Bot,
  Check,
  Cpu,
  Database,
  FileText,
  GraduationCap,
  Keyboard,
  Laptop,
  Layout,
  Monitor,
  Rocket,
  Table2,
  Trophy,
} from 'lucide-react';
import { lmsLink } from '@/lib/lms';

const GRADE_ICONS = {
  'monitor-3d': Monitor,
  'keyboard-3d': Keyboard,
  'office-scratch-3d': FileText,
  'game-rocket-3d': Rocket,
  'laptop-wifi': Laptop,
  'excel-sheet': Table2,
  'bot-algo': Bot,
  trophy: Trophy,
  'python-3d': Cpu,
  'sql-algo-3d': Database,
  'web-db-3d': Layout,
  'grad-exam-3d': GraduationCap,
};

/**
 * Thẻ lớp học theo phong cách Giọt Nước 3D (Dewdrop Glossy) trong lưới 4 cột K12.
 */
export default function GradeCard({ item, lmsUrl, isFocused, onSelectLead }) {
  const Icon = GRADE_ICONS[item.iconKey] || Laptop;

  return (
    <article
      id={`grade-card-${item.id}`}
      className={`dew-card group relative flex h-full flex-col overflow-hidden ${
        isFocused ? 'ring-2 ring-emerald-500 ring-offset-2' : ''
      }`}
    >
      {/* Thanh nhấn trên cùng 4px riêng từng lớp */}
      <div
        aria-hidden="true"
        className="h-[4px] w-full shrink-0"
        style={{ background: item.accentGradient || item.accentColor || '#10B981' }}
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Hàng trên: Hộp icon 3D bóng 48x48px bên trái + pill SGK KNTT bên phải */}
        <div className="flex items-start justify-between gap-3">
          <div
            aria-hidden="true"
            className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/60 text-white transition-transform duration-200 group-hover:scale-[1.04]"
            style={{
              background: item.iconGradient,
              boxShadow: `0 12px 22px -6px ${item.iconShadow || 'rgba(16, 185, 129, 0.36)'}, inset 0 2px 3px rgba(255, 255, 255, 0.65), inset 0 -3px 6px rgba(0, 0, 0, 0.18)`,
            }}
          >
            <Icon size={22} strokeWidth={2.2} className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]" />
          </div>

          <span className="rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-[11.5px] font-semibold text-slate-700 shadow-xs whitespace-nowrap">
            {item.badge}
          </span>
        </div>

        {/* Tiêu đề lớp & Chủ đề chính */}
        <h3 className="mt-4 font-display text-[22px] font-extrabold leading-tight tracking-tight text-slate-900">
          {item.grade}
        </h3>

        <p className="mt-1 text-[14px] font-semibold leading-snug text-slate-700">
          {item.mainTopic}
        </p>

        {/* 2–3 ý tick tròn xanh mảnh */}
        <ul className="mt-4 space-y-2.5 border-t border-slate-200/60 pt-4">
          {item.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-[13.5px] font-medium text-slate-700"
            >
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#16A34A]">
                <Check size={11} strokeWidth={2.75} />
              </span>
              <span className="leading-snug">{point}</span>
            </li>
          ))}
        </ul>

        {/* Cụm 2 nút dưới cùng */}
        <div className="mt-auto flex flex-col gap-2.5 pt-6">
          <a
            href={lmsLink(lmsUrl, 'start', { track: `k12-${item.id}` })}
            className="dew-btn-primary inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold text-white"
          >
            <span>Học thử Chặng 1</span>
          </a>

          <button
            type="button"
            onClick={() => onSelectLead(item)}
            className="dew-btn-white inline-flex min-h-[40px] w-full items-center justify-center px-4 py-2 text-[13px] font-semibold text-slate-700 cursor-pointer"
          >
            Nhận lộ trình lớp này
          </button>
        </div>
      </div>
    </article>
  );
}
