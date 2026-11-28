'use client';

/**
 * Bộ icon SVG 3D glossy nhẹ cho Section "Thi chứng chỉ Quốc tế & Trong nước (CertPrep)".
 * Gradient ID dùng tiền tố `cert-` riêng biệt để không xung đột SVG khác trên trang.
 */

export function CertIcon3D({ iconKey, className = 'h-9 w-9' }) {
  switch (iconKey) {
    case 'medal-3d':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cert-medal-disc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path d="M16 26 L12 43 L19.5 39 L23.5 44 L24 31" fill="#16A34A" />
          <path d="M32 26 L36 43 L28.5 39 L24.5 44 L24 31" fill="#15803D" />
          <circle cx="24" cy="20" r="14" fill="url(#cert-medal-disc)" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="24" cy="20" r="9.5" fill="#FDE047" stroke="#FEF9C3" strokeWidth="1.2" />
          <path
            d="M24 13.8 L25.8 17.5 L29.9 18.1 L26.9 20.9 L27.6 25 L24 23.1 L20.4 25 L21.1 20.9 L18.1 18.1 L22.2 17.5 Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'globe-shield-3d':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="cert-globe-bg" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="60%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
          </defs>
          <circle cx="23" cy="24" r="16" fill="url(#cert-globe-bg)" stroke="#FFFFFF" strokeWidth="1.5" />
          <ellipse cx="23" cy="24" rx="7.5" ry="15.5" fill="none" stroke="#E0F2FE" strokeWidth="1.4" />
          <line x1="7.5" y1="24" x2="38.5" y2="24" stroke="#E0F2FE" strokeWidth="1.4" />
          <path d="M34 22 L43 25.5 V32 C43 37.5 38.8 41.5 34 43 C29.2 41.5 25 37.5 25 32 V25.5 Z" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M30.5 32.5 L33 35 L38 30" stroke="#FFFFFF" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'diploma-3d':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cert-dip-paper" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="34" height="26" rx="6" fill="url(#cert-dip-paper)" stroke="#F59E0B" strokeWidth="2" />
          <line x1="13" y1="18" x2="29" y2="18" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="13" y1="24" x2="26" y2="24" stroke="#FCD34D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="13" y1="30" x2="23" y2="30" stroke="#FCD34D" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="33" cy="28" r="6.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M30.5 33.5 L29 42 L33 39.5 L37 42 L35.5 33.5" fill="#EA580C" />
        </svg>
      );

    case 'target-exam-3d':
    default:
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cert-tgt-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="25" r="17" fill="url(#cert-tgt-ring)" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="24" cy="25" r="11" fill="#FFF1F2" />
          <circle cx="24" cy="25" r="5.5" fill="#F43F5E" />
          <path d="M35 8 L40 13 L25.5 24.5" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24" cy="25" r="2.2" fill="#FACC15" />
        </svg>
      );
  }
}

export function CertFloatArt3D({ artKey, className = 'h-16 w-16' }) {
  switch (artKey) {
    case 'float-trophy':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cert-ftrophy" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path d="M20 18 H12 C11 30 16 36 22 36" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M52 18 H60 C61 30 56 36 50 36" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 12 H52 V27 C52 38 45 45 36 45 C27 45 20 38 20 27 Z" fill="url(#cert-ftrophy)" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="32" y="44" width="8" height="10" rx="2" fill="#F59E0B" />
          <rect x="22" y="53" width="28" height="9" rx="4" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );

    case 'float-stopwatch':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cert-fwatch" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect x="29" y="8" width="14" height="6" rx="3" fill="#0369A1" />
          <circle cx="36" cy="39" r="23" fill="url(#cert-fwatch)" stroke="#FFFFFF" strokeWidth="2.4" />
          <circle cx="36" cy="39" r="16" fill="#F0F9FF" />
          <path d="M36 27 V39 L44 44" stroke="#0284C7" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'float-scroll':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cert-fscroll" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DCFCE7" />
            </linearGradient>
          </defs>
          <rect x="12" y="20" width="48" height="32" rx="12" fill="url(#cert-fscroll)" stroke="#22C55E" strokeWidth="2.4" />
          <circle cx="19" cy="36" r="5" fill="#BBF7D0" />
          <rect x="33" y="18" width="8" height="36" rx="3" fill="#16A34A" />
          <circle cx="37" cy="36" r="7" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.8" />
        </svg>
      );

    case 'float-star-badge':
    default:
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cert-fstar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <path d="M25 38 L20 62 L30 56 L35 63 L36 42" fill="#22C55E" />
          <path d="M47 38 L52 62 L42 56 L37 63 L36 42" fill="#15803D" />
          <circle cx="36" cy="29" r="19" fill="url(#cert-fstar)" stroke="#FFFFFF" strokeWidth="2.2" />
          <path
            d="M36 18 L39.2 24.5 L46.4 25.5 L41.2 30.5 L42.4 37.6 L36 34.2 L29.6 37.6 L30.8 30.5 L25.6 25.5 L32.8 24.5 Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}
