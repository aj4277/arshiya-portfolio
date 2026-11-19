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
  // Lock background scroll when open & listen for Escape key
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
        className="fixed inset-0 bg-[#191C1B]/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-4xl bg-white h-full overflow-y-auto shadow-2xl z-10 flex flex-col border-l border-[#E8E5DD] animate-in slide-in-from-right duration-300">
        
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#E8E5DD] flex items-center justify-between z-20">
          <div>
            <span className="code-mono text-xs font-semibold uppercase tracking-wider text-[#4E6B56] bg-[#4E6B56]/10 px-2 py-0.5 rounded">
              Engineering Deep-Dive Case Study
            </span>
            <h3 className="editorial-serif text-xl md:text-2xl font-medium text-[#191C1B] mt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#616763] hover:text-[#191C1B] hover:bg-[#F5F3EC] transition-colors cursor-pointer"
            aria-label="Close case study drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Metadata pill row */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E8E5DD] text-[#616763]">
              Period: <strong className="text-[#191C1B]">{project.period}</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-[#EEF4F0] border border-[#C8D8CC] text-[#3B5342]">
              Ownership: <strong className="text-[#3B5342]">Individually Developed Capstone</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FEF7EE] border border-[#F6E0C2] text-[#B86B1E]">
              Scale: <strong className="text-[#B86B1E]">2,400+ Candidate Resumes</strong>
            </span>
          </div>

          {/* Project Overview */}
          <section>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] mb-2">
              Project Overview
            </h4>
            <p className="text-base text-[#191C1B] leading-relaxed">
              {caseStudy.overview}
            </p>
          </section>

          {/* Problem Statement */}
          <section className="bg-[#FAF9F5] border-l-4 border-[#4E6B56] p-4 rounded-r-lg">
            <div className="flex items-center gap-2 mb-1.5 text-[#4E6B56]">
              <Info className="w-4 h-4" />
              <h5 className="font-semibold text-sm uppercase tracking-wider">The Challenge</h5>
            </div>
            <p className="text-sm text-[#454B46] leading-relaxed">
              {caseStudy.problemStatement}
            </p>
          </section>

          {/* 8-Stage LangGraph Pipeline Interactive Component */}
          {caseStudy.workflowStages && (
            <section>
              <div className="mb-2">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763]">
                  Agentic Execution Architecture
                </h4>
                <p className="text-sm text-[#616763] mt-1">
                  Click through each stage to inspect the state transformations and logic rules applied to candidate profiles.
                </p>
              </div>
              <LangGraphWorkflow stages={caseStudy.workflowStages} />
            </section>
          )}

          {/* System Architecture Diagram */}
          <section>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] mb-2">
              Full-Stack Architecture & Data Flow
            </h4>
            <ArchitectureMap />
          </section>

          {/* Machine Learning Component & Responsible AI */}
          {caseStudy.mlComponent && (
            <section className="bg-white border border-[#E8E5DD] rounded-xl p-5 md:p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-3 text-[#191C1B]">
                <Cpu className="w-5 h-5 text-[#4E6B56]" />
                <h4 className="font-semibold text-base">
                  Machine Learning Prediction Layer
                </h4>
              </div>
              <div className="code-mono text-xs text-[#4E6B56] bg-[#EEF4F0] px-3 py-1.5 rounded inline-block mb-3 font-medium">
                {caseStudy.mlComponent.model}
              </div>
              <p className="text-sm text-[#454B46] leading-relaxed mb-4">
                {caseStudy.mlComponent.description}
              </p>

              {/* Responsible AI Callout */}
              <div className="bg-[#FEF7EE] border border-[#F6E0C2] rounded-lg p-3.5 flex items-start gap-3 text-xs md:text-sm text-[#874A0F]">
                <ShieldAlert className="w-5 h-5 shrink-0 text-[#C2843A] mt-0.5" />
                <div>
                  <strong className="font-semibold block mb-0.5">Responsible AI & Transparency Policy:</strong>
                  {caseStudy.mlComponent.disclaimer}
                </div>
              </div>
            </section>
          )}

          {/* Key Capabilities */}
          <section>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] mb-3">
              Application Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {caseStudy.keyCapabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FAF9F5] border border-[#E8E5DD] text-xs text-[#191C1B]"
                >
                  <CheckCircle className="w-4 h-4 text-[#4E6B56] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Key Learnings */}
          <section className="border-t border-[#E8E5DD] pt-6">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] mb-3">
              Key Engineering Takeaways
            </h4>
            <ul className="space-y-2 text-sm text-[#454B46]">
              {caseStudy.learnings.map((learning, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#4E6B56] font-bold">•</span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack tags */}
          <section className="border-t border-[#E8E5DD] pt-6">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#616763] mb-3">
              Complete Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <span
                  key={tech}
                  className="code-mono text-xs px-2.5 py-1 rounded bg-[#F5F3EC] text-[#191C1B] border border-[#E8E5DD]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-md px-6 py-4 border-t border-[#E8E5DD] flex items-center justify-between text-xs text-[#616763]">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#4E6B56]" />
            Presented as an individual capstone project
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#4E6B56] hover:bg-[#3B5342] text-white rounded-lg font-medium transition-colors cursor-pointer"
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  );
};
