/**
 * Dữ liệu tập trung cho Form tư vấn "Cần bạn đồng hành?", Thanh Trust Bar và Footer.
 */

export const CONSULT_NEEDS = [
  'Học sinh Lớp 1–12 (Chuẩn SGK Kết nối tri thức)',
  'Học MOS, luyện thi và thi MOS',
  'Tin học cho Học sinh – Sinh viên',
  'Tin học cho Người đi làm',
  'Thi chứng chỉ IC3 / CNTT (TT03) / THPT',
  'Kèm 1-1 trực tuyến theo yêu cầu',
];

export const CONSULT_NEED_OPTIONS = [
  { value: CONSULT_NEEDS[0], iconKey: 'grad-cap' },
  { value: CONSULT_NEEDS[1], iconKey: 'award' },
  { value: CONSULT_NEEDS[2], iconKey: 'laptop' },
  { value: CONSULT_NEEDS[3], iconKey: 'briefcase' },
  { value: CONSULT_NEEDS[4], iconKey: 'cert' },
  { value: CONSULT_NEEDS[5], iconKey: 'mentor' },
];

export function resolveConsultNeed(incomingNeed) {
  if (!incomingNeed) return CONSULT_NEEDS[0];
  if (CONSULT_NEEDS.includes(incomingNeed)) return incomingNeed;

  const normalized = String(incomingNeed).toLowerCase();
  if (normalized.includes('mos')) return CONSULT_NEEDS[1];
  if (normalized.includes('sinh viên') || normalized.includes('hs')) return CONSULT_NEEDS[2];
  if (normalized.includes('người đi làm')) return CONSULT_NEEDS[3];
  if (normalized.includes('chứng chỉ') || normalized.includes('ic3') || normalized.includes('thpt')) {
    return CONSULT_NEEDS[4];
  }
  if (normalized.includes('kèm 1-1')) return CONSULT_NEEDS[5];
  return CONSULT_NEEDS[0];
}

export const DEWSKILL_CONTACT_INFO = {
  hotline: '0984 623 486',
  email: 'support@thangtinhoc.edu.vn',
  supportHours: '08:00 – 21:30',
  zaloLabel: 'Zalo tư vấn trực tuyến',
};

export const TRUST_BAR_ITEMS = [
  {
    id: 'programs',
    icon: 'ShieldCheck',
    text: 'Tin học Lớp 1–12 chuẩn SGK KNTT · MOS · HS–SV · Người đi làm',
  },
  {
    id: 'learners',
    icon: 'UsersThree',
    text: '10.000+ học viên tự học và luyện thi mỗi ngày',
  },
  {
    id: 'certified',
    icon: 'SealCheck',
    text: 'Học thử miễn phí 100%, chuẩn đầu ra Certiport / IIG',
  },
  {
    id: 'hours',
    icon: 'Clock',
    text: 'Hỗ trợ 08:00 – 21:30 tất cả các ngày trong tuần',
  },
];

export const FOOTER_TRAINING_LINKS = [
  { label: 'Tin học Tiểu học (Lớp 1–5)', type: 'k12', band: 'primary' },
  { label: 'Tin học THCS & THPT (Lớp 6–12)', type: 'k12', band: 'middle' },
  { label: 'Học MOS, luyện thi chứng chỉ MOS', type: 'section', sectionId: 'mos' },
  { label: 'Tin học cho Học sinh – Sinh viên', type: 'section', sectionId: 'hoc-sinh-sinh-vien' },
  { label: 'Tin học cho Người đi làm', type: 'section', sectionId: 'nguoi-di-lam' },
  { label: 'Thi chứng chỉ Quốc tế & THPT', type: 'section', sectionId: 'thi-chung-chi' },
];

export const FOOTER_PLATFORM_LINKS = [
  {
    label: 'Đăng ký học thử',
    kind: 'lms',
    key: 'start',
    highlight: true,
    badge: 'Free',
  },
  {
    label: 'Đăng nhập GiaSuTinHoc24h',
    kind: 'lms',
    key: 'login',
  },
  {
    label: 'Học viên tiêu biểu & HSG',
    kind: 'anchor',
    href: '#cam-nhan',
  },
  {
    label: 'Hướng dẫn tự học & hỗ trợ',
    kind: 'route',
    href: '/bai-viet',
  },
];
