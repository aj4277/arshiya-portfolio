import React from 'react';
import { ArrowUp, Mail, ShieldCheck } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '../ui/Icons';
import { profileData } from '../../data/profileData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF9F5] border-t border-[#E8E5DD] pt-16 pb-12 text-[#616763] text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#E8E5DD]">
          {/* Col 1 & 2: Name & Philosophy */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="editorial-serif text-2xl font-medium text-[#191C1B]">
              {profileData.name}
            </h3>
            <p className="text-sm text-[#616763] max-w-md leading-relaxed">
              {profileData.headline}
            </p>
            <p className="text-xs text-[#828884] max-w-md">
              Focusing on multi-agent architectures, privacy-aware GenAI systems, and robust data engineering.
            </p>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-[#191C1B] transition-colors">About</a></li>
              <li><a href="#journey" className="hover:text-[#191C1B] transition-colors">Journey & Education</a></li>
              <li><a href="#experience" className="hover:text-[#191C1B] transition-colors">Experience (Prodapt)</a></li>
              <li><a href="#projects" className="hover:text-[#191C1B] transition-colors">Featured Projects</a></li>
              <li><a href="#skills" className="hover:text-[#191C1B] transition-colors">Technical Skills</a></li>
              <li><a href="#certifications" className="hover:text-[#191C1B] transition-colors">Certifications</a></li>
              <li><a href="#contact" className="hover:text-[#191C1B] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#191C1B] mb-3">
              Connect
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href={`mailto:${profileData.socials.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#191C1B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#4E6B56]" />
                  <span>{profileData.socials.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#191C1B] transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-[#4E6B56]" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#191C1B] transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5 text-[#4E6B56]" />
                  <span>GitHub Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Confidentiality notice */}
        <div className="py-6 flex items-start gap-2.5 text-xs text-[#828884] border-b border-[#E8E5DD]">
          <ShieldCheck className="w-4 h-4 text-[#4E6B56] shrink-0 mt-0.5" />
          <span>
            <strong>Confidentiality Notice:</strong> Enterprise project descriptions are published using generic architectural representations in adherence to non-disclosure and privacy standards. Internal project names, proprietary prompts, database schemas, and client datasets are omitted.
          </span>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#828884]">
          <p>© {new Date().getFullYear()} Arshiya Jaleel. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <span className="code-mono">Built with React, TypeScript & Tailwind CSS</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#191C1B] hover:text-[#4E6B56] p-1.5 rounded hover:bg-[#F5F3EC] transition-colors cursor-pointer"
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
