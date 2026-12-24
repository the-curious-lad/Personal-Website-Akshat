import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, SkillAttribute } from '../data/skills';

const TIER_STYLES: Record<SkillAttribute['tier'], string> = {
  'Primary Weapon': 'border-[#C8A96A] bg-[#101A30] text-[#DFC48D]',
  'Match-Ready': 'border-[#101A30]/25 bg-[#101A30]/8 text-[#101A30]',
  'Active Arsenal': 'border-[#1C7C54]/40 bg-[#1C7C54]/10 text-[#155E3F]',
  Foundation: 'border-[#101A30]/15 bg-[#F8F7F2] text-[#475569]',
};

function getRadarPoints(values: number[], cx: number, cy: number, maxR: number): string {
  return values
    .map((val, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const r = (val / 100) * maxR;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function PlayerAttributes() {
  const radarValues = SKILL_CATEGORIES.map((c) => c.readinessLevel);
  const cx = 140;
  const cy = 140;
  const maxR = 96;

  return (
    <section
      id="attributes"
      className="los-blancos-surface relative border-b border-[#101A30]/15 py-20 text-[#101A30] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 border-b border-[#101A30]/15 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-[var(--font-mono)] text-xs font-semibold tracking-[0.26em] text-[#9A7A3A] uppercase">
              03 // Technical Scouting &amp; Tactical Formation
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-wide text-[#101A30] sm:text-4xl">
              PLAYER ATTRIBUTES
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#475569] sm:text-sm">
            Capabilities grounded in shipped repositories and coursework — organized by tactical
            engineering role rather than arbitrary numerical hype.
          </p>
        </motion.div>

        {/* Tactical Radar + Real UCL Matchball Editorial Card */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#C8A96A]/45 bg-[#101A30] p-6 text-[#F8F7F2] shadow-[0_24px_65px_rgba(16,26,48,0.28)] md:grid-cols-12 lg:col-span-8 lg:p-8">
            <div className="flex flex-col items-center md:col-span-5">
              <svg
                viewBox="0 0 280 280"
                className="h-60 w-60 sm:h-64 sm:w-64"
                role="img"
                aria-label="Engineering capability radar across six core technical areas"
              >
                {[0.35, 0.65, 1].map((scale) => (
                  <polygon
                    key={scale}
                    points={getRadarPoints([100, 100, 100, 100, 100, 100], cx, cy, maxR * scale)}
                    fill="none"
                    stroke="rgba(200, 169, 106, 0.28)"
                    strokeWidth="1"
                  />
                ))}

                {SKILL_CATEGORIES.map((cat, i) => {
                  const angle = (Math.PI / 3) * i - Math.PI / 2;
                  const x2 = cx + maxR * Math.cos(angle);
                  const y2 = cy + maxR * Math.sin(angle);
                  const lx = cx + (maxR + 22) * Math.cos(angle);
                  const ly = cy + (maxR + 22) * Math.sin(angle);
                  return (
                    <g key={cat.id}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(248, 247, 242, 0.16)"
                        strokeWidth="1"
                      />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#DFC48D"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        letterSpacing="1.4"
                      >
                        {cat.code}
                      </text>
                    </g>
                  );
                })}

                <polygon
                  points={getRadarPoints(radarValues, cx, cy, maxR)}
                  fill="rgba(200, 169, 106, 0.26)"
                  stroke="#C8A96A"
                  strokeWidth="2.2"
                />

                {radarValues.map((val, i) => {
                  const angle = (Math.PI / 3) * i - Math.PI / 2;
                  const r = (val / 100) * maxR;
                  return (
                    <circle
                      key={i}
                      cx={cx + r * Math.cos(angle)}
                      cy={cy + r * Math.sin(angle)}
                      r="3.8"
                      fill="#F8F7F2"
                      stroke="#C8A96A"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </svg>
              <p className="mt-2 font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#A8ADB7] uppercase">
                Verified Focus Distribution
              </p>
            </div>

            <div className="space-y-4 md:col-span-7">
              <span className="inline-block rounded-full border border-[#C8A96A]/45 bg-[#C8A96A]/15 px-3.5 py-1 font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#DFC48D] uppercase">
                Tactical Profile · 4-3-3 Systems Formation
              </span>
              <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#F8F7F2]">
                Backend Spine First. Intelligent Orchestration on Top.
              </h3>
              <p className="text-sm leading-relaxed text-[#CBD5E1]">
                Every tier maps directly to real implementation work: Spring Boot &amp; RabbitMQ
                microservices in <span className="font-semibold text-[#F8F7F2]">StreamVault</span>,
                cryptographic RBAC in{' '}
                <span className="font-semibold text-[#F8F7F2]">PassNikaal</span>, and schema-validated
                RAG in <span className="font-semibold text-[#F8F7F2]">AI Gardener</span>.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {(['Primary Weapon', 'Match-Ready', 'Active Arsenal', 'Foundation'] as const).map(
                  (tier) => (
                    <span
                      key={tier}
                      className="rounded-full border border-[#C8A96A]/35 bg-white/[0.06] px-2.5 py-1 font-[var(--font-mono)] text-[10px] tracking-wider text-[#F8F7F2] uppercase"
                    >
                      {tier}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Real Champions League Matchball Detail Card */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(10% 0% 10% 0% round 16px)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-[#C8A96A]/50 bg-[#0B0E14] shadow-[0_24px_65px_rgba(16,26,48,0.28)] lg:col-span-4"
          >
            <img
              src="/images/details/ucl-matchball.jpg"
              alt="Official UEFA Champions League matchball on stadium grass"
              className="h-64 w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 lg:h-full"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C16] via-[#080C16]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-[#F8F7F2]">
              <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#DFC48D] uppercase">
                Match Ball · Precision Delivery
              </span>
              <p className="mt-1 font-[var(--font-display)] text-lg font-bold">
                Java · C++ · TypeScript · Python
              </p>
            </div>
          </motion.div>
        </div>

        {/* 6 Royal White Attribute Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="royal-light-card spotlight-card rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] font-semibold tracking-[0.2em] text-[#9A7A3A] uppercase">
                    {category.code} · {category.readinessLabel}
                  </span>
                  <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-[#101A30]">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#475569]">{category.subtitle}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101A30] font-[var(--font-mono)] text-[10px] font-bold text-[#DFC48D]">
                  {category.code}
                </span>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#101A30]/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: category.readinessLevel / 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#101A30] via-[#C8A96A] to-[#C8A96A]"
                />
              </div>

              <div className="mt-5 space-y-3">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-[#101A30]/10 bg-[#F8F7F2] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#101A30]">{skill.name}</span>
                      <span
                        className={`shrink-0 rounded border px-2 py-0.5 font-[var(--font-mono)] text-[9px] font-semibold tracking-wider uppercase ${TIER_STYLES[skill.tier]}`}
                      >
                        {skill.tier}
                      </span>
                    </div>
                    <p className="mt-1 font-[var(--font-mono)] text-[11px] text-[#475569]">
                      {skill.context}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
