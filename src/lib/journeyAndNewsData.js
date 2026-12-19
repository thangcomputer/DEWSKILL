/**
 * Dữ liệu tập trung cho 2 section nối tiếp nhau:
 * - "Hành trình của bạn cùng DewSkill"
 * - "Poster và tin mới"
 */

export const JOURNEY_DEFAULT_STEPS = [
  {
    n: 1,
    title: 'Tạo tài khoản',
    text: 'Đăng ký trên hệ thống học, vào học ngay không cần chờ duyệt.',
    mascot: 'cam-xuc-hoc-bai',
  },
  {
    n: 2,
    title: 'Học theo chặng',
    text: 'Đọc lý thuyết ngắn, xem video, trả lời câu hỏi kiểm tra nhanh.',
    mascot: 'doc-sach',
  },
  {
    n: 3,
    title: 'Luyện tập mỗi ngày',
    text: 'Làm bài luyện, nhận XP, giữ chuỗi ngày và leo bảng xếp hạng.',
    mascot: 'nang-dong',
  },
  {
    n: 4,
    title: 'Vượt chặng',
    text: 'Hoàn thành chặng để mở chặng mới, nhận huy hiệu ghi dấu tiến bộ.',
    mascot: 'tot-nghiep-vui-ve',
  },
];

export const FALLBACK_POSTERS = [
  {
    id: 'poster-fallback-streak',
    slug: 'tich-luy-xp-cap-do-va-chuoi-ngay-hoc-tap',
    category: 'Ưu đãi',
    title: 'Bí quyết giữ thói quen tự học: Tích lũy XP, lên cấp và giữ chuỗi ngày học',
    summary:
      'Tích lũy điểm XP sau mỗi câu đúng, giữ chuỗi ngày học đều đặn và theo dõi tiến bộ qua bảng xếp hạng tuần, tháng.',
    pinned: true,
    image: '',
  },
  {
    id: 'poster-fallback-roadmap',
    slug: 'lo-trinh-hoc-tin-hoc-theo-tung-chang',
    category: 'Mẹo học',
    title: 'Lộ trình học tin học theo từng chặng: Học chắc, nhớ lâu',
    summary:
      'Bài học được chia thành từng chặng nhỏ giúp bạn học đến đâu thực hành thành thạo đến đó.',
    pinned: false,
    image: '',
  },
  {
    id: 'poster-fallback-free',
    slug: '',
    link: '/DANGNHAPMIENPHI',
    category: 'Ưu đãi',
    title: 'Bắt đầu tự học tin học miễn phí cùng GiaSuTinHoc24h',
    summary:
      'Tạo tài khoản nhanh, mở khóa chặng đầu tiên và luyện tập mỗi ngày.',
    pinned: true,
    image: '',
  },
];

const POSTER_THEMES = [
  {
    gradient: 'from-amber-50 via-white to-[#F0FDF4]',
    mascot: 'nang-dong',
    topTone: 'amber',
    accentLabel: 'Streak & +XP mỗi ngày',
    accentClass: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  {
    gradient: 'from-sky-50 via-white to-[#F0FDF4]',
    mascot: 'doc-sach',
    topTone: 'sky',
    accentLabel: 'Mẹo thực hành chuẩn',
    accentClass: 'border-sky-200 bg-sky-50 text-sky-700',
  },
  {
    gradient: 'from-[#F0FDF4] via-white to-emerald-50',
    mascot: 'cam-xuc-vui',
    topTone: 'emerald',
    accentLabel: 'Lộ trình bài bản',
    accentClass: 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]',
  },
  {
    gradient: 'from-indigo-50 via-white to-[#F0FDF4]',
    mascot: 'y-tuong',
    topTone: 'indigo',
    accentLabel: 'Kỹ năng & Chứng chỉ',
    accentClass: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  },
  {
    gradient: 'from-rose-50 via-white to-[#F0FDF4]',
    mascot: 'quyet-tam',
    topTone: 'rose',
    accentLabel: 'Ôn thi chứng chỉ',
    accentClass: 'border-rose-200 bg-rose-50 text-rose-700',
  },
];

export function resolvePosterTheme(poster, idx = 0) {
  const category = String(poster?.category || '').toLowerCase();
  if (category.includes('lớp 1') || category.includes('tin học')) return POSTER_THEMES[2];
  if (category.includes('mos')) return POSTER_THEMES[1];
  if (category.includes('sinh viên')) return POSTER_THEMES[3];
  if (category.includes('người đi làm')) return POSTER_THEMES[2];
  if (category.includes('chứng chỉ')) return POSTER_THEMES[4];

  const haystack = `${poster?.title || ''} ${category} ${poster?.slug || ''}`.toLowerCase();

  if (haystack.includes('streak') || haystack.includes('xp') || haystack.includes('chuỗi')) {
    return POSTER_THEMES[0];
  }
  if (haystack.includes('miễn phí') || haystack.includes('0đ') || haystack.includes('ưu đãi')) {
    return POSTER_THEMES[2];
  }
  if (haystack.includes('ai') || haystack.includes('chấm điểm') || haystack.includes('thông báo')) {
    return POSTER_THEMES[3];
  }
  if (haystack.includes('lộ trình') || haystack.includes('video') || haystack.includes('excel') || haystack.includes('vlookup')) {
    return POSTER_THEMES[1];
  }

  return POSTER_THEMES[idx % POSTER_THEMES.length];
}
