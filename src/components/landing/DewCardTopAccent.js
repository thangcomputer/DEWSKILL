'use client';

/**
 * Chỉ hiển thị đường viền nhấn mảnh phía trên đối với card nổi bật (featured).
 * Các card thông thường bỏ viền cầu vồng để giữ tổng thể nhất quán, chuyên nghiệp.
 */
export default function DewCardTopAccent({ featured = false }) {
  if (!featured) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#15803D]"
    />
  );
}
