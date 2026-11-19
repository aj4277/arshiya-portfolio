import React, { useEffect } from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { LangGraphWorkflow } from '../visual/LangGraphWorkflow';
import { ArchitectureMap } from '../visual/ArchitectureMap';
import { X, ShieldAlert, Cpu, Sparkles, CheckCircle, Info } from 'lucide-react';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  isOpen,
  onClose
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project || !project.caseStudy) return null;

  const { caseStudy } = project;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#121413]/70 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#161917] text-[#191C1B] dark:text-[#F4F3ED] h-full overflow-y-auto shadow-2xl z-10 flex flex-col border-l border-[#E8E5DD] dark:border-[#2E3631] animate-in slide-in-from-right duration-300">
        
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 dark:bg-[#161917]/95 backdrop-blur-md px-6 py-4 border-b border-[#E8E5DD] dark:border-[#2E3631] flex items-center justify-between z-20">
          <div>
            <span className="code-mono text-xs font-semibold uppercase tracking-wider text-[#4E6B56] dark:text-[#82A88D] bg-[#4E6B56]/10 dark:bg-[#6B8E75]/15 px-2 py-0.5 rounded">
              Engineering Deep-Dive Case Study
            </span>
            <h3 className="editorial-serif text-xl md:text-2xl font-medium text-[#191C1B] dark:text-[#F4F3ED] mt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#616763] dark:text-[#9BA49E] hover:text-[#191C1B] dark:hover:text-[#F4F3ED] hover:bg-[#F5F3EC] dark:hover:bg-[#222724] transition-colors cursor-pointer"
            aria-label="Close case study drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Metadata pill row */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#FAF9F5] dark:bg-[#222724] border border-[#E8E5DD] dark:border-[#2E3631] text-[#616763] dark:text-[#9BA49E]">
              Period: <strong className="text-[#191C1B] dark:text-[#F4F3ED]">{project.period}</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-[#EEF4F0] dark:bg-[#1A261E] border border-[#C8D8CC] dark:border-[#354D3D] text-[#3B5342] dark:text-[#82A88D]">
              Ownership: <strong>Individually Developed Capstone</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FEF7EE] dark:bg-[#2A2118] border border-[#F6E0C2] dark:border-[#4A3828] text-[#B86B1E] dark:text-[#E09F50]">
              Scale: <strong>2,400+ Candidate Resumes</strong>
            </span>
          </div>

          {/* Project Overview */}
          <section>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] dark:text-[#9BA49E] mb-2">
              Project Overview
            </h4>
            <p className="text-base text-[#191C1B] dark:text-[#D5DAD6] leading-relaxed">
              {caseStudy.overview}
            </p>
          </section>

          {/* Problem Statement */}
          <section className="bg-[#FAF9F5] dark:bg-[#1C201E] border-l-4 border-[#4E6B56] dark:border-[#6B8E75] p-4 rounded-r-lg">
            <div className="flex items-center gap-2 mb-1.5 text-[#4E6B56] dark:text-[#82A88D]">
              <Info className="w-4 h-4" />
              <h5 className="font-semibold text-sm uppercase tracking-wider">The Challenge</h5>
            </div>
            <p className="text-sm text-[#454B46] dark:text-[#B0B8B2] leading-relaxed">
              {caseStudy.problemStatement}
            </p>
          </section>

          {/* 8-Stage LangGraph Pipeline Interactive Component */}
          {caseStudy.workflowStages && (
            <section>
              <div className="mb-2">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] dark:text-[#9BA49E]">
                  Agentic Execution Architecture
                </h4>
                <p className="text-sm text-[#616763] dark:text-[#9BA49E] mt-1">
                  Click through each stage to inspect the state transformations and logic rules applied to candidate profiles.
                </p>
              </div>
              <LangGraphWorkflow stages={caseStudy.workflowStages} />
            </section>
          )}

          {/* System Architecture Diagram */}
          <section>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] dark:text-[#9BA49E] mb-2">
              Full-Stack Architecture & Data Flow
            </h4>
            <ArchitectureMap />
          </section>

          {/* Machine Learning Component & Responsible AI */}
          {caseStudy.mlComponent && (
            <section className="bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631] rounded-xl p-5 md:p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-3 text-[#191C1B] dark:text-[#F4F3ED]">
                <Cpu className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />
                <h4 className="font-semibold text-base">
                  Machine Learning Prediction Layer
                </h4>
              </div>
              <div className="code-mono text-xs text-[#4E6B56] dark:text-[#82A88D] bg-[#EEF4F0] dark:bg-[#1A261E] px-3 py-1.5 rounded inline-block mb-3 font-medium">
                {caseStudy.mlComponent.model}
              </div>
              <p className="text-sm text-[#454B46] dark:text-[#B0B8B2] leading-relaxed mb-4">
                {caseStudy.mlComponent.description}
              </p>

              {/* Responsible AI Callout */}
              <div className="bg-[#FEF7EE] dark:bg-[#2A2118] border border-[#F6E0C2] dark:border-[#4A3828] rounded-lg p-3.5 flex items-start gap-3 text-xs md:text-sm text-[#874A0F] dark:text-[#F2B56F]">
                <ShieldAlert className="w-5 h-5 shrink-0 text-[#C2843A] dark:text-[#E09F50] mt-0.5" />
                <div>
                  <strong className="font-semibold block mb-0.5">Responsible AI & Transparency Policy:</strong>
                  {caseStudy.mlComponent.disclaimer}
                </div>
              </div>
            </section>
          )}

          {/* Key Capabilities */}
          <section>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] dark:text-[#9BA49E] mb-3">
              Application Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {caseStudy.keyCapabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FAF9F5] dark:bg-[#1C201E] border border-[#E8E5DD] dark:border-[#2E3631] text-xs text-[#191C1B] dark:text-[#F4F3ED]"
                >
                  <CheckCircle className="w-4 h-4 text-[#4E6B56] dark:text-[#6B8E75] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Key Learnings */}
          <section className="border-t border-[#E8E5DD] dark:border-[#2E3631] pt-6">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] dark:text-[#9BA49E] mb-3">
              Key Engineering Takeaways
            </h4>
            <ul className="space-y-2 text-sm text-[#454B46] dark:text-[#B0B8B2]">
              {caseStudy.learnings.map((learning, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#4E6B56] dark:text-[#6B8E75] font-bold">•</span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack tags */}
          <section className="border-t border-[#E8E5DD] dark:border-[#2E3631] pt-6">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] dark:text-[#9BA49E] mb-3">
              Complete Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <span
                  key={tech}
                  className="code-mono text-xs px-2.5 py-1 rounded bg-[#F5F3EC] dark:bg-[#222724] text-[#191C1B] dark:text-[#F4F3ED] border border-[#E8E5DD] dark:border-[#2E3631]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white/95 dark:bg-[#161917]/95 backdrop-blur-md px-6 py-4 border-t border-[#E8E5DD] dark:border-[#2E3631] flex items-center justify-between text-xs text-[#616763] dark:text-[#9BA49E]">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#4E6B56] dark:text-[#6B8E75]" />
            Presented as an individual capstone project
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#4E6B56] hover:bg-[#3B5342] dark:bg-[#6B8E75] dark:hover:bg-[#587961] text-white dark:text-[#121413] rounded-lg font-medium transition-colors cursor-pointer"
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  );
};
