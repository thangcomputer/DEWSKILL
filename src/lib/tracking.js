/**
 * Tiện ích lưu trữ UTM / click ID (fbclid, gclid, ttclid) trong phiên truy cập
 * và bắn sự kiện chuyển đổi an toàn (chỉ hoạt động nếu Pixel/GA được cấu hình).
 */

export const ATTRIBUTION_STORAGE_KEY = 'gsth_attribution_v1';

export const TRACKED_QUERY_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'ttclid',
];

function sanitizeValue(raw, maxLen = 120) {
  return String(raw || '').trim().slice(0, maxLen);
}

export function sanitizeAttributionObject(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const clean = {};
  for (const key of TRACKED_QUERY_KEYS) {
    const val = sanitizeValue(raw[key], 120);
    if (val) clean[key] = val;
  }
  const landingPath = sanitizeValue(raw.landingPath, 100);
  if (landingPath && landingPath.startsWith('/')) {
    clean.landingPath = landingPath;
  }
  return clean;
}

export function getStoredAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return {};
    return sanitizeAttributionObject(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function captureAttributionFromWindow() {
  if (typeof window === 'undefined') return {};
  try {
    const existing = getStoredAttribution();
    const params = new URLSearchParams(window.location.search || '');
    const incoming = {};
    for (const key of TRACKED_QUERY_KEYS) {
      const val = sanitizeValue(params.get(key), 120);
      if (val) incoming[key] = val;
    }

    const merged = {
      ...existing,
      ...incoming,
      landingPath: existing.landingPath || sanitizeValue(window.location.pathname, 100) || '/',
    };

    const clean = sanitizeAttributionObject(merged);
    if (Object.keys(clean).length > 0) {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(clean));
    }
    return clean;
  } catch {
    return {};
  }
}

export function appendAttributionToUrl(href) {
  if (!href || typeof href !== 'string') return href;
  try {
    const attribution = getStoredAttribution();
    const keys = TRACKED_QUERY_KEYS.filter((k) => Boolean(attribution[k]));
    if (keys.length === 0) return href;

    const url = new URL(href, typeof window !== 'undefined' ? window.location.origin : 'https://giasutinhoc24h.com');
    for (const key of keys) {
      if (!url.searchParams.has(key)) {
        url.searchParams.set(key, attribution[key]);
      }
    }
    return url.toString();
  } catch {
    return href;
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || !eventName) return;
  try {
    const payload = params && typeof params === 'object' ? params : {};

    if (typeof window.fbq === 'function') {
      if (eventName === 'Lead' || eventName === 'CompleteRegistration') {
        window.fbq('track', eventName, payload);
      } else {
        window.fbq('trackCustom', eventName, payload);
      }
    }

    if (typeof window.gtag === 'function') {
      const gaEvent =
        eventName === 'Lead'
          ? 'generate_lead'
          : eventName === 'InitiateTrial'
            ? 'begin_trial'
            : eventName;
      window.gtag('event', gaEvent, payload);
    }

    if (window.ttq && typeof window.ttq.track === 'function') {
      const ttEvent = eventName === 'Lead' ? 'SubmitForm' : eventName;
      window.ttq.track(ttEvent, payload);
    }
  } catch {
    // Không bao giờ làm gián đoạn trải nghiệm người dùng nếu Pixel bị chặn
  }
}
