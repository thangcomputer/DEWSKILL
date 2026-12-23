import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import WarmTutorHeader from '@/components/landing/WarmTutorHeader';
import PageHeroBanner from '@/components/landing/PageHeroBanner';
import FaqSection from '@/components/landing/FaqSection';
import ConsultCtaBanner from '@/components/landing/ConsultCtaBanner';
import Footer from '@/components/landing/Footer';
import AiChatWidget from '@/components/landing/AiChatWidget';
import ScrollReveal from '@/components/landing/ScrollReveal';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Câu hỏi thường gặp (FAQ) | ${brand}`,
    description:
      'Giải đáp chi tiết về lịch học Google Meet 1 kèm 1, hệ thống tự học LMS, học phí, học thử miễn phí và ôn thi chứng chỉ MOS / IC3 tại GiaSuTinHoc24h.',
    alternates: { canonical: '/faq' },
  };
}

export default async function FaqPage() {
  const site = await getSite();

  return (
    <>
      <ScrollReveal />
      <WarmTutorHeader site={site} />
      <main className="bg-white">
        <PageHeroBanner
          badge="Trung tâm giải đáp"
          badgeIcon="Question"
          title="Câu hỏi thường gặp về"
          accent="khóa học & lịch học"
          subtitle="Tổng hợp mọi thắc mắc phổ biến về mô hình kèm 1-1 qua Google Meet, lộ trình tự học trên LMS, học phí và lộ trình thi chứng chỉ quốc tế."
          image="/showcase/hero-faq-support.png"
          imageAlt="Chuyên viên tư vấn GiaSuTinHoc24h giải đáp khóa học và lịch học"
          stats={[
            { value: '8+ chủ đề', label: 'Giải đáp nhanh' },
            { value: '0đ', label: 'Học thử LMS' },
            { value: '1 kèm 1', label: 'Tư vấn lộ trình' },
          ]}
          breadcrumbs={[{ label: 'FAQ' }]}
          actions={
            <Link
              href="/lien-he"
              className="edu-btn-fire inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-2.5 text-[14.5px]"
            >
              <span>Vẫn còn thắc mắc? Liên hệ ngay</span>
              <DewIcon name="ArrowRight" weight="bold" size={15} />
            </Link>
          }
        />

        <FaqSection items={site.faqItems} showFilters />

        {/* Still have questions strip */}
        <section className="bg-[#fef2f2] py-12">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h3 className="font-display text-[22px] font-extrabold text-[#991b1b] sm:text-[26px]">
              Chưa tìm thấy câu trả lời bạn cần?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-[14.5px] font-medium text-slate-600">
              Bạn có thể xem thêm bài viết hướng dẫn chi tiết trên Blog hoặc nhắn trực tiếp để thầy cô tư vấn miễn phí.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/lien-he"
                className="edu-btn-bright inline-flex min-h-[44px] items-center justify-center gap-2 px-6 py-2.5 text-[14px]"
              >
                <span>Gửi câu hỏi / Đặt lịch tư vấn</span>
                <DewIcon name="ArrowRight" weight="bold" size={14} />
              </Link>
              <Link
                href="/bai-viet"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#b91c1c] bg-white px-6 py-2.5 text-[14px] font-bold text-[#991b1b] transition hover:bg-emerald-50"
              >
                <span>Khám phá Blog hướng dẫn</span>
              </Link>
            </div>
          </div>
        </section>

        <ConsultCtaBanner site={site} />
      </main>
      <Footer site={site} />
      <AiChatWidget lmsUrl={site.lmsUrl} />
    </>
  );
}
