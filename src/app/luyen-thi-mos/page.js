import CampaignLandingView from '@/components/landing/CampaignLandingView';
import MosZoneSection from '@/components/landing/MosZoneSection';
import CertPrepSection from '@/components/landing/CertPrepSection';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Luyện thi Chứng chỉ MOS & IC3 chuẩn Certiport / IIG | GiaSuTinHoc24h',
  description:
    'Lộ trình học MOS, luyện Project sát đề 95% và thi thử 50 phút thang 1000 điểm cho MOS Word, Excel, PowerPoint (2019 / Microsoft 365) và IC3 GS6.',
  alternates: { canonical: '/luyen-thi-mos' },
  openGraph: {
    title: 'Luyện thi MOS & IC3 chuẩn Certiport / IIG | GiaSuTinHoc24h',
    description:
      'Tách rõ 3 giai đoạn từ mất gốc đến thi đậu chứng chỉ Quốc tế Microsoft MOS ngay lần thi đầu tiên.',
    url: '/luyen-thi-mos',
    images: [{ url: '/brand/og-giasutinhoc24h.png', width: 1200, height: 630 }],
  },
};

const CONFIG = {
  slug: 'luyen-thi-mos',
  heroTheme: 'indigo',
  heroImage: '/showcase/course-mos-ic3.png',
  heroImageAlt: 'Học viên luyện thi MOS và IC3 trên máy tính',
  lmsTrack: 'ads-mos-prep',
  defaultNeed: 'Học MOS, luyện thi và thi MOS',
  leadContextNote: 'Trang chiến dịch Luyện thi MOS / IC3',
  badge: 'Chuẩn đầu ra Certiport / IIG (2019 & 365)',
  badgeIcon: 'Certificate',
  headlineStart: 'Ôn thi MOS bài bản,',
  headlineAccent: 'tự tin đạt điểm cao ngay lần đầu',
  subtitle:
    'Tách rõ 3 giai đoạn Học MOS — Luyện Project sát đề 95% — Thi thử bấm giờ 50 phút (thang 1000 điểm), giúp sinh viên vượt chuẩn đầu ra Đại học và người đi làm sở hữu chứng chỉ quốc tế.',
  outcomes: [
    'Đầy đủ MOS Word, Excel, PowerPoint & IC3 GS6',
    'Ngân hàng Project sát cấu trúc đề thi IIG',
    'Báo cáo chi tiết nhóm kỹ năng yếu cần ôn thêm',
    'Lộ trình rút gọn 14–21 ngày / môn',
  ],
  primaryCtaLabel: 'Vào thi thử MOS miễn phí',
  headerCtaLabel: 'Tư vấn lịch & lệ phí',
  cardEyebrow: 'Lộ trình 3 giai đoạn',
  cardTitle: 'Từ mất gốc đến chứng chỉ quốc tế',
  cardIcon: 'Certificate',
  modules: [
    {
      title: 'Giai đoạn 1: Học nền tảng MOS',
      desc: 'Nắm chắc thao tác Word, Excel, PowerPoint qua video ngắn 3–5 phút.',
    },
    {
      title: 'Giai đoạn 2: Luyện Project sát đề 95%',
      desc: 'Chấm điểm từng thao tác, chỉ rõ lỗi sai và gợi ý sửa ngay lập tức.',
    },
    {
      title: 'Giai đoạn 3: Thi thử 50 phút thang 1000',
      desc: 'Làm quen áp lực phòng thi thật và phân tích nhóm kỹ năng chưa vững.',
    },
    {
      title: 'Hỗ trợ tư vấn lịch thi thật IIG',
      desc: 'Đồng hành hướng dẫn thủ tục đăng ký thi và ôn nước rút trước ngày thi.',
    },
  ],
};

export default async function MosPrepLandingPage() {
  const site = await getSite();
  return (
    <CampaignLandingView site={site} config={CONFIG}>
      <MosZoneSection lmsUrl={site.lmsUrl} />
      <CertPrepSection lmsUrl={site.lmsUrl} />
    </CampaignLandingView>
  );
}
