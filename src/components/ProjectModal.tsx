import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Info, Layers, Trophy, X } from 'lucide-react';
import { ProjectTrophy } from '../data/projects';

interface ProjectModalProps {
  project: ProjectTrophy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C8A96A]/40 bg-[#0D121D] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.9)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#C8A96A]/20 pb-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C8A96A]/45 bg-[#101A30] text-[#C8A96A]">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#C8A96A] uppercase">
                    Tactical Match Report · {project.competitionTier} ({project.year})
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-[var(--font-display)] text-2xl font-bold text-[#F8F7F2] sm:text-3xl"
                  >
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#A8ADB7]">{project.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#A8ADB7] transition hover:border-[#C8A96A] hover:text-[#F8F7F2] cursor-pointer"
                aria-label="Close match report"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Architecture Flow */}
            <div className="mt-6">
              <div className="flex items-center gap-2 font-[var(--font-mono)] text-xs tracking-[0.18em] text-[#C8A96A] uppercase">
                <Layers className="h-4 w-4" />
                <span>System Pipeline &amp; Execution Flow</span>
              </div>
              <ol className="mt-3 space-y-2.5">
                {project.architectureFlow.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#101A30]/45 px-4 py-2.5 text-sm text-[#F8F7F2]"
                  >
                    <span className="mt-0.5 font-[var(--font-mono)] text-xs font-bold text-[#C8A96A]">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Verified Implementation + Design Trade-offs */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <p className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#C8A96A] uppercase">
                  Verified Implementation
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.verifiedHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#F8F7F2]/90">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2FB47E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <p className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#C8A96A] uppercase">
                  Architectural Trade-offs
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.engineeringTradeoffs.map((item, idx) => (
                    <li key={idx} className="text-xs leading-relaxed text-[#A8ADB7]">
                      • {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] tracking-wider text-[#DFC48D] uppercase">
                    <Info className="h-3.5 w-3.5" />
                    <span>Audit Scope Note</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A8ADB7]">{project.honestScope}</p>
                </div>
              </div>
            </div>

            {/* Full Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#C8A96A]/30 bg-[#101A30] px-3 py-1 font-[var(--font-mono)] text-[11px] text-[#F8F7F2]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#C8A96A]/20 pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2FB47E]/45 bg-[#2FB47E]/15 px-5 py-2.5 text-xs font-semibold text-[#7BE4B8] transition hover:bg-[#2FB47E]/25"
                >
                  <span>Open Live Deployment</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A96A] to-[#DFC48D] px-5 py-2.5 text-xs font-bold text-[#0B0E14] transition hover:opacity-95"
              >
                <span>Inspect Source on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
