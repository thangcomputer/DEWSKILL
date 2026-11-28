'use client';

/**
 * Bộ icon 3D phong cách Dewdrop Glass (bóng bẩy, gradient mềm, viền sáng trên) cho 5 Mega Menu trên Header.
 * Mỗi danh mục con ở cột trái dùng icon khác nhau theo đúng chủ đề, không lặp icon.
 */

export function CategoryVisual({ visualKey, className = 'w-10 h-10' }) {
  switch (visualKey) {
    /* ─── LỚP 1-12 ─── */
    case 'k12-primary':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Tiểu học">
          <defs>
            <linearGradient id="mm-cat-book" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="12" y="8" width="40" height="48" rx="9" fill="url(#mm-cat-book)" />
          <path d="M12 17 C12 12 16 8 21 8 H46 C50 8 52 10 52 14 V16 H18 V56 H15 C13 56 12 54 12 51 Z" fill="#047857" opacity="0.35" />
          <rect x="20" y="10" width="28" height="7" rx="3.5" fill="#ECFDF5" />
          <path d="M18 11 H46" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
          <rect x="24" y="25" width="18" height="3.5" rx="1.75" fill="#A7F3D0" />
          <rect x="24" y="33" width="14" height="3.5" rx="1.75" fill="#A7F3D0" opacity="0.85" />
        </svg>
      );

    case 'k12-middle':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="THCS">
          <defs>
            <linearGradient id="mm-cat-laptop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="11" y="13" width="42" height="30" rx="7" fill="url(#mm-cat-laptop)" />
          <rect x="15" y="17" width="34" height="22" rx="4" fill="#EFF6FF" />
          <path d="M17 15 H47" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <rect x="7" y="45" width="50" height="7" rx="3.5" fill="#93C5FD" />
          <rect x="25" y="47" width="14" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.8" />
        </svg>
      );

    case 'k12-high':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="THPT">
          <defs>
            <linearGradient id="mm-cat-cap" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          <polygon points="32,12 58,24 32,36 6,24" fill="url(#mm-cat-cap)" />
          <path d="M17 29 V41 C17 47 47 47 47 41 V29 L32 36 Z" fill="#4338CA" />
          <line x1="52" y1="26" x2="52" y2="42" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="52" cy="44" r="3.5" fill="#F59E0B" />
          <path d="M22 20 L32 15 L42 20" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    /* ─── MOS ─── */
    case 'mos-learn':
    case 'stu-uni':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Học Word và Excel">
          <defs>
            <linearGradient id="mm-cat-wx-b" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="mm-cat-wx-g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="30" height="34" rx="8" fill="url(#mm-cat-wx-b)" />
          <path d="M12 14 H32" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
          <text x="22" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="sans-serif">W</text>
          <rect x="27" y="20" width="30" height="34" rx="8" fill="url(#mm-cat-wx-g)" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M32 24 H52" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
          <text x="42" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="sans-serif">X</text>
        </svg>
      );

    case 'mos-practice':
    case 'stu-self':
    case 'wrk-excel':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Luyện tập trên màn hình">
          <defs>
            <linearGradient id="mm-cat-screen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="8" y="10" width="48" height="36" rx="9" fill="url(#mm-cat-screen)" />
          <rect x="13" y="15" width="38" height="26" rx="5" fill="#ECFDF5" />
          <rect x="17" y="19" width="14" height="17" rx="3.5" fill="#10B981" />
          <rect x="34" y="20" width="13" height="3.5" rx="1.75" fill="#34D399" />
          <rect x="34" y="26.5" width="10" height="3.5" rx="1.75" fill="#6EE7B7" />
          <rect x="34" y="33" width="12" height="3.5" rx="1.75" fill="#A7F3D0" />
          <rect x="23" y="48" width="18" height="5" rx="2.5" fill="#64748B" />
        </svg>
      );

    case 'mos-exam':
    case 'stu-cert':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Huy chương thi đạt chuẩn">
          <defs>
            <linearGradient id="mm-cat-medal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path d="M22 39 L16 56 L26 51 L31 57 L32 42" fill="#10B981" />
          <path d="M42 39 L48 56 L38 51 L33 57 L32 42" fill="#059669" />
          <circle cx="32" cy="26" r="18" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="32" cy="26" r="13" fill="url(#mm-cat-medal)" />
          <path d="M27 26 L30.5 29.5 L38 22" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* ─── NGƯỜI ĐI LÀM ─── */
    case 'wrk-doc':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Word và Slide công sở">
          <defs>
            <linearGradient id="mm-cat-doc-b" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="mm-cat-doc-o" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <rect x="9" y="10" width="28" height="36" rx="7" fill="url(#mm-cat-doc-b)" />
          <rect x="14" y="18" width="16" height="3" rx="1.5" fill="#DBEAFE" />
          <rect x="14" y="24" width="12" height="3" rx="1.5" fill="#DBEAFE" />
          <rect x="27" y="20" width="28" height="34" rx="7" fill="url(#mm-cat-doc-o)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="41" cy="37" r="7" fill="#FED7AA" />
          <path d="M41 37 L41 30 A7 7 0 0 1 48 37 Z" fill="#FFFFFF" />
        </svg>
      );

    case 'wrk-1on1':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Kèm 1-1 và hỗ trợ AI">
          <defs>
            <linearGradient id="mm-cat-headset" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" fill="#FEF3C7" />
          <path d="M18 32 C18 22 46 22 46 32" stroke="#D97706" strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="13" y="29" width="7" height="12" rx="3.5" fill="url(#mm-cat-headset)" />
          <rect x="44" y="29" width="7" height="12" rx="3.5" fill="url(#mm-cat-headset)" />
          <circle cx="32" cy="34" r="10.5" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="28.5" cy="33" r="1.5" fill="#78350F" />
          <circle cx="35.5" cy="33" r="1.5" fill="#78350F" />
          <path d="M29 37.5 Q32 40 35 37.5" stroke="#92400E" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    /* ─── THI CHỨNG CHỈ (3 ICON KHÁC HẲN NHAU) ─── */
    case 'cert-intl':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Chứng chỉ Quốc tế">
          <defs>
            <linearGradient id="mm-cat-globe" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="27" r="17" fill="url(#mm-cat-globe)" />
          <ellipse cx="32" cy="27" rx="8.5" ry="17" fill="none" stroke="#FEF9C3" strokeWidth="2" />
          <line x1="15" y1="27" x2="49" y2="27" stroke="#FEF9C3" strokeWidth="2" />
          <path d="M18 19 Q32 23 46 19" fill="none" stroke="#FEF9C3" strokeWidth="1.6" />
          <path d="M18 35 Q32 31 46 35" fill="none" stroke="#FEF9C3" strokeWidth="1.6" />
          <path d="M24 44 L32 44 L32 51 H20 L22 55 H42 L44 51 H32" fill="#B45309" />
        </svg>
      );

    case 'cert-vn':
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Chứng chỉ Quốc gia">
          <defs>
            <linearGradient id="mm-cat-shield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <path d="M32 7 L52 15 V30 C52 43 42 52 32 57 C22 52 12 43 12 30 V15 Z" fill="url(#mm-cat-shield)" />
          <path d="M32 12 L47 18 V30 C47 40 39 47 32 51 C25 47 17 40 17 30 V18 Z" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.5" />
          <path d="M25 31 L30 36 L40 25" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'cert-school':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Kỳ thi Phổ thông">
          <defs>
            <linearGradient id="mm-cat-certdoc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x="13" y="9" width="38" height="46" rx="8" fill="url(#mm-cat-certdoc)" />
          <rect x="17" y="13" width="30" height="38" rx="5" fill="#F0F9FF" />
          <polygon points="32,18 35,24 41.5,25 36.8,29.5 37.9,36 32,32.8 26.1,36 27.2,29.5 22.5,25 29,24" fill="#3B82F6" />
          <rect x="22" y="40" width="20" height="3.2" rx="1.6" fill="#7DD3FC" />
          <rect x="25" y="45.5" width="14" height="2.8" rx="1.4" fill="#BAE6FD" />
        </svg>
      );
  }
}

