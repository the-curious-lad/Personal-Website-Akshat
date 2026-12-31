import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#C8A96A]/20 py-16 md:py-28"
    >
      {/* Bernabéu backdrop at ~15% opacity */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/stadium/bernabeu-new-ucl.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E14]/70 via-[#0B0E14]/55 to-[#0B0E14]" />
      </div>

      {/* One very faint 07 motif */}
      <div
        className="pointer-events-none absolute right-6 top-8 z-0 select-none font-display text-[180px] leading-none text-[#F8F7F2]/[0.03] md:right-12 md:text-[280px]"
        aria-hidden="true"
      >
        07
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-12 md:gap-6"
      >
        {/* Left column */}
        <div className="md:col-span-7">
          <p className="text-[13px] font-medium tracking-[0.18em] text-[#C8A96A] uppercase">
            {PROFILE.kicker}
          </p>

          <h1 className="mt-4 font-display text-[40px] font-bold leading-[1.08] tracking-tight text-[#F8F7F2] sm:text-[56px] lg:text-[72px]">
            {PROFILE.name}
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-[#A8ADB7] sm:text-[19px]">
            {PROFILE.headline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl bg-[#C8A96A] px-6 py-3 text-[15px] font-semibold text-[#0B0E14] transition-transform duration-200 hover:-translate-y-1"
            >
              View projects
            </a>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-[#C8A96A]/55 px-6 py-3 text-[15px] font-medium text-[#F8F7F2] transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
            >
              Resume
            </a>

            <div className="flex items-center gap-6 text-[15px]">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A8ADB7] transition-colors hover:text-[#C8A96A]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A8ADB7] transition-colors hover:text-[#C8A96A]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column — waist-up portrait in thin gold frame */}
        <div className="md:col-span-5">
          <div className="mx-auto max-w-[360px] overflow-hidden rounded-xl border border-[#C8A96A]/65 bg-[#101A30]">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src="/images/details/akshat-portrait.jpg"
                alt="Portrait of Akshat Mani Tripathi"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
