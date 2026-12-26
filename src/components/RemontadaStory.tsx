import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, ArrowRight } from 'lucide-react';
import { RoyalCrest } from './RoyalCrest';

interface StoryChapter {
  id: string;
  number: string;
  tag: string;
  title: string;
  quote: string;
  engineeringParallel: string;
  image: string;
  alt: string;
  caption: string;
}

const CHAPTERS: StoryChapter[] = [
  {
    id: 'stance',
    number: '01',
    tag: 'FOCUS BEFORE EXECUTION',
    title: 'The Calm Before the Strike',
    quote: 'Every decisive play starts before the whistle — clarity of posture, intent, and vision.',
    engineeringParallel:
      'In backend engineering, reliability is won before a single line of business logic runs: explicit AMQP message contracts, strict Zod schemas, and atomic state-machine transitions.',
    image: '/images/ronaldo/cr7-white-kit.jpg',
    alt: 'Cristiano Ronaldo in Real Madrid No. 7 white kit during a UEFA Champions League fixture',
    caption: 'UCL Knockout Night · Real Madrid White No. 07 Kit',
  },
  {
    id: 'remontada',
    number: '02',
    tag: 'EL REAL MADRID NUNCA SE RINDE',
    title: 'Nights of La Remontada',
    quote: 'Pressure reveals whether a squad collapses or turns the tie around in the final minutes.',
    engineeringParallel:
      'When distributed queues spike, media transcoding stalls, or edge cases break under concurrency, resilient systems rely on decoupled workers, rate limits, and deterministic error recovery.',
    image: '/images/stadium/bernabeu-ucl-tifo.jpg',
    alt: 'Santiago Bernabéu crowd mosaic reading El Real Madrid Nunca Se Rinde during Champions League Semifinal',
    caption: 'Santiago Bernabéu · "El Real Madrid Nunca Se Rinde"',
  },
  {
    id: 'european-nights',
    number: '03',
    tag: 'CHAMPIONS UNDER FLOODLIGHTS',
    title: 'Built for the Big Stage',
    quote: 'When the Champions League anthem echoes under the Madrid lights, only execution counts.',
    engineeringParallel:
      'From 3-service Spring Boot video pipelines (S3 → RabbitMQ → FFmpeg → CloudFront) to 5-stage multi-agent LLM evaluators, every project is architected to hold up beyond toy demos.',
    image: '/images/stadium/bernabeu-champions-night.jpg',
    alt: 'UEFA Champions League Starball banner unfurled across the Santiago Bernabéu pitch under night floodlights',
    caption: 'Santiago Bernabéu · Champions League Center-Circle Ceremony',
  },
  {
    id: 'century-standard',
    number: '04',
    tag: 'THE OBSIDIAN & GOLD STANDARD',
    title: 'Relentless Pursuit of Craft',
    quote: 'Greatness is never a single match — it is daily discipline compounding across seasons.',
    engineeringParallel:
      '750+ solved algorithmic challenges across LeetCode and Codeforces, Global Rank 37 in Mathematics, and continuous exploration of distributed consensus and intelligent AI systems.',
    image: '/images/details/club-of-the-century-trophy.jpg',
    alt: 'FIFA Club of the Century crystal and steel trophy displayed on obsidian inside the Bernabéu Museum',
    caption: 'Bernabéu Museum · FIFA Club of the Century Silverware',
  },
];

export function RemontadaStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CHAPTERS[activeIdx];

  return (
    <section
      id="story"
      className="relative overflow-hidden border-b border-[#C8A96A]/25 bg-[#060911] py-20 text-[#F8F7F2] sm:py-28"
    >
      {/* Subtle Obsidian Texture & Comeback Night Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/backgrounds/bernabeu-comeback-night.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-14"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060911] via-[#090E1B]/90 to-[#060911]" />
      </div>

      {/* Engraved Gold Crest Watermark */}
      <div
        className="pointer-events-none absolute -left-16 top-16 z-0 opacity-[0.06]"
        aria-hidden="true"
      >
        <div className="scale-[4.5]">
          <RoyalCrest variant="dark" size="lg" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 border-b border-[#C8A96A]/25 pb-8 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs tracking-[0.26em] text-[#DFC48D] uppercase">
              <Flame className="h-3.5 w-3.5 text-[#C8A96A]" />
              <span>Documentary // Mentality &amp; Comeback Ethos</span>
            </div>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-wide text-[#F8F7F2] sm:text-5xl">
              NIGHTS OF REMONTADA
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#A8ADB7] sm:text-sm">
            Four chapters connecting Real Madrid&apos;s never-surrender comeback culture and
            Cristiano Ronaldo&apos;s No. 7 standard with how I build resilient software.
          </p>
        </motion.div>

        {/* Interactive Split Documentary Frame */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Chapter List */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {CHAPTERS.map((chap, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`spotlight-card group w-full rounded-2xl border p-4 text-left transition-all cursor-pointer sm:p-5 ${
                    active
                      ? 'border-[#C8A96A] bg-gradient-to-r from-[#101A30] to-[#0E1424] shadow-[0_18px_45px_rgba(200,169,106,0.16)]'
                      : 'border-white/10 bg-[#0B0F1A]/75 hover:border-[#C8A96A]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-[var(--font-number)] text-3xl leading-none tracking-wider ${
                          active ? 'text-[#DFC48D]' : 'text-[#A8ADB7]/60'
                        }`}
                      >
                        {chap.number}
                      </span>
                      <div>
                        <span className="block font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#C8A96A] uppercase">
                          {chap.tag}
                        </span>
                        <h3 className="font-[var(--font-display)] text-lg font-bold text-[#F8F7F2]">
                          {chap.title}
                        </h3>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        active ? 'translate-x-0.5 text-[#DFC48D]' : 'text-[#A8ADB7]/40 group-hover:text-[#C8A96A]'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Mask-Reveal Photographic Stage + Narrative */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#C8A96A]/45 bg-[#0B0E14] shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
              <div className="relative h-72 w-full overflow-hidden sm:h-96">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/25 to-transparent" />
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-[#C8A96A]/55 bg-[#080C16]/85 px-3.5 py-1 backdrop-blur-md">
                  <span className="font-[var(--font-mono)] text-[10px] font-bold tracking-[0.2em] text-[#DFC48D] uppercase">
                    Chapter {current.number} / 04
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="font-[var(--font-mono)] text-[11px] text-[#CBD5E1]">
                    {current.caption}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <blockquote className="border-l-2 border-[#C8A96A] pl-4 font-[var(--font-display)] text-lg font-bold text-[#F8F7F2] sm:text-xl">
                  “{current.quote}”
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                  {current.engineeringParallel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
