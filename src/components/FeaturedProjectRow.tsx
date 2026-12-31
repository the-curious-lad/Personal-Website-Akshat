import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface FeaturedProjectRowProps {
  project: ProjectItem;
  reverse?: boolean;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function FeaturedProjectRow({
  project,
  reverse = false,
  onOpenCaseStudy,
}: FeaturedProjectRowProps) {
  return (
    <article className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/30 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#C8A96A] md:grid-cols-12 md:gap-6 md:p-8">
      <div className={`md:col-span-6 ${reverse ? 'md:order-2' : ''}`}>
        {project.diagramId && <ArchitectureDiagram variant={project.diagramId} />}
      </div>

      <div className={`md:col-span-6 ${reverse ? 'md:order-1' : ''}`}>
        <h3 className="text-[24px] font-semibold tracking-tight text-[#F8F7F2]">
          {project.title}
        </h3>
        <p className="mt-3 text-[17px] leading-[1.65] text-[#A8ADB7]">{project.summary}</p>

        <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[#F8F7F2]/90">
          {project.decisions.map((decision, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A96A]" />
              <span>{decision}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-xl border border-[#C8A96A]/25 bg-[#0B0E14] px-3 py-1 font-mono text-[13px] text-[#A8ADB7]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#C8A96A]/20 pt-5 text-[15px]">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#F8F7F2] transition-colors hover:text-[#C8A96A]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="font-medium text-[#C8A96A] transition-colors hover:text-[#F8F7F2] cursor-pointer"
          >
            Case study
          </button>
        </div>
      </div>
    </article>
  );
}
