/**
 * Dữ liệu tập trung cho Đội ngũ Giảng viên, Mô hình Học kết hợp (Google Meet 1-1 + Lộ trình tự học LMS),
 * Bảng gói học & Học phí, và Câu hỏi thường gặp (FAQ) trên GiaSuTinHoc24h.
 */

import { CONSULT_NEEDS } from './footerAndConsultData';

export const HYBRID_PILLARS = [
  {
    icon: 'CalendarBlank',
    title: 'Lịch học Google Meet 1 kèm 1 cùng Giảng viên',
    desc: 'Sắp lịch học cố định hoặc linh hoạt ca sáng, tối, cuối tuần. Thầy cô chia sẻ màn hình hướng dẫn trực tiếp, sửa thẳng lỗi thao tác trên file công việc hoặc đề thi của bạn.',
  },
  {
    icon: 'Laptop',
    title: 'Lộ trình Tự học Thông minh song song trên LMS',
    desc: 'Giữa các buổi Meet, bạn có sẵn hệ thống bài giảng video ngắn 3–5 phút có câu hỏi dừng bài và bài tập chấm điểm tự động để ôn lại bất cứ lúc nào trên Web & Mobile.',
  },
];

export const BOOKING_TIME_SLOTS = [
  'Buổi sáng (08:00 – 11:30)',
  'Buổi chiều (13:30 – 17:00)',
  'Buổi tối (19:00 – 21:30)',
  'Cuối tuần (Thứ 7 – CN)',
];

export const WEEKLY_LEARNING_TIMELINE = [
  {
    day: 'Thứ 2',
    mode: 'Tự học LMS',
    title: 'Xem video ngắn 10–15 phút',
    desc: 'Học trước thao tác trọng tâm ngay trên điện thoại hoặc máy tính, có câu hỏi dừng ngay trong bài.',
    highlight: false,
    icon: 'PlayCircle',
  },
  {
    day: 'Thứ 3 · 19:30',
    mode: 'Google Meet 1-1',
    title: 'Học trực tiếp cùng Giảng viên',
    desc: 'Chia sẻ màn hình cầm tay chỉ việc, sửa thẳng lỗi thao tác trên file công việc hoặc đề thi thật của bạn.',
    highlight: true,
    icon: 'CalendarBlank',
  },
  {
    day: 'Thứ 4 – Thứ 5',
    mode: 'Luyện tập tự động',
    title: 'Thực hành & giữ nhịp mỗi ngày',
    desc: 'Làm bài tập chấm điểm tự động ngay sau khi nộp, nhận gợi ý sửa lỗi và tích điểm XP duy trì thói quen.',
    highlight: false,
    icon: 'Sparkle',
  },
  {
    day: 'Thứ 7',
    mode: 'Google Meet 1-1',
    title: 'Tổng kết & mở chặng mới',
    desc: 'Giảng viên kiểm tra lại kỹ năng còn vướng, giao file thực hành tuần tới và mở khóa chặng tiếp theo.',
    highlight: false,
    icon: 'SealCheck',
  },
];

