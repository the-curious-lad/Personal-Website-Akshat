import { motion } from 'framer-motion';
import { GraduationCap, Users } from 'lucide-react';
import { PLAYER_PROFILE } from '../data/profile';
import { LEADERSHIP_EXPERIENCE } from '../data/stats';

export function LeadershipEducation() {
  return (
    <section
      id="leadership"
      className="los-blancos-surface relative border-b border-[#101A30]/15 py-20 text-[#101A30] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="border-b border-[#101A30]/15 pb-8"
        >
          <p className="font-[var(--font-mono)] text-xs font-semibold tracking-[0.26em] text-[#9A7A3A] uppercase">
            05 // Captaincy &amp; Academy Pedigree
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-wide text-[#101A30] sm:text-4xl">
            LEADERSHIP &amp; EDUCATION
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Leadership: HackOnHills 2024 */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="royal-light-card spotlight-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101A30] text-[#DFC48D] ring-1 ring-[#C8A96A]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.2em] text-[#9A7A3A] uppercase">
                    National Hackathon Captaincy · {LEADERSHIP_EXPERIENCE.year}
                  </span>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-[#101A30] sm:text-2xl">
                    {LEADERSHIP_EXPERIENCE.event}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm font-bold text-[#8E6F32]">{LEADERSHIP_EXPERIENCE.role}</p>
            <p className="text-xs text-[#475569]">{LEADERSHIP_EXPERIENCE.institution}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {LEADERSHIP_EXPERIENCE.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-[#101A30]/10 bg-[#F8F7F2] p-3.5 text-center"
                >
                  <div className="font-[var(--font-number)] text-3xl tracking-wider text-[#101A30]">
                    {m.value}
                  </div>
                  <div className="font-[var(--font-mono)] text-[10px] font-semibold tracking-wider text-[#9A7A3A] uppercase">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-[#101A30]/10 pt-5">
              {LEADERSHIP_EXPERIENCE.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A96A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Education: NIT Hamirpur + Real Bernabeu Pitch Backdrop */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="spotlight-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C8A96A]/45 bg-[#101A30] p-6 text-[#F8F7F2] shadow-[0_24px_65px_rgba(16,26,48,0.28)] sm:p-8 lg:col-span-5"
          >
            <img
              src="/images/stadium/bernabeu-pitch.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-15"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#101A30]/85 via-[#101A30]/92 to-[#0B0E14]" />

            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C8A96A]/50 bg-[#0B0E14] text-[#C8A96A]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#C8A96A] uppercase">
                    Youth Academy · Higher Education
                  </span>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-[#F8F7F2]">
                    NIT Hamirpur
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-base font-semibold text-[#F8F7F2]">
                {PLAYER_PROFILE.degree}
              </p>
              <p className="mt-1 font-[var(--font-mono)] text-xs text-[#A8ADB7]">
                Hamirpur, Himachal Pradesh · {PLAYER_PROFILE.tenure}
              </p>

              <div className="mt-6 rounded-xl border border-[#C8A96A]/40 bg-[#0B0E14]/70 p-5 backdrop-blur-sm">
                <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#C8A96A] uppercase">
                  Academic Standing
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-[var(--font-number)] text-5xl tracking-wider text-[#F8F7F2]">
                    8.12
                  </span>
                  <span className="font-[var(--font-mono)] text-sm text-[#A8ADB7]">/ 10.0 CGPA</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 border-t border-[#C8A96A]/20 pt-5">
              <p className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#C8A96A] uppercase">
                Core CS Coursework
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'Data Structures & Algorithms',
                  'Database Management Systems',
                  'Operating Systems',
                  'Computer Networks',
                  'System Design',
                  'Object-Oriented Programming',
                ].map((course) => (
                  <span
                    key={course}
                    className="rounded-md border border-white/15 bg-white/[0.08] px-2.5 py-1 font-[var(--font-mono)] text-[11px] text-[#F8F7F2]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
