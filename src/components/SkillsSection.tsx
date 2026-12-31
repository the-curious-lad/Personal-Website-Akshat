import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/skills';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#C8A96A]/20 py-16 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="mx-auto max-w-[1120px] px-6"
      >
        <p className="text-[13px] font-medium tracking-[0.18em] text-[#C8A96A] uppercase">
          Technical Stack
        </p>
        <h2 className="mt-2 font-display text-[30px] font-bold tracking-tight text-[#F8F7F2] md:text-[36px]">
          Skills
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/25 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#C8A96A]"
            >
              <h3 className="text-[18px] font-semibold text-[#F8F7F2]">{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-[#A8ADB7]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
