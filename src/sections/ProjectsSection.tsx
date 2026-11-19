import React, { useState } from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { projectsData } from '../data/projectsData';
import type { ProjectItem } from '../types/portfolio';
import { Sparkles, Layers, ArrowUpRight, Cpu, Database, Map } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProjects = projectsData.filter((p: ProjectItem) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const getProjectIcon = (category: string) => {
    switch (category) {
      case 'ai-agents': return <Cpu className="w-5 h-5 text-[#4E6B56]" />;
      case 'data-engineering': return <Database className="w-5 h-5 text-[#4E6B56]" />;
      case 'full-stack': return <Map className="w-5 h-5 text-[#4E6B56]" />;
      default: return <Layers className="w-5 h-5 text-[#4E6B56]" />;
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-[#E8E5DD] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            number="04"
            badge="Project Portfolio"
            title="Intelligent applications built with agents and data."
            subtitle="Featuring an independently developed multi-agent recruitment platform, alongside telecom workflow automation and cloud database architectures."
          />

          {/* Category Filters */}
          <div className="inline-flex p-1 rounded-lg bg-white border border-[#E8E5DD] self-start md:self-auto shrink-0 flex-wrap gap-1">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'ai-agents', label: 'AI & Multi-Agent' },
              { id: 'data-engineering', label: 'Data & Cloud' },
              { id: 'full-stack', label: 'Full-Stack' }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#4E6B56] text-white shadow-2xs'
                    : 'text-[#616763] hover:text-[#191C1B]'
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
                  className="bg-white rounded-2xl border-2 border-[#C8D8CC] p-6 sm:p-8 shadow-xs relative overflow-hidden group hover:border-[#4E6B56] transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#4E6B56] text-white">
                        <Sparkles className="w-3.5 h-3.5" />
                        Flagship Technical Showcase
                      </span>
                      <span className="code-mono text-xs px-2.5 py-0.5 rounded bg-[#FAF9F5] border border-[#E8E5DD] text-[#616763]">
                        {project.period}
                      </span>
                    </div>

                    <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-[#EEF4F0] text-[#3B5342] border border-[#C8D8CC]">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <h3 className="editorial-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#191C1B] mb-2">
                    {project.title}
                  </h3>

                  <p className="text-base text-[#4E6B56] font-medium mb-4">
                    {project.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-[#3A403C] leading-relaxed mb-6 font-normal">
                    {project.summary}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2 mb-6 bg-[#FAF9F5] p-4 rounded-xl border border-[#E8E5DD]">
                    {project.bullets.map((b: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#454B46]">
                        <span className="text-[#4E6B56] font-bold mt-0.5">•</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="code-mono text-xs px-2.5 py-1 rounded bg-[#F5F3EC] text-[#191C1B] border border-[#E8E5DD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Case Study Trigger Button */}
                  <div className="pt-4 border-t border-[#E8E5DD] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#616763]">
                      Includes 8-stage state graph, FAISS vector search, and architecture breakdown.
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-[#4E6B56] hover:bg-[#3B5342] shadow-xs transition-all cursor-pointer"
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
                className="bg-white rounded-xl border border-[#E8E5DD] p-6 sm:p-7 shadow-2xs hover:border-[#C8D8CC] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-[#FAF9F5] border border-[#E8E5DD]">
                        {getProjectIcon(project.category)}
                      </div>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-[#FAF9F5] text-[#616763] border border-[#E8E5DD]">
                        {project.categoryLabel}
                      </span>
                    </div>

                    <span className="code-mono text-xs text-[#828884]">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="editorial-serif text-xl sm:text-2xl font-medium text-[#191C1B] mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4E6B56] font-medium mb-3">
                    {project.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-[#505652] leading-relaxed mb-4">
                    {project.summary}
                  </p>

                  <div className="space-y-1.5 mb-6 bg-[#FAF9F5] p-3.5 rounded-lg border border-[#E8E5DD]">
                    {project.bullets.map((b: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#454B46]">
                        <span className="text-[#4E6B56] font-bold">•</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E8E5DD]">
                    {project.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="code-mono text-[11px] px-2 py-0.5 rounded bg-[#FAF9F5] text-[#191C1B] border border-[#E8E5DD]"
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
