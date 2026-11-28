'use client';

import { useEffect } from 'react';

/**
 * ScrollReveal: Trigger-once nhẹ nhàng khi phần tử vào tầm nhìn (280ms ease-out),
 * không lặp lại hiệu ứng fly-out gây nhấp nháy khi người dùng cuộn lên xuống.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-fade';
    const markRevealed = (el) => {
      el.setAttribute('data-revealed', 'true');
      el.classList.add('is-visible');
    };
    const revealAll = () => {
      document.querySelectorAll(selector).forEach(markRevealed);
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealAll();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '80px 0px 80px 0px',
      },
    );

    const observeAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (el.getAttribute('data-revealed') !== 'true') {
          observer.observe(el);
        }
      });
    };

    const timer = setTimeout(observeAll, 40);
    const mutationObserver = new MutationObserver(observeAll);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}
