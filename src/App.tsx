import { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProofStrip } from './components/ProofStrip';
import { FeaturedProjectRow } from './components/FeaturedProjectRow';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { ALSO_BUILT, FEATURED_PROJECTS, GRID_PROJECTS, ProjectItem } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0E14] text-[#F8F7F2]">
        <Navbar />

        <main>
          <Hero />
          <ProofStrip />

          {/* Projects: 2 large alternating rows + 2x2 grid + Also built link */}
          <section id="projects" className="border-b border-[#C8A96A]/20 py-16 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="mx-auto max-w-[1120px] px-6"
            >
              <p className="text-[13px] font-medium tracking-[0.18em] text-[#C8A96A] uppercase">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-[30px] font-bold tracking-tight text-[#F8F7F2] md:text-[36px]">
                Projects
              </h2>

              {/* Large alternating rows: StreamVault & PassNikaal */}
              <div className="mt-10 space-y-8">
                {FEATURED_PROJECTS.map((project, idx) => (
                  <FeaturedProjectRow
                    key={project.id}
                    project={project}
                    reverse={idx % 2 === 1}
                    onOpenCaseStudy={setSelectedProject}
                  />
                ))}
              </div>

              {/* 2x2 Grid: Assignment PDF Generator, AI DSA Interviewer, AI Gardener, Auth & File Service */}
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {GRID_PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    className="flex flex-col justify-between rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/30 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#C8A96A]"
                  >
                    <div>
                      <h3 className="text-[24px] font-semibold tracking-tight text-[#F8F7F2]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-[17px] leading-[1.65] text-[#A8ADB7]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-xl border border-[#C8A96A]/25 bg-[#0B0E14] px-3 py-1 font-mono text-[13px] text-[#A8ADB7]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-6 border-t border-[#C8A96A]/20 pt-4 text-[15px]">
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
                        onClick={() => setSelectedProject(project)}
                        className="font-medium text-[#C8A96A] transition-colors hover:text-[#F8F7F2] cursor-pointer"
                      >
                        Case study
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Single "Also built" text link for Dream Decoder */}
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-[#A8ADB7]">
                <span>Also built:</span>
                <a
                  href={ALSO_BUILT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#F8F7F2] underline decoration-[#C8A96A]/50 underline-offset-4 transition-colors hover:text-[#C8A96A]"
                >
                  <span>{ALSO_BUILT.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span>— {ALSO_BUILT.note}.</span>
                <a
                  href={ALSO_BUILT.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C8A96A] transition-colors hover:text-[#F8F7F2]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </section>

          <SkillsSection />
          <ExperienceEducation />
        </main>

        <ContactFooter />

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
