import { useEffect } from 'react';

/**
 * Reveals every [data-reveal] element as it scrolls into view.
 * Also watches DOM mutations so dynamically filtered cards always animate cleanly.
 */
export function useReveal(): void {
  useEffect(() => {
    const timers = new Set<number>();
    const observed = new WeakSet<Element>();

    const revealNode = (el: HTMLElement) => {
      if (el.classList.contains('is-revealed')) return;
      const delay = Number(el.dataset.reveal || 0) * 65;
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        el.classList.add('is-revealed');
      }, delay);
      timers.add(timer);
    };

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((n) => n.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          revealNode(el);
          observer.unobserve(el);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -6% 0px' }
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((n) => {
        if (!observed.has(n) && !n.classList.contains('is-revealed')) {
          observed.add(n);
          observer.observe(n);
        }
      });
    };

    scan();

    const mo = new MutationObserver(() => {
      scan();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);
}

export default useReveal;
