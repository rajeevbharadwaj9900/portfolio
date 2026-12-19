import { useEffect, useRef } from 'react';

interface AmbientStageFxProps {
  theme: 'light' | 'dark';
}

/** Calm, consistent 60fps ambient particle engine across both Light & Dark modes:
 *  - Light Mode: soft sunlit golden pollen motes drifting peacefully upward (+ tiny birds high in the hero sky)
 *  - Dark Mode: glowing moonlit fireflies drifting peacefully upward
 *  Both modes share identical physics, smooth fading, and subtle expanding click ripples. */
export function AmbientStageFx({ theme }: AmbientStageFxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const popLayerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Shared calm drifting motes (consistent physics across both Light & Dark modes!)
    const motes = Array.from({ length: 38 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.8 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.22 + Math.random() * 0.42),
      phase: Math.random() * Math.PI * 2,
      speed: 0.9 + Math.random() * 1.4,
      warm: Math.random() > 0.45,
    }));

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);
      const isDark = themeRef.current === 'dark';

      for (const m of motes) {
        m.x += m.vx + Math.sin(t * m.speed + m.phase) * 0.3;
        m.y += m.vy;

        // Gentle breeze repulsion near cursor
        const dx = m.x - mouse.x;
        const dy = m.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const f = (110 - dist) / 110;
          m.x += (dx / dist) * f * 1.6;
          m.y += (dy / dist) * f * 1.6;
        }

        if (m.y < -14) { m.y = h + 14; m.x = Math.random() * w; }
        if (m.x < -14) m.x = w + 14;
        if (m.x > w + 14) m.x = -14;

        const pulse = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(t * m.speed * 1.6 + m.phase));
        const rad = m.r * (isDark ? 4.8 : 3.6);
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, rad);

        if (isDark) {
          // Soft moonlit fireflies
          if (m.warm) {
            g.addColorStop(0, `rgba(186, 230, 253, ${(0.76 * pulse).toFixed(3)})`);
            g.addColorStop(0.5, `rgba(96, 165, 250, ${(0.22 * pulse).toFixed(3)})`);
          } else {
            g.addColorStop(0, `rgba(254, 240, 138, ${(0.62 * pulse).toFixed(3)})`);
            g.addColorStop(0.5, `rgba(251, 146, 60, ${(0.18 * pulse).toFixed(3)})`);
          }
          g.addColorStop(1, 'rgba(0,0,0,0)');
        } else {
          // Soft crisp golden sunlit pollen & warm amber motes (clean & consistent on both sky and cream!)
          if (m.warm) {
            g.addColorStop(0, `rgba(234, 88, 12, ${(0.42 * pulse).toFixed(3)})`);
            g.addColorStop(0.55, `rgba(251, 191, 36, ${(0.18 * pulse).toFixed(3)})`);
          } else {
            g.addColorStop(0, `rgba(29, 78, 216, ${(0.32 * pulse).toFixed(3)})`);
            g.addColorStop(0.55, `rgba(96, 165, 250, ${(0.14 * pulse).toFixed(3)})`);
          }
          g.addColorStop(1, 'rgba(0,0,0,0)');
        }

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, rad, 0, Math.PI * 2);
        ctx.fill();

        // Crisp subtle core dot so motes are softly visible in both modes without clutter
        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${(0.65 * pulse).toFixed(3)})`
          : m.warm
          ? `rgba(234, 88, 12, ${(0.36 * pulse).toFixed(3)})`
          : `rgba(29, 78, 216, ${(0.28 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  // Identical clean click ripple burst in both modes
  useEffect(() => {
    const layer = popLayerRef.current;
    if (!layer) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, textarea')) return;

      const isDark = themeRef.current === 'dark';
      const wrap = document.createElement('div');
      wrap.className = 'fun-click-pop';
      wrap.style.left = `${e.clientX}px`;
      wrap.style.top = `${e.clientY}px`;

      const ring = document.createElement('span');
      ring.className = 'fun-pop-ring';
      ring.style.borderColor = isDark ? '#60a5fa' : '#ea580c';
      wrap.appendChild(ring);

      const colors = isDark
        ? ['#60a5fa', '#e0f2fe', '#facc15', '#fb923c']
        : ['#ea580c', '#1d4ed8', '#f59e0b', '#141b2d'];

      for (let i = 0; i < 6; i++) {
        const dot = document.createElement('i');
        dot.className = 'fun-pop-dot';
        const ang = (Math.PI * 2 * i) / 6;
        dot.style.setProperty('--dx', `${Math.cos(ang) * 34}px`);
        dot.style.setProperty('--dy', `${Math.sin(ang) * 34}px`);
        dot.style.background = colors[i % colors.length]!;
        wrap.appendChild(dot);
      }

      layer.appendChild(wrap);
      window.setTimeout(() => wrap.remove(), 580);
    };

    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="ambient-fx-canvas" aria-hidden="true" />
      <div ref={popLayerRef} className="ambient-pop-layer" aria-hidden="true" />
    </>
  );
}

export default AmbientStageFx;
