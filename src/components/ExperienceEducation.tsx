import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export function ExperienceEducation() {
  return (
    <section id="experience" className="border-b border-[#C8A96A]/20 py-16 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="mx-auto max-w-[1120px] px-6"
      >
        <p className="text-[13px] font-medium tracking-[0.18em] text-[#C8A96A] uppercase">
          Background
        </p>
        <h2 className="mt-2 font-display text-[30px] font-bold tracking-tight text-[#F8F7F2] md:text-[36px]">
          Experience &amp; Education
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* HackOnHills 2024 */}
          <div className="rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/30 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#C8A96A] md:col-span-6 md:p-8">
            <p className="text-[13px] font-medium tracking-[0.16em] text-[#C8A96A] uppercase">
              Leadership · {PROFILE.leadership.year}
            </p>
            <h3 className="mt-2 text-[24px] font-semibold tracking-tight text-[#F8F7F2]">
              {PROFILE.leadership.title}
            </h3>
            <p className="mt-1 text-[15px] font-medium text-[#F8F7F2]/90">
              {PROFILE.leadership.role}
            </p>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#A8ADB7]">
              {PROFILE.leadership.summary}
            </p>
            <ul className="mt-5 space-y-2 border-t border-[#C8A96A]/20 pt-4 text-[15px] text-[#F8F7F2]/90">
              {PROFILE.leadership.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A96A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* NIT Hamirpur */}
          <div className="rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/30 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#C8A96A] md:col-span-6 md:p-8">
            <p className="text-[13px] font-medium tracking-[0.16em] text-[#C8A96A] uppercase">
              Education · {PROFILE.education.period}
            </p>
            <h3 className="mt-2 text-[24px] font-semibold tracking-tight text-[#F8F7F2]">
              {PROFILE.education.institution}
            </h3>
            <p className="mt-1 text-[15px] font-medium text-[#F8F7F2]/90">
              {PROFILE.education.degree}
            </p>
            <p className="mt-4 text-[17px] text-[#A8ADB7]">
              CGPA: <span className="font-semibold text-[#F8F7F2]">{PROFILE.education.cgpa}</span>
            </p>

            <div className="mt-5 border-t border-[#C8A96A]/20 pt-4">
              <p className="text-[13px] font-medium tracking-[0.14em] text-[#A8ADB7] uppercase">
                Coursework
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-xl border border-[#C8A96A]/25 bg-[#0B0E14] px-3 py-1 font-mono text-[13px] text-[#A8ADB7]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
