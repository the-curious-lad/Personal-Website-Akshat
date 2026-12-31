import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export function ProofStrip() {
  return (
    <section aria-label="Verified credentials" className="border-b border-[#C8A96A]/20 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="mx-auto grid max-w-[1120px] grid-cols-2 gap-6 px-6 md:grid-cols-4"
      >
        {PROFILE.proofStrip.map((item) => (
          <div
            key={item.label}
            className="border-l border-[#C8A96A]/25 pl-4"
          >
            <div className="text-[24px] font-semibold tracking-tight text-[#F8F7F2]">
              {item.value}
            </div>
            <div className="mt-1 text-[14px] text-[#A8ADB7]">{item.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
