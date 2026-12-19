/**
 * Dữ liệu tập trung 3 tab xem trước giao diện thực tế cho Section
 * "Học tin học như chơi game, tiến bộ thấy rõ từng ngày" (Dewdrop Glossy 3D).
 */

export const DEFAULT_PREVIEW_TAB = 'video';

export const PLATFORM_PREVIEW_TABS = [
  {
    id: 'path',
    shortTitle: 'Lộ trình từng chặng',
    badge: 'Lộ trình từng bước',
    title: 'Học theo từng chặng ngắn',
    desc: 'Kiến thức được chia thành từng chặng nhỏ 10–15 phút. Học lý thuyết ngắn, xem video hướng dẫn và làm bài kiểm tra để mở khóa chặng tiếp theo.',
    points: [
      'Bản đồ trạm học tuần tự: Học chắc bài trước mới mở bài sau',
      'Có trạm thử thách vượt chặng nếu bạn đã có nền tảng',
      'Tích lũy chuỗi ngày học & XP mỗi khi hoàn thành bài',
    ],
    ctaNote: 'Học thử 100% miễn phí không cần thẻ tín dụng',
    browserLabel: 'Chặng 1: Lộ trình Tin học Lớp 6–9',
    lessonTag: 'Chặng 1:',
    lessonTitle: 'Lộ trình Tin học Lớp 6–9',
    statusBadge: 'Đang mở khóa',
    promptText:
      'Hoàn thành từng trạm ngắn để mở khóa chặng mới và tích lũy chuỗi ngày học.',
  },
  {
    id: 'video',
    shortTitle: 'Video câu hỏi',
    badge: 'Học bài hiệu quả',
    title: 'Video ngắn có câu hỏi dừng bài',
    desc: 'Mỗi bài giảng dài 3–5 phút, đi thẳng vào thao tác thực tế và tự dừng ở mốc quan trọng để bạn trả lời.',
    points: [
      'Lý thuyết ngắn gọn cô đọng, đi thẳng vào thao tác thực tế',
      'Câu hỏi tương tác dừng ngay trong video: Trả lời đúng mới xem tiếp',
      'Không tua qua phần chưa hiểu, đảm bảo nắm chắc từng kiến thức',
    ],
    ctaNote: 'Học thử 100% miễn phí không cần thẻ tín dụng',
    browserLabel: 'Bài 1: Làm quen với Windows',
    lessonTag: 'Bài 1:',
    lessonTitle: 'Làm quen với Windows',
    statusBadge: 'Màn hình nền',
    promptText:
      'Giao diện theo chặng: chặng học rõ ràng và bài giảng tương tác trực tiếp.',
  },
  {
    id: 'ai',
    shortTitle: 'Chấm điểm và gợi ý',
    badge: 'Chấm điểm tự động',
    title: 'Chấm điểm và gợi ý sửa bài',
    desc: 'Làm bài xong có kết quả ngay sau khi nộp. Hệ thống chỉ rõ câu đúng, câu sai và gợi ý từng bước giúp bạn tự hiểu và sửa lỗi.',
    points: [
      'Chấm điểm tự động cho cả trắc nghiệm lẫn bài tập thực hành',
      'Chỉ rõ lỗi sai công thức Excel, Word và hướng dẫn sửa trực quan',
      'Gợi ý tư duy từng bước giúp hiểu bản chất, không hiện sẵn đáp án',
    ],
    ctaNote: 'Học thử 100% miễn phí không cần thẻ tín dụng',
    browserLabel: 'Bài thực hành: Sửa công thức Excel',
    lessonTag: 'GiaSuTinHoc24h AI:',
    lessonTitle: 'Chấm điểm và gợi ý sửa bài',
    statusBadge: 'Chấm tự động',
    promptText:
      'Yêu cầu: Tính tổng doanh thu các đơn hàng lớn hơn 500.000đ bằng hàm SUMIF.',
  },
];
