import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

const LINKS = [
  { label: 'GitHub', url: PROFILE.links.github },
  { label: 'LinkedIn', url: PROFILE.links.linkedin },
  { label: 'LeetCode', url: PROFILE.links.leetcode },
  { label: 'Codeforces', url: PROFILE.links.codeforces },
];

export function ContactFooter() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden py-16 md:py-28">
        {/* Faint Bernabéu night backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/backgrounds/bernabeu-night.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-12"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E14] via-[#0B0E14]/75 to-[#0B0E14]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative z-10 mx-auto max-w-[1120px] px-6"
        >
          <div className="rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/45 p-8 md:p-12">
            <p className="text-[13px] font-medium tracking-[0.18em] text-[#C8A96A] uppercase">
              Contact
            </p>
            <h2 className="mt-2 font-display text-[30px] font-bold tracking-tight text-[#F8F7F2] md:text-[36px]">
              Let&apos;s build something.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-[1.65] text-[#A8ADB7]">
              Open to backend engineering, distributed systems, and AI engineering roles.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C8A96A] px-6 py-3 text-[15px] font-semibold text-[#0B0E14] transition-transform duration-200 hover:-translate-y-1"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>

              <div className="flex flex-wrap items-center gap-6 text-[15px]">
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#A8ADB7] transition-colors hover:text-[#C8A96A]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-[#C8A96A]/20 py-8">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-6 text-[13px] text-[#A8ADB7] md:flex-row md:items-center md:justify-between">
          <p>{PROFILE.name} · NIT Hamirpur</p>
          <p>
            Not affiliated with Real Madrid or Cristiano Ronaldo. Photos: Estadio Santiago Bernabéu
            by Badefa (CC0 1.0) &amp; Luis García / Zaqarbal (CC BY-SA 3.0), Wikimedia Commons.
          </p>
        </div>
      </footer>
    </>
  );
}
