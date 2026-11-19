import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { skillsData } from '../data/skillsData';
import type { SkillCategory, SkillItem } from '../types/portfolio';
import { Code, Bot, Brain, Database, Server, Layout, CheckCircle } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-5 h-5 text-[#4E6B56]" />;
      case 'Bot': return <Bot className="w-5 h-5 text-[#4E6B56]" />;
      case 'Brain': return <Brain className="w-5 h-5 text-[#4E6B56]" />;
      case 'Database': return <Database className="w-5 h-5 text-[#4E6B56]" />;
      case 'Server': return <Server className="w-5 h-5 text-[#4E6B56]" />;
      case 'Layout': return <Layout className="w-5 h-5 text-[#4E6B56]" />;
      default: return <Code className="w-5 h-5 text-[#4E6B56]" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 border-t border-[#E8E5DD] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="05"
          badge="Technical Skills"
          title="Practical skills built on engineering practice."
          subtitle="Grouped by functional domain and verified through hands-on project implementations and enterprise workflows — free of arbitrary percentage bars."
        />

        {/* Legend / Honesty Banner */}
        <div className="flex flex-wrap items-center gap-4 p-3.5 mb-8 rounded-xl bg-white border border-[#E8E5DD] text-xs text-[#616763] shadow-2xs">
          <div className="flex items-center gap-1.5 font-medium text-[#191C1B]">
            <CheckCircle className="w-4 h-4 text-[#4E6B56]" />
            <span>Honest Skill Categorization:</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#4E6B56]" />
            <span>Core (Production & Capstone use)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C2843A]" />
            <span>Specialized (Agentic, Vector & Guardrails)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#828884]" />
            <span>Exploring & Expanding</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category: SkillCategory) => (
            <div
              key={category.title}
              className="bg-white rounded-xl p-6 border border-[#E8E5DD] shadow-2xs hover:border-[#C8D8CC] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-[#FAF9F5] border border-[#E8E5DD]">
                    {getCategoryIcon(category.iconName)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-base text-[#191C1B]">
                      {category.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-[#616763] leading-relaxed mb-5">
                  {category.description}
                </p>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#F0ECE1]">
                {category.skills.map((skill: SkillItem) => {
                  let badgeColor = 'bg-[#FAF9F5] text-[#191C1B] border-[#E8E5DD]';
                  if (skill.tag === 'specialized') {
                    badgeColor = 'bg-[#EEF4F0] text-[#3B5342] border-[#C8D8CC] font-medium';
                  } else if (skill.tag === 'exploring') {
                    badgeColor = 'bg-[#FAF9F5] text-[#828884] border-[#E8E5DD] border-dashed';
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
