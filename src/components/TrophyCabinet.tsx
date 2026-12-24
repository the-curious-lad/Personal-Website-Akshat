import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileCode2, Trophy } from 'lucide-react';
import { PROJECTS, ProjectTrophy } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';

type FilterTab = 'all' | 'systems' | 'ai' | 'security';

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Silverware (6)' },
  { id: 'systems', label: 'Distributed & Backend' },
  { id: 'ai', label: 'AI & Multi-Agent' },
  { id: 'security', label: 'Auth & Security' },
];

function matchesFilter(project: ProjectTrophy, filter: FilterTab) {
  if (filter === 'all') return true;
  if (filter === 'systems') return ['streamvault', 'passnikaal'].includes(project.id);
  if (filter === 'ai') return ['ai-gardener', 'ai-dsa-interviewer', 'dream-decoder'].includes(project.id);
  if (filter === 'security') return ['auth-file-management', 'passnikaal'].includes(project.id);
  return true;
}

export function TrophyCabinet() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectTrophy | null>(null);

  const visibleProjects = PROJECTS.filter((p) => matchesFilter(p, activeFilter));

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(950px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section
      id="trophies"
      className="relative overflow-hidden border-b border-[#C8A96A]/20 bg-[#0B111E] py-20 text-[#F8F7F2] sm:py-28"
    >
      {/* Real Bernabeu UCL Semifinal Mosaic Photography Layer behind Museum Vault */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/stadium/bernabeu-ucl-tifo.jpg"
          alt="Santiago Bernabéu Champions League semifinal mosaic"
          className="h-full w-full object-cover object-center opacity-18"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B111E] via-[#0B111E]/88 to-[#0B111E]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 border-b border-[#C8A96A]/25 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-[var(--font-mono)] text-xs tracking-[0.26em] text-[#DFC48D] uppercase">
              02 // Bernabéu Museum · Major Silverware
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-wide text-[#F8F7F2] sm:text-4xl">
              THE TROPHY CABINET
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1]">
              Six audited engineering builds — featuring dedicated system architecture schematics,
              verified repository codebases, and expandable Match Reports.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-full px-4 py-2 font-[var(--font-mono)] text-[11px] tracking-wider uppercase transition cursor-pointer ${
                    active
                      ? 'bg-[#F8F7F2] font-bold text-[#101A30] shadow-[0_0_24px_rgba(248,247,242,0.28)]'
                      : 'border border-[#C8A96A]/25 bg-[#101A30]/75 text-[#CBD5E1] hover:border-[#C8A96A] hover:text-[#DFC48D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Trophy Cards Grid (3D Tilt + Custom Architecture Visuals) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.48, delay: idx * 0.05 }}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className={`gold-card spotlight-card group relative flex flex-col justify-between overflow-hidden rounded-2xl transition-[border-color,box-shadow] duration-200 will-change-transform ${
                project.flagship ? 'ring-1 ring-[#C8A96A]/35' : ''
              }`}
            >
              {/* Individual Project Visual Header (Architecture / UI Preview) */}
              <ProjectVisual projectId={project.id} />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8A96A]/50 bg-gradient-to-br from-[#F8F7F2] to-[#DFC48D] text-[#101A30]">
                        <Trophy className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="block font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#DFC48D] uppercase">
                          {project.competitionTier}
                        </span>
                        <span className="font-[var(--font-mono)] text-[10px] text-[#A8ADB7]">
                          Honour {project.trophyNumber} · {project.year}
                        </span>
                      </div>
                    </div>
                    {project.flagship && (
                      <span className="rounded-full border border-[#C8A96A]/55 bg-[#C8A96A]/15 px-2.5 py-0.5 font-[var(--font-mono)] text-[9px] tracking-wider text-[#DFC48D] uppercase">
                        Flagship
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-[var(--font-display)] text-2xl font-bold tracking-wide text-[#F8F7F2] transition-colors group-hover:text-[#DFC48D]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#C8A96A]">{project.subtitle}</p>

                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 rounded-xl border border-[#C8A96A]/20 bg-[#080C16]/80 p-3.5">
                    <span className="block font-[var(--font-mono)] text-[10px] tracking-[0.16em] text-[#C8A96A] uppercase">
                      Key Engineering Contribution
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#F8F7F2]/92">
                      {project.keyContribution}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/12 bg-white/[0.04] px-2 py-0.5 font-[var(--font-mono)] text-[10px] text-[#F8F7F2]/90"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md border border-[#C8A96A]/35 px-2 py-0.5 font-[var(--font-mono)] text-[10px] text-[#DFC48D]">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8A96A]/20 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs font-semibold tracking-wider text-[#DFC48D] uppercase transition hover:text-[#F8F7F2] cursor-pointer"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    <span>Match Report</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#2FB47E]/45 bg-[#2FB47E]/15 px-3 py-1 font-[var(--font-mono)] text-[10px] text-[#7BE4B8] transition hover:bg-[#2FB47E]/25"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#F8F7F2]/25 bg-[#F8F7F2] px-3 py-1 font-[var(--font-mono)] text-[10px] font-bold text-[#101A30] transition hover:bg-[#C8A96A] hover:text-[#0B0E14]"
                    >
                      <span>Repo</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
