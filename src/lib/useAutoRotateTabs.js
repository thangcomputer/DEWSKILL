'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hook hỗ trợ tự động chuyển tab mượt mà khi section xuất hiện trong viewport,
 * tự tạm dừng khi người dùng rê chuột (hover) hoặc focus vào khu vực tương tác.
 */
export function useAutoRotateTabs({ tabIds, activeId, onChange, intervalMs = 5000 }) {
  const containerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || !isVisible || !Array.isArray(tabIds) || tabIds.length <= 1) {
      return undefined;
    }
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const timer = setTimeout(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      const currentIdx = tabIds.indexOf(activeId);
      const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % tabIds.length : 0;
      onChange(tabIds[nextIdx]);
    }, intervalMs);

    return () => clearTimeout(timer);
  }, [activeId, intervalMs, isPaused, isVisible, onChange, tabIds]);

  const pauseHandlers = {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onFocusCapture: () => setIsPaused(true),
    onBlurCapture: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setIsPaused(false);
      }
    },
  };

  return { containerRef, isPaused, pauseHandlers };
}
