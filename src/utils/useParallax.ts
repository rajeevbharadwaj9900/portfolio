import { useEffect, type RefObject } from 'react';

/**
 * Shifts an element vertically as it travels through the viewport.
 * Reads the position from the (un-transformed) parent so the movement
 * never feeds back into its own measurement.
 */
export function useParallax(ref: RefObject<HTMLElement | null>, strength = 30): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const anchor = el.parentElement ?? el;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = anchor.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translate3d(0, ${(-progress * strength).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, strength]);
}

export default useParallax;
