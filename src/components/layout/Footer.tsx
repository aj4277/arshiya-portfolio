import React from 'react';
import { ArrowUp, Mail, ShieldCheck } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '../ui/Icons';
import { profileData } from '../../data/profileData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF9F5] dark:bg-[#121413] border-t border-[#E8E5DD] dark:border-[#2E3631] pt-16 pb-12 text-[#616763] dark:text-[#9BA49E] text-sm transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#E8E5DD] dark:border-[#2E3631]">
          {/* Col 1 & 2: Name & Philosophy */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="editorial-serif text-2xl font-medium text-[#191C1B] dark:text-[#F4F3ED]">
              {profileData.name}
            </h3>
            <p className="text-sm text-[#616763] dark:text-[#9BA49E] max-w-md leading-relaxed">
              {profileData.headline}
            </p>
            <p className="text-xs text-[#828884] dark:text-[#737D76] max-w-md">
              Focusing on multi-agent architectures, privacy-aware GenAI systems, and robust data engineering.
            </p>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] dark:text-[#F4F3ED] mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors">About</a></li>
              <li><a href="#journey" className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors">Journey & Education</a></li>
              <li><a href="#experience" className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors">Experience (Prodapt)</a></li>
              <li><a href="#projects" className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors">Featured Projects</a></li>
              <li><a href="#skills" className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors">Technical Skills</a></li>
              <li><a href="#certifications" className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors">Certifications</a></li>
              <li><a href="#contact" className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] dark:text-[#F4F3ED] mb-3">
              Connect
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href={`mailto:${profileData.socials.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#4E6B56] dark:text-[#6B8E75]" />
                  <span>{profileData.socials.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-[#4E6B56] dark:text-[#6B8E75]" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#191C1B] dark:hover:text-[#F4F3ED] transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5 text-[#4E6B56] dark:text-[#6B8E75]" />
                  <span>GitHub Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Confidentiality notice */}
        <div className="py-6 flex items-start gap-2.5 text-xs text-[#828884] dark:text-[#737D76] border-b border-[#E8E5DD] dark:border-[#2E3631]">
          <ShieldCheck className="w-4 h-4 text-[#4E6B56] dark:text-[#6B8E75] shrink-0 mt-0.5" />
          <span>
            <strong>Confidentiality Notice:</strong> Enterprise project descriptions are published using generic architectural representations in adherence to non-disclosure and privacy standards. Internal project names, proprietary prompts, database schemas, and client datasets are omitted.
          </span>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#828884] dark:text-[#737D76]">
          <p>© {new Date().getFullYear()} Arshiya Jaleel. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <span className="code-mono">Built with React, TypeScript & Tailwind CSS</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#191C1B] dark:text-[#F4F3ED] hover:text-[#4E6B56] dark:hover:text-[#6B8E75] p-1.5 rounded hover:bg-[#F5F3EC] dark:hover:bg-[#1B1E1C] transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
