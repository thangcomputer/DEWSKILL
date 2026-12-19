import LegalDocumentView from '@/components/legal/LegalDocumentView';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Chính sách bảo mật | ${brand} · Thắng Tin Học`,
    description:
      'Chính sách bảo mật và quyền riêng tư dữ liệu học viên, quyền truy cập ứng dụng di động (Micro, Camera, Face ID, Thông báo) của GiaSuTinHoc24h / Thắng Tin Học.',
    alternates: {
      canonical: '/bao-mat',
    },
  };
}

export default async function PrivacyPage() {
  const site = await getSite();
  return <LegalDocumentView type="privacy" site={site} />;
}
