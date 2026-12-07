import React, { useState } from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { projectsData } from '../data/projectsData';
import type { ProjectItem } from '../types/portfolio';
import { Sparkles, Layers, ArrowUpRight, Cpu, Briefcase, Map } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  isActive?: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject, isActive = false }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProjects = projectsData.filter((p: ProjectItem) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const getProjectIcon = (category: string) => {
    switch (category) {
      case 'professional': return <Briefcase className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'individual': return <Cpu className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'academic': return <Map className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      default: return <Layers className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
    }
  };

  return (
    <section
      id="projects"
      className={`py-20 md:py-28 border-t border-[#E8E5DD] dark:border-[#2E3631] bg-[#FAF9F5] dark:bg-[#121413] section-highlight transition-all duration-500 ${
        isActive ? 'is-active border-t-2 border-[#4E6B56] dark:border-[#6B8E75]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            number="04"
            badge="Project Portfolio"
            title="Professional contributions and independent projects."
            subtitle="Separating enterprise project contributions from independently developed training capstones, multi-agent systems, and academic work."
            isActive={isActive}
          />

          {/* Category Filters */}
          <div className="inline-flex p-1 rounded-lg bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631] self-start md:self-auto shrink-0 flex-wrap gap-1">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'professional', label: 'Professional' },
              { id: 'individual', label: 'Individual & Capstone' },
              { id: 'academic', label: 'Academic' }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#4E6B56] text-white dark:bg-[#6B8E75] dark:text-[#121413] shadow-2xs'
                    : 'text-[#616763] dark:text-[#9BA49E] hover:text-[#191C1B] dark:hover:text-[#F4F3ED]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {filteredProjects.map((project: ProjectItem) => {
            const isFeatured = project.featured;

            if (isFeatured) {
              return (
                <div
                  key={project.id}
                  className="card-pop bg-white dark:bg-[#1B1E1C] rounded-2xl border-2 border-[#C8D8CC] dark:border-[#354D3D] p-6 sm:p-8 shadow-xs relative overflow-hidden group hover:border-[#4E6B56] dark:hover:border-[#6B8E75]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#4E6B56] dark:bg-[#6B8E75] text-white dark:text-[#121413]">
                        <Sparkles className="w-3.5 h-3.5" />
                        Featured Capstone Case Study
                      </span>
                      <span className="code-mono text-xs px-2.5 py-0.5 rounded bg-[#FAF9F5] dark:bg-[#222724] border border-[#E8E5DD] dark:border-[#2E3631] text-[#616763] dark:text-[#9BA49E]">
                        {project.period}
                      </span>
                    </div>

                    <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-[#EEF4F0] dark:bg-[#1A261E] text-[#3B5342] dark:text-[#82A88D] border border-[#C8D8CC] dark:border-[#354D3D]">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <h3 className="editorial-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#191C1B] dark:text-[#F4F3ED] mb-2">
                    {project.title}
                  </h3>

                  <p className="text-base text-[#4E6B56] dark:text-[#82A88D] font-medium mb-4">
                    {project.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-[#3A403C] dark:text-[#D5DAD6] leading-relaxed mb-6 font-normal">
                    {project.summary}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2 mb-6 bg-[#FAF9F5] dark:bg-[#161917] p-4 rounded-xl border border-[#E8E5DD] dark:border-[#2E3631]">
                    {project.bullets.map((b: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#454B46] dark:text-[#B0B8B2]">
                        <span className="text-[#4E6B56] dark:text-[#6B8E75] font-bold mt-0.5">•</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="code-mono text-xs px-2.5 py-1 rounded bg-[#F5F3EC] dark:bg-[#222724] text-[#191C1B] dark:text-[#F4F3ED] border border-[#E8E5DD] dark:border-[#2E3631]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Case Study Trigger Button */}
                  <div className="pt-4 border-t border-[#E8E5DD] dark:border-[#2E3631] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#616763] dark:text-[#9BA49E]">
                      Developed during initial technical training (Feb – June 2026). Includes eight-stage workflow and architecture overview.
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white dark:text-[#121413] bg-[#4E6B56] hover:bg-[#3B5342] dark:bg-[#6B8E75] dark:hover:bg-[#587961] shadow-xs transition-all cursor-pointer"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            }

            // Standard Project Card
            return (
              <div
                key={project.id}
                className="card-pop bg-white dark:bg-[#1B1E1C] rounded-xl border border-[#E8E5DD] dark:border-[#2E3631] p-6 sm:p-7 shadow-2xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] border border-[#E8E5DD] dark:border-[#2E3631]">
                        {getProjectIcon(project.category)}
                      </div>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-[#FAF9F5] dark:bg-[#222724] text-[#616763] dark:text-[#9BA49E] border border-[#E8E5DD] dark:border-[#2E3631]">
                        {project.categoryLabel}
                      </span>
                    </div>

                    <span className="code-mono text-xs text-[#828884] dark:text-[#737D76]">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="editorial-serif text-xl sm:text-2xl font-medium text-[#191C1B] dark:text-[#F4F3ED] mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4E6B56] dark:text-[#82A88D] font-medium mb-3">
                    {project.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-[#505652] dark:text-[#B0B8B2] leading-relaxed mb-4">
                    {project.summary}
                  </p>

                  <div className="space-y-1.5 mb-6 bg-[#FAF9F5] dark:bg-[#161917] p-3.5 rounded-lg border border-[#E8E5DD] dark:border-[#2E3631]">
                    {project.bullets.map((b: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#454B46] dark:text-[#B0B8B2]">
                        <span className="text-[#4E6B56] dark:text-[#6B8E75] font-bold">•</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E8E5DD] dark:border-[#2E3631]">
                    {project.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="code-mono text-[11px] px-2 py-0.5 rounded bg-[#FAF9F5] dark:bg-[#222724] text-[#191C1B] dark:text-[#F4F3ED] border border-[#E8E5DD] dark:border-[#2E3631]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
