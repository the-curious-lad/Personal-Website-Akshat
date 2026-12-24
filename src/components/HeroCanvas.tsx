import { useEffect, useRef } from 'react';

interface Flare {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  t: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

/**
 * Interactive Santiago Bernabéu floodlight & tactical passing-vector canvas.
 * Reacts smoothly to pointer motion and fires a golden flare shockwave on click.
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    const mouse = { x: -999, y: -999 };
    const flares: Flare[] = [];
    let motes: DustMote[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 18000), 65);
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.1 - Math.random() * 0.22,
        size: 1 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.45,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const parent = canvas.parentElement;
    const onPointerMove = (e: PointerEvent) => {
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onPointerLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced || !parent) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('a,button')) return;
      const r = parent.getBoundingClientRect();
      const x1 = e.clientX - r.left;
      const y1 = e.clientY - r.top;
      flares.push({
        x0: x1 < width / 2 ? 0 : width,
        y0: 0,
        x1,
        y1,
        t: 0,
      });
    };

    parent?.addEventListener('pointermove', onPointerMove, { passive: true });
    parent?.addEventListener('pointerleave', onPointerLeave);
    parent?.addEventListener('pointerdown', onPointerDown);

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const drawFrame = () => {
      if (!visible) {
        if (!prefersReduced) rafId = requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle interactive floodlight cone following cursor
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 8, mouse.x, mouse.y, 260);
        grad.addColorStop(0, 'rgba(223, 196, 141, 0.14)');
        grad.addColorStop(0.45, 'rgba(200, 169, 106, 0.05)');
        grad.addColorStop(1, 'rgba(200, 169, 106, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 260, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating stadium light motes & tactical connecting vectors
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!prefersReduced) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
        }

        const dm = Math.hypot(m.x - mouse.x, m.y - mouse.y);
        if (dm < 170) {
          ctx.strokeStyle = `rgba(223, 196, 141, ${(1 - dm / 170) * 0.42})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Nearby constellation lines
        for (let j = i + 1; j < motes.length; j++) {
          const n = motes[j];
          const d = Math.hypot(m.x - n.x, m.y - n.y);
          if (d < 115) {
            ctx.strokeStyle = `rgba(200, 169, 106, ${(1 - d / 115) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle =
          dm < 170 ? 'rgba(248, 247, 242, 0.92)' : `rgba(200, 169, 106, ${m.alpha})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click-triggered floodlight / free-kick flare shockwaves
      for (let i = flares.length - 1; i >= 0; i--) {
        const f = flares[i];
        f.t += 1;
        const progress = Math.min(1, f.t / 10);
        const alpha = f.t < 42 ? 1 : Math.max(0, 1 - (f.t - 42) / 30);
        if (alpha <= 0) {
          flares.splice(i, 1);
          continue;
        }

        const cx = f.x0 + (f.x1 - f.x0) * progress;
        const cy = f.y0 + (f.y1 - f.y0) * progress;

        ctx.strokeStyle = `rgba(248, 247, 242, ${alpha * 0.65})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(f.x0, f.y0);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        if (progress >= 1) {
          const radius = 12 + (f.t - 10) * 1.4;
          ctx.strokeStyle = `rgba(200, 169, 106, ${alpha * 0.85})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(f.x1, f.y1, radius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(f.x1, f.y1, radius * 0.55, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', onPointerMove);
      parent?.removeEventListener('pointerleave', onPointerLeave);
      parent?.removeEventListener('pointerdown', onPointerDown);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
}