export const INSTRUCTOR_TEAM = [
  {
    id: 'gv-thay-thang',
    category: 'worker',
    name: 'Thầy Thắng',
    role: 'Giảng viên Sáng lập · Kèm 1-1 Tin học Văn phòng',
    badge: 'Sáng lập & Cố vấn',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    scheduleLabel: 'Sáng · Tối · Cuối tuần',
    image: '/instructors/gv-thay-thang.png',
    imageAlt: 'Chân dung Thầy Thắng — Giảng viên sáng lập GiaSuTinHoc24h',
    points: [
      'Word, Excel, PowerPoint thực chiến & xây dựng lộ trình cá nhân hóa',
      'Kèm 1-1 trực tiếp qua Google Meet, theo sát tiến độ trên LMS',
    ],
    leadNeed: CONSULT_NEEDS[5],
    leadNote: 'Đăng ký học 1-1 cùng Thầy Thắng',
  },
  {
    id: 'gv-minh-thu',
    category: 'mos',
    name: 'Cô Minh Thư',
    role: 'Giảng viên Luyện thi MOS & IC3 Quốc tế',
    badge: 'Chuyên khu MOS / IC3',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
    scheduleLabel: 'Tối 19h–21h30 · Cuối tuần',
    image: '/instructors/gv-mos-nu.png',
    imageAlt: 'Chân dung Cô Minh Thư — Giảng viên luyện thi MOS và IC3',
    points: [
      'MOS Word / Excel / PowerPoint (2019 & 365), IC3 GS6 chuẩn Certiport / IIG',
      'Sửa trực tiếp từng Project 1-1 & ôn đề thi bấm giờ 50 phút',
    ],
    leadNeed: CONSULT_NEEDS[1],
    leadNote: 'Đăng ký học 1-1 MOS cùng Cô Minh Thư',
  },
  {
    id: 'gv-thanh-ha',
    category: 'worker',
    name: 'Cô Thanh Hà',
    role: 'Giảng viên Excel Báo cáo · Kế toán & Nhân sự',
    badge: 'Khối Người đi làm',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-900',
    scheduleLabel: 'Sáng · Tối sau giờ làm',
    image: '/instructors/gv-van-phong-nu.png',
    imageAlt: 'Chân dung Cô Thanh Hà — Giảng viên Excel báo cáo cho người đi làm',
    points: [
      'XLOOKUP, SUMIFS, PivotTable, chuẩn hóa bảng lương & văn bản Nghị định 30',
      'Cầm tay chỉ việc 1-1 ngay trên file công việc thực tế của học viên',
    ],
    leadNeed: CONSULT_NEEDS[3],
    leadNote: 'Đăng ký học 1-1 Excel cùng Cô Thanh Hà',
  },
  {
    id: 'gv-duc-minh',
    category: 'k12',
    name: 'Thầy Đức Minh',
    role: 'Giảng viên Tin học Lớp 1–12 & Tư duy Lập trình',
    badge: 'Khối Phổ thông K12',
    badgeClass: 'border-stone-200 bg-stone-100 text-stone-800',
    scheduleLabel: 'Chiều · Tối · Cuối tuần',
    image: '/instructors/gv-k12-nam.png',
    imageAlt: 'Chân dung Thầy Đức Minh — Giảng viên Tin học Lớp 1-12 và Python',
    points: [
      'Tin học SGK Kết nối tri thức (GDPT 2018), Scratch, Python & ôn thi THPT',
      'Kèm 1-1 dễ hiểu, kết hợp bài tập LMS giúp con tự học 15 phút/ngày',
    ],
    leadNeed: CONSULT_NEEDS[0],
    leadNote: 'Đăng ký học 1-1 Lớp 1-12 cùng Thầy Đức Minh',
  },
];

