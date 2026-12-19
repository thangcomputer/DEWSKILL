import { Be_Vietnam_Pro, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { getSite } from '@/lib/store';

const fontDisplay = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const fontSans = Inter({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export async function generateMetadata() {
  const site = await getSite();
  const favicon = site.faviconUrl || '/brand/favicon.png';
  const v = site.updatedAt || '1';
  const faviconWithVersion = `${favicon}?v=${v}`;
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://giasutinhoc24h.com').replace(/\/+$/, '');
  return {
    metadataBase: new URL(siteUrl),
    title: `${site.brandName || 'GiaSuTinHoc24h'} | Học & Luyện thi Tin học cho Học sinh, Người đi làm & Học Online`,
    description:
      site.heroSubtitle ||
      'Nền tảng học và luyện thi Tin học trực tuyến: Lớp 1–12 chuẩn SGK Kết nối tri thức, Tin học văn phòng cho Người đi làm, luyện thi MOS, IC3 và chứng chỉ Quốc tế.',
    icons: {
      icon: [
        { url: faviconWithVersion },
        { url: `/favicon.png?v=${v}` },
        { url: `/favicon.ico?v=${v}` },
      ],
      shortcut: faviconWithVersion,
      apple: faviconWithVersion,
    },
  };
}

export default async function RootLayout({ children }) {
  const site = await getSite();
  const favicon = site.faviconUrl || '/brand/favicon.png';
  const v = site.updatedAt || '1';
  const faviconWithVersion = `${favicon}?v=${v}`;

  return (
    <html
      lang="vi"
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <head>
        <link rel="icon" href={faviconWithVersion} />
        <link rel="shortcut icon" href={faviconWithVersion} />
        <link rel="apple-touch-icon" href={faviconWithVersion} />
      </head>
      <body className="bg-white text-[#0A0F1C] font-sans antialiased selection:bg-emerald-100 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
