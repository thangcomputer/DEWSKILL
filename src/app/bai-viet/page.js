import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import { getSite, listPosters } from '@/lib/store';
import { lmsLink } from '@/lib/lms';
import ArticlesCatalogClient from '@/components/articles/ArticlesCatalogClient';
import DewBubbles from '@/components/landing/DewBubbles';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Thư viện Hướng dẫn Tin học Lớp 1–12, MOS, Văn phòng | ${brand}`,
    description:
      'Tổng hợp bài viết hướng dẫn chuẩn SEO về lộ trình Tin học Lớp 1–12 SGK Kết nối tri thức, luyện thi MOS Word/Excel/PPT, IC3, CNTT Thông tư 03 và Tin học công sở.',
    alternates: {
      canonical: '/bai-viet',
    },
  };
}

export default async function ArticlesIndexPage({ searchParams }) {
  const [site, allPosters] = await Promise.all([
    getSite(),
    listPosters({ onlyPublished: true }),
  ]);

  const resolvedParams = searchParams ? await searchParams : {};
  const initialCategory = resolvedParams?.nhom || 'all';
  const articlesWithGuides = allPosters.filter((p) => (p.content && p.content.length > 0) || p.slug);
  const registerUrl = lmsLink(site?.lmsUrl, 'start');

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#F0F9FF] via-[#F7FCFA] to-[#ECFDF5] text-[#0F172A]">
      <DewBubbles variant="b" />

      {/* Header gọn đồng bộ */}
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="dew-btn-white inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold whitespace-nowrap"
            >
              <DewIcon name="ArrowLeft" weight="bold" size={16} />
              <span>Trang chủ</span>
            </Link>
            <Link href="/" className="hidden sm:inline-flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.logoUrl || '/brand/logo.webp'}
                alt={site.brandName || 'GiaSuTinHoc24h'}
                className="h-8 object-contain"
              />
            </Link>
          </div>

          <a
            href={registerUrl}
            className="dew-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-[13px] whitespace-nowrap"
          >
            <DewIcon name="Sparkle" weight="duotone" size={16} color="#FFFFFF" />
            <span>Học thử miễn phí</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Hero tiêu đề thư viện */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="dew-pill inline-flex items-center gap-2 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#15803D]">
            <DewIcon name="BookOpen" weight="duotone" size={16} color="var(--dew-primary-600)" />
            <span>Thư viện hướng dẫn &amp; lộ trình tự học GiaSuTinHoc24h</span>
          </span>

          <h1 className="mt-4 text-[30px] font-extrabold leading-[1.2] tracking-tight text-[#0F172A] sm:text-[38px]">
            Tài liệu Tin học chuẩn lộ trình{' '}
            <span className="text-[#15803D]">từ cơ bản đến chứng chỉ</span>
          </h1>

          <p className="mt-3 text-[15px] leading-[1.6] text-[#475569] sm:text-[16px]">
            Tổng hợp bài hướng dẫn chi tiết theo từng chương trình: Lớp 1–12 SGK Kết nối tri thức, Chuyên khu MOS, Kỹ năng Sinh viên, Văn phòng Người đi làm và Ôn thi chứng chỉ.
          </p>
        </div>

        <ArticlesCatalogClient
          articles={articlesWithGuides}
          initialCategory={initialCategory}
        />

        {/* Banner chuyển đổi cuối trang */}
        <div className="mt-14 rounded-[28px] bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857] p-8 text-white shadow-[0_24px_60px_-10px_rgba(4,120,87,0.28),inset_0_2px_0_rgba(255,255,255,0.45)] sm:p-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <h2 className="text-[22px] font-bold sm:text-[26px]">
                Thực hành ngay bài học tương tác trên GiaSuTinHoc24h
              </h2>
              <p className="mt-2 max-w-2xl text-[14.5px] text-emerald-50/95">
                Kết hợp đọc hướng dẫn với xem video ngắn 3–5 phút và làm bài tập chấm điểm tự động để nhớ thao tác nhanh gấp đôi.
              </p>
            </div>
            <a
              href={registerUrl}
              className="dew-btn-white shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-bold !text-[#15803D]"
            >
              <span>Đăng ký học miễn phí</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
