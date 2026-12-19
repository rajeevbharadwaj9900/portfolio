import { useEffect, useRef } from 'react';

interface DitherFadeProps {
  from?: string;
  to: string;
  height?: number;
  flip?: boolean;
}

/** Crisp pixel-art Bayer checkerboard dither dissolve between landscape sections and cream canvas. */
export function DitherFade({ from, to, height = 78, flip = false }: DitherFadeProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 360;
    const h = 18;
    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);

    if (from) {
      ctx.fillStyle = from;
      ctx.fillRect(0, 0, w, h);
    }

    const px = 2;
    const cols = Math.ceil(w / px);
    const rows = Math.ceil(h / px);
    const bayer = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];

    ctx.fillStyle = to;
    for (let y = 0; y < rows; y++) {
      const progress = flip ? 1 - (y + 0.5) / rows : (y + 0.5) / rows;
      const threshold = Math.pow(progress, 1.35) * 16;
      for (let x = 0; x < cols; x++) {
        const b = bayer[y % 4]![x % 4]!;
        if (b < threshold) {
          ctx.fillRect(x * px, y * px, px, px);
        }
      }
    }
  }, [from, to, flip]);

  return (
    <canvas
      ref={ref}
      className="dither-canvas"
      style={{ height }}
      aria-hidden="true"
    />
  );
}

export default DitherFade;
