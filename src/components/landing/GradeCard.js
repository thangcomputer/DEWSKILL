'use client';

import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';
import { lmsLink } from '@/lib/lms';

const GRADE_EMOJI_ICONS = {
  'monitor-3d': 'fluent-emoji:books',
  'keyboard-3d': 'fluent-emoji:keyboard',
  'office-scratch-3d': 'fluent-emoji:page-facing-up',
  'game-rocket-3d': 'fluent-emoji:video-game',
  'laptop-wifi': 'fluent-emoji:laptop',
  'excel-sheet': 'fluent-emoji:bar-chart',
  'bot-algo': 'fluent-emoji:direct-hit',
  trophy: 'fluent-emoji:trophy',
  'python-3d': 'fluent-emoji:desktop-computer',
  'sql-algo-3d': 'fluent-emoji:laptop',
  'web-db-3d': 'fluent-emoji:desktop-computer',
  'grad-exam-3d': 'fluent-emoji:sports-medal',
};

/**
 * Thẻ lớp học theo phong cách Giọt Nước 3D (Dewdrop Glossy) trong lưới 4 cột K12.
 */
export default function GradeCard({ item, lmsUrl, isFocused, onSelectLead }) {
  const emojiIcon = GRADE_EMOJI_ICONS[item.iconKey] || 'fluent-emoji:books';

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
        {/* Hàng trên: Hộp icon .dew-icon-box (w-14 h-14) bên trái + pill SGK KNTT bên phải */}
        <div className="flex items-start justify-between gap-3">
          <DewIconBox
            size="lg"
            className="transition-transform duration-200 group-hover:scale-[1.04]"
          >
            <DewIcon icon={emojiIcon} size={30} />
          </DewIconBox>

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

        {/* 2–3 ý tick xanh ngọc chuẩn CheckCircle */}
        <ul className="mt-4 space-y-2.5 border-t border-slate-200/60 pt-4">
          {item.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-[13.5px] font-medium text-slate-700"
            >
              <DewIcon
                name="CheckCircle"
                weight="fill"
                size={18}
                className="text-emerald-500 shrink-0 mt-0.5"
              />
              <span className="leading-snug">{point}</span>
            </li>
          ))}
        </ul>

        {/* Cụm 2 nút dưới cùng */}
        <div className="mt-auto flex flex-col gap-2.5 pt-6">
          <a
            href={lmsLink(lmsUrl, 'start', { track: `k12-${item.id}` })}
            className="dew-btn-primary inline-flex min-h-[42px] w-full items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-bold text-white whitespace-nowrap"
          >
            <span>Học thử Chặng 1</span>
            <DewIcon name="ArrowRight" weight="bold" size={16} />
          </a>

          <button
            type="button"
            onClick={() => onSelectLead(item)}
            className="dew-btn-white inline-flex min-h-[40px] w-full items-center justify-center gap-2 px-4 py-2 text-[13px] font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <span>Nhận lộ trình lớp này</span>
          </button>
        </div>
      </div>
    </article>
  );
}
