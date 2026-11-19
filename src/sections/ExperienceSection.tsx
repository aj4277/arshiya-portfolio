import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { experienceData } from '../data/experienceData';
import type { ExperienceContribution } from '../types/portfolio';
import { ShieldCheck, Database, Lock, Cpu, Cloud, Check } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const currentExp = experienceData[0];

  const getContributionIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Lock className="w-5 h-5 text-[#4E6B56]" />;
      case 1: return <Database className="w-5 h-5 text-[#4E6B56]" />;
      case 2: return <Cloud className="w-5 h-5 text-[#4E6B56]" />;
      default: return <Cpu className="w-5 h-5 text-[#4E6B56]" />;
    }
  };

  return (
    <section id="experience" className="py-20 md:py-28 border-t border-[#E8E5DD] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="03"
          badge="Enterprise Contributions"
          title="Engineering scalable AI and data systems at Prodapt."
          subtitle="Contributing across privacy-preserving LLM guardrails, PostgreSQL database architectures, and automated cloud pipelines."
        />

        {/* Main Experience Card */}
        <div className="bg-white rounded-2xl border border-[#E8E5DD] p-6 sm:p-8 shadow-xs">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E5DD]">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="code-mono text-xs font-semibold uppercase tracking-wider text-[#4E6B56]">
                  {currentExp.team}
                </span>
                <span className="text-[#B8B3A4]">·</span>
                <span className="text-xs text-[#616763]">{currentExp.location}</span>
              </div>
              <h3 className="editorial-serif text-2xl sm:text-3xl font-medium text-[#191C1B]">
                {currentExp.role}
              </h3>
              <p className="text-base text-[#4E6B56] font-medium mt-0.5">
                {currentExp.company}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1">
              <span className="code-mono text-xs px-3 py-1 rounded-md bg-[#FAF9F5] border border-[#E8E5DD] font-medium text-[#191C1B]">
                {currentExp.period}
              </span>
              <span className="text-xs text-[#828884]">
                {currentExp.type}
              </span>
            </div>
          </div>

          {/* Overview Statement */}
          <p className="text-sm sm:text-base text-[#3A403C] leading-relaxed my-6 font-normal">
            {currentExp.overview}
          </p>

          {/* Contributions Grid */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B]">
              Key Architectural Contributions
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {currentExp.contributions.map((contribution: ExperienceContribution, idx: number) => (
                <div
                  key={idx}
                  className="bg-[#FAF9F5] rounded-xl p-5 border border-[#E8E5DD] hover:border-[#C8D8CC] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="p-2.5 rounded-lg bg-white border border-[#E8E5DD] w-fit mb-3">
                      {getContributionIcon(idx)}
                    </div>

                    <h5 className="font-semibold text-base text-[#191C1B] mb-2 leading-snug">
                      {contribution.title}
                    </h5>

                    <p className="text-xs sm:text-sm text-[#505652] leading-relaxed mb-4">
                      {contribution.summary}
                    </p>
                  </div>

                  <div>
                    {/* Skills pills */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E8E5DD]">
                      {contribution.skills.map((skill: string) => (
                        <span
                          key={skill}
                          className="code-mono text-[11px] px-2 py-0.5 rounded bg-white text-[#4E6B56] border border-[#E8E5DD]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {contribution.safeScopeNotes && (
                      <p className="text-[11px] text-[#828884] italic mt-3 flex items-start gap-1">
                        <Check className="w-3 h-3 text-[#4E6B56] shrink-0 mt-0.5" />
                        <span>{contribution.safeScopeNotes}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Confidentiality Callout */}
          <div className="mt-8 p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E5DD] flex items-start gap-3 text-xs text-[#616763]">
            <ShieldCheck className="w-4 h-4 text-[#4E6B56] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#191C1B] font-medium">Compliance & Non-Disclosure Notice:</strong>{' '}
              {currentExp.confidentialityNote}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
