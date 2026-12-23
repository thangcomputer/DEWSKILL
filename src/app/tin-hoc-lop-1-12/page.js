import CampaignLandingView from '@/components/landing/CampaignLandingView';
import RoadmapSection from '@/components/landing/RoadmapSection';
import PlatformExperienceSection from '@/components/landing/PlatformExperienceSection';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Tin học Lớp 1–12 chuẩn SGK Kết nối tri thức | GiaSuTinHoc24h',
  description:
    'Lộ trình tự học Tin học Lớp 1–12 bám sát chương trình GDPT 2018 và bộ sách Kết nối tri thức với cuộc sống: video ngắn 3–5 phút, câu hỏi tương tác và tích XP mỗi ngày.',
  alternates: { canonical: '/tin-hoc-lop-1-12' },
  openGraph: {
    title: 'Tin học Lớp 1–12 chuẩn SGK Kết nối tri thức | GiaSuTinHoc24h',
    description:
      'Giúp con tự giác học Tin học 10–15 phút mỗi ngày theo từng lớp, bám sát SGK Kết nối tri thức và kỳ thi Tốt nghiệp THPT môn Tin.',
    url: '/tin-hoc-lop-1-12',
    images: [{ url: '/brand/og-giasutinhoc24h.png', width: 1200, height: 630 }],
  },
};

const CONFIG = {
  slug: 'tin-hoc-lop-1-12',
  heroTheme: 'emerald',
  heroImage: '/showcase/course-tieuhoc.png',
  heroImageAlt: 'Gia sư kèm học viên học tin học trên máy tính',
  lmsTrack: 'ads-k12-roadmap',
  defaultNeed: 'Học sinh Lớp 1–12 (Chuẩn SGK Kết nối tri thức)',
  leadContextNote: 'Trang chiến dịch Học sinh Lớp 1–12',
  badge: 'Chuẩn GDPT 2018 & SGK Kết nối tri thức',
  badgeIcon: 'GraduationCap',
  headlineStart: 'Giúp con tự giác học Tin học',
  headlineAccent: '10–15 phút mỗi ngày',
  subtitle:
    'Bám sát chương trình từng lớp từ Tiểu học, THCS đến THPT (SGK Kết nối tri thức). Video bài giảng ngắn có câu hỏi dừng ngay trong bài giúp con hiểu chắc kiến thức và thích học hơn mỗi tối.',
  outcomes: [
    'Đủ lộ trình Lớp 1–5, Lớp 6–9 và Lớp 10–12',
    'Video ngắn 3–5 phút tự dừng hỏi bài tương tác',
    'Tích lũy XP, chuỗi ngày học (Streak) tạo động lực',
    'Học an toàn trên Web & Điện thoại, dễ theo dõi',
  ],
  primaryCtaLabel: 'Cho con học thử Chặng 1',
  headerCtaLabel: 'Tư vấn lộ trình theo lớp',
  cardEyebrow: '3 cấp học xuyên suốt',
  cardTitle: 'Lộ trình từ Khởi động đến THPT',
  cardIcon: 'GraduationCap',
  modules: [
    {
      title: 'Tiểu học (Lớp 1 – 5)',
      desc: 'Làm quen máy tính, gõ phím đúng cách, soạn thảo cơ bản và tư duy logic.',
    },
    {
      title: 'THCS (Lớp 6 – 9)',
      desc: 'Nắm vững Word, Excel, PowerPoint, thuật toán và an toàn thông tin mạng.',
    },
    {
      title: 'THPT (Lớp 10 – 12)',
      desc: 'Chuyên sâu Python, cơ sở dữ liệu, SQL và thiết kế web theo 2 nhánh CS & ICT.',
    },
    {
      title: 'Ôn thi Tốt nghiệp THPT môn Tin',
      desc: 'Đề thi thử 50 phút bám sát dạng nhiều lựa chọn và Đúng/Sai 4 ý mới nhất.',
    },
  ],
};

export default async function K12LandingPage() {
  const site = await getSite();
  return (
    <CampaignLandingView site={site} config={CONFIG}>
      <RoadmapSection lmsUrl={site.lmsUrl} />
      <PlatformExperienceSection lmsUrl={site.lmsUrl} />
    </CampaignLandingView>
  );
}
