import React, { useState } from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { journeyData } from '../data/journeyData';
import type { JourneyMilestone } from '../types/portfolio';
import { Briefcase, GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';

export const JourneySection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'education' | 'career'>('all');

  const filteredMilestones = journeyData.filter((item: JourneyMilestone) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section id="journey" className="py-20 md:py-28 border-t border-[#E8E5DD] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            number="02"
            badge="Timeline"
            title="A structured journey from school to software engineer."
            subtitle="From schooling in Saudi Arabia to distinction in computer science and engineering at SRM IST, followed by enterprise AI and data engineering at Prodapt."
          />

          {/* Filter Tabs */}
          <div className="inline-flex p-1 rounded-lg bg-white border border-[#E8E5DD] self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#4E6B56] text-white shadow-2xs'
                  : 'text-[#616763] hover:text-[#191C1B]'
              }`}
            >
              All Milestones
            </button>
            <button
              type="button"
              onClick={() => setFilter('career')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                filter === 'career'
                  ? 'bg-[#4E6B56] text-white shadow-2xs'
                  : 'text-[#616763] hover:text-[#191C1B]'
              }`}
            >
              Professional
            </button>
            <button
              type="button"
              onClick={() => setFilter('education')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                filter === 'education'
                  ? 'bg-[#4E6B56] text-white shadow-2xs'
                  : 'text-[#616763] hover:text-[#191C1B]'
              }`}
            >
              Education
            </button>
          </div>
        </div>

        {/* Timeline List */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#E8E5DD] space-y-10">
          {filteredMilestones.map((milestone: JourneyMilestone) => {
            const isCareer = milestone.category === 'career';

            return (
              <div key={milestone.id} className="relative group">
                
                {/* Timeline node icon */}
                <div className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-8 h-8 rounded-full border-2 bg-white flex items-center justify-center shadow-xs transition-colors ${
                  isCareer
                    ? 'border-[#4E6B56] text-[#4E6B56] group-hover:bg-[#EEF4F0]'
                    : 'border-[#C2843A] text-[#C2843A] group-hover:bg-[#FEF7EE]'
                }`}>
                  {isCareer ? (
                    <Briefcase className="w-3.5 h-3.5" />
                  ) : (
                    <GraduationCap className="w-4 h-4" />
                  )}
                </div>

                {/* Card Container */}
                <div className="bg-white rounded-xl p-6 border border-[#E8E5DD] shadow-2xs hover:border-[#C8D8CC] transition-all">
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="code-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-[#FAF9F5] border border-[#E8E5DD] text-[#4E6B56]">
                      {milestone.period}
                    </span>

                    {milestone.badge && (
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#EEF4F0] text-[#3B5342] border border-[#C8D8CC]">
                        {milestone.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="editorial-serif text-xl sm:text-2xl font-medium text-[#191C1B] mt-1 mb-1">
                    {milestone.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#616763] mb-3">
                    <span className="font-medium text-[#191C1B]">{milestone.institution}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#828884]" />
                      {milestone.location}
                    </span>
                  </div>

                  <p className="text-sm text-[#3A403C] leading-relaxed mb-4">
                    {milestone.description}
                  </p>

                  {milestone.highlights && milestone.highlights.length > 0 && (
                    <div className="pt-3 border-t border-[#F0ECE1] space-y-1.5">
                      {milestone.highlights.map((highlight: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#616763]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6B56] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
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
