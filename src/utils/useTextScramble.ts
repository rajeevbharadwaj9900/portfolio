import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>';

/**
 * Decodes a string from randomized technical glyphs into the target text.
 * Supports re-triggering on demand (e.g. hover) and respects reduced motion.
 */
export function useTextScramble(text: string, autoPlay = true, delayMs = 0) {
  const [output, setOutput] = useState(text);
  const rafRef = useRef<number>(0);
  const timerRef = useRef<number>(0);

  const trigger = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOutput(text);
      return;
    }
    cancelAnimationFrame(rafRef.current);
    const length = text.length;
    const start = performance.now();
    const duration = Math.min(900, Math.max(420, length * 22));

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(progress * length);
      let next = '';
      for (let i = 0; i < length; i++) {
        const ch = text[i] ?? '';
        if (ch === ' ' || ch === '·' || ch === '/' || ch === '—') {
          next += ch;
        } else if (i < revealed) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setOutput(next);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        setOutput(text);
      }
    };

    rafRef.current = requestAnimationFrame(frame);
  };

  useEffect(() => {
    if (!autoPlay) {
      setOutput(text);
      return;
    }
    timerRef.current = window.setTimeout(trigger, delayMs);
    return () => {
      window.clearTimeout(timerRef.current);
      cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, autoPlay, delayMs]);

  return { text: output, replay: trigger };
}
