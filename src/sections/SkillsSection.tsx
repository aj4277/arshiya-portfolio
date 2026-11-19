import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { skillsData } from '../data/skillsData';
import type { SkillCategory, SkillItem } from '../types/portfolio';
import { Code, Bot, Brain, Database, Server, Layout, CheckCircle } from 'lucide-react';

interface SkillsSectionProps {
  isActive?: boolean;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ isActive = false }) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'Bot': return <Bot className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'Brain': return <Brain className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'Database': return <Database className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'Server': return <Server className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'Layout': return <Layout className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      default: return <Code className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
    }
  };

  return (
    <section
      id="skills"
      className={`py-20 md:py-28 border-t border-[#E8E5DD] dark:border-[#2E3631] bg-[#FAF9F5] dark:bg-[#121413] section-highlight transition-all duration-500 ${
        isActive ? 'is-active border-t-2 border-[#4E6B56] dark:border-[#6B8E75]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="05"
          badge="Technical Skills"
          title="Practical skills built on engineering practice."
          subtitle="Grouped by functional domain and verified through hands-on project implementations and enterprise workflows — free of arbitrary percentage bars."
          isActive={isActive}
        />

        {/* Legend / Honesty Banner */}
        <div className="flex flex-wrap items-center gap-4 p-3.5 mb-8 rounded-xl bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631] text-xs text-[#616763] dark:text-[#9BA49E] shadow-2xs">
          <div className="flex items-center gap-1.5 font-medium text-[#191C1B] dark:text-[#F4F3ED]">
            <CheckCircle className="w-4 h-4 text-[#4E6B56] dark:text-[#6B8E75]" />
            <span>Honest Skill Categorization:</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#4E6B56] dark:bg-[#6B8E75]" />
            <span>Core (Production & Capstone use)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C2843A] dark:bg-[#E09F50]" />
            <span>Specialized (Agentic, Vector & Guardrails)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#828884] dark:text-[#737D76]" />
            <span>Exploring & Expanding</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category: SkillCategory) => (
            <div
              key={category.title}
              className="card-pop-subtle bg-white dark:bg-[#1B1E1C] rounded-xl p-6 border border-[#E8E5DD] dark:border-[#2E3631] shadow-2xs flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] border border-[#E8E5DD] dark:border-[#2E3631]">
                    {getCategoryIcon(category.iconName)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-base text-[#191C1B] dark:text-[#F4F3ED]">
                      {category.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-[#616763] dark:text-[#9BA49E] leading-relaxed mb-5">
                  {category.description}
                </p>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#F0ECE1] dark:border-[#2E3631]">
                {category.skills.map((skill: SkillItem) => {
                  let badgeColor = 'bg-[#FAF9F5] dark:bg-[#161917] text-[#191C1B] dark:text-[#F4F3ED] border-[#E8E5DD] dark:border-[#2E3631]';
                  if (skill.tag === 'specialized') {
                    badgeColor = 'bg-[#EEF4F0] dark:bg-[#1A261E] text-[#3B5342] dark:text-[#82A88D] border-[#C8D8CC] dark:border-[#354D3D] font-medium';
                  } else if (skill.tag === 'exploring') {
                    badgeColor = 'bg-[#FAF9F5] dark:bg-[#161917] text-[#828884] dark:text-[#737D76] border-[#E8E5DD] dark:border-[#2E3631] border-dashed';
                  }

                  return (
                    <span
                      key={skill.name}
                      className={`code-mono text-xs px-2.5 py-1 rounded-md border transition-all ${badgeColor}`}
                    >
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
