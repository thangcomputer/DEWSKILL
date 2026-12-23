import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import WarmTutorHeader from '@/components/landing/WarmTutorHeader';
import PageHeroBanner from '@/components/landing/PageHeroBanner';
import HybridTimelineSection from '@/components/landing/HybridTimelineSection';
import InstructorTrustSection from '@/components/landing/InstructorTrustSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import ConsultCtaBanner from '@/components/landing/ConsultCtaBanner';
import Footer from '@/components/landing/Footer';
import AiChatWidget from '@/components/landing/AiChatWidget';
import ScrollReveal from '@/components/landing/ScrollReveal';
import { INSTRUCTOR_METRICS } from '@/lib/pricingAndFaqData';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Giới thiệu & Đội ngũ Giảng viên | ${brand}`,
    description:
      'Tìm hiểu mô hình học Tin học Online 1 kèm 1 qua Google Meet kết hợp lộ trình tự học LMS và đội ngũ giảng viên tận tâm tại GiaSuTinHoc24h.',
    alternates: { canonical: '/gioi-thieu' },
  };
}

export default async function AboutPage() {
  const site = await getSite();

  return (
    <>
      <ScrollReveal />
      <WarmTutorHeader site={site} />
      <main className="bg-white">
        <PageHeroBanner
          badge="Về GiaSuTinHoc24h"
          badgeIcon="UsersThree"
          title="Đội ngũ gia sư tận tâm &"
          accent="mô hình học kết hợp"
          subtitle="Không chỉ tự học một mình: mỗi học viên đều có thầy cô kèm trực tiếp 1-1 qua Google Meet song song lộ trình video ngắn và bài tập chấm điểm tự động trên LMS."
          image="/showcase/hero-about-studio.png"
          imageAlt="Giảng viên GiaSuTinHoc24h hướng dẫn 1 kèm 1 cùng học viên"
          stats={[
            { value: '1 kèm 1', label: 'Google Meet' },
            { value: '10.000+', label: 'Học viên' },
            { value: '08h–21h30', label: 'Hỗ trợ mỗi ngày' },
          ]}
          breadcrumbs={[{ label: 'Giới thiệu' }]}
          actions={
            <>
              <Link
                href="/lien-he"
                className="edu-btn-fire inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-2.5 text-[14.5px]"
              >
                <span>Đặt lịch học thử 1-1</span>
                <DewIcon name="ArrowRight" weight="bold" size={15} />
              </Link>
              <Link
                href="/khoa-hoc"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-[#b91c1c] bg-white px-6 py-2.5 text-[14.5px] font-bold text-[#991b1b] transition hover:bg-[#fef2f2]"
              >
                <span>Xem các khóa học</span>
              </Link>
            </>
          }
        />

        {/* 3 Metrics Strip */}
        <section className="border-b border-slate-100 bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {INSTRUCTOR_METRICS.map((metric) => (
                <div
                  key={metric.value}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 text-center shadow-[0_14px_34px_-26px_rgba(15,23,42,.45)] transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_18px_36px_-24px_rgba(20,108,56,.45)]"
                >
                  <p className="font-display text-[26px] font-extrabold text-[#991b1b] sm:text-[30px]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-slate-600">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HybridTimelineSection />
        <InstructorTrustSection site={site} team={site.instructors} compact={false} />
        <TestimonialsSection items={site.testimonials} />
        <ConsultCtaBanner site={site} />
      </main>
      <Footer site={site} />
      <AiChatWidget lmsUrl={site.lmsUrl} />
    </>
  );
}
