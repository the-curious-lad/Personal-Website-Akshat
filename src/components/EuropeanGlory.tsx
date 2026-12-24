import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Sparkles, Star } from 'lucide-react';
import { CAREER_STATS, EUROPEAN_GLORY_MOMENTS } from '../data/stats';
import { useCountUp } from '../hooks/useCountUp';

interface EuropeanGloryProps {
  easterEggActive: boolean;
  onTriggerEasterEgg: () => void;
}

function AnimatedStatValue({ id, fallback }: { id: string; fallback: string }) {
  const isGoals = id === 'goals';
  const isRank = id === 'continental';
  const counter = useCountUp(isGoals ? 750 : isRank ? 37 : 0, 0, 1400);

  if (isGoals) {
    return (
      <div ref={counter.ref}>
        {counter.value}
        <span className="text-[#C8A96A]">+</span>
      </div>
    );
  }
  if (isRank) {
    return <div ref={counter.ref}>#{counter.value}</div>;
  }
  return <div>{fallback}</div>;
}

export function EuropeanGlory({ easterEggActive, onTriggerEasterEgg }: EuropeanGloryProps) {
  return (
    <section
      id="glory"
      className="relative overflow-hidden border-b border-[#C8A96A]/25 bg-[#080C16] py-20 text-[#F8F7F2] sm:py-28"
    >
      {/* REAL Matchday Bernabeu Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/stadium/bernabeu-matchday.jpg"
          alt="Packed Santiago Bernabéu stadium during matchday"
          className={`h-full w-full object-cover object-center transition-opacity duration-700 ${
            easterEggActive ? 'opacity-38' : 'opacity-22'
          }`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080C16] via-[#101A30]/85 to-[#080C16]" />
      </div>

      {/* Subtle Starball Crest Ring */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-24 top-10 z-0 h-[440px] w-[440px] opacity-[0.08]"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="185"
          fill="none"
          stroke="#C8A96A"
          strokeWidth="1.5"
          strokeDasharray="8 10"
        />
        <circle cx="200" cy="200" r="135" fill="none" stroke="#F8F7F2" strokeWidth="1" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <polygon
            key={deg}
            points="200,22 206,40 225,40 210,51 216,69 200,58 184,69 190,51 175,40 194,40"
            fill="#C8A96A"
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 border-b border-[#C8A96A]/25 pb-8 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs tracking-[0.26em] text-[#DFC48D] uppercase">
              <Star className="h-3.5 w-3.5 fill-[#C8A96A] text-[#C8A96A]" />
              <span>04 // Real Madrid Museum &amp; Career Statistics</span>
            </div>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-wide text-[#F8F7F2] sm:text-5xl">
              EUROPEAN GLORY
            </h2>
          </div>

          <button
            type="button"
            onClick={onTriggerEasterEgg}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C8A96A]/60 bg-[#101A30]/90 px-5 py-2.5 font-[var(--font-mono)] text-xs tracking-wider text-[#DFC48D] uppercase shadow-[0_0_25px_rgba(200,169,106,0.2)] transition hover:bg-[#C8A96A] hover:text-[#0B0E14] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{easterEggActive ? 'SIUUU · Floodlights Active' : 'Ignite Floodlights · 07'}</span>
          </button>
        </motion.div>

        {/* REAL Ballon d'Or Bernabéu Museum Photo + 3 Marquee Nights */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(10% 0% 10% 0% round 16px)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-[#C8A96A]/50 bg-[#0B0E14] shadow-[0_30px_80px_rgba(0,0,0,0.8)] lg:col-span-5"
          >
            <img
              src="/images/details/ballon-dor-bernabeu.jpg"
              alt="Cristiano Ronaldo's Ballon d'Or trophy inside the Real Madrid Museum at Santiago Bernabéu"
              className="h-full min-h-[380px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C16] via-[#080C16]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="inline-block rounded-full border border-[#C8A96A]/65 bg-[#080C16]/85 px-3 py-1 font-[var(--font-mono)] text-[10px] tracking-[0.22em] text-[#DFC48D] uppercase backdrop-blur-md">
                Santiago Bernabéu Museum · Golden Standard
              </span>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[#F8F7F2]">
                Built for Big-Match Engineering
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                Distributed architecture, mathematical rigor, and competitive discipline when the
                stakes are highest.
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {EUROPEAN_GLORY_MOMENTS.map((moment, idx) => (
              <motion.div
                key={moment.badge}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="spotlight-card relative overflow-hidden rounded-2xl border border-[#C8A96A]/30 bg-gradient-to-r from-[#101A30]/92 via-[#111318]/92 to-[#0B0E14] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition hover:border-[#C8A96A]/65 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#C8A96A] uppercase">
                    {moment.badge}
                  </span>
                  <span className="rounded-md border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-2.5 py-0.5 font-[var(--font-mono)] text-[10px] font-medium text-[#DFC48D]">
                    {moment.metric}
                  </span>
                </div>
                <h3 className="mt-2 font-[var(--font-display)] text-xl font-bold text-[#F8F7F2]">
                  {moment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{moment.summary}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Career Statistics Scoreboard */}
        <div className="mt-12 rounded-2xl border border-[#C8A96A]/35 bg-[#0B0E14]/92 p-6 backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C8A96A]/20 pb-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#C8A96A]" />
              <span className="font-[var(--font-mono)] text-xs tracking-[0.22em] text-[#F8F7F2] uppercase">
                Verified Career Ledger · Competitive &amp; Problem-Solving Record
              </span>
            </div>
            <span className="font-[var(--font-mono)] text-[11px] text-[#C8A96A] uppercase">
              Verified from CV
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_STATS.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="spotlight-card group relative flex flex-col justify-between rounded-xl border border-white/12 bg-[#101A30]/55 p-5 transition hover:border-[#C8A96A]/65"
              >
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#C8A96A] uppercase">
                    {stat.footballLabel}
                  </span>
                  <div className="mt-2 font-[var(--font-number)] text-5xl tracking-wider text-[#F8F7F2] transition-colors group-hover:text-[#DFC48D]">
                    <AnimatedStatValue id={stat.id} fallback={stat.value} />
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#F8F7F2]">{stat.realMetric}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8ADB7]">{stat.detail}</p>
                </div>

                {stat.link && (
                  <a
                    href={stat.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 font-[var(--font-mono)] text-[11px] text-[#DFC48D] hover:underline"
                  >
                    <span>Verify Profile</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
