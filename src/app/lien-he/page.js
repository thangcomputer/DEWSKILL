import { DewIcon } from '@/components/dewskill/DewIcon';
import WarmTutorHeader from '@/components/landing/WarmTutorHeader';
import PageHeroBanner from '@/components/landing/PageHeroBanner';
import LeadForm from '@/components/landing/LeadForm';
import Footer from '@/components/landing/Footer';
import AiChatWidget from '@/components/landing/AiChatWidget';
import ScrollReveal from '@/components/landing/ScrollReveal';
import { DEWSKILL_CONTACT_INFO } from '@/lib/footerAndConsultData';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Liên hệ & Đặt lịch học thử 1-1 | ${brand}`,
    description:
      'Liên hệ GiaSuTinHoc24h qua hotline, Zalo hoặc đặt lịch học thử Google Meet 1 kèm 1 miễn phí theo khung giờ rảnh của bạn.',
    alternates: { canonical: '/lien-he' },
  };
}

const ONBOARDING_STEPS = [
  {
    step: '01',
    icon: 'ChatCircleDots',
    title: 'Gửi yêu cầu & khung giờ rảnh',
    desc: 'Chọn khóa học bạn quan tâm và khung giờ thuận tiện (sáng, chiều, tối hoặc cuối tuần).',
  },
  {
    step: '02',
    icon: 'Headset',
    title: 'Giảng viên tư vấn & kiểm tra đầu vào',
    desc: 'Thầy cô liên hệ trao đổi mục tiêu công việc / học tập và đề xuất lộ trình vừa sức.',
  },
  {
    step: '03',
    icon: 'CalendarBlank',
    title: 'Vào học Google Meet 1-1 & mở LMS',
    desc: 'Nhận link buổi học thử trực tiếp và tài khoản tự học song song trên Web & Mobile.',
  },
];

export default async function ContactPage() {
  const site = await getSite();
  const phoneDisplay = site?.hotline || DEWSKILL_CONTACT_INFO.hotline;
  const phoneHref = `tel:${phoneDisplay.replace(/\s+/g, '')}`;
  const zaloHref = site?.zaloUrl || 'https://zalo.me/0984623486';
  const emailDisplay = site?.email || DEWSKILL_CONTACT_INFO.email;
  const addressDisplay = site?.address || DEWSKILL_CONTACT_INFO.address || '13Q Phan Cát Tựu, P. An Lạc, TP.HCM';
  const supportHours = site?.supportHours || DEWSKILL_CONTACT_INFO.supportHours;

  const contactCards = [
    {
      icon: 'PhoneCall',
      label: 'Hotline tư vấn',
      value: phoneDisplay,
      sub: 'Hỗ trợ nhanh trong giờ làm việc',
      href: phoneHref,
      external: false,
    },
    {
      icon: 'ChatCircleDots',
      label: 'Chat Zalo trực tiếp',
      value: DEWSKILL_CONTACT_INFO.zaloLabel,
      sub: 'Nhắn tin gửi file hoặc hỏi lịch học',
      href: zaloHref,
      external: true,
    },
    {
      icon: 'EnvelopeSimple',
      label: 'Email hỗ trợ',
      value: emailDisplay,
      sub: 'Phản hồi trong ngày làm việc',
      href: `mailto:${emailDisplay}`,
      external: false,
    },
    {
      icon: 'Clock',
      label: 'Giờ hỗ trợ & Địa chỉ',
      value: supportHours,
      sub: addressDisplay,
      href: null,
      external: false,
    },
  ];

  return (
    <>
      <ScrollReveal />
      <WarmTutorHeader site={site} />
      <main className="bg-white">
        <PageHeroBanner
          badge="Liên hệ & Đặt lịch"
          badgeIcon="PhoneCall"
          title="Đặt lịch học thử"
          accent="1 kèm 1 Google Meet"
          subtitle="Chọn khung giờ thuận tiện và để lại số điện thoại / Zalo — đội ngũ giảng viên GiaSuTinHoc24h sẽ liên hệ tư vấn lộ trình miễn phí."
          image="/showcase/hero-contact-booking.png"
          imageAlt="Học viên đặt lịch và học trực tuyến 1 kèm 1 qua Google Meet"
          stats={[
            { value: '15 phút', label: 'Phản hồi nhanh' },
            { value: 'Linh hoạt', label: 'Sáng–Tối–T7/CN' },
            { value: 'Miễn phí', label: 'Học thử 1-1' },
          ]}
          breadcrumbs={[{ label: 'Liên hệ' }]}
        />

        {/* 4 Quick Contact Cards */}
        <section className="bg-white py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {contactCards.map((card) => {
                const inner = (
                  <div className="edu-card-pro reveal group flex h-full flex-col rounded-[20px] p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fee2e2] text-[#b91c1c] transition group-hover:bg-[#dc2626] group-hover:text-white">
                      <DewIcon name={card.icon} weight="fill" size={20} />
                    </span>
                    <p className="mt-3.5 text-[12px] font-bold uppercase tracking-wider text-emerald-700">
                      {card.label}
                    </p>
                    <p className="mt-1 font-display text-[16px] font-extrabold text-[#991b1b] break-words">
                      {card.value}
                    </p>
                    <p className="mt-1 text-[12.5px] font-medium text-slate-600">
                      {card.sub}
                    </p>
                  </div>
                );

                if (card.href) {
                  return (
                    <a
                      key={card.label}
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      className="block h-full"
                    >
                      {inner}
                    </a>
                  );
                }

                return <div key={card.label}>{inner}</div>;
              })}
            </div>
          </div>
        </section>

        {/* Main Booking Form (without duplicate top banner) */}
        <LeadForm site={site} hotline={site.hotline} showTopBanner={false} />

        {/* 3-Step Onboarding Strip */}
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-display text-[24px] font-extrabold text-[#991b1b] sm:text-[30px]">
                3 bước bắt đầu học tại GiaSuTinHoc24h
              </h2>
              <p className="mt-2 text-[14.5px] font-medium text-slate-600">
                Nhanh gọn, rõ ràng và không áp lực ngay từ buổi đầu tiên.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ONBOARDING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-emerald-200/80 bg-[#fef2f2] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#b91c1c] shadow-xs">
                      <DewIcon name={item.icon} weight="duotone" size={22} color="#b91c1c" />
                    </span>
                    <span className="font-mono text-[22px] font-extrabold text-[#dc2626]/45">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-extrabold text-[#991b1b]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer site={site} />
      <AiChatWidget lmsUrl={site.lmsUrl} />
    </>
  );
}
