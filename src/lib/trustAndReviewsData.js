/**
 * Dữ liệu khối "Đội ngũ Giảng viên" & "Phản hồi từ học viên" (dựng khung minh bạch chờ cập nhật ảnh/trích dẫn thật).
 */

export const INSTRUCTOR_PROFILE = {
  name: 'Thầy Thắng — Sáng lập & Giảng viên chính',
  role: 'Giảng viên Tin học Văn phòng & Luyện thi MOS / IC3 / Phổ thông',
  summary:
    'Hệ thống bài giảng và kho đề thực hành trên GiaSuTinHoc24h được xây dựng trực tiếp từ kinh nghiệm giảng dạy thực tế cho học sinh, sinh viên và nhân sự văn phòng.',
  credentials: [
    'Giáo trình bám sát SGK Kết nối tri thức (Lớp 1–12) và đề thi thực tế Certiport / IIG.',
    'Phương pháp chia nhỏ thao tác 3–5 phút: học xong áp dụng được ngay vào Word, Excel, PowerPoint.',
    'Hỗ trợ kèm cặp trực tuyến qua Web App LMS và ứng dụng di động Thắng Tin Học.',
  ],
};

export const STUDENT_REVIEW_SLOTS = [
  {
    id: 'review-parent',
    audience: 'Phụ huynh học sinh THCS (Lớp 6–9)',
    placeholderName: 'Họ tên phụ huynh / học sinh (chờ cập nhật)',
    placeholderMeta: 'Chương trình Tin học Phổ thông KNTT',
    quoteSlot:
      'Khung sẵn chờ cập nhật nhận xét thực tế từ phụ huynh hoặc học sinh sau khi hoàn thành chặng học Tin học Lớp 1–12.',
  },
  {
    id: 'review-mos',
    audience: 'Sinh viên ôn chuẩn đầu ra MOS / IC3',
    placeholderName: 'Họ tên sinh viên · Trường ĐH (chờ cập nhật)',
    placeholderMeta: 'Điểm thi MOS thực tế / Ảnh chứng chỉ',
    quoteSlot:
      'Khung sẵn chờ cập nhật cảm nhận cùng ảnh chụp bảng điểm hoặc chứng chỉ MOS / IC3 của học viên đã thi đậu tại IIG.',
  },
  {
    id: 'review-office',
    audience: 'Nhân sự Văn phòng / Kế toán',
    placeholderName: 'Họ tên học viên · Vị trí công việc (chờ cập nhật)',
    placeholderMeta: 'Khóa Excel Báo cáo & Tin học công sở',
    quoteSlot:
      'Khung sẵn chờ cập nhật chia sẻ của học viên đi làm về hiệu quả áp dụng Excel, Word, Mail Merge vào công việc hằng ngày.',
  },
];
