'use client';

import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';

const CATEGORY_ICON_MAP = {
  'k12-primary': 'BookOpen',
  'k12-middle': 'Laptop',
  'k12-high': 'GraduationCap',
  'mos-learn': 'Certificate',
  'mos-practice': 'Target',
  'mos-exam': 'Exam',
  'stu-uni': 'Student',
  'stu-self': 'PlayCircle',
  'stu-cert': 'SealCheck',
  'wrk-excel': 'PresentationChart',
  'wrk-doc': 'Briefcase',
  'wrk-1on1': 'UsersThree',
  'cert-intl': 'Globe',
  'cert-vn': 'ShieldCheck',
  'cert-school': 'Exam',
};

const COURSE_ICON_MAP = {
  'monitor-smile': 'Desktop',
  'kid-boy-laptop': 'Laptop',
  'word-ppt-scratch': 'PresentationChart',
  'kid-girl-laptop': 'GameController',
  'network-doc': 'Globe',
  'excel-sheet': 'Stack',
  'algo-blocks': 'Code',
  'trophy-code': 'Trophy',
  'python-art': 'Code',
  'python-sql': 'Database',
  'html-db': 'Layout',
  'exam-cap': 'Exam',
  'mos-word': 'BookOpen',
  'mos-ppt': 'PresentationChart',
  'dashboard-chart': 'Target',
};

/**
 * Icon chuẩn hóa thống nhất đặt trong .dew-icon-box (w-10 h-10) cho 5 Mega Menu trên Header.
 */
export function CategoryVisual({ visualKey, className = '' }) {
  const iconName = CATEGORY_ICON_MAP[visualKey] || 'Exam';
  return (
    <DewIconBox size="sm" className={className}>
      <DewIcon
        name={iconName}
        weight="duotone"
        size={20}
        color="var(--dew-primary-600)"
      />
    </DewIconBox>
  );
}

export function CourseCardIcon({ iconKey, className = '' }) {
  const iconName = COURSE_ICON_MAP[iconKey] || 'GraduationCap';
  return (
    <DewIconBox size="sm" className={className}>
      <DewIcon
        name={iconName}
        weight="duotone"
        size={20}
        color="var(--dew-primary-600)"
      />
    </DewIconBox>
  );
}
