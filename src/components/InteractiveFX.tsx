import { useEffect, useRef, useState } from 'react';

/**
 * Top golden scroll-progress indicator + desktop tactical reticle cursor +
 * card radial spotlight (--mx / --my) tracking.
 */
export function InteractiveFX() {
  const [scrollPct, setScrollPct] = useState(0);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      const root = document.documentElement;
      const denom = root.scrollHeight - root.clientHeight || 1;
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / denom) * 100)));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let active = false;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        rx = tx;
        ry = ty;
        active = true;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
        const target = e.target as HTMLElement | null;
        const hoveringInteractive = Boolean(target?.closest('a,button,[role="tab"],article'));
        ringRef.current.dataset.hover = hoveringInteractive ? 'true' : 'false';

        const card = target?.closest('.spotlight-card') as HTMLElement | null;
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
          card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }
      }
    };

    const onPointerLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      {/* Top Champions League Gold Scroll Progress Thread */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          className="relative h-full bg-gradient-to-r from-[#101A30] via-[#C8A96A] to-[#F8F7F2] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        >
          <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#C8A96A] bg-[#101A30] font-[var(--font-number)] text-[9px] text-[#DFC48D] shadow-[0_0_10px_rgba(200,169,106,0.75)]">
            7
          </span>
        </div>
      </div>

      {/* Tactical Reticle Cursor (Desktop fine-pointer only) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-5 -mt-5 hidden h-10 w-10 rounded-full border border-[#C8A96A]/75 opacity-0 transition-[width,height,margin,background-color] duration-200 md:block data-[hover=true]:-ml-7 data-[hover=true]:-mt-7 data-[hover=true]:h-14 data-[hover=true]:w-14 data-[hover=true]:bg-[#C8A96A]/10"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] -ml-1 -mt-1 hidden h-2 w-2 rounded-full bg-[#DFC48D] opacity-0 md:block"
      />
    </>
  );
}
