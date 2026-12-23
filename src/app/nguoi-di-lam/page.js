import CampaignLandingView from '@/components/landing/CampaignLandingView';
import PlatformExperienceSection from '@/components/landing/PlatformExperienceSection';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Tin học Văn phòng cho Người đi làm | Excel, Word, PowerPoint | GiaSuTinHoc24h',
  description:
    'Lộ trình Tin học Văn phòng thực chiến cho Kế toán, Nhân sự, Hành chính, Kinh doanh: XLOOKUP, SUMIFS, PivotTable, Word chuẩn Nghị định 30, kèm 1-1 ca tối linh hoạt.',
  alternates: { canonical: '/nguoi-di-lam' },
  openGraph: {
    title: 'Tin học Văn phòng cho Người đi làm | GiaSuTinHoc24h',
    description:
      'Làm chủ Excel báo cáo, Word chuẩn Nghị định 30 và PowerPoint thuyết trình. Học thử miễn phí hoặc đăng ký kèm 1-1 ca tối.',
    url: '/nguoi-di-lam',
    images: [{ url: '/brand/og-giasutinhoc24h.png', width: 1200, height: 630 }],
  },
};

const CONFIG = {
  slug: 'nguoi-di-lam',
  heroTheme: 'slate',
  heroImage: '/showcase/course-nguoidilam.png',
  heroImageAlt: 'Học viên thực hành Excel và Word cùng gia sư',
  lmsTrack: 'ads-office-worker',
  defaultNeed: 'Tin học cho Người đi làm',
  leadContextNote: 'Trang chiến dịch Người đi làm',
  badge: 'Dành riêng cho Người đi làm & Văn phòng',
  badgeIcon: 'Briefcase',
  headlineStart: 'Làm chủ Excel & Word văn phòng,',
  headlineAccent: 'xử lý báo cáo nhanh gấp đôi',
  subtitle:
    'Chương trình thiết kế thực tế cho Kế toán, Nhân sự, Hành chính và Kinh doanh. Không lan man lý thuyết — học bài nào áp dụng thẳng vào bảng lương, hợp đồng và báo cáo hằng ngày.',
  outcomes: [
    'Excel báo cáo: SUMIFS, XLOOKUP, PivotTable',
    'Word chuẩn thể thức Nghị định 30 & Trộn thư',
    'Tự học video ngắn 3–5 phút hoặc Kèm 1-1 ca tối',
    'Hỗ trợ giải đáp file công việc 08:00 – 21:30',
  ],
  primaryCtaLabel: 'Học thử Tin học Văn phòng',
  headerCtaLabel: 'Tư vấn Kèm 1-1',
  cardEyebrow: 'Giáo trình thực chiến',
  cardTitle: '4 kỹ năng công sở cốt lõi',
  cardIcon: 'Briefcase',
  modules: [
    {
      title: 'Excel Báo cáo & Tổng hợp dữ liệu',
      desc: 'IF, SUMIFS, COUNTIFS, VLOOKUP / XLOOKUP, Table và PivotTable.',
    },
    {
      title: 'Word Hợp đồng & Công văn chuẩn',
      desc: 'Căn lề, mục lục tự động, định dạng Nghị định 30 và trộn thư Mail Merge.',
    },
    {
      title: 'PowerPoint Báo cáo chuyên nghiệp',
      desc: 'Slide Master, biểu đồ rõ nét, trình bày số liệu thuyết phục lãnh đạo.',
    },
    {
      title: 'Kèm 1-1 trên file công việc thật',
      desc: 'Giảng viên hướng dẫn trực tiếp qua Google Meet theo lịch ca tối / cuối tuần.',
    },
  ],
};

export default async function OfficeWorkerLandingPage() {
  const site = await getSite();
  return (
    <CampaignLandingView site={site} config={CONFIG}>
      <PlatformExperienceSection lmsUrl={site.lmsUrl} />
    </CampaignLandingView>
  );
}
