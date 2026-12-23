'use client';

import { usePathname } from 'next/navigation';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { DEWSKILL_CONTACT_INFO } from '@/lib/footerAndConsultData';
import { trackEvent } from '@/lib/tracking';

function resolveMessengerUrl(messengerUrl, facebookUrl) {
  const direct = String(messengerUrl || '').trim();
  if (direct) return direct;

  const fb = String(facebookUrl || '').trim();
  if (fb) {
    try {
      const parsed = new URL(fb);
      const segments = parsed.pathname
        .split('/')
        .map((s) => s.trim())
        .filter(Boolean);
      const slug = segments[0];
      if (slug && slug !== 'profile.php' && slug !== 'groups' && slug !== 'share') {
        return `https://m.me/${slug}`;
      }
    } catch {
      // fallback below
    }
  }

  return 'https://m.me/thaythangdaytinhoc';
}

function MessengerGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-[24px] w-[24px] fill-white" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.91 1.454 5.505 3.727 7.204V22l3.406-1.869c.909.252 1.872.388 2.867.388 5.523 0 10-4.145 10-9.276S17.523 2 12 2zm1.003 12.486-2.55-2.719-4.977 2.719 5.475-5.812 2.613 2.719 4.914-2.719-5.475 5.812z" />
    </svg>
  );
}

function ZaloGlyph() {
  return (
    <svg viewBox="0 0 36 36" className="h-[28px] w-[28px]" aria-hidden="true">
      <path
        d="M18 4C10.268 4 4 9.578 4 16.46c0 3.73 1.855 7.075 4.788 9.357L7.5 31.5l5.915-2.742c1.462.416 3.005.642 4.585.642 7.732 0 14-5.578 14-12.94C32 9.578 25.732 4 18 4z"
        fill="#FFFFFF"
      />
      <text
        x="18"
        y="20.6"
        textAnchor="middle"
        fill="#0068FF"
        fontSize="10.8"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        letterSpacing="-0.4"
      >
        Zalo
      </text>
    </svg>
  );
}

export default function FloatingContactDock({
  hotline = '',
  zaloUrl = '',
  messengerUrl = '',
  facebookUrl = '',
}) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  const phoneDisplay = String(hotline || DEWSKILL_CONTACT_INFO.hotline).trim();
  const phoneDigits = phoneDisplay.replace(/\D/g, '') || '0984623486';
  const phoneHref = `tel:${phoneDigits}`;
  const zaloHref = String(zaloUrl || '').trim() || `https://zalo.me/${phoneDigits}`;
  const messengerHref = resolveMessengerUrl(messengerUrl, facebookUrl);

  const handleTrack = (channel) => {
    trackEvent('Contact', { channel, location: 'floating_left_dock' });
  };

  return (
    <aside
      aria-label="Liên hệ nhanh"
      className="fixed bottom-4 left-3.5 sm:bottom-6 sm:left-5 z-40 flex flex-col items-start gap-3 pointer-events-none"
    >
      {/* 1. Messenger */}
      <a
        href={messengerHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Messenger với GiaSuTinHoc24h"
        onClick={() => handleTrack('messenger')}
        className="group pointer-events-auto relative flex items-center"
      >
        <span className="relative flex h-[48px] w-[48px] sm:h-[52px] sm:w-[52px] items-center justify-center">
          <span
            aria-hidden="true"
            className="contact-sonar-ring contact-delay-2 bg-[#0084FF]"
          />
          <span
            className="contact-dock-btn relative z-10 flex h-full w-full items-center justify-center rounded-full ring-2 ring-white/95 shadow-[0_10px_24px_-6px_rgba(0,106,255,0.55)]"
            style={{
              background: 'linear-gradient(135deg, #00B2FF 0%, #006AFF 52%, #A033FF 100%)',
            }}
          >
            <MessengerGlyph />
          </span>
        </span>
        <span className="pointer-events-none absolute left-[calc(100%+10px)] hidden md:inline-flex items-center whitespace-nowrap rounded-full border border-blue-100 bg-white/95 px-3.5 py-1.5 text-[12.5px] font-bold text-[#006AFF] shadow-[0_8px_22px_-8px_rgba(0,106,255,0.35)] opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
          Chat Messenger
        </span>
      </a>

      {/* 2. Zalo */}
      <a
        href={zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo tư vấn với GiaSuTinHoc24h"
        onClick={() => handleTrack('zalo')}
        className="group pointer-events-auto relative flex items-center"
      >
        <span className="relative flex h-[48px] w-[48px] sm:h-[52px] sm:w-[52px] items-center justify-center">
          <span
            aria-hidden="true"
            className="contact-sonar-ring contact-delay-1 bg-[#0084FF]"
          />
          <span
            className="contact-dock-btn relative z-10 flex h-full w-full items-center justify-center rounded-full ring-2 ring-white/95 shadow-[0_10px_24px_-6px_rgba(0,104,255,0.55)]"
            style={{
              background: 'linear-gradient(135deg, #0091FF 0%, #0068FF 100%)',
            }}
          >
            <ZaloGlyph />
          </span>
        </span>
        <span className="pointer-events-none absolute left-[calc(100%+10px)] hidden md:inline-flex items-center whitespace-nowrap rounded-full border border-sky-100 bg-white/95 px-3.5 py-1.5 text-[12.5px] font-bold text-[#0068FF] shadow-[0_8px_22px_-8px_rgba(0,104,255,0.35)] opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
          Chat Zalo tư vấn
        </span>
      </a>

      {/* 3. Phone / Hotline */}
      <a
        href={phoneHref}
        aria-label={`Gọi hotline ${phoneDisplay}`}
        onClick={() => handleTrack('phone')}
        className="group pointer-events-auto relative flex items-center"
      >
        <span className="relative flex h-[50px] w-[50px] sm:h-[54px] sm:w-[54px] shrink-0 items-center justify-center">
          <span
            aria-hidden="true"
            className="contact-sonar-ring bg-[#EF4444]"
          />
          <span
            aria-hidden="true"
            className="contact-sonar-ring bg-[#EF4444]"
            style={{ animationDelay: '0.9s' }}
          />
          <span
            className="contact-dock-btn relative z-10 flex h-full w-full items-center justify-center rounded-full ring-2 ring-white/95 shadow-[0_12px_28px_-6px_rgba(220,38,38,0.58)]"
            style={{
              background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
            }}
          >
            <DewIcon
              name="PhoneCall"
              weight="fill"
              size={23}
              className="contact-phone-ring text-white"
            />
          </span>
        </span>

        <span className="hidden md:flex flex-col -ml-3 pl-5 pr-4 py-1.5 rounded-r-full border border-l-0 border-red-200/90 bg-white/95 backdrop-blur-sm shadow-[0_10px_24px_-10px_rgba(220,38,38,0.3)] leading-tight transition-colors group-hover:border-red-300 group-hover:bg-red-50/95">
          <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
            Gọi tư vấn 1-1
          </span>
          <span className="text-[13.5px] font-extrabold text-[#DC2626] tabular-nums whitespace-nowrap">
            {phoneDisplay}
          </span>
        </span>
      </a>
    </aside>
  );
}
