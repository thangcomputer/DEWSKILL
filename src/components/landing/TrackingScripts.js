'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import {
  appendAttributionToUrl,
  captureAttributionFromWindow,
  trackEvent,
} from '@/lib/tracking';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || '';

export default function TrackingScripts({ lmsUrl = 'https://dashboard.giasutinhoc24h.com' }) {
  useEffect(() => {
    captureAttributionFromWindow();

    let lmsHost = 'dashboard.giasutinhoc24h.com';
    try {
      lmsHost = new URL(lmsUrl).host;
    } catch {
      // keep default host
    }

    const onClick = (event) => {
      const anchor = event.target?.closest?.('a[href]');
      if (!anchor) return;
      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref.includes(lmsHost)) return;

      const enriched = appendAttributionToUrl(anchor.href || rawHref);
      if (enriched && enriched !== anchor.href) {
        anchor.href = enriched;
      }

      try {
        const parsed = new URL(enriched);
        trackEvent('InitiateTrial', {
          track: parsed.searchParams.get('track') || '',
          destination: parsed.pathname,
        });
      } catch {
        // ignore URL parse issues
      }
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [lmsUrl]);

  return (
    <>
      {GA_ID ? (
        <>
          <Script
            id="ga4-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
          </Script>
        </>
      ) : null}

      {META_PIXEL_ID ? (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(META_PIXEL_ID)});fbq('track','PageView');`}
        </Script>
      ) : null}

      {TIKTOK_PIXEL_ID ? (
        <Script id="tiktok-pixel-init" strategy="afterInteractive">
          {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load(${JSON.stringify(TIKTOK_PIXEL_ID)});ttq.page();}(window,document,'ttq');`}
        </Script>
      ) : null}
    </>
  );
}
