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
    const motionSelector = '[data-scroll-motion]';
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
        threshold: 0.12,
        rootMargin: '40px 0px -8px 0px',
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

    let motionFrame = 0;
    const updateScrollMotion = () => {
      motionFrame = 0;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const viewportHeight = window.innerHeight || 800;
      document.querySelectorAll(motionSelector).forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > viewportHeight + 80) return;

        const elementCenter = rect.top + rect.height * 0.5;
        const viewportCenter = viewportHeight * 0.5;
        const normalized = Math.max(-1, Math.min(1, (elementCenter - viewportCenter) / viewportHeight));
        const offset = normalized * -18;
        const rotate = normalized * -0.28;
        const scale = 1 - Math.min(Math.abs(normalized) * 0.004, 0.004);
        el.style.setProperty('--scroll-offset', `${offset.toFixed(2)}px`);
        el.style.setProperty('--scroll-rotate', `${rotate.toFixed(3)}deg`);
        el.style.setProperty('--scroll-scale', scale.toFixed(4));
      });
    };
    const handleScroll = () => {
      if (!motionFrame) {
        motionFrame = window.requestAnimationFrame(updateScrollMotion);
      }
    };

    updateScrollMotion();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (motionFrame) window.cancelAnimationFrame(motionFrame);
    };
  }, []);

  return null;
}
