'use client';

/**
 * Bộ icon SVG 3D glossy nhẹ cho Chuyên khu MOS:
 * - 3 khối Office W / X / P trang trí nổi góc trên phải
 * - Mini icon trong thanh chọn môn MOS
 * - Icon 3D cho 3 card giai đoạn (Học, Luyện thi, Thi thử)
 */

export function OfficeTile3D({ app, className = 'h-14 w-14' }) {
  if (app === 'W') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="mos-tile-w" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="15" fill="url(#mos-tile-w)" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M13 13 H51" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
        <text x="32" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="sans-serif">W</text>
      </svg>
    );
  }

  if (app === 'X') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="mos-tile-x" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="15" fill="url(#mos-tile-x)" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="14" y1="22" x2="50" y2="22" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="2" />
        <line x1="14" y1="34" x2="50" y2="34" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="2" />
        <line x1="32" y1="14" x2="32" y2="50" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2" />
        <path d="M13 13 H51" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
        <text x="32" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="sans-serif">X</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mos-tile-p" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="15" fill="url(#mos-tile-p)" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="43" cy="22" r="8" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M13 13 H51" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      <text x="32" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="sans-serif">P</text>
    </svg>
  );
}

export function MosSubjectMiniIcon({ subjectId, active = false }) {
  if (subjectId === 'word') {
    return (
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-[10.5px] font-black text-white shadow-sm"
      >
        W
      </span>
    );
  }

  if (subjectId === 'excel') {
    return (
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10.5px] font-black shadow-sm ${
          active
            ? 'bg-white text-[#15803D]'
            : 'bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white'
        }`}
      >
        X
      </span>
    );
  }

  if (subjectId === 'ppt') {
    return (
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#FB923C] to-[#DC2626] text-[10.5px] font-black text-white shadow-sm"
      >
        P
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md shadow-sm ${
        active
          ? 'bg-white text-[#F59E0B]'
          : 'bg-gradient-to-br from-[#FACC15] to-[#F97316] text-white'
      }`}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
        <rect x="2" y="2" width="5.2" height="5.2" rx="1.2" fill="currentColor" opacity="0.95" />
        <rect x="8.8" y="2" width="5.2" height="5.2" rx="1.2" fill="currentColor" opacity="0.75" />
        <rect x="5.4" y="8.8" width="5.2" height="5.2" rx="1.2" fill="currentColor" opacity="0.9" />
      </svg>
    </span>
  );
}

export function MosStageIcon3D({ stageId, className = 'h-8 w-8' }) {
  if (stageId === 'learn') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="mos-stage-learn-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="6" y="10" width="36" height="28" rx="7" fill="url(#mos-stage-learn-bg)" />
        <path d="M12 15 H22 V33 H12 C10.8 33 10 32.2 10 31 V17 C10 15.8 10.8 15 12 15 Z" fill="#EFF6FF" />
        <path d="M26 15 H36 C37.2 15 38 15.8 38 17 V31 C38 32.2 37.2 33 36 33 H26 V15 Z" fill="#DBEAFE" />
        <circle cx="32" cy="31" r="7.5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.6" />
        <polygon points="30.2,27.8 35.4,31 30.2,34.2" fill="#0F172A" />
      </svg>
    );
  }

  if (stageId === 'practice') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="mos-stage-practice-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="18" fill="url(#mos-stage-practice-bg)" />
        <circle cx="24" cy="24" r="12" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2.2" />
        <circle cx="24" cy="24" r="6" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M20.5 24 L23 26.5 L28 21.3" stroke="#15803D" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="36.5" cy="12" r="5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mos-stage-exam-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <rect x="20" y="5" width="8" height="4" rx="2" fill="#EA580C" />
      <circle cx="24" cy="26" r="16" fill="url(#mos-stage-exam-bg)" />
      <circle cx="24" cy="26" r="11" fill="#FFFBEB" />
      <path d="M24 19 V26 L29 29" stroke="#EA580C" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