export const PRICING_PLANS = [
  {
    id: 'free-trial',
    badge: 'Kiểm tra trình độ',
    pillClass: 'border-slate-200 bg-slate-50 text-slate-700',
    accentGradient: 'linear-gradient(90deg, #94A3B8 0%, #64748B 100%)',
    title: 'Học thử & Xếp lộ trình',
    price: '0đ',
    priceNote: 'Trải nghiệm miễn phí trên LMS',
    subtitle: 'Trải nghiệm hệ thống học trước khi chọn lịch học Google Meet 1 kèm 1 cùng thầy cô.',
    featured: false,
    features: [
      'Mở khóa Chặng 1 trên Web & Mobile',
      'Video ngắn 3–5 phút có câu hỏi dừng bài',
      'Tặng 60 XP khởi đầu làm quen bài tập tự động',
      'Tư vấn kiểm tra trình độ & xếp lịch học phù hợp',
    ],
    ctaType: 'lms',
    ctaTrack: 'pricing-free',
    ctaLabel: 'Bắt đầu học thử ngay',
    ctaVariant: 'white',
  },
  {
    id: 'hybrid-1on1',
    badge: 'Phổ biến nhất',
    pillClass: 'border-orange-200 bg-orange-50 text-[#C2410C]',
    accentGradient: 'linear-gradient(90deg, #DC2626 0%, #F97316 58%, #EF4444 100%)',
    title: 'Kèm 1-1 Meet + Lộ trình LMS',
    price: 'Theo lộ trình cá nhân',
    priceNote: 'Lịch học sáng, tối & cuối tuần linh hoạt',
    subtitle: 'Mô hình kết hợp tốt nhất: học trực tiếp 1-1 cùng giảng viên qua Google Meet song song lộ trình tự học trên hệ thống.',
    featured: true,
    features: [
      'Học trực tiếp 1 kèm 1 cùng giảng viên qua Google Meet',
      'Tặng kèm toàn bộ lộ trình tự học LMS (video + bài tập chấm tự động)',
      'Sửa trực tiếp trên file công việc thật hoặc đề thi MOS / IC3',
      'Hỗ trợ nhắc lịch học & giải đáp bài tập 08:00 – 21:30',
    ],
    ctaType: 'lead',
    ctaNeed: CONSULT_NEEDS[5],
    ctaNote: 'Tư vấn gói Kèm 1-1 Meet + Lộ trình LMS',
    ctaLabel: 'Đặt lịch học 1-1 & nhận tư vấn',
    ctaVariant: 'primary',
    secondaryLabel: 'Xem thử giao diện tự học LMS',
    secondaryType: 'lms',
    secondaryTrack: 'pricing-hybrid-lms',
  },
  {
    id: 'self-study',
    badge: 'Chủ động 24/7',
    pillClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    accentGradient: 'linear-gradient(90deg, #F87171 0%, #991B1B 100%)',
    title: 'Tự học Trọn lộ trình LMS',
    price: '399.000đ – 999.000đ',
    priceNote: 'Theo khóa lẻ hoặc Combo 3 môn',
    subtitle: 'Dành cho bạn muốn chủ động ôn luyện 24/7 trên Web & Mobile, có thể nâng cấp bổ sung buổi Meet 1-1 khi cần.',
    featured: false,
    features: [
      'Mở toàn bộ lộ trình Word, Excel, PowerPoint, MOS hoặc Lớp 1–12',
      'Video ngắn tương tác & bài tập chấm điểm tự động mọi lúc',
      'Luyện đề sát cấu trúc thi thật & gợi ý sửa lỗi từng bước',
      'Dễ dàng đăng ký kèm thêm buổi Meet 1-1 cùng thầy cô khi vướng',
    ],
    ctaType: 'lms',
    ctaTrack: 'pricing-self-study',
    ctaLabel: 'Vào xem lộ trình tự học',
    ctaVariant: 'dark',
  },
];

export const INSTRUCTOR_HIGHLIGHTS = HYBRID_PILLARS;

export const INSTRUCTOR_METRICS = [
  { value: '1 kèm 1 Meet', label: 'Thầy cô hướng dẫn trực tiếp' },
  { value: '10.000+', label: 'Học viên trên hệ thống' },
  { value: '08:00 – 21:30', label: 'Hỗ trợ tất cả các ngày' },
];

