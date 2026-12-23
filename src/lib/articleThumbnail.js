const LEGACY_MISMATCHED_BANNERS = ['1794286314601-3024f6f9.png'];

export function getArticleThumbnail(article) {
  const rawImage = String(article?.image || '').trim();
  const isLegacyBad = LEGACY_MISMATCHED_BANNERS.some((bad) => rawImage.includes(bad));
  if (rawImage && !isLegacyBad) {
    return rawImage;
  }

  const haystack = [
    article?.title,
    article?.slug,
    article?.category,
    ...(Array.isArray(article?.keywords) ? article.keywords : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (/excel|vlookup|xlookup|pivot|sumifs|bảng tính/.test(haystack)) {
    return '/showcase/blog-excel.png';
  }
  if (/word|nghị định 30|khóa luận|soạn thảo|căn lề|mail-merge|mail merge/.test(haystack)) {
    return '/showcase/blog-word.png';
  }
  if (/powerpoint|slide/.test(haystack)) {
    return '/showcase/blog-ppt.png';
  }
  if (/\bai\b|chấm điểm|chấm-điểm|\bxp\b|video ngắn|video-ngan/.test(haystack)) {
    return '/showcase/blog-ai.png';
  }
  if (/mos|ic3|cntt|chứng chỉ|chung-chi|thông tư 03|thong-tu-03/.test(haystack)) {
    return '/showcase/course-mos-ic3.png';
  }
  if (/lớp 1|lớp 2|lop-1-2|tiểu học|tieu-hoc|lớp 3|lớp 4|lớp 5|scratch/.test(haystack)) {
    return '/showcase/course-tieuhoc.png';
  }
  if (/lớp 6|lớp 7|lớp 8|lớp 9|lớp 10|lớp 11|lớp 12|thcs|thpt|python|tin học trẻ|tin-hoc-tre/.test(haystack)) {
    return '/showcase/course-trunghoc.png';
  }

  return '/showcase/course-nguoidilam.png';
}

export default getArticleThumbnail;
