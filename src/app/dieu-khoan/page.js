import LegalDocumentView from '@/components/legal/LegalDocumentView';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Điều khoản sử dụng | ${brand} · Thắng Tin Học`,
    description:
      'Điều khoản sử dụng nền tảng học & luyện thi Tin học GiaSuTinHoc24h trên Web App LMS và Ứng dụng di động Thắng Tin Học (iOS & Android).',
    alternates: {
      canonical: '/dieu-khoan',
    },
  };
}

export default async function TermsPage() {
  const site = await getSite();
  return <LegalDocumentView type="terms" site={site} />;
}
