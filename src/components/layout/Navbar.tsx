import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { profileData } from '../../data/profileData';
import { ThemeToggle } from '../ui/ThemeToggle';

const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' }
];

interface NavbarProps {
  activeSection?: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection = '',
  isDark,
  onToggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F5]/90 dark:bg-[#121413]/90 backdrop-blur-md border-b border-[#E8E5DD] dark:border-[#2E3631] py-3 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
            aria-label="Arshiya Jaleel - Home"
          >
            <span className="editorial-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#191C1B] dark:text-[#F4F3ED] group-hover:text-[#4E6B56] dark:group-hover:text-[#6B8E75] transition-colors">
              {profileData.name}
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium code-mono bg-[#EEF4F0] dark:bg-[#1A261E] text-[#3B5342] dark:text-[#82A88D] border border-[#C8D8CC] dark:border-[#354D3D]">
              Software Engineer
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-[#616763] dark:text-[#9BA49E]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#4E6B56]/15 dark:bg-[#6B8E75]/20 text-[#4E6B56] dark:text-[#82A88D] font-semibold shadow-2xs'
                      : 'hover:text-[#191C1B] dark:hover:text-[#F4F3ED] hover:bg-[#F5F3EC] dark:hover:bg-[#1F2421]'
                  }`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4E6B56] dark:bg-[#6B8E75] animate-pulse" />
                  )}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Theme Toggle Button */}
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

            <a
              href={profileData.socials.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#191C1B] dark:text-[#F4F3ED] hover:text-[#4E6B56] dark:hover:text-[#6B8E75] bg-white dark:bg-[#1B1E1C] hover:bg-[#F5F3EC] dark:hover:bg-[#252A27] border border-[#E8E5DD] dark:border-[#2E3631] shadow-2xs transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#4E6B56] dark:text-[#6B8E75]" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-[#4E6B56] hover:bg-[#3B5342] dark:bg-[#6B8E75] dark:hover:bg-[#587961] shadow-xs transition-all cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu and theme toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#191C1B] dark:text-[#F4F3ED] hover:bg-[#F5F3EC] dark:hover:bg-[#1B1E1C] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF9F5] dark:bg-[#161816] border-b border-[#E8E5DD] dark:border-[#2E3631] px-4 pt-3 pb-6 space-y-3 animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#4E6B56]/15 dark:bg-[#6B8E75]/25 text-[#4E6B56] dark:text-[#82A88D] font-semibold'
                      : 'text-[#191C1B] dark:text-[#F4F3ED] hover:bg-[#EEF4F0] dark:hover:bg-[#1F2421]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#4E6B56] dark:bg-[#6B8E75]" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#E8E5DD] dark:border-[#2E3631] flex flex-col gap-2">
            <a
              href={profileData.socials.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2.5 rounded-lg text-sm font-medium text-[#191C1B] dark:text-[#F4F3ED] bg-white dark:bg-[#1B1E1C] border border-[#E8E5DD] dark:border-[#2E3631]"
            >
              View Resume (PDF)
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-lg text-sm font-medium text-white bg-[#4E6B56] hover:bg-[#3B5342] dark:bg-[#6B8E75]"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
