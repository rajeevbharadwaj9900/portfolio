/** Deep-space interactive backdrop: 3-depth warp starfield, spiral galaxy dust, meteors,
 *  gravitational constellation mesh, click supernova ripples, and dual-ring cursor reticle. */
import { useEffect, useRef } from 'react';

interface Star3D {
  x: number;
  y: number;
  z: number;
  pz: number;
  r: number;
  hue: number;
  twinkle: number;
  bright: boolean;
}

interface NodePt {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: number;
  phase: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  hue: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  hue: number;
}

export function BackgroundFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let cx = w * 0.5;
    let cy = h * 0.45;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      cx = w * 0.5;
      cy = h * 0.45;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = [188, 262, 160, 326];

    // 1) 3D Warp Starfield
    const starCount = Math.min(260, Math.max(120, Math.floor((w * h) / 6200)));
    const stars: Star3D[] = Array.from({ length: starCount }, () => {
      const z = Math.random() * 1400 + 80;
      return {
        x: (Math.random() - 0.5) * w * 2.1,
        y: (Math.random() - 0.5) * h * 2.1,
        z,
        pz: z,
        r: Math.random() * 1.45 + 0.35,
        hue: palette[Math.floor(Math.random() * palette.length)]!,
        twinkle: Math.random() * Math.PI * 2,
        bright: Math.random() > 0.88,
      };
    });

    // 2) Interactive Constellation Nodes
    const nodeCount = Math.min(72, Math.max(36, Math.floor((w * h) / 21000)));
    const nodes: NodePt[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.55 + 0.7,
      hue: i % 3 === 0 ? 188 : i % 3 === 1 ? 262 : 160,
      phase: Math.random() * Math.PI * 2,
    }));

    // 3) Subtle Spiral Galaxy Dust Band
    const galaxyCount = 130;
    const galaxy = Array.from({ length: galaxyCount }, (_, i) => {
      const arm = i % 3;
      const dist = Math.pow(Math.random(), 0.75) * Math.min(w, h) * 0.48;
      const angle = (arm * Math.PI * 2) / 3 + dist * 0.0082 + (Math.random() - 0.5) * 0.55;
      return {
        dist,
        angle,
        size: Math.random() * 1.3 + 0.35,
        hue: arm === 0 ? 188 : arm === 1 ? 262 : 326,
        alpha: (1 - dist / (Math.min(w, h) * 0.52)) * 0.45,
      };
    });

    const meteors: Meteor[] = [];
    const ripples: Ripple[] = [];
    const sparks: Spark[] = [];

    const mouse = { x: -9999, y: -9999, nx: 0, ny: 0 };
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let nextMeteor = 70;

    const spawnMeteor = () => {
      const startX = Math.random() * w * 0.85 + w * 0.05;
      const startY = -40 + Math.random() * h * 0.35;
      const angle = (Math.PI / 5) + Math.random() * 0.38;
      const speed = 11 + Math.random() * 9;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 90 + Math.random() * 130,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        hue: Math.random() > 0.45 ? 188 : 262,
      });
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.nx = (e.clientX / w - 0.5) * 2;
      mouse.ny = (e.clientY / h - 0.5) * 2;
    };

    const onClick = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 6, maxR: 220, life: 0, maxLife: 46 });
      ripples.push({ x: e.clientX, y: e.clientY, r: 2, maxR: 130, life: 0, maxLife: 32 });
      for (let i = 0; i < 16; i++) {
        const a = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
        const s = 1.8 + Math.random() * 3.8;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          r: 1.2 + Math.random() * 1.6,
          life: 0,
          maxLife: 42 + Math.random() * 30,
          hue: palette[i % palette.length]!,
        });
      }
    };

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(28, scrollBoost + dy * 0.24);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);

    let raf = 0;
    let time = 0;
    let pxOff = 0;
    let pyOff = 0;

    const tick = () => {
      time += 0.01;
      scrollBoost *= 0.9;
      pxOff += (mouse.nx * 36 - pxOff) * 0.04;
      pyOff += (mouse.ny * 24 - pyOff) * 0.04;

      ctx.clearRect(0, 0, w, h);

      // Spiral Galaxy gently rotating in upper-right cosmic depth
      const gx = w * 0.72 - pxOff * 0.35;
      const gy = h * 0.36 - pyOff * 0.35;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.scale(1, 0.52);
      ctx.rotate(time * 0.065);
      for (let i = 0; i < galaxy.length; i++) {
        const g = galaxy[i]!;
        const x = Math.cos(g.angle) * g.dist;
        const y = Math.sin(g.angle) * g.dist;
        ctx.fillStyle = `hsla(${g.hue}, 90%, 74%, ${(g.alpha * (0.7 + 0.3 * Math.sin(time * 2 + i))).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, g.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3D Parallax Warp Starfield
      const warpSpeed = 1.05 + scrollBoost;
      const focal = 420;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]!;
        s.pz = s.z;
        s.z -= warpSpeed;
        if (s.z <= 24) {
          s.x = (Math.random() - 0.5) * w * 2.1;
          s.y = (Math.random() - 0.5) * h * 2.1;
          s.z = 1480;
          s.pz = 1480;
          continue;
        }
        const sx = cx + ((s.x - pxOff * 8) / s.z) * focal;
        const sy = cy + ((s.y - pyOff * 6) / s.z) * focal;
        const psx = cx + ((s.x - pxOff * 8) / s.pz) * focal;
        const psy = cy + ((s.y - pyOff * 6) / s.pz) * focal;
        if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) continue;

        const depth = Math.max(0, Math.min(1, 1 - s.z / 1480));
        const twinkle = 0.68 + 0.32 * Math.sin(time * 3.4 + s.twinkle);
        const alpha = depth * twinkle;

        if (warpSpeed > 3.2) {
          ctx.strokeStyle = `hsla(${s.hue}, 92%, 82%, ${(alpha * 0.85).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, depth * 1.9);
          ctx.beginPath();
          ctx.moveTo(psx, psy);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }

        const radius = s.r * (0.45 + depth * 1.15);
        ctx.fillStyle = `hsla(${s.hue}, 88%, 88%, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Diffraction spikes on brightest foreground stars
        if (s.bright && depth > 0.52) {
          const sp = radius * 4.4;
          ctx.strokeStyle = `hsla(${s.hue}, 95%, 88%, ${(alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(sx - sp, sy);
          ctx.lineTo(sx + sp, sy);
          ctx.moveTo(sx, sy - sp);
          ctx.lineTo(sx, sy + sp);
          ctx.stroke();
        }
      }

      // Interactive Constellation Mesh with Gravitational Swirl
      for (const p of nodes) {
        const flow = Math.sin(p.x * 0.002 + time) + Math.cos(p.y * 0.002 - time);
        p.vx += Math.cos(flow) * 0.005;
        p.vy += Math.sin(flow) * 0.005;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 170 && dist > 1) {
          const f = (170 - dist) / 170;
          p.vx += (dx / dist) * f * 0.42 - (dy / dist) * f * 0.22;
          p.vy += (dy / dist) * f * 0.42 + (dx / dist) * f * 0.22;
        }
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        if (p.y < -12) p.y = h + 12;
        if (p.y > h + 12) p.y = -12;
      }

      ctx.lineWidth = 0.65;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 138) {
            const alpha = (1 - d / 138) * 0.24;
            ctx.strokeStyle = `hsla(${a.hue}, 88%, 68%, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 190) {
          const alpha = (1 - dm / 190) * 0.45;
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (const p of nodes) {
        const pulse = 0.6 + 0.4 * Math.sin(time * 2.5 + p.phase);
        ctx.fillStyle = `hsla(${p.hue}, 95%, 72%, ${(0.72 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting Stars / Meteors
      nextMeteor -= 1;
      if (nextMeteor <= 0) {
        spawnMeteor();
        nextMeteor = 95 + Math.random() * 145;
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i]!;
        m.life += 1;
        m.x += m.vx;
        m.y += m.vy;
        if (m.life >= m.maxLife || m.x > w + 200 || m.y > h + 200) {
          meteors.splice(i, 1);
          continue;
        }
        const a = Math.sin((m.life / m.maxLife) * Math.PI);
        const norm = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / norm) * m.len;
        const ty = m.y - (m.vy / norm) * m.len;
        const grad = ctx.createLinearGradient(tx, ty, m.x, m.y);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(0.65, `hsla(${m.hue}, 95%, 72%, ${(a * 0.48).toFixed(3)})`);
        grad.addColorStop(1, `hsla(195, 100%, 96%, ${(a * 0.96).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click Gravitational Wave Ripples & Sparks
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]!;
        rp.life += 1;
        if (rp.life >= rp.maxLife) {
          ripples.splice(i, 1);
          continue;
        }
        const t = rp.life / rp.maxLife;
        const eased = 1 - Math.pow(1 - t, 3);
        const radius = rp.r + (rp.maxR - rp.r) * eased;
        ctx.strokeStyle = `rgba(34, 211, 238, ${((1 - t) * 0.52).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.7, 2.6 * (1 - t));
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i]!;
        sp.life += 1;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.95;
        sp.vy *= 0.95;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        const a = 1 - sp.life / sp.maxLife;
        ctx.fillStyle = `hsla(${sp.hue}, 95%, 78%, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * a, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!glow) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) {
      glow.style.display = 'none';
      if (ring) ring.style.display = 'none';
      return;
    }

    let tx = -9999, ty = -9999, gx = tx, gy = ty, rx = tx, ry = ty;
    let glowRaf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      glow.classList.add('is-active');
      if (ring) {
        ring.classList.add('is-active');
        const target = e.target as HTMLElement | null;
        const interactive = target?.closest('a, button, [role="button"], summary, .project-card');
        ring.classList.toggle('is-hover', Boolean(interactive));
      }
    };
    const onLeave = () => {
      glow.classList.remove('is-active');
      ring?.classList.remove('is-active');
    };

    const loop = () => {
      gx += (tx - gx) * 0.1;
      gy += (ty - gy) * 0.1;
      rx += (tx - rx) * 0.24;
      ry += (ty - ry) * 0.24;
      glow.style.transform = `translate3d(${gx - 230}px, ${gy - 230}px, 0)`;
      if (ring) {
        ring.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      }
      glowRaf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    loop();
    return () => {
      cancelAnimationFrame(glowRaf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="fx-layer space-fx-layer" aria-hidden="true">
      <div className="fx-orb fx-orb-a space-nebula-a" />
      <div className="fx-orb fx-orb-b space-nebula-b" />
      <div className="fx-orb fx-orb-c space-nebula-c" />
      <div className="fx-deep-grid" />
      <div className="fx-space-rings">
        <div className="bg-orbit bg-orbit-1" />
        <div className="bg-orbit bg-orbit-2" />
      </div>
      <canvas ref={canvasRef} className="fx-particles" />
      <div className="fx-noise" />
      <div ref={glowRef} className="cursor-glow" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}

export default BackgroundFx;
