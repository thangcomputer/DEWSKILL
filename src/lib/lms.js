/**
 * Đường dẫn sang LMS. Chỉ cần đổi lmsUrl trong admin, mọi nút trên landing tự cập nhật.
 * Nếu LMS đổi route, sửa duy nhất ở file này.
 */
export const LMS_PATHS = {
  // Cổng tự học miễn phí DewSkill (chuyển sang FreePortalPage với tab Đăng nhập)
  login: '/DANGNHAPMIENPHI?mode=login',
  // Cổng tự học miễn phí DewSkill (mặc định tab Đăng ký học thử 0đ)
  start: '/DANGNHAPMIENPHI',
  // Dành riêng cho học viên đăng ký theo khóa chính thức (LMS cũ)
  courseLogin: '/login',
};

export function lmsLink(lmsUrl, key, params = null) {
  const base = String(lmsUrl || '').replace(/\/+$/, '');
  const path = LMS_PATHS[key] || '';
  if (!params || typeof params !== 'object') {
    return `${base}${path}`;
  }

  const entries = Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '');
  if (entries.length === 0) {
    return `${base}${path}`;
  }

  const sep = path.includes('?') ? '&' : '?';
  const query = entries
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join('&');
  return `${base}${path}${sep}${query}`;
}
