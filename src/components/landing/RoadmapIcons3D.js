'use client';

/**
 * Bộ icon SVG phong cách 3D glossy nhẹ cho 12 card lộ trình Lớp 1–12.
 * Dùng gradient ID riêng biệt cho từng icon để không xung đột khi render nhiều SVG cùng lúc.
 */
export function RoadmapIcon3D({ iconKey, className = 'h-10 w-10' }) {
  switch (iconKey) {
    case 'globe-network':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="rm-globe-bg" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </radialGradient>
            <linearGradient id="rm-globe-node" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>
          </defs>
          <circle cx="28" cy="28" r="19" fill="url(#rm-globe-bg)" />
          <ellipse cx="28" cy="28" rx="9" ry="18.5" fill="none" stroke="#DBEAFE" strokeWidth="1.6" strokeOpacity="0.8" />
          <line x1="9.5" y1="28" x2="46.5" y2="28" stroke="#DBEAFE" strokeWidth="1.6" strokeOpacity="0.8" />
          <path d="M13 18.5 Q28 23 43 18.5" fill="none" stroke="#DBEAFE" strokeWidth="1.4" strokeOpacity="0.65" />
          <path d="M13 37.5 Q28 33 43 37.5" fill="none" stroke="#DBEAFE" strokeWidth="1.4" strokeOpacity="0.65" />
          <ellipse cx="21" cy="17" rx="7" ry="4" fill="#FFFFFF" fillOpacity="0.32" transform="rotate(-24 21 17)" />
          <circle cx="42" cy="15" r="5" fill="url(#rm-globe-node)" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="15" cy="36" r="4.5" fill="url(#rm-globe-node)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="38" cy="39" r="3.8" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );

    case 'excel-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-xl-sheet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ECFDF5" />
              <stop offset="100%" stopColor="#A7F3D0" />
            </linearGradient>
            <linearGradient id="rm-xl-tile" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <rect x="14" y="7" width="35" height="42" rx="7" fill="url(#rm-xl-sheet)" stroke="#22C55E" strokeWidth="1.8" />
          <rect x="24" y="14" width="19" height="4.5" rx="2" fill="#22C55E" fillOpacity="0.7" />
          <rect x="24" y="22" width="19" height="4.5" rx="2" fill="#4ADE80" fillOpacity="0.8" />
          <rect x="24" y="30" width="19" height="4.5" rx="2" fill="#4ADE80" fillOpacity="0.8" />
          <rect x="24" y="38" width="14" height="4.5" rx="2" fill="#22C55E" fillOpacity="0.7" />
          <rect x="6" y="16" width="23" height="23" rx="6" fill="url(#rm-xl-tile)" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M9 19 Q17.5 17 26 19" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" fill="none" />
          <text x="17.5" y="32.5" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif">X</text>
        </svg>
      );

    case 'code-blocks-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-cb-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
            <linearGradient id="rm-cb-mid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="rm-cb-bot" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="32" height="14" rx="6" fill="url(#rm-cb-top)" stroke="#FFFFFF" strokeWidth="1.4" />
          <text x="24" y="18.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900" fontFamily="monospace">&lt;/&gt;</text>
          <rect x="16" y="21" width="32" height="14" rx="6" fill="url(#rm-cb-mid)" stroke="#FFFFFF" strokeWidth="1.4" />
          <text x="32" y="31.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900" fontFamily="monospace">{'{ py }'}</text>
          <rect x="10" y="34" width="30" height="14" rx="6" fill="url(#rm-cb-bot)" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="19" cy="41" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="24" y="39.4" width="11" height="3.2" rx="1.6" fill="#FFFFFF" fillOpacity="0.9" />
        </svg>
      );

    case 'trophy-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-tr-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="rm-tr-base" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
          </defs>
          <path d="M16 14 H10 C9 23 13 28 18 28" fill="none" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M40 14 H46 C47 23 43 28 38 28" fill="none" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M16 10 H40 V21 C40 29 34.5 34 28 34 C21.5 34 16 29 16 21 Z" fill="url(#rm-tr-gold)" />
          <ellipse cx="23" cy="18" rx="3" ry="6" fill="#FFFFFF" fillOpacity="0.38" />
          <rect x="25" y="33" width="6" height="8" rx="1.5" fill="#F59E0B" />
          <rect x="17" y="40" width="22" height="7" rx="3.2" fill="url(#rm-tr-base)" />
          <path d="M28 15 L29.7 18.6 L33.7 19.1 L30.8 21.8 L31.5 25.8 L28 23.9 L24.5 25.8 L25.2 21.8 L22.3 19.1 L26.3 18.6 Z" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      );

    case 'monitor-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-mon-frame" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="44" height="32" rx="8" fill="url(#rm-mon-frame)" />
          <rect x="10" y="12" width="36" height="24" rx="5" fill="#EFF6FF" />
          <circle cx="22.5" cy="22.5" r="2.1" fill="#0F172A" />
          <circle cx="33.5" cy="22.5" r="2.1" fill="#0F172A" />
          <circle cx="19" cy="26" r="2.2" fill="#FDA4AF" />
          <circle cx="37" cy="26" r="2.2" fill="#FDA4AF" />
          <path d="M24 27 Q28 31 32 27" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M23 40 H33 L35 46 H21 Z" fill="#93C5FD" />
          <rect x="16" y="45.5" width="24" height="3.8" rx="1.9" fill="#3B82F6" />
        </svg>
      );

    case 'keyboard-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-kbd-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect x="6" y="14" width="44" height="28" rx="7" fill="url(#rm-kbd-bg)" />
          <rect x="11" y="19" width="7" height="5" rx="1.5" fill="#FFFFFF" />
          <rect x="20" y="19" width="7" height="5" rx="1.5" fill="#FFFFFF" />
          <rect x="29" y="19" width="7" height="5" rx="1.5" fill="#FFFFFF" />
          <rect x="38" y="19" width="7" height="5" rx="1.5" fill="#E0F2FE" />
          <rect x="11" y="26.5" width="9" height="5" rx="1.5" fill="#FFFFFF" />
          <rect x="22" y="26.5" width="7" height="5" rx="1.5" fill="#FFFFFF" />
          <rect x="31" y="26.5" width="14" height="5" rx="1.5" fill="#E0F2FE" />
          <rect x="16" y="33.5" width="24" height="4.5" rx="2" fill="#FFFFFF" />
          <circle cx="43" cy="14" r="6.5" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M40.3 14 L42.2 15.9 L45.8 12.2" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'office-scratch-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <rect x="5" y="7" width="21" height="21" rx="5.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.4" />
          <text x="15.5" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900" fontFamily="sans-serif">W</text>
          <rect x="30" y="9" width="21" height="21" rx="5.5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.4" />
          <text x="40.5" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900" fontFamily="sans-serif">P</text>
          <path d="M18 32 L21 24 L26 29 L31 29 L36 24 L39 32 Z" fill="#F59E0B" />
          <ellipse cx="28.5" cy="39" rx="12" ry="10" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.4" />
          <ellipse cx="28.5" cy="41.5" rx="8" ry="5.8" fill="#FEF3C7" />
          <circle cx="24.5" cy="37" r="1.9" fill="#0F172A" />
          <circle cx="32.5" cy="37" r="1.9" fill="#0F172A" />
          <path d="M25.5 43 Q28.5 45.2 31.5 43" stroke="#9A3412" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'game-rocket-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-gm-pad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <rect x="8" y="17" width="40" height="24" rx="12" fill="url(#rm-gm-pad)" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="16" y="26" width="8" height="3" rx="1.5" fill="#FFFFFF" />
          <rect x="18.5" y="23.5" width="3" height="8" rx="1.5" fill="#FFFFFF" />
          <circle cx="36" cy="25.5" r="2.2" fill="#FFFFFF" />
          <circle cx="40.5" cy="29.5" r="2.2" fill="#FEF08A" />
          <circle cx="32.5" cy="12" r="5.5" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M31 12 L34.5 12 M32.75 10.25 L32.75 13.75" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'python-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-py-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="rm-py-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect x="9" y="9" width="26" height="22" rx="7" fill="url(#rm-py-blue)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="17" cy="17" r="2.2" fill="#FFFFFF" />
          <rect x="21" y="25" width="26" height="22" rx="7" fill="url(#rm-py-gold)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="39" cy="39" r="2.2" fill="#0F172A" />
          <text x="34" y="38.5" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="900" fontFamily="monospace">py</text>
        </svg>
      );

    case 'sql-algo-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-sql-cyl" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
          </defs>
          <rect x="11" y="14" width="34" height="30" rx="8" fill="url(#rm-sql-cyl)" />
          <ellipse cx="28" cy="14" rx="17" ry="6" fill="#C7D2FE" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M11 25 Q28 31 45 25" fill="none" stroke="#E0E7FF" strokeWidth="1.6" />
          <path d="M11 34 Q28 40 45 34" fill="none" stroke="#E0E7FF" strokeWidth="1.6" />
          <text x="28" y="42.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="900" fontFamily="monospace">SQL</text>
        </svg>
      );

    case 'web-db-3d':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-web-bar" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="42" height="36" rx="8" fill="#ECFDF5" stroke="#22C55E" strokeWidth="2" />
          <path d="M7 18 C7 13.6 10.6 10 15 10 H41 C45.4 10 49 13.6 49 18 V20 H7 Z" fill="url(#rm-web-bar)" />
          <circle cx="13.5" cy="15" r="1.6" fill="#FFFFFF" />
          <circle cx="18.5" cy="15" r="1.6" fill="#FEF08A" />
          <circle cx="23.5" cy="15" r="1.6" fill="#BBF7D0" />
          <text x="28" y="36" textAnchor="middle" fill="#15803D" fontSize="13.5" fontWeight="900" fontFamily="monospace">&lt;/&gt;</text>
        </svg>
      );

    case 'grad-exam-3d':
    default:
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="rm-cap-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <polygon points="28,11 50,21 28,31 6,21" fill="url(#rm-cap-top)" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M15 26 V37 C15 41 21 44 28 44 C35 44 41 41 41 37 V26 L28 32 Z" fill="#1E293B" />
          <line x1="45" y1="23" x2="45" y2="39" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="45" cy="40.5" r="3" fill="#F97316" />
        </svg>
      );
  }
}
