import { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      prevFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#C8A96A]/45 bg-[#101A30] p-6 text-[#F8F7F2] md:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#C8A96A]/20 pb-4">
          <div>
            <p className="text-[13px] font-medium tracking-[0.16em] text-[#C8A96A] uppercase">
              Case Study
            </p>
            <h3
              id="case-study-title"
              className="mt-1 font-display text-[24px] font-bold text-[#F8F7F2]"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A96A]/30 bg-[#0B0E14] text-[#F8F7F2] hover:border-[#C8A96A] cursor-pointer"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-[16px] leading-[1.65] text-[#F8F7F2]">
          {project.caseStudy.overview}
        </p>

        <div className="mt-6">
          <h4 className="text-[13px] font-semibold tracking-[0.16em] text-[#C8A96A] uppercase">
            Architecture &amp; Flow
          </h4>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-[#A8ADB7]">
            {project.caseStudy.architecture.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-[13px] text-[#C8A96A]">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-xl border border-[#C8A96A]/20 bg-[#0B0E14] p-4">
          <h4 className="text-[13px] font-semibold tracking-[0.16em] text-[#C8A96A] uppercase">
            Implementation Scope
          </h4>
          <p className="mt-2 text-[15px] leading-relaxed text-[#A8ADB7]">
            {project.caseStudy.scopeNotes}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-xl border border-[#C8A96A]/25 bg-[#0B0E14] px-3 py-1 font-mono text-[13px] text-[#F8F7F2]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-4 border-t border-[#C8A96A]/20 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#F8F7F2] hover:text-[#C8A96A]"
            >
              <span>Live demo</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C8A96A] px-5 py-2.5 text-[14px] font-semibold text-[#0B0E14]"
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