export function CourseCardIcon({ iconKey, className = 'w-12 h-12' }) {
  switch (iconKey) {
    case 'monitor-smile':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mm-card-mon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="44" height="32" rx="8" fill="url(#mm-card-mon)" />
          <rect x="10" y="12" width="36" height="24" rx="5" fill="#EFF6FF" />
          <circle cx="22.5" cy="22.5" r="2" fill="#1E293B" />
          <circle cx="33.5" cy="22.5" r="2" fill="#1E293B" />
          <circle cx="19" cy="25.5" r="2" fill="#FDA4AF" opacity="0.8" />
          <circle cx="37" cy="25.5" r="2" fill="#FDA4AF" opacity="0.8" />
          <path d="M24.5 26.5 Q28 30 31.5 26.5" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M23 40 L33 40 L35 46 L21 46 Z" fill="#93C5FD" />
          <rect x="17" y="46" width="22" height="3.5" rx="1.75" fill="#60A5FA" />
        </svg>
      );

    case 'kid-boy-laptop':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mm-card-mint" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="44" height="32" rx="8" fill="url(#mm-card-mint)" />
          <rect x="10" y="12" width="36" height="24" rx="5" fill="#ECFDF5" />
          <polygon points="24,18 35,24 24,30" fill="#10B981" />
          <path d="M23 40 L33 40 L35 46 L21 46 Z" fill="#86EFAC" />
          <rect x="17" y="46" width="22" height="3.5" rx="1.75" fill="#34D399" />
        </svg>
      );

    case 'word-ppt-scratch':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <rect x="4" y="6" width="22" height="22" rx="6" fill="#2563EB" />
          <text x="15" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="sans-serif">W</text>
          <rect x="28" y="8" width="22" height="22" rx="6" fill="#EA580C" />
          <text x="39" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="sans-serif">P</text>
          <path d="M18 32 L21 24 L26 29 L31 29 L36 24 L39 32 Z" fill="#F59E0B" />
          <ellipse cx="28.5" cy="38.5" rx="12" ry="10.5" fill="#F59E0B" />
          <ellipse cx="28.5" cy="41" rx="8.5" ry="6.2" fill="#FEF3C7" />
          <circle cx="24.5" cy="36.5" r="2" fill="#1E293B" />
          <circle cx="32.5" cy="36.5" r="2" fill="#1E293B" />
          <polygon points="27,39 30,39 28.5,41" fill="#EA580C" />
          <path d="M25.5 43 Q28.5 45.2 31.5 43" stroke="#9A3412" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'kid-girl-laptop':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mm-card-puz" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect x="8" y="12" width="40" height="34" rx="9" fill="url(#mm-card-puz)" />
          <circle cx="28" cy="11" r="5" fill="#A78BFA" />
          <text x="28" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily="monospace">&lt;/&gt;</text>
        </svg>
      );

    case 'excel-sheet':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mm-card-x" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="13" y="7" width="35" height="42" rx="7" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.8" />
          <line x1="25" y1="16" x2="42" y2="16" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="24" x2="42" y2="24" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="32" x2="42" y2="32" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="40" x2="38" y2="40" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="5" y="15" width="24" height="24" rx="6.5" fill="url(#mm-card-x)" stroke="#FFFFFF" strokeWidth="1.8" />
          <text x="17" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif">X</text>
        </svg>
      );

    case 'mos-word':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mm-card-w" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <rect x="13" y="7" width="35" height="42" rx="7" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.8" />
          <line x1="25" y1="16" x2="42" y2="16" stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="24" x2="42" y2="24" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="32" x2="40" y2="32" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="5" y="15" width="24" height="24" rx="6.5" fill="url(#mm-card-w)" stroke="#FFFFFF" strokeWidth="1.8" />
          <text x="17" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900" fontFamily="sans-serif">W</text>
        </svg>
      );

    case 'mos-ppt':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mm-card-p" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          <rect x="13" y="9" width="35" height="38" rx="7" fill="#FFEDD5" stroke="#F97316" strokeWidth="1.8" />
          <circle cx="35" cy="28" r="8" fill="#FDBA74" />
          <path d="M35 28 L35 20 A8 8 0 0 1 43 28 Z" fill="#EA580C" />
          <rect x="5" y="15" width="24" height="24" rx="6.5" fill="url(#mm-card-p)" stroke="#FFFFFF" strokeWidth="1.8" />
          <text x="17" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif">P</text>
        </svg>
      );

    case 'network-doc':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <circle cx="27" cy="28" r="19" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="2" />
          <ellipse cx="27" cy="28" rx="9" ry="19" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
          <line x1="8" y1="28" x2="46" y2="28" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="42" cy="14" r="6.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M39.3 14 L41.2 16 L45 12.2" stroke="#FFFFFF" strokeWidth="1.9" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'algo-blocks':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <rect x="8" y="9" width="32" height="12" rx="4.5" fill="#8B5CF6" />
          <rect x="16" y="23" width="32" height="12" rx="4.5" fill="#10B981" />
          <rect x="8" y="37" width="28" height="11" rx="4.5" fill="#F59E0B" />
          <circle cx="14" cy="15" r="2" fill="#EDE9FE" />
          <circle cx="22" cy="29" r="2" fill="#D1FAE5" />
        </svg>
      );

    case 'dashboard-chart':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <rect x="8" y="9" width="40" height="38" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.8" />
          <rect x="14" y="29" width="6" height="12" rx="2.5" fill="#F59E0B" />
          <rect x="25" y="22" width="6" height="19" rx="2.5" fill="#10B981" />
          <rect x="36" y="16" width="6" height="25" rx="2.5" fill="#3B82F6" />
        </svg>
      );

    case 'python-art':
    case 'python-sql':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <rect x="6" y="8" width="44" height="40" rx="10" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
          <rect x="11" y="14" width="23" height="15" rx="4.5" fill="#2563EB" />
          <text x="22.5" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900" fontFamily="monospace">PY</text>
          <rect x="22" y="27" width="23" height="15" rx="4.5" fill="#F59E0B" />
          <text x="33.5" y="38" textAnchor="middle" fill="#1E293B" fontSize="9" fontWeight="900" fontFamily="monospace">SQL</text>
        </svg>
      );

    case 'html-db':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <rect x="6" y="9" width="44" height="38" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.8" />
          <circle cx="13" cy="15" r="1.6" fill="#EF4444" />
          <circle cx="18" cy="15" r="1.6" fill="#F59E0B" />
          <circle cx="23" cy="15" r="1.6" fill="#10B981" />
          <text x="28" y="35" textAnchor="middle" fill="#047857" fontSize="13.5" fontWeight="900" fontFamily="monospace">&lt;/&gt;</text>
        </svg>
      );

    case 'trophy-code':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <circle cx="28" cy="28" r="21" fill="#FEF3C7" />
          <path d="M19 16 H37 V25 C37 30.5 33 34 28 34 C23 34 19 30.5 19 25 Z" fill="#F59E0B" />
          <path d="M19 19 H14 C14 24 16.5 26.5 19 26.5" stroke="#D97706" strokeWidth="2.2" fill="none" />
          <path d="M37 19 H42 C42 24 39.5 26.5 37 26.5" stroke="#D97706" strokeWidth="2.2" fill="none" />
          <rect x="25" y="34" width="6" height="6" fill="#D97706" />
          <rect x="20" y="40" width="16" height="4" rx="2" fill="#B45309" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <circle cx="28" cy="28" r="21" fill="#ECFDF5" />
          <polygon points="28,13 46,21 28,29 10,21" fill="#059669" />
          <path d="M17 24.5 V34 C17 37.5 39 37.5 39 34 V24.5" fill="#10B981" />
          <line x1="44" y1="22" x2="44" y2="34" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="44" cy="35" r="2.2" fill="#F59E0B" />
        </svg>
      );
  }
}
