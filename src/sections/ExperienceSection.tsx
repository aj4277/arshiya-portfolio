import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { experienceData } from '../data/experienceData';
import type { ExperienceContribution } from '../types/portfolio';
import { ShieldCheck, Database, Lock, Cpu, Cloud, Check } from 'lucide-react';

interface ExperienceSectionProps {
  isActive?: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ isActive = false }) => {
  const currentExp = experienceData[0];

  const getContributionIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Lock className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 1: return <Database className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 2: return <Cloud className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      default: return <Cpu className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
    }
  };

  return (
    <section
      id="experience"
      className={`py-20 md:py-28 border-t border-[#E8E5DD] dark:border-[#2E3631] bg-[#FAF9F5] dark:bg-[#121413] section-highlight transition-all duration-500 ${
        isActive ? 'is-active border-t-2 border-[#4E6B56] dark:border-[#6B8E75]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="03"
          badge="Enterprise Contributions"
          title="Engineering scalable AI and data systems at Prodapt."
          subtitle="Contributing across privacy-preserving LLM guardrails, PostgreSQL database architectures, and automated cloud pipelines."
          isActive={isActive}
        />

        {/* Main Experience Card */}
        <div className="bg-white dark:bg-[#1B1E1C] rounded-2xl border border-[#E8E5DD] dark:border-[#2E3631] p-6 sm:p-8 shadow-xs">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E5DD] dark:border-[#2E3631]">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="code-mono text-xs font-semibold uppercase tracking-wider text-[#4E6B56] dark:text-[#82A88D]">
                  {currentExp.team}
                </span>
                <span className="text-[#B8B3A4] dark:text-[#5E6862]">·</span>
                <span className="text-xs text-[#616763] dark:text-[#9BA49E]">{currentExp.location}</span>
              </div>
              <h3 className="editorial-serif text-2xl sm:text-3xl font-medium text-[#191C1B] dark:text-[#F4F3ED]">
                {currentExp.role}
              </h3>
              <p className="text-base text-[#4E6B56] dark:text-[#6B8E75] font-medium mt-0.5">
                {currentExp.company}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1">
              <span className="code-mono text-xs px-3 py-1 rounded-md bg-[#FAF9F5] dark:bg-[#222724] border border-[#E8E5DD] dark:border-[#2E3631] font-medium text-[#191C1B] dark:text-[#F4F3ED]">
                {currentExp.period}
              </span>
              <span className="text-xs text-[#828884] dark:text-[#737D76]">
                {currentExp.type}
              </span>
            </div>
          </div>

          {/* Overview Statement */}
          <p className="text-sm sm:text-base text-[#3A403C] dark:text-[#D5DAD6] leading-relaxed my-6 font-normal">
            {currentExp.overview}
          </p>

          {/* Contributions Grid */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] dark:text-[#F4F3ED]">
              Key Architectural Contributions
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {currentExp.contributions.map((contribution: ExperienceContribution, idx: number) => (
                <div
                  key={idx}
                  className="card-pop-subtle bg-[#FAF9F5] dark:bg-[#161917] rounded-xl p-5 border border-[#E8E5DD] dark:border-[#2E3631] flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631] w-fit mb-3">
                      {getContributionIcon(idx)}
                    </div>

                    <h5 className="font-semibold text-base text-[#191C1B] dark:text-[#F4F3ED] mb-2 leading-snug">
                      {contribution.title}
                    </h5>

                    <p className="text-xs sm:text-sm text-[#505652] dark:text-[#9BA49E] leading-relaxed mb-4">
                      {contribution.summary}
                    </p>
                  </div>

                  <div>
                    {/* Skills pills */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E8E5DD] dark:border-[#2E3631]">
                      {contribution.skills.map((skill: string) => (
                        <span
                          key={skill}
                          className="code-mono text-[11px] px-2 py-0.5 rounded bg-white dark:bg-[#1B1E1C] text-[#4E6B56] dark:text-[#82A88D] border border-[#E8E5DD] dark:border-[#2E3631]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {contribution.safeScopeNotes && (
                      <p className="text-[11px] text-[#828884] dark:text-[#737D76] italic mt-3 flex items-start gap-1">
                        <Check className="w-3 h-3 text-[#4E6B56] dark:text-[#6B8E75] shrink-0 mt-0.5" />
                        <span>{contribution.safeScopeNotes}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Confidentiality Callout */}
          <div className="mt-8 p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#161917] border border-[#E8E5DD] dark:border-[#2E3631] flex items-start gap-3 text-xs text-[#616763] dark:text-[#9BA49E]">
            <ShieldCheck className="w-4 h-4 text-[#4E6B56] dark:text-[#6B8E75] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#191C1B] dark:text-[#F4F3ED] font-medium">Compliance & Non-Disclosure Notice:</strong>{' '}
              {currentExp.confidentialityNote}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
