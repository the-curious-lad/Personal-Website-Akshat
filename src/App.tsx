import { useCallback, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { InteractiveFX } from './components/InteractiveFX';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RemontadaStory } from './components/RemontadaStory';
import { PlayerDossier } from './components/PlayerDossier';
import { TrophyCabinet } from './components/TrophyCabinet';
import { PlayerAttributes } from './components/PlayerAttributes';
import { EuropeanGlory } from './components/EuropeanGlory';
import { LeadershipEducation } from './components/LeadershipEducation';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [ready, setReady] = useState(false);
  const [easterEggActive, setEasterEggActive] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const triggerGloryEasterEgg = useCallback(() => {
    setEasterEggActive(true);
    window.setTimeout(() => {
      setEasterEggActive(false);
    }, 3600);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader onComplete={handlePreloaderComplete} />
      <InteractiveFX />

      {/* Optional CR7 / Champions Night Matchday Toast */}
      <AnimatePresence>
        {easterEggActive && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#C8A96A] bg-[#101A30]/95 px-5 py-3.5 shadow-[0_18px_50px_rgba(200,169,106,0.32)] backdrop-blur-xl"
            role="status"
            aria-live="polite"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C8A96A] font-[var(--font-number)] text-2xl text-[#0B0E14]">
              07
            </div>
            <div>
              <p className="flex items-center gap-1.5 font-[var(--font-mono)] text-xs font-bold tracking-widest text-[#DFC48D] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>SIUUU · Champions Night</span>
              </p>
              <p className="text-xs text-[#F8F7F2]/90">
                Bernabéu floodlights engaged — 750+ problems &amp; counting.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`min-h-screen bg-[#0B0E14] text-[#F8F7F2] transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Navbar onTriggerGloryEasterEgg={triggerGloryEasterEgg} />
        <main>
          <Hero />
          <RemontadaStory />
          <PlayerDossier />
          <TrophyCabinet />
          <PlayerAttributes />
          <EuropeanGlory
            easterEggActive={easterEggActive}
            onTriggerEasterEgg={triggerGloryEasterEgg}
          />
          <LeadershipEducation />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
