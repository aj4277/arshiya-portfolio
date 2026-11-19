import React from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { certificationsData, awardsData } from '../data/certificationsData';
import type { CertificationItem, AwardItem } from '../types/portfolio';
import { Award, ExternalLink, CheckCircle2, Trophy } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-20 md:py-28 border-t border-[#E8E5DD] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          number="06"
          badge="Credentials & Recognition"
          title="Industry certifications and recognized achievements."
          subtitle="A verifiable portfolio of certifications across Generative AI, agentic systems, data analysis, and cloud architecture, accompanied by academic and professional honors."
        />

        {/* Certifications Grid */}
        <div className="mb-16">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] mb-6 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#4E6B56]" />
            <span>Verified Industry Certifications ({certificationsData.length})</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificationsData.map((cert: CertificationItem) => (
              <a
                key={cert.id}
                href={cert.credentialUrl || 'https://www.linkedin.com/in/arshiya-jaleel-0b2570251/'}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl p-5 border border-[#E8E5DD] shadow-2xs hover:border-[#4E6B56] hover:shadow-xs transition-all flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EEF4F0] text-[#3B5342] border border-[#C8D8CC]">
                      {cert.badgeLabel || cert.category.toUpperCase()}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#B8B3A4] group-hover:text-[#4E6B56] transition-colors" />
                  </div>

                  <h4 className="font-semibold text-base text-[#191C1B] group-hover:text-[#4E6B56] transition-colors leading-snug mt-2 mb-1">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-[#4E6B56] font-medium">
                    {cert.issuer}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-[#F0ECE1] flex items-center justify-between text-xs text-[#828884]">
                  <span>Issued: {cert.issueDate}</span>
                  <span className="text-[#4E6B56] font-medium text-[11px] group-hover:underline">Verify on LinkedIn</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Honors & Awards Section */}
        <div>
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] mb-6 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#C2843A]" />
            <span>Honors & Key Recognitions</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {awardsData.map((award: AwardItem) => (
              <div
                key={award.id}
                className="bg-white rounded-xl p-6 border border-[#E8E5DD] shadow-2xs hover:border-[#C8D8CC] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#FEF7EE] text-[#B86B1E] border border-[#F6E0C2]">
                      {award.badge || 'Recognition'}
                    </span>
                    <span className="code-mono text-xs text-[#828884] font-medium">
                      {award.year}
                    </span>
                  </div>

                  <h4 className="editorial-serif text-xl font-medium text-[#191C1B] mb-1">
                    {award.title}
                  </h4>

                  <p className="text-xs font-medium text-[#4E6B56] mb-3">
                    {award.organization}
                  </p>

                  <p className="text-xs sm:text-sm text-[#505652] leading-relaxed">
                    {award.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F0ECE1] flex items-center gap-1.5 text-xs text-[#4E6B56]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Verified milestone</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
