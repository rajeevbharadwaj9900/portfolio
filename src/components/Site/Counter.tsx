import { useEffect, useRef, useState } from 'react';

interface Props { value: string; duration?: number; }

export function Counter({ value, duration = 1400 }: Props) {
  // Split numeric prefix
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1] ?? '0') : 0;
  const suffix = match ? (match[2] ?? '') : value;
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const format = (v: number) => (Number.isInteger(target) ? Math.round(v) : v.toFixed(2)) + '';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(format(target));
      return;
    }
    let raf = 0;
    let didStart = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !didStart) {
          didStart = true;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(format(target * eased));
            if (t < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default Counter;