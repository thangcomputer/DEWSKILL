import { LEAD_NEEDS } from './programsData';

/**
 * Dữ liệu tập trung cho Section "Tin học cho Học sinh – Sinh viên & Người đi làm"
 * theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 */

export const AUDIENCE_TRACKS_DATA = [
  {
    id: 'hoc-sinh-sinh-vien',
    tone: 'indigo',
    accentColor: '#4F46E5',
    accentGradient: 'linear-gradient(90deg, #818CF8 0%, #4F46E5 100%)',
    heroIconKey: 'grad-cap',
    heroIconGradient: 'linear-gradient(145deg, #818CF8 0%, #4F46E5 62%, #3730A3 100%)',
    heroIconShadow: 'rgba(79, 70, 229, 0.34)',
    pillClass: 'border-indigo-200/90 bg-indigo-50/90 text-indigo-900',
    badge: 'Học sinh – Sinh viên',
    tag: 'Chuẩn đầu ra & Đồ án',
    title: 'Tin học cho Học sinh & Sinh viên',
    desc: 'Giúp bạn xử lý mượt tiểu luận, khóa luận tốt nghiệp, slide thuyết trình chuyên nghiệp và vượt qua chuẩn đầu ra Tin học Đại học ngay lần thi đầu.',
    lmsTrack: 'student-pack',
    leadNeed: LEAD_NEEDS[3],
    primaryVariant: 'indigo',
    primaryLabel: 'Học thử lộ trình HS – SV',
    secondaryLabel: 'Nhận tư vấn chuẩn đầu ra',
    modules: [
      {
        title: 'Word Khóa luận & Tiểu luận',
        iconKey: 'word',
        iconGradient: 'linear-gradient(145deg, #60A5FA 0%, #3B82F6 60%, #1D4ED8 100%)',
        iconShadow: 'rgba(37, 99, 235, 0.32)',
      },
      {
        title: 'PowerPoint Bảo vệ Đồ án',
        iconKey: 'ppt',
        iconGradient: 'linear-gradient(145deg, #818CF8 0%, #6366F1 60%, #4338CA 100%)',
        iconShadow: 'rgba(79, 70, 229, 0.32)',
      },
      {
        title: 'Excel Thống kê & Dữ liệu',
        iconKey: 'excel',
        iconGradient: 'linear-gradient(145deg, #60A5FA 0%, #2563EB 60%, #1E40AF 100%)',
        iconShadow: 'rgba(37, 99, 235, 0.32)',
      },
      {
        title: 'Chuẩn đầu ra ĐH 3–4 tuần',
        iconKey: 'cert-check',
        iconGradient: 'linear-gradient(145deg, #818CF8 0%, #4F46E5 60%, #3730A3 100%)',
        iconShadow: 'rgba(79, 70, 229, 0.34)',
      },
    ],
  },
  {
    id: 'nguoi-di-lam',
    tone: 'emerald',
    accentColor: '#10B981',
    accentGradient: 'linear-gradient(90deg, #34D399 0%, #10B981 100%)',
    heroIconKey: 'briefcase',
    heroIconGradient: 'linear-gradient(145deg, #4ADE80 0%, #10B981 62%, #059669 100%)',
    heroIconShadow: 'rgba(16, 185, 129, 0.34)',
    pillClass: 'border-emerald-200/90 bg-emerald-50/90 text-emerald-900',
    badge: 'Người đi làm',
    tag: 'Ứng dụng công sở',
    title: 'Tin học cho Người đi làm',
    desc: 'Thiết kế riêng cho Kế toán, Nhân sự, Hành chính, Kinh doanh... học xong áp dụng ngay vào bảng lương, hợp đồng và báo cáo công việc mỗi ngày.',
    lmsTrack: 'office-worker',
    leadNeed: LEAD_NEEDS[4],
    primaryVariant: 'emerald',
    primaryLabel: 'Học thử Tin học Văn phòng',
    secondaryLabel: 'Đăng ký tư vấn Kèm 1-1',
    modules: [
      {
        title: 'Excel Báo cáo & Kế toán',
        iconKey: 'excel',
        iconGradient: 'linear-gradient(145deg, #4ADE80 0%, #10B981 60%, #059669 100%)',
        iconShadow: 'rgba(16, 185, 129, 0.34)',
      },
      {
        title: 'Word Chuẩn Nghị định 30',
        iconKey: 'word',
        iconGradient: 'linear-gradient(145deg, #34D399 0%, #059669 60%, #047857 100%)',
        iconShadow: 'rgba(5, 150, 105, 0.34)',
      },
      {
        title: 'Kèm 1-1 · Ca tối linh hoạt',
        iconKey: 'mentor',
        iconGradient: 'linear-gradient(145deg, #4ADE80 0%, #16A34A 60%, #15803D 100%)',
        iconShadow: 'rgba(22, 163, 74, 0.34)',
      },
      {
        title: 'Hỗ trợ sửa bài 24/7',
        iconKey: 'support',
        iconGradient: 'linear-gradient(145deg, #34D399 0%, #10B981 60%, #047857 100%)',
        iconShadow: 'rgba(16, 185, 129, 0.34)',
      },
    ],
  },
];
