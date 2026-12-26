import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Compass, Terminal } from 'lucide-react';
import { PLAYER_PROFILE } from '../data/profile';
import { RoyalCrest } from './RoyalCrest';
import { HeroCanvas } from './HeroCanvas';
import { useCountUp } from '../hooks/useCountUp';

const TYPING_ROLES = [
  'Backend Systems Engineer',
  'Distributed Microservices Architect',
  'Multi-Agent AI Builder',
  'Java & Spring Boot Specialist',
  'Competitive Programmer (750+ DSA)',
];

export function Hero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const [roleText, setRoleText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const dsaCount = useCountUp(750, 0, 1400);
  const rankCount = useCountUp(37, 0, 1200);
  const cgpaCount = useCountUp(8.12, 2, 1300);

  // Typewriter loop inspired by kishankr051/portfolio
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRoleText(TYPING_ROLES[0]);
      return;
    }

    const current = TYPING_ROLES[roleIdx];
    const delay = !deleting && charIdx === current.length ? 1550 : deleting ? 32 : 68;

    const timer = window.setTimeout(() => {
      if (!deleting && charIdx === current.length) {
        setDeleting(true);
        return;
      }
      if (deleting && charIdx === 0) {
        setDeleting(false);
        setRoleIdx((prev) => (prev + 1) % TYPING_ROLES.length);
        return;
      }
      const next = charIdx + (deleting ? -1 : 1);
      setCharIdx(next);
      setRoleText(current.slice(0, next));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIdx, deleting, roleIdx]);

  // Smooth mouse-reactive 3D parallax across text, card & floating telemetry chips
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    };

    const tick = () => {
      currX += (targetX - currX) * 0.08;
      currY += (targetY - currY) * 0.08;
      el.style.setProperty('--px', currX.toFixed(3));
      el.style.setProperty('--py', currY.toFixed(3));
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <section
      id="top"
      ref={stageRef}
      className="hero-stage relative flex min-h-screen items-center overflow-hidden border-b border-[#C8A96A]/25 bg-[#080C16] pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* REAL Photograph: Santiago Bernabeu Champions League Night Interior */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/stadium/bernabeu-new-ucl.jpg"
          alt="Santiago Bernabéu stadium interior during a Champions League night"
          className="h-full w-full object-cover object-center opacity-55 scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080C16]/82 via-[#101A30]/55 to-[#080C16]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080C16]/92 via-[#080C16]/68 to-[#101A30]/30" />
      </div>

      {/* Interactive Floodlight & Passing-Vector Canvas (hover + click shockwaves) */}
      <HeroCanvas />

      {/* Subtle Stadium Floodlights & Giant Architectural 07 */}
      <div
        className="floodlight-beam pointer-events-none absolute -top-36 left-1/4 z-[1] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(248,247,242,0.16)_0%,rgba(200,169,106,0.08)_38%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-2%] top-12 z-[1] select-none font-[var(--font-number)] text-[22rem] leading-none text-[#F8F7F2]/[0.06] sm:text-[32rem] lg:text-[42rem]"
        aria-hidden="true"
      >
        07
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Column (Parallax Layer) */}
        <div className="hero-text-parallax lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#C8A96A]/50 bg-[#101A30]/85 px-4 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(200,169,106,0.18)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#2FB47E] shadow-[0_0_10px_#2FB47E]" />
            <span className="font-[var(--font-mono)] text-[11px] tracking-[0.2em] text-[#F8F7F2] uppercase">
              Squad No. 07 · NIT Hamirpur CSE
            </span>
            <span className="hidden h-3 w-[1px] bg-[#C8A96A]/45 sm:inline-block" />
            <span className="hidden font-[var(--font-mono)] text-[11px] tracking-[0.14em] text-[#DFC48D] uppercase sm:inline">
              Open to Remote &amp; SDE Roles
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6"
          >
            <p className="font-[var(--font-mono)] text-xs tracking-[0.28em] text-[#DFC48D] uppercase sm:text-sm">
              Santiago Bernabéu Edition · Click Anywhere for Floodlight Flare
            </p>
            <h1 className="mt-3 font-[var(--font-display)] text-4xl font-extrabold leading-[1.03] tracking-[0.04em] text-[#F8F7F2] sm:text-6xl lg:text-[4.25rem]">
              AKSHAT MANI
              <span className="block bg-gradient-to-r from-[#F8F7F2] via-[#DFC48D] to-[#C8A96A] bg-clip-text text-transparent">
                TRIPATHI
              </span>
            </h1>
          </motion.div>

          {/* Live Typewriter Role */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-5 min-h-[1.8rem] font-[var(--font-mono)] text-sm text-[#A8ADB7] sm:text-base"
          >
            <span>Playing as </span>
            <strong className="font-semibold text-[#DFC48D]">{roleText}</strong>
            <span
              className="typing-caret ml-0.5 inline-block h-[1.05em] w-[2px] bg-[#C8A96A] align-middle"
              aria-hidden="true"
            />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-2xl text-lg font-medium leading-relaxed text-[#F8F7F2] sm:text-2xl"
          >
            {PLAYER_PROFILE.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base"
          >
            {PLAYER_PROFILE.supportingLine}
          </motion.p>

          {/* Animated Count-Up Matchday Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-7 grid max-w-xl grid-cols-3 divide-x divide-[#C8A96A]/25 rounded-xl border border-[#C8A96A]/35 bg-[#0B0E14]/80 backdrop-blur-md"
          >
            <div ref={dsaCount.ref} className="px-3 py-3.5 sm:px-5">
              <div className="font-[var(--font-number)] text-3xl tracking-wider text-[#F8F7F2] sm:text-4xl">
                {dsaCount.value}
                <span className="text-[#C8A96A]">+</span>
              </div>
              <div className="font-[var(--font-mono)] text-[10px] tracking-[0.14em] text-[#CBD5E1] uppercase">
                DSA Goals
              </div>
            </div>
            <div ref={rankCount.ref} className="px-3 py-3.5 sm:px-5">
              <div className="font-[var(--font-number)] text-3xl tracking-wider text-[#F8F7F2] sm:text-4xl">
                #{rankCount.value}
              </div>
              <div className="font-[var(--font-mono)] text-[10px] tracking-[0.14em] text-[#CBD5E1] uppercase">
                Global Math
              </div>
            </div>
            <div ref={cgpaCount.ref} className="px-3 py-3.5 sm:px-5">
              <div className="font-[var(--font-number)] text-3xl tracking-wider text-[#F8F7F2] sm:text-4xl">
                {cgpaCount.value.toFixed(2)}
              </div>
              <div className="font-[var(--font-mono)] text-[10px] tracking-[0.14em] text-[#CBD5E1] uppercase">
                NITH CGPA
              </div>
            </div>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#trophies"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F8F7F2] px-6 py-3.5 text-sm font-bold tracking-wide text-[#101A30] shadow-[0_12px_32px_rgba(248,247,242,0.25)] transition hover:-translate-y-0.5 hover:bg-[#C8A96A] hover:text-[#0B0E14]"
            >
              <span>Explore Trophy Cabinet</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#dossier"
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A96A]/55 bg-[#101A30]/80 px-5 py-3.5 text-sm font-semibold text-[#F8F7F2] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#C8A96A] hover:text-[#DFC48D]"
            >
              <Compass className="h-4 w-4 text-[#C8A96A]" />
              <span>Player Dossier</span>
            </a>

            <a
              href={PLAYER_PROFILE.links.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0B0E14]/60 px-4 py-3.5 font-[var(--font-mono)] text-xs tracking-wider text-[#F8F7F2] uppercase backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#C8A96A] hover:text-[#DFC48D]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Right Column — 3D Mouse-Parallax Royal White Kit Card + Floating Telemetry Chips */}
        <div className="relative lg:col-span-5">
          {/* Floating Parallax Chips (Desktop) */}
          <div
            className="hero-chip-a pointer-events-none absolute -right-2 -top-4 z-20 hidden rounded-lg border border-[#C8A96A]/65 bg-[#101A30]/95 px-3 py-1.5 font-[var(--font-mono)] text-[11px] font-semibold text-[#DFC48D] shadow-[0_12px_25px_rgba(0,0,0,0.45)] lg:block"
            aria-hidden="true"
          >
            Java · Spring Boot
          </div>
          <div
            className="hero-chip-b pointer-events-none absolute -left-8 top-44 z-20 hidden rounded-lg border border-[#101A30] bg-[#F8F7F2] px-3 py-1.5 font-[var(--font-mono)] text-[11px] font-bold text-[#101A30] shadow-[0_12px_25px_rgba(0,0,0,0.45)] lg:block"
            aria-hidden="true"
          >
            RabbitMQ · AWS S3
          </div>
          <div
            className="hero-chip-c pointer-events-none absolute -bottom-3 right-6 z-20 hidden rounded-lg border border-[#C8A96A] bg-[#C8A96A] px-3 py-1.5 font-[var(--font-mono)] text-[11px] font-bold text-[#0B0E14] shadow-[0_12px_25px_rgba(0,0,0,0.45)] lg:block"
            aria-hidden="true"
          >
            Gemini · Multi-Agent AI
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hero-card-parallax spotlight-card relative mx-auto max-w-md overflow-hidden rounded-2xl border-2 border-[#C8A96A]/70 bg-[#F8F7F2] p-5 text-[#101A30] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#101A30] via-[#C8A96A] to-[#101A30]" />

            <div className="flex items-center justify-between border-b border-[#101A30]/12 pb-3 pt-1">
              <div className="flex items-center gap-2.5">
                <RoyalCrest variant="light" size="sm" />
                <div>
                  <span className="block font-[var(--font-mono)] text-[10px] font-bold tracking-[0.2em] text-[#8E6F32] uppercase">
                    First-Team Kit · Home
                  </span>
                  <span className="font-[var(--font-display)] text-xs font-extrabold tracking-wider text-[#101A30]">
                    LOS BLANCOS · NO. 07
                  </span>
                </div>
              </div>
              <span className="rounded-md bg-[#101A30] px-2.5 py-1 font-[var(--font-number)] text-xl leading-none tracking-widest text-[#DFC48D]">
                07
              </span>
            </div>

            <div className="relative mt-4 overflow-hidden rounded-xl border border-[#C8A96A]/45 bg-[#101A30]">
              <img
                src="/images/details/akshat-portrait.jpg"
                alt="Akshat Mani Tripathi"
                className="h-[310px] w-full object-cover object-top contrast-[1.04] sm:h-[340px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101A30] via-transparent to-transparent" />
              <div className="pointer-events-none absolute right-3 top-2 font-[var(--font-number)] text-6xl leading-none text-[#F8F7F2]/30">
                07
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.2em] text-[#DFC48D] uppercase">
                      Software Engineer
                    </p>
                    <p className="font-[var(--font-display)] text-lg font-bold tracking-wider text-[#F8F7F2]">
                      AKSHAT MANI TRIPATHI
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C8A96A] bg-[#F8F7F2] text-[#101A30]">
                    <Terminal className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg border border-[#101A30]/12 bg-white px-3 py-2.5">
                <span className="block font-[var(--font-mono)] text-[10px] font-semibold tracking-wider text-[#8E6F32] uppercase">
                  Preferred Foot
                </span>
                <span className="mt-0.5 block font-bold text-[#101A30]">Java · C++</span>
              </div>
              <div className="rounded-lg border border-[#101A30]/12 bg-white px-3 py-2.5">
                <span className="block font-[var(--font-mono)] text-[10px] font-semibold tracking-wider text-[#8E6F32] uppercase">
                  Play Style
                </span>
                <span className="mt-0.5 block font-bold text-[#101A30]">Backend &amp; Async</span>
              </div>
              <div className="rounded-lg border border-[#101A30]/12 bg-white px-3 py-2.5">
                <span className="block font-[var(--font-mono)] text-[10px] font-semibold tracking-wider text-[#8E6F32] uppercase">
                  Strength
                </span>
                <span className="mt-0.5 block font-bold text-[#101A30]">Problem Solving</span>
              </div>
              <div className="rounded-lg border border-[#C8A96A] bg-[#101A30] px-3 py-2.5 text-[#F8F7F2]">
                <span className="block font-[var(--font-mono)] text-[10px] tracking-wider text-[#DFC48D] uppercase">
                  Club Status
                </span>
                <span className="mt-0.5 block font-bold">Open · Remote / SDE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
