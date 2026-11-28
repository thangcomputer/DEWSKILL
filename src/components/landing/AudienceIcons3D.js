'use client';

/**
 * Bộ icon SVG 3D glossy nhẹ cho Section "Học sinh – Sinh viên & Người đi làm".
 * Gradient ID dùng tiền tố `aud-` riêng biệt để không xung đột SVG khác trên trang.
 */

export function AudienceTrackIcon3D({ iconKey, className = 'h-9 w-9' }) {
  if (iconKey === 'grad-cap') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="aud-cap-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <polygon
          points="24,9 44,18 24,27 4,18"
          fill="url(#aud-cap-top)"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M12 22 V32 C12 36 17.4 39 24 39 C30.6 39 36 36 36 32 V22 L24 27.5 Z" fill="#1E293B" />
        <line x1="40" y1="20" x2="40" y2="33" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="40" cy="34.5" r="2.6" fill="#F97316" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="aud-bag-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>
      <path d="M18 14 V11 C18 9.6 19.1 8.5 20.5 8.5 H27.5 C28.9 8.5 30 9.6 30 11 V14" fill="none" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
      <rect x="7" y="14" width="34" height="25" rx="6" fill="url(#aud-bag-body)" stroke="#FFFFFF" strokeWidth="1.4" />
      <path d="M7 22 Q24 27 41 22" fill="none" stroke="#DCFCE7" strokeWidth="1.8" />
      <rect x="20.5" y="21" width="7" height="5" rx="1.8" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1" />
    </svg>
  );
}

export function FeatureMiniIcon({ iconKey }) {
  switch (iconKey) {
    case 'word':
      return (
        <span
          aria-hidden="true"
          className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-[10.5px] font-black text-white shadow-sm"
        >
          W
        </span>
      );
    case 'ppt':
      return (
        <span
          aria-hidden="true"
          className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#FB923C] to-[#DC2626] text-[10.5px] font-black text-white shadow-sm"
        >
          P
        </span>
      );
    case 'excel':
      return (
        <span
          aria-hidden="true"
          className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#22C55E] to-[#15803D] text-[10.5px] font-black text-white shadow-sm"
        >
          X
        </span>
      );
    case 'calendar-cert':
      return (
        <span
          aria-hidden="true"
          className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#F43F5E] to-[#E11D48] text-white shadow-sm"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
            <rect x="2.5" y="3.5" width="11" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <line x1="2.5" y1="6.8" x2="13.5" y2="6.8" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8" cy="10.2" r="1.4" fill="currentColor" />
          </svg>
        </span>
      );
    case 'mentor-bag':
      return (
        <span
          aria-hidden="true"
          className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white shadow-sm"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
            <rect x="2.5" y="5" width="11" height="8" rx="1.8" fill="currentColor" fillOpacity="0.92" />
            <path d="M5.5 5 V3.8 C5.5 3.1 6.1 2.5 6.8 2.5 H9.2 C9.9 2.5 10.5 3.1 10.5 3.8 V5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      );
    case 'ai-chart':
    default:
      return (
        <span
          aria-hidden="true"
          className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#0EA5E9] to-[#10B981] text-white shadow-sm"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
            <rect x="2.5" y="8.5" width="2.5" height="4.5" rx="0.8" fill="currentColor" />
            <rect x="6.7" y="5.5" width="2.5" height="7.5" rx="0.8" fill="currentColor" />
            <rect x="11" y="3" width="2.5" height="10" rx="0.8" fill="currentColor" />
          </svg>
        </span>
      );
  }
}

export function AudienceFloatArt3D({ artKey, className = 'h-16 w-16' }) {
  switch (artKey) {
    case 'float-cap':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="aud-fcap" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          <polygon points="36,14 66,27 36,40 6,27" fill="url(#aud-fcap)" stroke="#FFFFFF" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 33 V46 C18 52 26 56 36 56 C46 56 54 52 54 46 V33 L36 41 Z" fill="#1E3A8A" />
          <line x1="60" y1="30" x2="60" y2="49" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="60" cy="51" r="3.5" fill="#F97316" />
        </svg>
      );

    case 'float-book':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="aud-fbook" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect x="8" y="18" width="56" height="40" rx="8" fill="url(#aud-fbook)" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M14 22 H34 V50 H14 C12.5 50 11.5 49 11.5 47.5 V24.5 C11.5 23 12.5 22 14 22 Z" fill="#FFFFFF" />
          <path d="M38 22 H58 C59.5 22 60.5 23 60.5 24.5 V47.5 C60.5 49 59.5 50 58 50 H38 V22 Z" fill="#EFF6FF" />
          <line x1="17" y1="30" x2="30" y2="30" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="17" y1="37" x2="28" y2="37" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="42" y1="30" x2="55" y2="30" stroke="#93C5FD" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="42" y1="37" x2="53" y2="37" stroke="#93C5FD" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'float-briefcase':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="aud-fbag" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <path d="M26 21 V16 C26 13.8 27.8 12 30 12 H42 C44.2 12 46 13.8 46 16 V21" fill="none" stroke="#15803D" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="10" y="21" width="52" height="38" rx="10" fill="url(#aud-fbag)" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M10 33 Q36 41 62 33" fill="none" stroke="#DCFCE7" strokeWidth="2.4" />
          <rect x="30" y="32" width="12" height="8" rx="2.5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case 'float-chart':
    default:
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <rect x="10" y="12" width="52" height="48" rx="12" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2.2" />
          <rect x="19" y="35" width="8" height="16" rx="3" fill="#38BDF8" />
          <rect x="32" y="27" width="8" height="24" rx="3" fill="#22C55E" />
          <rect x="45" y="20" width="8" height="31" rx="3" fill="#4F46E5" />
          <circle cx="53" cy="17" r="4.5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
  }
}
