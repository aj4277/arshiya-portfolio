import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CopyEmailButton } from '../components/ui/CopyEmailButton';
import { profileData } from '../data/profileData';
import { LinkedInIcon, GitHubIcon } from '../components/ui/Icons';
import { Mail, FileText, MapPin, ArrowUpRight, MessageSquare } from 'lucide-react';

interface ContactSectionProps {
  isActive?: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ isActive = false }) => {
  return (
    <section
      id="contact"
      className={`py-20 md:py-28 border-t border-[#E8E5DD] dark:border-[#2E3631] bg-[#FAF9F5] dark:bg-[#121413] section-highlight transition-all duration-500 ${
        isActive ? 'is-active border-t-2 border-[#4E6B56] dark:border-[#6B8E75]' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="07"
          badge="Get in Touch"
          title="Let's build something intelligent together."
          subtitle="Whether discussing agentic workflows, data pipelines, collaboration opportunities, or engineering roles, I would love to connect."
          isActive={isActive}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Action Card (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#1B1E1C] rounded-2xl border border-[#E8E5DD] dark:border-[#2E3631] p-7 sm:p-10 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#4E6B56] dark:text-[#82A88D] mb-3">
                <MessageSquare className="w-5 h-5" />
                <span className="text-xs uppercase tracking-wider font-semibold">Direct Communication</span>
              </div>

              <h3 className="editorial-serif text-2xl sm:text-3xl font-medium text-[#191C1B] dark:text-[#F4F3ED] mb-3">
                Open to conversations on AI & data engineering.
              </h3>

              <p className="text-sm sm:text-base text-[#616763] dark:text-[#9BA49E] leading-relaxed mb-8 font-normal">
                I'm actively interested in agentic architectures, RAG systems, and data pipelines. Reach out via email or connect with me on LinkedIn.
              </p>

              {/* Email Box */}
              <div className="p-5 rounded-xl bg-[#FAF9F5] dark:bg-[#161917] border border-[#E8E5DD] dark:border-[#2E3631] mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#828884] dark:text-[#737D76] block mb-0.5">Primary Email</span>
                  <a
                    href={`mailto:${profileData.socials.email}`}
                    className="font-medium text-base sm:text-lg text-[#191C1B] dark:text-[#F4F3ED] hover:text-[#4E6B56] dark:hover:text-[#82A88D] transition-colors"
                  >
                    {profileData.socials.email}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <CopyEmailButton email={profileData.socials.email} variant="primary" />
                </div>
              </div>
            </div>

            {/* Quick links row */}
            <div className="pt-6 border-t border-[#E8E5DD] dark:border-[#2E3631] flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] hover:bg-[#EEF4F0] dark:hover:bg-[#1F2421] border border-[#E8E5DD] dark:border-[#2E3631] text-[#191C1B] dark:text-[#F4F3ED] hover:text-[#4E6B56] dark:hover:text-[#82A88D] transition-all font-medium cursor-pointer"
              >
                <LinkedInIcon className="w-4 h-4 text-[#4E6B56] dark:text-[#82A88D]" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#828884] dark:text-[#737D76]" />
              </a>

              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] hover:bg-[#EEF4F0] dark:hover:bg-[#1F2421] border border-[#E8E5DD] dark:border-[#2E3631] text-[#191C1B] dark:text-[#F4F3ED] hover:text-[#4E6B56] dark:hover:text-[#82A88D] transition-all font-medium cursor-pointer"
              >
                <GitHubIcon className="w-4 h-4 text-[#4E6B56] dark:text-[#82A88D]" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#828884] dark:text-[#737D76]" />
              </a>

              <a
                href={profileData.socials.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] hover:bg-[#EEF4F0] dark:hover:bg-[#1F2421] border border-[#E8E5DD] dark:border-[#2E3631] text-[#191C1B] dark:text-[#F4F3ED] hover:text-[#4E6B56] dark:hover:text-[#82A88D] transition-all font-medium cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#4E6B56] dark:text-[#82A88D]" />
                <span>Resume (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#828884] dark:text-[#737D76]" />
              </a>
            </div>
          </div>

          {/* Quick Context & Location Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="bg-white dark:bg-[#1B1E1C] rounded-2xl border border-[#E8E5DD] dark:border-[#2E3631] p-7 shadow-xs">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] dark:text-[#F4F3ED] mb-4">
                Location & Availability
              </h4>
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] border border-[#E8E5DD] dark:border-[#2E3631] shrink-0">
                    <MapPin className="w-4 h-4 text-[#4E6B56] dark:text-[#82A88D]" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#191C1B] dark:text-[#F4F3ED] block">Current Base</span>
                    <span className="text-[#616763] dark:text-[#9BA49E]">{profileData.socials.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FAF9F5] dark:bg-[#161917] border border-[#E8E5DD] dark:border-[#2E3631] shrink-0">
                    <Mail className="w-4 h-4 text-[#4E6B56] dark:text-[#82A88D]" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#191C1B] dark:text-[#F4F3ED] block">Response Time</span>
                    <span className="text-[#616763] dark:text-[#9BA49E]">Typically responds within 24 hours</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF9F5] dark:bg-[#161917] rounded-2xl border border-[#E8E5DD] dark:border-[#2E3631] p-7">
              <h4 className="editorial-serif text-lg font-medium text-[#191C1B] dark:text-[#F4F3ED] mb-2">
                Collaboration Interests
              </h4>
              <ul className="text-xs sm:text-sm text-[#616763] dark:text-[#9BA49E] space-y-2">
                <li>• Multi-agent system orchestration (LangGraph, CrewAI)</li>
                <li>• Generative AI & privacy-preserving workflows</li>
                <li>• Relational & distributed data engineering pipelines</li>
                <li>• Open-source contributions & technical writing</li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
