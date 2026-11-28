'use client';

/**
 * Bộ icon SVG 3D glossy cho Section "Tự học mà vẫn có động lực" bám sát ảnh tham chiếu:
 * - 4 khối tile 3D bo góc đầy màu sắc cho 4 card
 * - 4 vật thể 3D bay nổi 2 bên lề (Lửa Streak, Xu XP vàng, Chùm sao AI, Khối Play pha lê)
 */

export function MotivationCardIcon3D({ iconKey, className = 'h-[54px] w-[54px]' }) {
  switch (iconKey) {
    case 'signpost-3d':
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-tile-em" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="55%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="54" height="54" rx="16" fill="url(#mot-tile-em)" stroke="#A7F3D0" strokeWidth="1.5" />
          <path d="M12 10 H48" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="3" strokeLinecap="round" />
          {/* Biển chỉ đường 2 chiều màu trắng bên trong */}
          <rect x="28" y="13" width="4" height="34" rx="2" fill="#ECFDF5" />
          <path d="M16 18 H40 L45 22 L40 26 H16 C15 26 14.5 25.4 14.5 24.5 V19.5 C14.5 18.6 15 18 16 18 Z" fill="#FFFFFF" />
          <path d="M44 29 H20 L15 33 L20 37 H44 C45 37 45.5 36.4 45.5 35.5 V30.5 C45.5 29.6 45 29 44 29 Z" fill="#D1FAE5" />
        </svg>
      );

    case 'bolt-3d':
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-tile-or" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="50%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="54" height="54" rx="16" fill="url(#mot-tile-or)" stroke="#FED7AA" strokeWidth="1.5" />
          <path d="M12 10 H48" stroke="#FFFFFF" strokeOpacity="0.52" strokeWidth="3" strokeLinecap="round" />
          <polygon points="33,13 18,32 29,32 25,47 42,27 31,27" fill="#FFFFFF" />
        </svg>
      );

    case 'play-3d':
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-tile-sk" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="54" height="54" rx="16" fill="url(#mot-tile-sk)" stroke="#BAE6FD" strokeWidth="1.5" />
          <path d="M12 10 H48" stroke="#FFFFFF" strokeOpacity="0.52" strokeWidth="3" strokeLinecap="round" />
          <polygon points="24,19 42,30 24,41" fill="#FFFFFF" />
        </svg>
      );

    case 'robot-ai-3d':
    default:
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-tile-vi" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C4B5FD" />
              <stop offset="55%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="54" height="54" rx="16" fill="url(#mot-tile-vi)" stroke="#DDD6FE" strokeWidth="1.5" />
          <path d="M12 10 H48" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
          <line x1="30" y1="12" x2="30" y2="18" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="30" cy="11.5" r="2.5" fill="#FDE047" />
          <rect x="15" y="18" width="30" height="24" rx="8" fill="#FFFFFF" />
          <rect x="19" y="24" width="22" height="10" rx="5" fill="#1E1B4B" />
          <circle cx="25" cy="29" r="2.2" fill="#38BDF8" />
          <circle cx="35" cy="29" r="2.2" fill="#38BDF8" />
          <path d="M26 37.5 Q30 39.8 34 37.5" stroke="#6D28D9" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
}

export function MotivationFloatArt3D({ artKey, className = 'h-16 w-16' }) {
  switch (artKey) {
    case 'float-streak':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-fstreak" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="45%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path
            d="M39 7 C39 7 58 21 58 41 C58 55 48 65 36 65 C23 65 14 54 14 42 C14 31 22 23 26 19 C26 25 29 29 33 29 C30 21 35 13 39 7 Z"
            fill="url(#mot-fstreak)"
            stroke="#FFFBEB"
            strokeWidth="2"
          />
          <path d="M36 37 C43 42 45 49 41 55 C39 59 34 60 30 56 C27 51 30 43 36 37 Z" fill="#FEF08A" />
        </svg>
      );

    case 'float-xp-coin':
      return (
        <svg viewBox="0 0 76 76" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-fxp-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <radialGradient id="mot-fxp-face" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="45%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="27" fill="url(#mot-fxp-rim)" />
          <circle cx="36" cy="36" r="27" fill="url(#mot-fxp-face)" stroke="#FEF9C3" strokeWidth="2" />
          <circle cx="36" cy="36" r="20.5" fill="none" stroke="#B45309" strokeOpacity="0.28" strokeWidth="2.2" />
          <text
            x="36"
            y="43.5"
            textAnchor="middle"
            fill="#92400E"
            fontSize="20"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            XP
          </text>
        </svg>
      );

    case 'float-ai-spark':
      return (
        <svg viewBox="0 0 76 76" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-fstar-lg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="mot-fstar-sm" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>
          </defs>
          {/* Ngôi sao 4 cánh lớn cam vàng */}
          <path
            d="M34 10 L40 28 L58 34 L40 40 L34 58 L28 40 L10 34 L28 28 Z"
            fill="url(#mot-fstar-lg)"
            stroke="#FFFBEB"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Ngôi sao nhỏ góc phải */}
          <path
            d="M57 42 L60 50 L68 53 L60 56 L57 64 L54 56 L46 53 L54 50 Z"
            fill="url(#mot-fstar-sm)"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Ngôi sao nhỏ xanh trời góc trên */}
          <path
            d="M58 12 L60 17 L65 19 L60 21 L58 26 L56 21 L51 19 L56 17 Z"
            fill="#38BDF8"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'float-play-badge':
    default:
      return (
        <svg viewBox="0 0 76 76" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mot-fplay-cube" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DBEAFE" />
            </linearGradient>
            <linearGradient id="mot-fplay-tri" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect
            x="10"
            y="10"
            width="56"
            height="56"
            rx="16"
            fill="url(#mot-fplay-cube)"
            stroke="#FFFFFF"
            strokeWidth="2.4"
          />
          <polygon points="31,24 52,38 31,52" fill="url(#mot-fplay-tri)" />
        </svg>
      );
  }
}
