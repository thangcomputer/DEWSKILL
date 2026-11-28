/**
 * Dữ liệu mặc định cho các phần trên Landing Page.
 * File thuần JavaScript/JSON, dùng chung an toàn cho cả Server và Client component.
 */

export const DEFAULT_FEATURES_DATA = [
  {
    id: 'feature-1',
    slug: 'lo-trinh-hoc-tin-hoc-theo-tung-chang',
    category: 'Lộ trình bài bản',
    title: 'Lộ trình từng chặng',
    text: 'Bài học chia nhỏ theo chặng. Xong bước này mới mở bước tiếp theo, học chắc từng phần. Đã biết rồi thì làm bài kiểm tra để vượt chặng.',
    points: [
      'Chia nhỏ bài học từ căn bản đến chuyên sâu',
      'Mở khóa từng chặng, học đến đâu chắc đến đó',
      'Linh hoạt làm bài kiểm tra vượt chặng nhanh chóng',
    ],
    meta: 'Học theo từng bước rõ ràng',
    iconUrl: '',
  },
  {
    id: 'feature-2',
    slug: 'tich-luy-xp-cap-do-va-chuoi-ngay-hoc-tap',
    category: 'Động lực học tập',
    title: 'XP, cấp độ và chuỗi ngày',
    text: 'Mỗi lượt luyện cộng XP, giữ chuỗi ngày học để lên cấp, nhận huy hiệu và có tên trên bảng xếp hạng tuần, tháng.',
    points: [
      'Cộng điểm XP và thăng hạng liên tục sau mỗi câu đúng',
      'Duy trì chuỗi ngày (Streak) rèn tính kỷ luật tự học',
      'Mở khóa huy hiệu và tranh tài trên bảng vàng thành tích',
    ],
    meta: 'Tạo thói quen học mỗi ngày',
    iconUrl: '',
  },
  {
    id: 'feature-3',
    slug: 'video-ngan-co-cau-hoi-trong-bai-giang',
    category: 'Video ngắn tương tác',
    title: 'Video ngắn có câu hỏi trong bài',
    text: 'Video dừng đúng chỗ quan trọng để bạn trả lời nhanh. Làm sai được gợi ý, không phải xem lại cả bài.',
    points: [
      'Bài giảng 3–5 phút ngắn gọn, vào thẳng trọng tâm thao tác',
      'Tự động dừng câu hỏi tương tác: trả lời đúng mới học tiếp',
      'Hướng dẫn sửa sai tại chỗ, không phải xem lại cả video',
    ],
    meta: 'Bài ngắn, dễ tập trung',
    iconUrl: '',
  },
  {
    id: 'feature-4',
    slug: 'cham-diem-va-goi-y-tuc-thi-cong-nghe-ai',
    category: 'Gợi ý sửa bài tự động',
    title: 'Chấm điểm và gợi ý sửa bài',
    text: 'Trắc nghiệm, điền khuyết, sắp xếp thao tác, nối cột, đúng sai. Có kết quả ngay, có gợi ý mà không lộ đáp án.',
    points: [
      'Xem điểm số và câu đúng, sai ngay sau khi nộp bài',
      'Đa dạng 5 dạng bài thực hành bám sát đề thi chứng chỉ tin học',
      'Gợi ý từng bước để tự tìm ra đáp án, không hiện sẵn lời giải',
    ],
    meta: 'Xem kết quả và sửa lỗi ngay',
    iconUrl: '',
  },
];

export const DEFAULT_JOURNEY_DATA = [
  {
    n: 1,
    title: 'Tạo tài khoản',
    text: 'Đăng ký trên hệ thống học, vào học ngay không cần chờ duyệt.',
    mascot: 'cam-xuc-hoc-bai',
    image: '',
  },
  {
    n: 2,
    title: 'Học theo chặng',
    text: 'Đọc lý thuyết ngắn, xem video, trả lời câu hỏi kiểm tra nhanh.',
    mascot: 'doc-sach',
    image: '',
  },
  {
    n: 3,
    title: 'Luyện tập mỗi ngày',
    text: 'Làm bài luyện, nhận XP, giữ chuỗi ngày và leo bảng xếp hạng.',
    mascot: 'nang-dong',
    image: '',
  },
  {
    n: 4,
    title: 'Vượt chặng',
    text: 'Hoàn thành chặng để mở chặng mới, nhận huy hiệu ghi dấu tiến bộ.',
    mascot: 'tot-nghiep-vui-ve',
    image: '',
  },
];

export const DEFAULT_SHOWCASE_DATA = [
  {
    id: 'path',
    shortTitle: 'Lộ trình từng chặng',
    badge: 'Lộ trình từng bước',
    title: 'Học theo từng chặng',
    desc: 'Kiến thức được chia thành từng chặng nhỏ. Học lý thuyết ngắn, xem video hướng dẫn và làm bài kiểm tra để mở khóa chặng tiếp theo.',
    points: [
      'Bản đồ trạm học tuần tự: Học chắc bài trước mới mở bài sau',
      'Có trạm thử thách vượt chặng nếu bạn đã có nền tảng',
      'Linh vật giọt nước chúc mừng và ghi dấu mỗi khi bạn về đích',
    ],
    image: '/screenshots/lo-trinh-chang.png',
  },
  {
    id: 'video',
    shortTitle: 'Video theo bài',
    badge: 'Học bài tương tác',
    title: 'Video ngắn có câu hỏi dừng bài',
    desc: 'Không còn những video dài hàng tiếng gây buồn ngủ. Mỗi bài giảng dài 3–5 phút, đi thẳng vào thao tác thực tế và tự dừng ở mốc quan trọng để bạn trả lời.',
    points: [
      'Lý thuyết chắt lọc cô đọng, đi thẳng vào thao tác thực tế',
      'Câu hỏi tương tác dừng ngay trong video: Trả lời đúng mới xem tiếp',
      'Không tua qua phần chưa học, đảm bảo nắm chắc từng kiến thức',
    ],
    image: '/screenshots/video-bai-giang.png',
  },
  {
    id: 'ai',
    shortTitle: 'Chấm điểm và gợi ý',
    badge: 'Chấm điểm tự động',
    title: 'Chấm điểm và gợi ý sửa bài',
    desc: 'Làm bài xong có kết quả ngay sau khi nộp. Hệ thống chỉ rõ câu đúng, câu sai và gợi ý cách sửa để bạn tự hiểu bài.',
    points: [
      'Chấm điểm tự động cho nhiều dạng bài tập thực hành',
      'Tích lũy XP sau mỗi câu đúng để lên cấp và theo dõi tiến bộ',
      'Gợi ý từng bước giúp bạn tự tìm ra đáp án, không hiện sẵn lời giải',
    ],
    image: '/screenshots/ai-cham-diem.png',
  },
];

export const DEFAULT_POPUP_DATA = {
  enabled: false,
  title: 'Ưu đãi học thử miễn phí hôm nay!',
  subtitle: 'Đăng ký tài khoản để học thử miễn phí các bài giảng tương tác và bài tập chấm điểm tự động.',
  imageUrl: '',
  linkUrl: '',
  buttonEnabled: true,
  buttonText: 'Đăng ký ngay',
  buttonLink: '/#tu-van',
  openNewTab: false,
  delaySeconds: 2,
  autoCloseSeconds: 0,
  showOncePerSession: true,
};


