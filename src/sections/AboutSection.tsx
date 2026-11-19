import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { profileData } from '../data/profileData';
import { Check, Award, GraduationCap, BookOpen, Compass } from 'lucide-react';

interface AboutSectionProps {
  isActive?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ isActive = false }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
      default: return <Compass className="w-5 h-5 text-[#4E6B56] dark:text-[#6B8E75]" />;
    }
  };

  return (
    <section
      id="about"
      className={`py-20 md:py-28 border-t border-[#E8E5DD] dark:border-[#2E3631] bg-[#FAF9F5] dark:bg-[#121413] section-highlight transition-all duration-500 ${
        isActive ? 'is-active border-t-2 border-[#4E6B56] dark:border-[#6B8E75]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="01"
          badge="Background & Philosophy"
          title="Curious problem solver, grounded in engineering and data."
          subtitle="Combining strong computer science fundamentals with hands-on practice in Generative AI, agentic systems, and backend development."
          isActive={isActive}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative Column (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#3A403C] dark:text-[#D5DAD6] leading-relaxed">
            {profileData.aboutText.map((paragraph: string, index: number) => (
              <p key={index} className="font-normal">
                {paragraph}
              </p>
            ))}

            {/* Core Working Style Grid */}
            <div className="pt-6">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] dark:text-[#F4F3ED] mb-4">
                Core Strengths & Working Principles
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profileData.strengths.map((item: { title: string; description: string }, idx: number) => (
                  <div
                    key={idx}
                    className="card-pop-subtle p-4 rounded-xl bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631] shadow-2xs"
                  >
                    <div className="flex items-center gap-2 mb-1.5 text-[#4E6B56] dark:text-[#82A88D]">
                      <Check className="w-4 h-4 shrink-0 font-bold" />
                      <h5 className="font-semibold text-sm text-[#191C1B] dark:text-[#F4F3ED]">{item.title}</h5>
                    </div>
                    <p className="text-xs text-[#616763] dark:text-[#9BA49E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Beyond the Code & At a Glance Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Profile Card */}
            <div className="card-pop-subtle bg-white dark:bg-[#1B1E1C] rounded-xl p-6 border border-[#E8E5DD] dark:border-[#2E3631] shadow-xs">
              <h4 className="editorial-serif text-xl font-medium text-[#191C1B] dark:text-[#F4F3ED] mb-4">
                Quick Profile
              </h4>
              <dl className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1] dark:border-[#2E3631]">
                  <dt className="text-[#616763] dark:text-[#9BA49E]">Role</dt>
                  <dd className="font-medium text-[#191C1B] dark:text-[#F4F3ED]">Software Engineer</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1] dark:border-[#2E3631]">
                  <dt className="text-[#616763] dark:text-[#9BA49E]">Practice</dt>
                  <dd className="font-medium text-[#191C1B] dark:text-[#F4F3ED]">AI & Data</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1] dark:border-[#2E3631]">
                  <dt className="text-[#616763] dark:text-[#9BA49E]">Employer</dt>
                  <dd className="font-medium text-[#191C1B] dark:text-[#F4F3ED]">Prodapt</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1] dark:border-[#2E3631]">
                  <dt className="text-[#616763] dark:text-[#9BA49E]">Degree</dt>
                  <dd className="font-medium text-[#191C1B] dark:text-[#F4F3ED]">B.Tech CSE (IoT)</dd>
                </div>
                <div className="flex justify-between py-1.5">
                  <dt className="text-[#616763] dark:text-[#9BA49E]">Location</dt>
                  <dd className="font-medium text-[#191C1B] dark:text-[#F4F3ED]">Chennai, India</dd>
                </div>
              </dl>
            </div>

            {/* Beyond the Code */}
            <div className="bg-[#FAF9F5] dark:bg-[#181C1A] rounded-xl p-6 border border-[#E8E5DD] dark:border-[#2E3631]">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] dark:text-[#F4F3ED] mb-4">
                Beyond The Code
              </h4>
              <div className="space-y-4">
                {profileData.beyondTheCode.map((item: { title: string; description: string; icon: string }, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631] shrink-0 mt-0.5">
                      {getIcon(item.icon)}
                    </div>
                    <div>
                      <h5 className="font-semibold text-sm text-[#191C1B] dark:text-[#F4F3ED]">{item.title}</h5>
                      <p className="text-xs text-[#616763] dark:text-[#9BA49E] leading-relaxed mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
