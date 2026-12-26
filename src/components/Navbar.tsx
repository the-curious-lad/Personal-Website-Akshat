import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { PLAYER_PROFILE } from '../data/profile';
import { RoyalCrest } from './RoyalCrest';

interface NavbarProps {
  onTriggerGloryEasterEgg: () => void;
}

const NAV_ITEMS = [
  { id: 'story', label: 'Story', href: '#story' },
  { id: 'dossier', label: 'Dossier', href: '#dossier' },
  { id: 'trophies', label: 'Trophies', href: '#trophies' },
  { id: 'attributes', label: 'Attributes', href: '#attributes' },
  { id: 'glory', label: 'Glory', href: '#glory' },
  { id: 'leadership', label: 'Leadership', href: '#leadership' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ onTriggerGloryEasterEgg }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [crestClicks, setCrestClicks] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reliable Scroll-Spy fixing the bug noted in reference portfolio
  useEffect(() => {
    const sections = ['top', ...NAV_ITEMS.map((i) => i.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const onScrollSpy = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveId('contact');
        return;
      }
      let current = 'top';
      for (const sec of sections) {
        if (sec.offsetTop <= marker) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    onScrollSpy();
    window.addEventListener('scroll', onScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', onScrollSpy);
  }, []);

  const handleCrestClick = () => {
    const next = crestClicks + 1;
    setCrestClicks(next);
    if (next >= 7) {
      setCrestClicks(0);
      onTriggerGloryEasterEgg();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C8A96A]/30 bg-[#0B0E14]/92 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.5)]'
          : 'bg-gradient-to-b from-[#0B0E14]/88 via-[#0B0E14]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleCrestClick}
            title="Royal 07 Crest (click 7× for matchday celebration)"
            className="shrink-0 transition hover:scale-105 cursor-pointer"
            aria-label="Akshat Mani Tripathi Royal 07 Crest"
          >
            <RoyalCrest variant="dark" size="sm" />
          </button>
          <a href="#top" className="group flex shrink-0 flex-col whitespace-nowrap">
            <span className="font-[var(--font-display)] text-xs font-bold tracking-[0.18em] text-[#F8F7F2] sm:text-sm">
              AKSHAT M. TRIPATHI
            </span>
            <span className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] text-[#C8A96A] uppercase">
              Los Blancos · No. 07
            </span>
          </a>
        </div>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 font-[var(--font-mono)] text-[11px] tracking-[0.14em] uppercase transition ${
                  isActive
                    ? 'bg-[#C8A96A] font-bold text-[#0B0E14] shadow-[0_0_16px_rgba(200,169,106,0.35)]'
                    : 'text-[#F8F7F2]/80 hover:bg-white/10 hover:text-[#DFC48D]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onTriggerGloryEasterEgg}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C8A96A]/45 bg-[#101A30]/85 px-3.5 py-1.5 font-[var(--font-mono)] text-[11px] tracking-wider text-[#DFC48D] transition hover:border-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#0B0E14] cursor-pointer"
            title="CR7 · Champions Night Floodlights"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>CR7 · 07</span>
          </button>
          <a
            href={PLAYER_PROFILE.links.githubPrimary}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F8F7F2] px-4 py-1.5 text-xs font-bold text-[#101A30] shadow-sm transition hover:bg-[#C8A96A] hover:text-[#0B0E14]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C8A96A]/40 bg-[#101A30]/85 text-[#F8F7F2] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C8A96A]/20 bg-[#0B0E14]/96 px-5 py-5 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 font-[var(--font-mono)] text-xs tracking-[0.18em] uppercase ${
                  activeId === item.id
                    ? 'bg-[#C8A96A] font-bold text-[#0B0E14]'
                    : 'text-[#F8F7F2] hover:bg-[#101A30] hover:text-[#C8A96A]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-[#C8A96A]/15 pt-4">
              <a
                href={PLAYER_PROFILE.links.githubPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F8F7F2] px-4 py-2.5 text-xs font-bold text-[#101A30]"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onTriggerGloryEasterEgg();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8A96A]/45 bg-[#101A30] px-4 py-2.5 font-[var(--font-mono)] text-xs text-[#DFC48D]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>SIUUU · 07</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
