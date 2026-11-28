import Header from '@/components/landing/Header';
import Hero from '@/components/landing/Hero';
import AudienceSplit from '@/components/landing/AudienceSplit';
import K12Catalog from '@/components/landing/K12Catalog';
import MosHub from '@/components/landing/MosHub';
import CertHub from '@/components/landing/CertHub';
import Showcase from '@/components/landing/Showcase';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import Posters from '@/components/landing/Posters';
import LeadForm from '@/components/landing/LeadForm';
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
      <Header site={site} />
      <main>
        <Hero site={site} />
        <AudienceSplit lmsUrl={site.lmsUrl} />
        <K12Catalog lmsUrl={site.lmsUrl} />
        <MosHub lmsUrl={site.lmsUrl} />
        <CertHub lmsUrl={site.lmsUrl} />
        <Showcase site={site} lmsUrl={site.lmsUrl} />
        <TestimonialsSection />
        <Posters site={site} posters={posters} lmsUrl={site.lmsUrl} />
        <LeadForm site={site} hotline={site.hotline} />
      </main>
      <Footer site={site} />
      <AiChatWidget lmsUrl={site.lmsUrl} />
    </>
  );
}
