/**
 * Dữ liệu tập trung cho Carousel "Poster và tin mới" theo phong cách Giọt Nước 3D (Dewdrop Glossy).
 * 3 bài viết nổi bật hiển thị mặc định được gắn đúng slug thật trong data/posters.json.
 */

export const DEFAULT_NEWS_ARTICLES = [
  {
    id: 'news-excel-worker',
    slug: 'excel-cho-nguoi-di-lam-xlookup-sumifs-ke-toan-hr',
    category: 'Người đi làm',
    topicPill: 'Lộ trình học tập',
    title: 'Học Excel người đi làm: XLOOKUP, SUMIFS cho Kế toán, Nhân sự',
    summary:
      'Lộ trình Excel công sở từ mất gốc đến thành thạo cho Kế toán, Nhân sự, Kinh doanh.',
    themeKey: 'excel-chart',
    mascotSrc: '/mascot/cam-xuc-vui.gif',
    image: '',
  },
  {
    id: 'news-auto-grading',
    slug: 'cham-diem-va-goi-y-tuc-thi-cong-nghe-ai',
    category: 'Thông báo',
    topicPill: 'Kỹ năng & Thông tin',
    title: 'Chấm điểm tự động và gợi ý sửa bài ngay sau khi nộp',
    summary:
      'Hệ thống chấm điểm tự động và gợi ý từng bước tại GiaSuTinHoc24h. Xem kết quả ngay sau khi nộp.',
    themeKey: 'grading-bulb',
    mascotSrc: '/mascot/hoan-thanh-checklish.gif',
    image: '',
  },
  {
    id: 'news-short-video',
    slug: 'video-ngan-co-cau-hoi-trong-bai-giang',
    category: 'Mẹo học',
    topicPill: 'Kỹ năng & Thông tin',
    title: 'Video ngắn có câu hỏi trong bài: Học 5 phút, nhớ bài ngay',
    summary:
      'Thay cho bài giảng dài khó tập trung, bài học tại GiaSuTinHoc24h là video ngắn 3–5 phút.',
    themeKey: 'video-timer',
    mascotSrc: '/mascot/nang-dong.gif',
    image: '',
  },
];

export const NEWS_THUMB_THEMES = {
  'excel-chart': {
    bgStyle: 'linear-gradient(135deg, #A7F3D0 0%, #6EE7B7 38%, #D1FAE5 100%)',
    topicPill: 'Lộ trình học tập',
    mascotSrc: '/mascot/cam-xuc-vui.gif',
  },
  'grading-bulb': {
    bgStyle: 'linear-gradient(135deg, #BAE6FD 0%, #93C5FD 38%, #D1FAE5 100%)',
    topicPill: 'Kỹ năng & Thông tin',
    mascotSrc: '/mascot/hoan-thanh-checklish.gif',
  },
  'video-timer': {
    bgStyle: 'linear-gradient(135deg, #DDD6FE 0%, #C4B5FD 38%, #BAE6FD 100%)',
    topicPill: 'Kỹ năng & Thông tin',
    mascotSrc: '/mascot/nang-dong.gif',
  },
};

const THEME_KEYS = ['excel-chart', 'grading-bulb', 'video-timer'];

export function resolveNewsCardMeta(poster, idx = 0) {
  if (poster?.themeKey && NEWS_THUMB_THEMES[poster.themeKey]) {
    const preset = NEWS_THUMB_THEMES[poster.themeKey];
    return {
      themeKey: poster.themeKey,
      bgStyle: preset.bgStyle,
      topicPill: poster.topicPill || preset.topicPill,
      mascotSrc: poster.mascotSrc || preset.mascotSrc,
    };
  }

  const hay = `${poster?.title || ''} ${poster?.category || ''} ${poster?.slug || ''}`.toLowerCase();
  let key = THEME_KEYS[idx % THEME_KEYS.length];
  if (hay.includes('excel') || hay.includes('xlookup') || hay.includes('sumifs') || hay.includes('người đi làm')) {
    key = 'excel-chart';
  } else if (hay.includes('chấm điểm') || hay.includes('gợi ý') || hay.includes('thông báo')) {
    key = 'grading-bulb';
  } else if (hay.includes('video') || hay.includes('5 phút') || hay.includes('mẹo')) {
    key = 'video-timer';
  }

  const preset = NEWS_THUMB_THEMES[key];
  return {
    themeKey: key,
    bgStyle: preset.bgStyle,
    topicPill: poster?.topicPill || preset.topicPill,
    mascotSrc: poster?.mascotSrc || preset.mascotSrc,
  };
}

/**
 * Đặt 3 bài mặc định lên đầu để hiển thị đồng bộ theo thiết kế chuẩn,
 * sau đó ghép thêm tối đa 6 bài live khác từ posters (tổng tối đa 9 card cho carousel).
 */
export function buildNewsCarouselItems(posters = []) {
  const defaultSlugs = new Set(DEFAULT_NEWS_ARTICLES.map((item) => item.slug).filter(Boolean));
  const extras = Array.isArray(posters)
    ? posters.filter((p) => p && (!p.slug || !defaultSlugs.has(p.slug)))
    : [];
  return [...DEFAULT_NEWS_ARTICLES, ...extras].slice(0, 9);
}