export const FAQ_CATEGORIES = [
  { id: 'all', label: 'Tất cả câu hỏi' },
  { id: 'meet', label: 'Lịch học 1-1 Meet' },
  { id: 'lms', label: 'Hệ thống LMS' },
  { id: 'pricing', label: 'Học phí & Học thử' },
  { id: 'cert', label: 'Chứng chỉ MOS / IC3' },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-beginner',
    category: 'meet',
    q: 'Người mất gốc hoặc mới bắt đầu từ số 0 có học được không?',
    a: 'Hoàn toàn được. Bạn sẽ được kiểm tra trình độ và học 1 kèm 1 trực tiếp qua Google Meet cùng giảng viên, đi từ thao tác cơ bản nhất. Sau mỗi buổi Meet, bạn có sẵn video ngắn 3–5 phút và bài tập chấm điểm tự động trên LMS để ôn lại cho chắc tay.',
  },
  {
    id: 'faq-mode-diff',
    category: 'meet',
    q: 'GiaSuTinHoc24h là tự học hay có thầy cô dạy trực tiếp qua Google Meet?',
    a: 'Đây là mô hình kết hợp cả hai (không phải tự học một mình): bạn có lịch học Online 1 kèm 1 trực tiếp với đội ngũ giảng viên qua Google Meet (chia sẻ màn hình, cầm tay chỉ việc ngay trên file công việc hoặc đề thi) VÀ được dùng song song lộ trình tự học có video ngắn, bài tập chấm điểm tự động trên Web & Mobile.',
  },
  {
    id: 'faq-schedule',
    category: 'meet',
    q: 'Lịch học Google Meet 1 kèm 1 được sắp xếp như thế nào?',
    a: 'Lịch học hoàn toàn linh hoạt theo khung giờ rảnh của bạn (ca sáng, buổi tối sau giờ làm hoặc cuối tuần). Khi bận đột xuất, bạn có thể báo trước để giảng viên dời buổi học phù hợp và vẫn giữ nguyên tiến độ lộ trình trên hệ thống.',
  },
  {
    id: 'faq-free-trial',
    category: 'pricing',
    q: 'Học thử miễn phí bao gồm những gì? Có mất phí ẩn không?',
    a: 'Tài khoản học thử hoàn toàn miễn phí và không yêu cầu khai báo thẻ ngân hàng. Bạn được mở khóa Chặng 1 trên LMS, nhận 60 XP khởi đầu để trải nghiệm bài tập tự động và được đội ngũ giảng viên tư vấn kiểm tra trình độ, gợi ý lịch học 1-1 phù hợp.',
  },
  {
    id: 'faq-tuition',
    category: 'pricing',
    q: 'Học phí gói Tự học LMS và gói Kèm 1-1 Google Meet khác nhau ra sao?',
    a: 'Gói Tự học trọn lộ trình LMS có mức phí từ 399.000đ – 999.000đ tùy khóa lẻ hoặc Combo 3 môn. Với gói Kèm 1-1 Google Meet + Lộ trình LMS, học phí được tư vấn rõ ràng theo mục tiêu (Lớp 1–12, Người đi làm, MOS/IC3) và số buổi học cùng giảng viên, không phát sinh chi phí ẩn.',
  },
  {
    id: 'faq-devices',
    category: 'lms',
    q: 'Tôi có thể học trên điện thoại hay bắt buộc phải có máy tính?',
    a: 'Bạn có thể xem video ngắn, ôn lý thuyết và làm bài tập trắc nghiệm ngay trên điện thoại lẫn máy tính — tiến độ học được đồng bộ tự động. Riêng khi vào buổi học Google Meet 1-1 thực hành trực tiếp Word, Excel, PowerPoint hoặc MOS, bạn nên dùng máy tính để thầy cô hướng dẫn thao tác mượt nhất.',
  },
  {
    id: 'faq-mos-time',
    category: 'cert',
    q: 'Ôn thi chứng chỉ MOS mất bao lâu thì đi thi được?',
    a: 'Tùy nền tảng hiện tại: trung bình học viên kết hợp học 1-1 Meet và ôn đề trên hệ thống sẽ cần khoảng 10–15 ngày cho MOS PowerPoint, 14–21 ngày cho MOS Word hoặc MOS Excel, và 4–6 tuần cho Combo 3 môn chuẩn Certiport / IIG.',
  },
  {
    id: 'faq-iig-support',
    category: 'cert',
    q: 'Trung tâm có hỗ trợ thi thử bấm giờ và đăng ký thi thật tại IIG không?',
    a: 'Có. Trong lộ trình MOS / IC3, bạn được luyện Project sát đề và làm phòng thi thử 50 phút chuẩn thang điểm 1000 để đánh giá xác suất đậu ≥ 700/1000 trước khi đi thi. Đội ngũ tư vấn cũng hướng dẫn đầy đủ thủ tục và lịch đăng ký thi chính thức tại IIG Việt Nam.',
  },
];
