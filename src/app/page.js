import WarmTutorHeader from '@/components/landing/WarmTutorHeader';
import Hero from '@/components/landing/Hero';
import FeaturedCoursesSection from '@/components/landing/FeaturedCoursesSection';
import InstructorTrustSection from '@/components/landing/InstructorTrustSection';
import HybridTimelineSection from '@/components/landing/HybridTimelineSection';
import LatestArticlesSection from '@/components/landing/LatestArticlesSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import FaqSection from '@/components/landing/FaqSection';
import ConsultCtaBanner from '@/components/landing/ConsultCtaBanner';
import Footer from '@/components/landing/Footer';
import AiChatWidget from '@/components/landing/AiChatWidget';
import PromoPopup from '@/components/landing/PromoPopup';
import ScrollReveal from '@/components/landing/ScrollReveal';
import { getSite, listPosters } from '@/lib/store';

// Nội dung do admin cấu hình nên luôn lấy dữ liệu mới.
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [site, posters] = await Promise.all([getSite(), listPosters({ onlyPublished: true })]);
  return (
    <>
      <ScrollReveal />
      <PromoPopup popup={site.popup} lmsUrl={site.lmsUrl} />
      <WarmTutorHeader site={site} />
      <main>
        <Hero site={site} />
        <FeaturedCoursesSection courses={site.featuredCourses} />
        <InstructorTrustSection site={site} team={site.instructors} compact />
        <HybridTimelineSection />
        <LatestArticlesSection posters={posters} />
        <TestimonialsSection items={site.testimonials} />
        <FaqSection />
        <ConsultCtaBanner site={site} />
      </main>
      <Footer site={site} />
      <AiChatWidget lmsUrl={site.lmsUrl} />
    </>
  );
}
