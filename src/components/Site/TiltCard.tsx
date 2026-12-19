import { useEffect, useRef, type ReactNode } from 'react';

interface TiltProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Spring-interpolated 3D tilt card with pointer-tracked specular glare
 * and CSS border-spotlight coordinates (--mx, --my).
 */
export function TiltCard({ children, className = '', intensity = 10 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    targetRx: 0,
    targetRy: 0,
    targetScale: 1,
    rx: 0,
    ry: 0,
    scale: 1,
    raf: 0,
    active: false,
  });

  useEffect(() => {
    const state = stateRef.current;
    return () => {
      if (state.raf) cancelAnimationFrame(state.raf);
    };
  }, []);

  const startLoop = () => {
    const state = stateRef.current;
    if (state.raf) return;

    const tick = () => {
      const el = ref.current;
      if (!el) {
        state.raf = 0;
        return;
      }
      state.rx += (state.targetRx - state.rx) * 0.16;
      state.ry += (state.targetRy - state.ry) * 0.16;
      state.scale += (state.targetScale - state.scale) * 0.16;

      el.style.transform = `perspective(1000px) rotateX(${state.rx.toFixed(3)}deg) rotateY(${state.ry.toFixed(3)}deg) scale3d(${state.scale.toFixed(4)}, ${state.scale.toFixed(4)}, 1)`;

      const settled =
        !state.active &&
        Math.abs(state.rx - state.targetRx) < 0.02 &&
        Math.abs(state.ry - state.targetRy) < 0.02 &&
        Math.abs(state.scale - state.targetScale) < 0.0005;

      if (settled) {
        el.style.transform = '';
        state.raf = 0;
      } else {
        state.raf = requestAnimationFrame(tick);
      }
    };

    state.raf = requestAnimationFrame(tick);
  };

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    const state = stateRef.current;
    state.active = true;
    state.targetRx = (0.5 - py) * intensity;
    state.targetRy = (px - 0.5) * intensity;
    state.targetScale = 1.015;

    el.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(2)}%`);

    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.18), rgba(34,211,238,0.09) 35%, transparent 62%)`;
      glareRef.current.style.opacity = '1';
    }
    startLoop();
  };

  const onLeave = () => {
    const state = stateRef.current;
    state.active = false;
    state.targetRx = 0;
    state.targetRy = 0;
    state.targetScale = 1;
    if (glareRef.current) glareRef.current.style.opacity = '0';
    startLoop();
  };

  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        ['--mx' as string]: '50%',
        ['--my' as string]: '50%',
      }}
    >
      {children}
      <div ref={glareRef} className="tilt-glare" />
    </div>
  );
}

export default TiltCard;
