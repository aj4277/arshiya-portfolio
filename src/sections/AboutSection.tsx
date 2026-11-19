import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { profileData } from '../data/profileData';
import { Check, Award, GraduationCap, BookOpen, Compass } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-5 h-5 text-[#4E6B56]" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-[#4E6B56]" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-[#4E6B56]" />;
      default: return <Compass className="w-5 h-5 text-[#4E6B56]" />;
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 border-t border-[#E8E5DD] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="01"
          badge="Background & Philosophy"
          title="Curious problem solver, grounded in engineering and data."
          subtitle="Combining strong computer science fundamentals with hands-on practice in Generative AI, agentic systems, and backend development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative Column (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#3A403C] leading-relaxed">
            {profileData.aboutText.map((paragraph: string, index: number) => (
              <p key={index} className="font-normal">
                {paragraph}
              </p>
            ))}

            {/* Core Working Style Grid */}
            <div className="pt-6">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] mb-4">
                Core Strengths & Working Principles
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profileData.strengths.map((item: { title: string; description: string }, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-[#E8E5DD] shadow-2xs hover:border-[#C8D8CC] transition-all"
                  >
                    <div className="flex items-center gap-2 mb-1.5 text-[#4E6B56]">
                      <Check className="w-4 h-4 shrink-0 font-bold" />
                      <h5 className="font-semibold text-sm text-[#191C1B]">{item.title}</h5>
                    </div>
                    <p className="text-xs text-[#616763] leading-relaxed">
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
            <div className="bg-white rounded-xl p-6 border border-[#E8E5DD] shadow-xs">
              <h4 className="editorial-serif text-xl font-medium text-[#191C1B] mb-4">
                Quick Profile
              </h4>
              <dl className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1]">
                  <dt className="text-[#616763]">Role</dt>
                  <dd className="font-medium text-[#191C1B]">Software Engineer</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1]">
                  <dt className="text-[#616763]">Practice</dt>
                  <dd className="font-medium text-[#191C1B]">AI & Data</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1]">
                  <dt className="text-[#616763]">Employer</dt>
                  <dd className="font-medium text-[#191C1B]">Prodapt</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F0ECE1]">
                  <dt className="text-[#616763]">Degree</dt>
                  <dd className="font-medium text-[#191C1B]">B.Tech CSE (IoT)</dd>
                </div>
                <div className="flex justify-between py-1.5">
                  <dt className="text-[#616763]">Location</dt>
                  <dd className="font-medium text-[#191C1B]">Chennai, India</dd>
                </div>
              </dl>
            </div>

            {/* Beyond the Code */}
            <div className="bg-[#FAF9F5] rounded-xl p-6 border border-[#E8E5DD]">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] mb-4">
                Beyond The Code
              </h4>
              <div className="space-y-4">
                {profileData.beyondTheCode.map((item: { title: string; description: string; icon: string }, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-white border border-[#E8E5DD] shrink-0 mt-0.5">
                      {getIcon(item.icon)}
                    </div>
                    <div>
                      <h5 className="font-semibold text-sm text-[#191C1B]">{item.title}</h5>
                      <p className="text-xs text-[#616763] leading-relaxed mt-0.5">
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
