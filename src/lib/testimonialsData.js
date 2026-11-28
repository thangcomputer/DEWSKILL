/**
 * Dữ liệu tập trung 3 thẻ phản hồi cho Section
 * "Học viên và phụ huynh nói gì về DewSkill" (Dewdrop Glossy 3D).
 * Hỗ trợ gắn trực tiếp `avatarUrl` và `certificateImageUrl` khi có ảnh thật.
 */

export const TESTIMONIALS_DATA = [
  {
    id: 'testimonial-k12',
    accentColor: '#10B981',
    accentGradient: 'linear-gradient(90deg, #34D399 0%, #10B981 100%)',
    pill: 'Phụ huynh học sinh THCS (Lớp 6–9)',
    pillClass: 'border-emerald-200/90 bg-emerald-50/90 text-emerald-800',
    rating: 5,
    quote:
      'Con tự giác mở bài học 15 phút mỗi tối nhờ video ngắn có câu hỏi dừng ngay trong bài. Học xong chặng nào nắm chắc Excel và thuật toán chặng đó, điểm kiểm tra trên lớp tiến bộ rõ rệt.',
    resultStrip: 'Tự giác học 15 phút/ngày · Nắm vững Tin học SGK KNTT',
    resultClass: 'bg-emerald-50 text-emerald-900 border border-emerald-200/60',
    role: 'Phụ huynh học sinh Lớp 7',
    program: 'Chương trình Tin học Phổ thông KNTT',
    avatarTone: 'emerald',
    avatarIcon: 'user',
    avatarUrl: '',
    certificateImageUrl: '',
    certificateAlt: 'Bảng điểm học tập học sinh THCS',
  },
  {
    id: 'testimonial-student',
    accentColor: '#0EA5E9',
    accentGradient: 'linear-gradient(90deg, #38BDF8 0%, #0EA5E9 100%)',
    pill: 'Sinh viên ôn chuẩn đầu ra MOS / IC3',
    pillClass: 'border-sky-200/90 bg-sky-50/90 text-sky-800',
    rating: 5,
    quote:
      'Bộ Project luyện thi sát cấu trúc đề thi thật IIG, làm sai thao tác nào hệ thống chỉ rõ ngay chỗ đó. Mình ôn đều đặn 3 tuần và vượt mốc chuẩn đầu ra MOS ngay lần thi đầu tiên.',
    resultStrip: 'Đậu MOS / IC3 lần đầu · Tự tin vượt chuẩn đầu ra ĐH',
    resultClass: 'bg-sky-50 text-sky-900 border border-sky-200/60',
    role: 'Sinh viên năm cuối',
    program: 'Chứng chỉ MOS / IC3 chuẩn IIG',
    avatarTone: 'sky',
    avatarIcon: 'grad-cap',
    avatarUrl: '',
    certificateImageUrl: '',
    certificateAlt: 'Chứng chỉ MOS / IC3 chuẩn IIG',
  },
  {
    id: 'testimonial-worker',
    accentColor: '#F59E0B',
    accentGradient: 'linear-gradient(90deg, #FBBF24 0%, #F59E0B 100%)',
    pill: 'Nhân sự Văn phòng / Kế toán',
    pillClass: 'border-amber-200/90 bg-amber-50/90 text-amber-900',
    rating: 5,
    quote:
      'Các bài thực hành XLOOKUP, SUMIFS, PivotTable và trộn thư Mail Merge rất sát công việc hằng ngày. Học xong mình tự động hóa lại file tổng hợp báo cáo, rút ngắn một nửa thời gian làm việc.',
    resultStrip: 'Xử lý báo cáo nhanh gấp 2 lần · Áp dụng ngay trên file thật',
    resultClass: 'bg-amber-50 text-amber-900 border border-amber-200/60',
    role: 'Nhân sự Kế toán – Hành chính',
    program: 'Khóa Excel Báo cáo & Tin học công sở',
    avatarTone: 'amber',
    avatarIcon: 'briefcase',
    avatarUrl: '',
    certificateImageUrl: '',
    certificateAlt: 'Sản phẩm báo cáo thực hành Excel',
  },
];
