import { notFound } from 'next/navigation';
import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { getPoster, getSite, listPosters } from '@/lib/store';
import { lmsLink } from '@/lib/lms';
import MarkdownView from '@/components/common/MarkdownView';
import Mascot from '@/components/landing/Mascot';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const poster = await getPoster(resolvedParams?.slug);
  const site = await getSite();

  if (!poster) {
    return { title: 'Không tìm thấy bài viết | GiaSuTinHoc24h' };
  }

  const title = `${poster.title} | ${site.brandName || 'GiaSuTinHoc24h'}`;
  const description = poster.summary || `Bài viết hướng dẫn chuẩn SEO: ${poster.title}`;
  const image = poster.image || site.logoUrl || '/brand/logo.webp';
  const canonicalPath = `/bai-viet/${poster.slug || poster.id}`;

  return {
    title,
    description,
    keywords: Array.isArray(poster.keywords) ? poster.keywords.join(', ') : '',
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      images: [{ url: image }],
      type: 'article',
      publishedTime: poster.createdAt,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function ArticlePage({ params }) {
  const resolvedParams = await params;
  const poster = await getPoster(resolvedParams?.slug);
  const site = await getSite();

  if (!poster || !poster.published) {
    notFound();
  }

  const allPosters = await listPosters({ onlyPublished: true });
  const sameCategory = allPosters.filter(
    (p) => p.id !== poster.id && p.category === poster.category && (p.content || p.slug),
  );
  const otherPosts = allPosters.filter(
    (p) => p.id !== poster.id && p.category !== poster.category && (p.content || p.slug),
  );
  const related = [...sameCategory, ...otherPosts].slice(0, 6);
  const lmsUrl = site.lmsUrl || 'http://localhost:5173';
  const registerUrl = lmsLink(lmsUrl, 'start');

  // Ước tính thời gian đọc
  const words = ((poster.content || '') + ' ' + (poster.summary || '')).split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(2, Math.ceil(words / 200));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: poster.title,
    description: poster.summary,
    image: poster.image || '/brand/logo.webp',
    datePublished: poster.createdAt,
    dateModified: poster.updatedAt || poster.createdAt,
    author: {
      '@type': 'Organization',
      name: `${site.brandName || 'GiaSuTinHoc24h'} - Nền tảng tự học tin học`,
    },
    publisher: {
      '@type': 'Organization',
      name: site.brandName || 'GiaSuTinHoc24h',
      logo: {
        '@type': 'ImageObject',
        url: site.logoUrl || '/brand/logo.webp',
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-dew-50/50 via-white to-dew-50/30 text-ink">
      {/* JSON-LD Schema cho Google Bot cào dữ liệu */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header điều hướng */}
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#15803D]">
              <DewIcon name="ArrowLeft" weight="bold" size={16} />
              <span>Trang chủ</span>
            </Link>
            <Link href="/bai-viet" className="hidden sm:inline-flex items-center text-sm font-semibold text-[#15803D] hover:underline">
              Thư viện bài viết
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.logoUrl || '/brand/logo.webp'} alt={site.brandName} className="h-8 object-contain" />
            </Link>
            <a
              href={registerUrl}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-dew-600 px-4 py-1.5 text-xs font-black text-white shadow-sm hover:bg-dew-700 transition whitespace-nowrap"
            >
              <DewIcon name="Sparkle" weight="duotone" size={14} color="#FFFFFF" />
              <span>Học thử miễn phí</span>
            </a>
          </div>
        </div>
      </header>

      {/* Thân bài viết */}
      <main className="mx-auto max-w-4xl px-4 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#15803D]">Trang chủ</Link>
          <span>/</span>
          <Link href="/bai-viet" className="hover:text-[#15803D]">Bài viết</Link>
          <span>/</span>
          <Link href={`/bai-viet?nhom=${encodeURIComponent(poster.category || '')}`} className="text-[#15803D] hover:underline">
            {poster.category || 'Hướng dẫn'}
          </Link>
          <span>/</span>
          <span className="truncate max-w-[240px] text-slate-400">{poster.title}</span>
        </nav>

        {/* Tiêu đề & Thông tin Meta */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-dew-100 px-3 py-1 text-xs font-extrabold text-dew-800">
              {poster.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <DewIcon name="CalendarBlank" weight="duotone" size={14} color="var(--dew-primary-600)" />
              <span>{new Date(poster.createdAt).toLocaleDateString('vi-VN')}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <DewIcon name="Clock" weight="duotone" size={14} color="var(--dew-primary-600)" />
              <span>{readTime} phút đọc</span>
            </span>
          </div>

          <h1 className="text-2xl font-black leading-tight text-ink sm:text-3xl md:text-4xl">
            {poster.title}
          </h1>

          {poster.summary ? (
            <p className="rounded-2xl border-l-4 border-dew-500 bg-dew-50/70 p-4 text-base font-semibold leading-relaxed text-dew-950 sm:text-lg">
              {poster.summary}
            </p>
          ) : null}
        </div>

        {/* Ảnh bài viết nếu có */}
        {poster.image ? (
          <div className="my-8 overflow-hidden rounded-2xl border border-dew-100 bg-dew-50 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster.image} alt={poster.title} className="w-full max-h-[480px] object-cover" />
          </div>
        ) : null}

        {/* Nội dung chi tiết chuẩn SEO */}
        <article className="mt-8 rounded-drop bg-white p-6 sm:p-10 shadow-sm border border-dew-100/80">
          {poster.content ? (
            <MarkdownView content={poster.content} />
          ) : (
            <p className="text-slate-600 leading-relaxed font-medium">{poster.summary}</p>
          )}

          {/* Tags từ khóa SEO */}
          {Array.isArray(poster.keywords) && poster.keywords.length > 0 ? (
            <div className="mt-10 pt-6 border-t border-dew-100">
              <div className="inline-flex items-center gap-2 mb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <DewIcon name="Tag" weight="duotone" size={15} color="var(--dew-primary-600)" />
                <span>Từ khóa tìm kiếm liên quan (SEO LSI):</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {poster.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="rounded-lg bg-dew-50 px-3 py-1 text-xs font-semibold text-dew-700 border border-dew-200"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </article>

        {/* Box kêu gọi hành động (Call To Action chuyển đổi SEO) */}
        <section className="my-10 overflow-hidden rounded-drop bg-gradient-to-r from-dew-700 via-dew-600 to-cyan-600 p-8 text-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-dew-100">
                <DewIcon name="Sparkle" weight="duotone" size={14} color="#FFFFFF" />
                <span>Tự học thực hành mỗi ngày cùng GiaSuTinHoc24h</span>
              </span>
              <h3 className="text-xl font-black sm:text-2xl">
                Luyện tin học mỗi ngày để làm việc nhanh hơn
              </h3>
              <p className="text-sm font-medium text-dew-100 max-w-xl">
                Chỉ 10–15 phút mỗi ngày với bài giảng ngắn, bài tập thực hành và chấm điểm trực tiếp. Học thử miễn phí ngay hôm nay.
              </p>
            </div>
            <a
              href={registerUrl}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-black text-slate-900 shadow-lg hover:bg-amber-300 hover:scale-105 transition"
            >
              <span>Học thử miễn phí ngay</span>
            </a>
          </div>
        </section>

        {/* Bài viết liên quan */}
        {related.length > 0 ? (
          <section className="mt-12">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[#0F172A]">Bài viết và hướng dẫn liên quan</h2>
              <Link href="/bai-viet" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:underline">
                <span>Xem tất cả bài viết</span>
                <DewIcon name="ArrowRight" weight="bold" size={16} />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/bai-viet/${item.slug || item.id}`}
                  className="dew-card group flex flex-col overflow-hidden !rounded-2xl p-5"
                >
                  <span className="mb-2 text-[11.5px] font-semibold text-[#15803D]">{item.category}</span>
                  <h4 className="line-clamp-2 text-[15px] font-bold leading-snug text-[#0F172A] group-hover:text-[#15803D]">
                    {item.title}
                  </h4>
                  {item.summary ? (
                    <p className="mt-2 line-clamp-2 text-xs font-medium text-slate-500">{item.summary}</p>
                  ) : null}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}

