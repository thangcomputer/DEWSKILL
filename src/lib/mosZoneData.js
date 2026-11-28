import { LEAD_NEEDS } from './programsData';

/**
 * Dữ liệu tập trung 4 môn/combo và 3 giai đoạn cho Section
 * "Chuyên khu MOS – Học MOS, Luyện thi và Thi MOS" (Dewdrop Glossy 3D).
 */

export const MOS_ZONE_SUBJECTS = [
  {
    id: 'word',
    label: 'MOS Word',
    version: '2019 / Microsoft 365',
    examFormat: '7 Projects · Thang 1000',
    studyTime: '14–21 ngày',
    focus:
      'Styles, Mục lục tự động, Header/Footer, Bảng biểu, Trộn thư, Tham chiếu & Kiểm soát thay đổi (Track Changes)',
  },
  {
    id: 'excel',
    label: 'MOS Excel',
    version: '2019 / Microsoft 365',
    examFormat: '7 Projects · Thang 1000',
    studyTime: '14–21 ngày',
    focus:
      'Hàm SUMIFS, COUNTIFS, IF, VLOOKUP, Bảng dữ liệu (Table), Biểu đồ & Phân tích dữ liệu',
  },
  {
    id: 'ppt',
    label: 'MOS PowerPoint',
    version: '2019 / Microsoft 365',
    examFormat: '7 Projects · Thang 1000',
    studyTime: '10–15 ngày',
    focus:
      'Slide Master, SmartArt, Biểu đồ, Hiệu ứng chuyển trang & Animation đồng bộ, Xuất bản & In ấn chuẩn',
  },
  {
    id: 'combo',
    label: 'Combo 3 môn MOS',
    version: 'MOS Associate / Expert',
    examFormat: 'Word · Excel · PowerPoint',
    studyTime: '4–6 tuần',
    focus:
      'Lộ trình trọn gói Word, Excel, PowerPoint cho Sinh viên cần chuẩn đầu ra Đại học hoặc Người đi làm muốn sở hữu chứng chỉ Microsoft quốc tế',
  },
];

export const MOS_ZONE_STAGES = [
  {
    id: 'learn',
    pill: '1. HỌC MOS',
    accentColor: '#3B82F6',
    accentGradient: 'linear-gradient(90deg, #60A5FA 0%, #3B82F6 100%)',
    pillClass: 'border-blue-200/90 bg-blue-50/95 text-blue-800',
    iconKey: 'learn',
    iconBoxClass: 'from-sky-100 to-blue-200/80 text-blue-600 border-blue-200/80',
    featured: false,
    ctaVariant: 'white',
    title: 'Khóa học MOS bài bản từ mất gốc',
    points: [
      'Hướng dẫn chi tiết trên Word, Excel, PowerPoint',
      'Video ngắn có câu hỏi kiểm tra ngay trong bài',
      'Lộ trình rõ ràng từ mất gốc đến thành thạo',
    ],
    ctaLabel: 'Vào học thử MOS miễn phí',
    track: 'mos-learn',
  },
  {
    id: 'practice',
    pill: '2. LUYỆN THI MOS (SÁT ĐỀ 95%)',
    accentColor: '#10B981',
    accentGradient: 'linear-gradient(90deg, #34D399 0%, #10B981 100%)',
    pillClass: 'border-emerald-300/90 bg-emerald-50/95 text-emerald-800',
    iconKey: 'practice',
    iconBoxClass: 'from-emerald-100 to-green-200/80 text-emerald-600 border-emerald-200/80',
    featured: true,
    ctaVariant: 'primary',
    title: 'Luyện Project sát đề thi thật 95%',
    points: [
      'Ngân hàng bài tập Project chuẩn cấu trúc Certiport',
      'Chấm điểm từng thao tác, chỉ rõ lỗi sai ngay lập tức',
      'Lộ trình ôn tập 14–21 ngày tự tin vào phòng thi',
    ],
    ctaLabel: 'Vào phòng Luyện đề MOS',
    track: 'mos-practice',
  },
  {
    id: 'exam',
    pill: '3. THI MOS',
    accentColor: '#F59E0B',
    accentGradient: 'linear-gradient(90deg, #FBBF24 0%, #F59E0B 100%)',
    pillClass: 'border-amber-300/85 bg-amber-50/95 text-amber-900',
    iconKey: 'exam',
    iconBoxClass: 'from-amber-100 to-orange-200/80 text-amber-600 border-amber-200/80',
    featured: false,
    ctaVariant: 'dark',
    title: 'Thi thử 50 phút & Hỗ trợ thi thật IIG',
    points: [
      'Đề thi thử 7 Projects bấm giờ 50 phút, thang 1000 điểm',
      'Báo cáo chi tiết nhóm kỹ năng yếu cần cải thiện',
      'Hỗ trợ đăng ký thi thật IIG và tư vấn lịch thi',
    ],
    ctaLabel: 'Thi thử MOS 50 phút ngay',
    track: 'mos-mock-exam',
    leadNeed: LEAD_NEEDS[2],
  },
];
