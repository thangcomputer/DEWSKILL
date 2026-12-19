'use client';

import { useState } from 'react';
import { DewIcon } from '@/components/dewskill/DewIcon';

const VIDEO_OPTIONS = [
  { id: 'trash', label: 'A. Thùng rác (Recycle Bin)' },
  { id: 'folder', label: 'B. Thư mục (Folder)' },
  { id: 'clock', label: 'C. Đồng hồ hệ thống' },
];

const PATH_DAYS = [
  { label: 'T2', active: true },
  { label: 'T3', active: true },
  { label: 'T4', active: true },
  { label: 'T5', active: true },
  { label: 'T6', active: true },
  { label: 'T7', active: true },
  { label: 'CN', active: false },
];

const AI_FIX_OPTIONS = [
  {
    id: 'quoted',
    code: '=SUMIF(B2:B10, ">500000")',
    correct: true,
    feedback: 'Chính xác! +25 XP — Kết quả bảng tính trả về 2.450.000 đ.',
  },
  {
    id: 'semicolon',
    code: '=SUMIF(B2:B10; >500000)',
    correct: false,
    feedback: 'Vẫn thiếu dấu ngoặc kép "" bao quanh điều kiện >500000.',
  },
  {
    id: 'sum',
    code: '=SUM(B2:B10)',
    correct: false,
    feedback: 'Hàm SUM cộng toàn bộ cột, chưa lọc các đơn lớn hơn 500.000 đ.',
  },
];

