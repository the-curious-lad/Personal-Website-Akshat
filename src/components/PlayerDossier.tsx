import { motion } from 'framer-motion';
import { PLAYER_PROFILE } from '../data/profile';
import { RoyalCrest } from './RoyalCrest';

export function PlayerDossier() {
  return (
    <section
      id="dossier"
      className="los-blancos-surface relative overflow-hidden border-b border-[#101A30]/15 py-20 text-[#101A30] sm:py-28"
    >
      {/* Giant Architectural 07 Watermark */}
      <div
        className="pointer-events-none absolute -right-10 top-6 select-none font-[var(--font-number)] text-[22rem] leading-none text-[#101A30]/[0.04] sm:text-[30rem]"
        aria-hidden="true"
      >
        07
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 border-b border-[#101A30]/15 pb-8 md:flex-row md:items-end"
        >
          <div className="flex items-center gap-4">
            <RoyalCrest variant="light" size="md" />
            <div>
              <p className="font-[var(--font-mono)] text-xs font-semibold tracking-[0.26em] text-[#9A7A3A] uppercase">
                01 // Los Blancos Scouting Dossier
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-3xl font-extrabold tracking-wide text-[#101A30] sm:text-4xl">
                THE PLAYER DOSSIER
              </h2>
            </div>
          </div>
          <p className="max-w-md font-[var(--font-mono)] text-xs leading-relaxed text-[#4A5568]">
            {PLAYER_PROFILE.positioning}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real CR7 White-Kit Photography (Mask Reveal) + Narrative */}
          <div className="space-y-6 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(12% 0% 12% 0% round 16px)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-[#C8A96A]/55 bg-[#101A30] shadow-[0_24px_55px_rgba(16,26,48,0.24)]"
            >
              <img
                src="/images/ronaldo/cr7-white-kit.jpg"
                alt="Cristiano Ronaldo in Real Madrid white No. 7 kit during UEFA Champions League match"
                className="h-64 w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 sm:h-72"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C16] via-[#080C16]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.22em] text-[#DFC48D] uppercase">
                    No. 07 Era · Relentless Standard
                  </span>
                  <p className="mt-0.5 font-[var(--font-display)] text-lg font-bold text-[#F8F7F2]">
                    Execution Under Champions League Pressure
                  </p>
                </div>
                <span className="rounded-full border border-[#C8A96A]/60 bg-[#0B0E14]/80 px-3 py-1 font-[var(--font-mono)] text-[10px] font-bold tracking-widest text-[#DFC48D]">
                  CR7 · UCL
                </span>
              </div>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="border-l-4 border-[#C8A96A] pl-5 font-[var(--font-display)] text-xl font-bold leading-snug text-[#101A30] sm:text-2xl"
            >
              “Understand why a system holds under failure, consistency constraints, and async load —
              not just why it passes on the happy path.”
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base"
            >
              {PLAYER_PROFILE.narrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          {/* Right: First-Team Registration Sheet + Tunnel Accent */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 lg:col-span-6"
          >
            <div className="royal-light-card spotlight-card rounded-2xl border-2 border-[#C8A96A]/40 p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#101A30]/10 pb-4">
                <div>
                  <span className="block font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.22em] text-[#9A7A3A] uppercase">
                    First-Team Registration Sheet
                  </span>
                  <span className="font-[var(--font-display)] text-lg font-bold text-[#101A30]">
                    OFFICIAL SCOUTING CARD
                  </span>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#101A30] font-[var(--font-number)] text-3xl tracking-wider text-[#F8F7F2] ring-2 ring-[#C8A96A]">
                  07
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PLAYER_PROFILE.dossier.map((field) => (
                  <div
                    key={field.label}
                    className="spotlight-card rounded-xl border border-[#101A30]/10 bg-[#F8F7F2] p-4 transition hover:border-[#C8A96A]"
                  >
                    <p className="font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.18em] text-[#9A7A3A] uppercase">
                      {field.label}
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#101A30]">{field.value}</p>
                    {field.sublabel && (
                      <p className="mt-1 text-xs text-[#475569]">{field.sublabel}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#101A30]/10 pt-5 sm:grid-cols-2">
                <div className="rounded-xl bg-[#101A30] p-4 text-[#F8F7F2]">
                  <p className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#DFC48D] uppercase">
                    Primary Core
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    Distributed Microservices &amp; Event Pipelines
                  </p>
                </div>
                <div className="rounded-xl border border-[#C8A96A]/45 bg-[#C8A96A]/12 p-4 text-[#101A30]">
                  <p className="font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.2em] text-[#8E6F32] uppercase">
                    Emerging Edge
                  </p>
                  <p className="mt-1 text-sm font-bold">
                    Deterministic Multi-Agent AI &amp; RAG
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary Tunnel / Exterior Architectural Photo Strip */}
            <div className="relative overflow-hidden rounded-2xl border border-[#101A30]/15 bg-[#101A30]">
              <img
                src="/images/stadium/bernabeu-panorama.jpg"
                alt="Renovated Santiago Bernabéu metallic architectural facade"
                className="h-36 w-full object-cover object-center opacity-85"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080C16]/90 via-[#080C16]/45 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-between px-5">
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#DFC48D] uppercase">
                    Engineering Philosophy
                  </span>
                  <p className="font-[var(--font-display)] text-base font-bold text-[#F8F7F2]">
                    Clean Contracts · Zero Fluff · Built to Scale
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
