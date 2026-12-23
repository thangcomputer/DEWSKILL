import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';
import WarmTutorHeader from '@/components/landing/WarmTutorHeader';
import PageHeroBanner from '@/components/landing/PageHeroBanner';
import FeaturedCoursesSection from '@/components/landing/FeaturedCoursesSection';
import UnifiedProgramsSection from '@/components/landing/UnifiedProgramsSection';
import PricingAndModesSection from '@/components/landing/PricingAndModesSection';
import ConsultCtaBanner from '@/components/landing/ConsultCtaBanner';
import Footer from '@/components/landing/Footer';
import AiChatWidget from '@/components/landing/AiChatWidget';
import ScrollReveal from '@/components/landing/ScrollReveal';
import { lmsLink } from '@/lib/lms';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Khóa học Tin học & Học phí | ${brand}`,
    description:
      'Tổng hợp các khóa học Tin học Lớp 1–12, Tin học Văn phòng Người đi làm, Luyện thi MOS – IC3 kèm 1-1 qua Google Meet và tự học LMS kèm bảng học phí minh bạch.',
    alternates: { canonical: '/khoa-hoc' },
  };
}

export default async function CoursesPage({ searchParams }) {
  const site = await getSite();
  const resolvedParams = searchParams ? await searchParams : {};
  const initialTab = resolvedParams?.tab || 'worker';

  return (
    <>
      <ScrollReveal />
      <WarmTutorHeader site={site} />
      <main className="bg-white">
        <PageHeroBanner
          badge="Chương trình đào tạo & Học phí"
          badgeIcon="BookOpen"
          title="Chọn đúng khóa học cho"
          accent="mục tiêu của bạn"
          subtitle="Từ Tin học Tiểu học – THCS – THPT (chuẩn SGK Kết nối tri thức), Tin học Văn phòng Người đi làm đến Luyện thi chứng chỉ quốc tế MOS – IC3."
          image="/showcase/course-nguoidilam.png"
          imageAlt="Giảng viên kèm học viên học tin học văn phòng"
          stats={[
            { value: '1 kèm 1', label: 'Google Meet' },
            { value: 'LMS', label: 'Học mọi lúc' },
            { value: '3 nhóm', label: 'Mục tiêu học' },
          ]}
          breadcrumbs={[{ label: 'Khóa học' }]}
          actions={
            <>
              <a
                href={lmsLink(site?.lmsUrl, 'start', { track: 'courses-hub' })}
                className="edu-btn-fire inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-2.5 text-[14.5px]"
              >
                <span>Vào học thử trên LMS</span>
                <DewIcon name="ArrowRight" weight="bold" size={15} />
              </a>
              <Link
                href="/lien-he"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-[#b91c1c] bg-white px-6 py-2.5 text-[14.5px] font-bold text-[#991b1b] transition hover:bg-[#fef2f2]"
              >
                <span>Nhận tư vấn xếp lộ trình</span>
              </Link>
            </>
          }
        />

        <FeaturedCoursesSection courses={site.featuredCourses} />
        <UnifiedProgramsSection lmsUrl={site.lmsUrl} initialTab={initialTab} />
        <PricingAndModesSection lmsUrl={site.lmsUrl} plans={site.pricingPlans} />
        <ConsultCtaBanner site={site} />
      </main>
      <Footer site={site} />
      <AiChatWidget lmsUrl={site.lmsUrl} />
    </>
  );
}
