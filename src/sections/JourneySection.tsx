import React, { useState } from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { journeyData } from '../data/journeyData';
import type { JourneyMilestone } from '../types/portfolio';
import { Briefcase, GraduationCap, MapPin, CheckCircle2, Sparkles } from 'lucide-react';

interface JourneySectionProps {
  isActive?: boolean;
}

export const JourneySection: React.FC<JourneySectionProps> = ({ isActive = false }) => {
  const [filter, setFilter] = useState<'all' | 'education' | 'career'>('all');

  const filteredMilestones = journeyData.filter((item: JourneyMilestone) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section
      id="journey"
      className={`py-20 md:py-28 border-t border-[#E8E5DD] dark:border-[#2E3631] bg-[#FAF9F5] dark:bg-[#121413] section-highlight transition-all duration-500 ${
        isActive ? 'is-active border-t-2 border-[#4E6B56] dark:border-[#6B8E75]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            number="02"
            badge="Timeline"
            title="A structured journey from school to software engineer."
            subtitle="From schooling in Saudi Arabia and computer science studies at SRM IST to foundational technical training and full-time software engineering at Prodapt."
            isActive={isActive}
          />

          {/* Filter Tabs */}
          <div className="inline-flex p-1 rounded-lg bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631] self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#4E6B56] text-white dark:bg-[#6B8E75] dark:text-[#121413] shadow-2xs'
                  : 'text-[#616763] dark:text-[#9BA49E] hover:text-[#191C1B] dark:hover:text-[#F4F3ED]'
              }`}
            >
              All Milestones
            </button>
            <button
              type="button"
              onClick={() => setFilter('career')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                filter === 'career'
                  ? 'bg-[#4E6B56] text-white dark:bg-[#6B8E75] dark:text-[#121413] shadow-2xs'
                  : 'text-[#616763] dark:text-[#9BA49E] hover:text-[#191C1B] dark:hover:text-[#F4F3ED]'
              }`}
            >
              Professional
            </button>
            <button
              type="button"
              onClick={() => setFilter('education')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                filter === 'education'
                  ? 'bg-[#4E6B56] text-white dark:bg-[#6B8E75] dark:text-[#121413] shadow-2xs'
                  : 'text-[#616763] dark:text-[#9BA49E] hover:text-[#191C1B] dark:hover:text-[#F4F3ED]'
              }`}
            >
              Education
            </button>
          </div>
        </div>

        {/* Timeline List */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#E8E5DD] dark:border-[#2E3631] space-y-10">
          {filteredMilestones.map((milestone: JourneyMilestone) => {
            const isCareer = milestone.category === 'career';

            return (
              <div key={milestone.id} className="relative group">
                
                {/* Timeline node icon */}
                <div className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-8 h-8 rounded-full border-2 bg-white dark:bg-[#1B1E1C] flex items-center justify-center shadow-xs transition-colors ${
                  isCareer
                    ? 'border-[#4E6B56] text-[#4E6B56] dark:border-[#6B8E75] dark:text-[#82A88D] group-hover:bg-[#EEF4F0] dark:group-hover:bg-[#1A261E]'
                    : 'border-[#C2843A] text-[#C2843A] dark:border-[#E09F50] dark:text-[#E09F50] group-hover:bg-[#FEF7EE] dark:group-hover:bg-[#2A2118]'
                }`}>
                  {isCareer ? (
                    <Briefcase className="w-3.5 h-3.5" />
                  ) : (
                    <GraduationCap className="w-4 h-4" />
                  )}
                </div>

                {/* Card Container */}
                <div className="card-pop-subtle bg-white dark:bg-[#1B1E1C] rounded-xl p-6 border border-[#E8E5DD] dark:border-[#2E3631] shadow-2xs">
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="code-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-[#FAF9F5] dark:bg-[#222724] border border-[#E8E5DD] dark:border-[#2E3631] text-[#4E6B56] dark:text-[#82A88D]">
                      {milestone.period}
                    </span>

                    {milestone.badge && (
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#EEF4F0] dark:bg-[#1A261E] text-[#3B5342] dark:text-[#82A88D] border border-[#C8D8CC] dark:border-[#354D3D]">
                        {milestone.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="editorial-serif text-xl sm:text-2xl font-medium text-[#191C1B] dark:text-[#F4F3ED] mt-1 mb-1">
                    {milestone.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#616763] dark:text-[#9BA49E] mb-3">
                    <span className="font-medium text-[#191C1B] dark:text-[#F4F3ED]">{milestone.institution}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#828884]" />
                      {milestone.location}
                    </span>
                  </div>

                  <p className="text-sm text-[#3A403C] dark:text-[#D5DAD6] leading-relaxed mb-4">
                    {milestone.description}
                  </p>

                  {milestone.highlights && milestone.highlights.length > 0 && (
                    <div className="pt-3 border-t border-[#F0ECE1] dark:border-[#2E3631] space-y-1.5">
                      {milestone.highlights.map((highlight: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#616763] dark:text-[#9BA49E]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6B56] dark:text-[#82A88D] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Visually Nested Professional Development Subsection */}
                  {milestone.nestedDevelopment && (
                    <div className="mt-5 p-4 sm:p-5 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] border border-[#C8D8CC] dark:border-[#354D3D]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#4E6B56] dark:text-[#82A88D] shrink-0" />
                          <h4 className="font-semibold text-sm text-[#191C1B] dark:text-[#F4F3ED]">
                            {milestone.nestedDevelopment.title}
                          </h4>
                        </div>
                        <span className="code-mono text-[11px] font-medium px-2 py-0.5 rounded bg-white dark:bg-[#1B1E1C] text-[#4E6B56] dark:text-[#82A88D] border border-[#E8E5DD] dark:border-[#2E3631]">
                          {milestone.nestedDevelopment.period}
                        </span>
                      </div>

                      <p className="text-xs text-[#616763] dark:text-[#9BA49E] leading-relaxed mb-3">
                        {milestone.nestedDevelopment.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {milestone.nestedDevelopment.topics.map((topic: string) => (
                          <span
                            key={topic}
                            className="code-mono text-[11px] px-2 py-0.5 rounded bg-white dark:bg-[#1B1E1C] text-[#3B5342] dark:text-[#82A88D] border border-[#E8E5DD] dark:border-[#2E3631]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
