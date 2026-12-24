import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RoyalCrest } from './RoyalCrest';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 200 : 1150;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080C16] px-6"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(200,169,106,0.22),rgba(16,26,48,0.55)_42%,transparent_75%)]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#C8A96A]/50 bg-[#101A30]/90 shadow-[0_0_60px_rgba(200,169,106,0.28)]">
              <RoyalCrest variant="dark" size="lg" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="mt-6 font-[var(--font-mono)] text-[11px] tracking-[0.32em] text-[#DFC48D] uppercase"
            >
              Los Blancos · No. 07 · Akshat Mani Tripathi
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
