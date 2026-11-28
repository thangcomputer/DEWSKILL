'use client';

/**
 * Bộ icon SVG 3D glossy trang trí 2 lề ngoài Section Trải nghiệm nền tảng (xl+).
 * Gradient ID dùng tiền tố `exp-` riêng biệt để không xung đột SVG khác trên trang.
 */

export function PlatformFloatArt3D({ artKey, className = 'h-16 w-16' }) {
  switch (artKey) {
    case 'play-3d':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="exp-play-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="56" height="56" rx="17" fill="url(#exp-play-bg)" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M16 15 H56" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
          <polygon points="29,23 50,36 29,49" fill="#FFFFFF" />
        </svg>
      );

    case 'xp-15-3d':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="exp-xp-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <polygon
            points="36,6 60,18 65,43 49,64 23,64 7,43 12,18"
            fill="url(#exp-xp-bg)"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="39,14 27,36 36,36 32,53 46,31 37,31" fill="#FFFFFF" />
          <rect x="17" y="45" width="38" height="15" rx="7.5" fill="#0F172A" fillOpacity="0.88" />
          <text x="36" y="56" textAnchor="middle" fill="#FEF08A" fontSize="10.5" fontWeight="900" fontFamily="sans-serif">
            15 XP
          </text>
        </svg>
      );

    case 'ai-glow-3d':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="exp-ai-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          <rect x="10" y="12" width="52" height="48" rx="16" fill="url(#exp-ai-bg)" stroke="#FFFFFF" strokeWidth="2.4" />
          <text x="36" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="sans-serif">
            AI
          </text>
          <path d="M56 10 L58 15 L63 17 L58 19 L56 24 L54 19 L49 17 L54 15 Z" fill="#FACC15" />
          <circle cx="16" cy="54" r="3" fill="#6EE7B7" />
        </svg>
      );

    case 'star-medal-3d':
    default:
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="exp-star-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path d="M25 38 L20 62 L30 56 L35 63 L36 42" fill="#22C55E" />
          <path d="M47 38 L52 62 L42 56 L37 63 L36 42" fill="#15803D" />
          <circle cx="36" cy="29" r="19" fill="url(#exp-star-bg)" stroke="#FFFFFF" strokeWidth="2.4" />
          <path
            d="M36 18 L39.2 24.5 L46.4 25.5 L41.2 30.5 L42.4 37.6 L36 34.2 L29.6 37.6 L30.8 30.5 L25.6 25.5 L32.8 24.5 Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}