function VideoPlayerStage({ completed, onEarnXp }) {
  const [selected, setSelected] = useState(completed ? 'trash' : '');
  const [isPlaying, setIsPlaying] = useState(completed);

  const isCorrect = selected === 'trash';

  const handleChoose = (optionId) => {
    setSelected(optionId);
    if (optionId === 'trash') {
      setIsPlaying(true);
      onEarnXp?.();
    } else {
      setIsPlaying(false);
    }
  };

  const handleReset = () => {
    setSelected('');
    setIsPlaying(false);
  };

  return (
    <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden bg-[#0F2F6B]">
      {/* Hình nền Windows 11 Bloom SVG */}
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="exp-win11-sky" cx="50%" cy="48%" r="72%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="48%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0F2A6B" />
          </radialGradient>
          <linearGradient id="exp-win11-petal-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="exp-win11-petal-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#exp-win11-sky)" />
        <path
          d="M170 250 C140 130 270 50 385 110 C455 145 480 235 415 280 C340 328 195 320 170 250 Z"
          fill="url(#exp-win11-petal-a)"
        />
        <path
          d="M235 230 C215 145 320 95 405 145 C475 186 460 275 375 292 C295 308 248 278 235 230 Z"
          fill="url(#exp-win11-petal-b)"
        />
        <path
          d="M285 215 C280 155 365 130 420 175 C462 210 432 272 365 275 C312 277 288 250 285 215 Z"
          fill="#DBEAFE"
          fillOpacity="0.5"
        />
      </svg>

      {/* Khu vực tương tác trên màn hình Windows Desktop */}
      <div className="relative z-10 flex flex-1 flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        {/* Biểu tượng desktop bấm thử được */}
        <div className="flex flex-row gap-3 sm:flex-col sm:self-start">
          <button
            type="button"
            onClick={() => handleChoose('trash')}
            title="Nhấp chọn biểu tượng Thùng rác"
            className={`flex flex-col items-center gap-1 rounded-xl border p-2 transition-all cursor-pointer ${
              isCorrect
                ? 'border-[#86EFAC] bg-emerald-500/25 ring-2 ring-[#4ADE80]'
                : 'border-white/30 bg-white/15 hover:bg-white/25'
            } backdrop-blur-sm`}
          >
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
              <path d="M8 9 H24 L22 27 C21.9 28 21 28.5 20 28.5 H12 C11 28.5 10.1 28 10 27 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
              <rect x="6" y="6.5" width="20" height="3.2" rx="1.6" fill="#CBD5E1" />
              <line x1="13" y1="13" x2="13.5" y2="24" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="19" y1="13" x2="18.5" y2="24" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className="rounded bg-slate-900/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              Thùng rác
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleChoose('folder')}
            title="Nhấp chọn biểu tượng Thư mục"
            className={`flex flex-col items-center gap-1 rounded-xl border p-2 transition-all cursor-pointer ${
              selected === 'folder'
                ? 'border-amber-300 bg-amber-500/20'
                : 'border-transparent hover:bg-white/15'
            }`}
          >
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
              <path d="M4 9 C4 7.5 5 6.5 6.5 6.5 H13 L15.5 9 H25.5 C27 9 28 10 28 11.5 V24 C28 25.5 27 26.5 25.5 26.5 H6.5 C5 26.5 4 25.5 4 24 Z" fill="#FACC15" stroke="#F59E0B" strokeWidth="1.2" />
              <rect x="4" y="11.5" width="24" height="15" rx="2.5" fill="#FDE047" />
            </svg>
            <span className="rounded bg-slate-900/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              Thư mục
            </span>
          </button>
        </div>

        {/* Hộp câu hỏi trắc nghiệm dừng ngay trong màn hình video */}
        <div className="w-full max-w-[330px] rounded-2xl border border-white/90 bg-white/95 p-3.5 shadow-[0_14px_32px_-8px_rgba(14,165,233,0.28),inset_0_1.5px_0_rgba(255,255,255,0.95)] backdrop-blur-xl">
          {isCorrect ? (
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                <DewIcon name="CheckCircle" weight="fill" size={24} className="text-emerald-500" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                  <DewIcon name="CheckCircle" weight="fill" size={14} className="text-emerald-500" />
                  <span>Chính xác (+15 XP)</span>
                </span>
                <p className="mt-1 text-[13px] font-bold text-[#0F172A]">
                  Video đang tiếp tục phát...
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-1.5 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#64748B] hover:text-[#15803D] cursor-pointer"
                >
                  <DewIcon name="ArrowCounterClockwise" weight="bold" size={13} />
                  <span>Làm lại câu này</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#15803D]">
                  Dừng bài ở 0:17
                </span>
                <span className="font-mono text-[10.5px] font-medium tabular-nums text-[#64748B]">
                  +15 XP
                </span>
              </div>
              <p className="mt-1.5 text-[12.5px] font-bold leading-snug text-[#0F172A]">
                Biểu tượng nào chứa các tệp đã xóa trên Windows?
              </p>

              <div className="mt-2.5 space-y-1.5">
                {VIDEO_OPTIONS.map((opt) => {
                  const pickedWrong = selected === opt.id && opt.id !== 'trash';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleChoose(opt.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-1.5 text-left text-[12px] font-semibold transition-colors cursor-pointer ${
                        pickedWrong
                          ? 'border-amber-300 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#86EFAC] hover:bg-[#F0FDF4]'
                      }`}
                    >
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {selected && !isCorrect ? (
                <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-medium leading-snug text-amber-900">
                  Gợi ý: Hãy tìm biểu tượng hình giỏ rác ở góc trên bên trái màn hình nhé.
                </p>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* Thanh tiến trình video có các chấm mốc câu hỏi */}
      <div className="relative z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/65 to-transparent px-4 pt-4 pb-3 text-white">
        <div className="relative h-1.5 w-full rounded-full bg-white/30">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isCorrect ? 'w-[66%] bg-[#22C55E]' : 'w-[34%] bg-[#EF4444]'
            }`}
          />
          <span
            title="Mốc câu hỏi 1: Đã hoàn thành"
            className="absolute left-[18%] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-white bg-[#22C55E]"
          />
          <span
            title="Mốc câu hỏi 2"
            className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#22C55E] bg-white shadow transition-all duration-300 ${
              isCorrect ? 'left-[66%]' : 'left-[34%]'
            }`}
          />
          <span
            title="Mốc câu hỏi 3"
            className="absolute left-[84%] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white/85"
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11.5px] font-semibold">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Tạm dừng video minh họa' : 'Phát video minh họa'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30 cursor-pointer"
            >
              {isPlaying ? (
                <DewIcon name="Pause" weight="fill" size={13} />
              ) : (
                <DewIcon name="PlayCircle" weight="duotone" size={20} />
              )}
            </button>
            <span className="font-mono tabular-nums text-white/90">
              {isCorrect ? '02:58 / 04:25' : '00:17 / 04:25'}
            </span>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#15803D] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
            <DewIcon name="CheckCircle" weight="fill" size={14} className="text-emerald-200" />
            <span>{isCorrect ? 'Đã mở khóa tiếp theo' : 'Trả lời để xem tiếp'}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function RoadmapStagePreview({ completed, onEarnXp }) {
  const [selectedAnswer, setSelectedAnswer] = useState(completed ? 'A' : '');
  const quizDone = selectedAnswer === 'A';

  const handlePickQuiz = (ans) => {
    setSelectedAnswer(ans);
    if (ans === 'A') {
      onEarnXp?.();
    }
  };

  return (
    <div className="flex min-h-[290px] flex-col justify-between gap-3.5 bg-[#F8FAFC] p-4 sm:p-5">
      <div className="relative flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-4">
        <div
          aria-hidden="true"
          className="absolute left-12 right-12 top-9 h-0.5 border-t-2 border-dashed border-emerald-300"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 ring-4 ring-white">
            <DewIcon name="CheckCircle" weight="fill" size={24} className="text-emerald-500" />
          </span>
          <span className="mt-1.5 text-[11.5px] font-bold text-[#0F172A]">Học bài</span>
          <span className="font-mono text-[10px] font-semibold tabular-nums text-[#15803D]">
            +10 XP
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full bg-white ring-4 ${
              quizDone ? 'ring-[#15803D]' : 'ring-emerald-300'
            }`}
          >
            {quizDone ? (
              <DewIcon name="CheckCircle" weight="fill" size={24} className="text-emerald-500" />
            ) : (
              <DewIcon name="PlayCircle" weight="duotone" size={24} color="var(--dew-primary-600)" />
            )}
          </div>
          <span className="mt-1.5 text-[11.5px] font-bold text-[#15803D]">Luyện tập</span>
          <span className="rounded-full bg-[#15803D] px-2 py-0.5 text-[10px] font-semibold text-white">
            {quizDone ? 'Hoàn thành' : 'Đang học'}
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full ring-4 ring-white transition-colors ${
              quizDone ? 'bg-amber-50' : 'bg-slate-200 text-slate-500'
            }`}
          >
            {quizDone ? (
              <DewIcon icon="fluent-emoji:trophy" size={22} />
            ) : (
              <DewIcon name="Lock" weight="duotone" size={16} />
            )}
          </span>
          <span className="mt-1.5 text-[11.5px] font-bold text-[#0F172A]">Thử thách</span>
          <span className="text-[10px] font-medium text-[#64748B]">
            {quizDone ? 'Đã mở khóa' : 'Vượt chặng'}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11.5px] font-bold text-[#0F172A]">
            Câu hỏi nhanh: Thanh Taskbar thường nằm ở đâu?
          </span>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#15803D]">
            +20 XP
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { id: 'A', label: 'A. Dưới màn hình' },
            { id: 'B', label: 'B. Trong BIOS' },
            { id: 'C', label: 'C. Trong CPU' },
          ].map((item) => {
            const isPicked = selectedAnswer === item.id;
            const right = isPicked && item.id === 'A';
            const wrong = isPicked && item.id !== 'A';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePickQuiz(item.id)}
                className={`rounded-xl border px-3 py-2 text-left text-[12px] font-semibold transition-colors cursor-pointer ${
                  right
                    ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                    : wrong
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#86EFAC] hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[11.5px] font-semibold text-[#0F172A]">
        <span className="inline-flex items-center gap-2 text-amber-700 tabular-nums">
          <DewIcon icon="fluent-emoji:fire" size={20} />
          <span>{quizDone ? 'Chuỗi 7 ngày liên tiếp' : 'Chuỗi 6 ngày liên tiếp'}</span>
        </span>
        <div className="flex items-center gap-1">
          {PATH_DAYS.map((day, i) => {
            const filled = day.active || (i === PATH_DAYS.length - 1 && quizDone);
            return (
              <span
                key={day.label}
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                  filled
                    ? 'border border-[#86EFAC] bg-[#DCFCE7] text-[#15803D]'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {day.label}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AiTutorPreview({ completed, onEarnXp }) {
  const [selectedFix, setSelectedFix] = useState(completed ? 'quoted' : '');
  const [showHint, setShowHint] = useState(false);

  const pickedOption = AI_FIX_OPTIONS.find((opt) => opt.id === selectedFix) || null;

  const handleSelectFix = (option) => {
    setSelectedFix(option.id);
    if (option.correct) {
      onEarnXp?.();
    }
  };

  return (
    <div className="flex min-h-[290px] flex-col justify-between gap-3 bg-[#F8FAFC] p-4 sm:p-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11.5px] font-semibold text-[#64748B]">
            Công thức học viên vừa nhập
          </span>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
            Thiếu dấu ngoặc kép &quot;&quot;
          </span>
        </div>
        <code className="mt-2 block rounded-lg bg-slate-900 px-3 py-2 font-mono text-[12px] font-bold text-amber-300">
          =SUMIF(B2:B10, &gt;500000)
        </code>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-[11.5px] font-semibold text-[#0F172A]">
            Chọn cách sửa đúng:
          </span>
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#15803D] hover:underline cursor-pointer"
          >
            <DewIcon name="Question" weight="duotone" size={14} color="var(--dew-primary-600)" />
            <span>{showHint ? 'Ẩn gợi ý tư duy' : 'Xem gợi ý tư duy'}</span>
          </button>
        </div>

        {showHint ? (
          <p className="mt-2 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1.5 text-[11.5px] font-medium text-[#15803D]">
            Gợi ý: Trong hàm SUMIF của Excel, biểu thức điều kiện có dấu so sánh (&gt;, &lt;, =) bắt buộc đặt trong cặp ngoặc kép &quot; &quot;.
          </p>
        ) : null}

        <div className="mt-2 grid grid-cols-1 gap-1.5">
          {AI_FIX_OPTIONS.map((opt) => {
            const active = selectedFix === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectFix(opt)}
                className={`flex items-center justify-between rounded-xl border px-3 py-1.5 text-left font-mono text-[11.5px] font-semibold transition-colors cursor-pointer ${
                  active && opt.correct
                    ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                    : active && !opt.correct
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#86EFAC]'
                }`}
              >
                <span>{opt.code}</span>
                {active && opt.correct ? (
                  <DewIcon name="CheckCircle" weight="fill" size={16} className="text-emerald-500" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-[#BBF7D0] bg-white p-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-[#F0FDF4] text-[#15803D]">
          <DewIcon name="Sparkle" weight="duotone" size={18} color="var(--dew-primary-600)" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#15803D]">
              <DewIcon name="Sparkle" weight="fill" size={14} className="text-amber-400" />
              <span>Phản hồi từ GiaSuTinHoc24h AI</span>
            </span>
          </div>
          <p className="mt-1 text-[12px] font-medium leading-relaxed text-[#475569]">
            {pickedOption
              ? pickedOption.feedback
              : 'Nhấp chọn 1 công thức ở trên để xem hệ thống chấm điểm và giải thích ngay tại chỗ.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Khung trình duyệt bo góc hiển thị màn hình bài học LMS tương tác + thẻ kính mascot DewSkill 3D nổi.
 */
export default function LmsMockupPreview({ tab, completed = false, onEarnXp }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl">
        {/* Thanh tiêu đề trình duyệt macOS */}
        <div className="flex items-center justify-between bg-[#0F172A] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="text-[11.5px] font-medium text-slate-200">
            {tab.browserLabel}
          </span>
          <div className="w-10" />
        </div>

        {/* Header bài học xanh lá */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#15803D] to-[#16A34A] px-4 py-3 text-white">
          <div>
            <span className="block text-[11px] font-medium text-emerald-100">
              {tab.lessonTag}
            </span>
            <span className="block text-[14.5px] font-bold leading-tight">
              {tab.lessonTitle}
            </span>
          </div>
          <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold text-white">
            {tab.statusBadge}
          </span>
        </div>

        {/* Thanh mô tả bối cảnh học */}
        <div className="border-b border-slate-100 bg-white px-4 py-2.5 text-[12.5px] font-medium text-slate-700 sm:text-[13px]">
          {tab.promptText}
        </div>

        {/* Giao diện tương tác thay đổi động theo tab */}
        <div key={tab.id} className="roadmap-stage-enter">
          {tab.id === 'path' ? (
            <RoadmapStagePreview completed={completed} onEarnXp={onEarnXp} />
          ) : tab.id === 'ai' ? (
            <AiTutorPreview completed={completed} onEarnXp={onEarnXp} />
          ) : (
            <VideoPlayerStage completed={completed} onEarnXp={onEarnXp} />
          )}
        </div>
      </div>

      {/* Thẻ kính mờ nổi bên dưới góc phải có mascot DewSkill 3D (không che nội dung khung bài học) */}
      <div className="mt-3.5 flex justify-end">
        <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/95 bg-white/95 px-4 py-2.5 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md">
          <img
            src="/mascot/cam-xuc-vui.gif"
            alt="Mascot GiaSuTinHoc24h 3D"
            width={38}
            height={38}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <div className="leading-tight">
            <div className="text-[12.5px] font-extrabold text-slate-900 sm:text-[13px]">
              Chấm điểm tự động
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-600 sm:text-[11.5px]">
              · Gợi ý sửa bài ngay tại chỗ
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
