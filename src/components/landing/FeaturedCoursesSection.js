'use client';

import Link from 'next/link';
import { DewIcon } from '@/components/dewskill/DewIcon';

const DEFAULT_FEATURED_COURSES = [
  {
    id: 'tieu-hoc',
    audience: 'Tiểu học',
    title: 'Tin học Tiểu học',
    desc: 'Làm quen máy tính, học Office cơ bản',
    image: '/showcase/course-tieuhoc.png',
    icon: 'Desktop',
    href: '/tin-hoc-lop-1-12',
  },
  {
    id: 'trung-hoc',
    audience: 'THCS - THPT',
    title: 'Tin học Trung học',
    desc: 'Word, Excel, PowerPoint và kỹ năng học tập',
    image: '/showcase/course-trunghoc.png',
    icon: 'GraduationCap',
    href: '/tin-hoc-lop-1-12',
  },
  {
    id: 'nguoi-di-lam',
    audience: 'Người đi làm',
    title: 'Tin học Người đi làm',
    desc: 'Nâng cao kỹ năng phục vụ công việc',
    image: '/showcase/course-nguoidilam.png',
    icon: 'Briefcase',
    href: '/nguoi-di-lam',
  },
  {
    id: 'mos-ic3',
    audience: 'Chứng chỉ quốc tế',
    title: 'Luyện thi MOS – IC3',
    desc: 'Chứng chỉ quốc tế về tin học',
    image: '/showcase/course-mos-ic3.png',
    icon: 'Certificate',
    href: '/luyen-thi-mos',
  },
];

export default function FeaturedCoursesSection({ courses }) {
  const featuredCourses = Array.isArray(courses) && courses.length > 0 ? courses : DEFAULT_FEATURED_COURSES;
  return (
    <section
      id="khoa-hoc-noi-bat"
      data-scroll-motion
      className="relative scroll-mt-24 bg-white pt-6 pb-14 lg:pt-8 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#B91C1C]">
              <span className="h-[2px] w-6 rounded-full bg-[#DC2626]" />
              Chương trình đào tạo
            </span>
            <h2 className="mt-2 font-display text-[26px] font-extrabold tracking-[-0.025em] text-[#991B1B] sm:text-[32px]">
              Chọn khóa học phù hợp với mục tiêu
            </h2>
          </div>
          <Link
            href="/khoa-hoc"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-4 py-2 text-[13px] font-extrabold text-[#991B1B] shadow-sm transition hover:border-[#DC2626] hover:bg-[#FEF2F2]"
          >
            Xem tất cả khóa học
            <DewIcon name="ArrowRight" weight="bold" size={13} />
          </Link>
        </div>

        <div className="reveal-stagger mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCourses.map((course) => (
            <article
              key={course.id}
              className="edu-card-pro reveal group flex h-full flex-col overflow-hidden rounded-[20px]"
              style={{ transitionDelay: `${70 * (featuredCourses.findIndex((item) => item.id === course.id) + 1)}ms` }}
            >
              <div className="edu-card-topline" />
              <div className="edu-photo-frame relative aspect-[16/10] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={course.image}
                  alt={course.title}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <span className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#FEE2E2] text-[#991B1B] shadow-sm">
                  <DewIcon name={course.icon} weight="duotone" size={18} color="#991B1B" />
                </span>
                <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-3 py-1 text-[10.5px] font-extrabold text-[#991B1B] shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
                  <span>{course.audience}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col items-center p-5 text-center">
                <h3 className="font-display text-[18px] font-extrabold text-[#991B1B]">
                  {course.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-slate-600">
                  {course.desc}
                </p>

                <Link
                  href={course.href}
                  className="mt-auto inline-flex items-center gap-1.5 rounded-full bg-[#FEE2E2] px-4 py-1.5 text-[13px] font-bold text-[#991B1B] transition hover:bg-[#DC2626] hover:text-white"
                  style={{ marginTop: '1.1rem' }}
                >
                  <span>Tìm hiểu thêm</span>
                  <DewIcon name="ArrowRight" weight="bold" size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
