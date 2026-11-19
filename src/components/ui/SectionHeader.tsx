import React from 'react';

interface SectionHeaderProps {
  number?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  isActive?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  badge,
  title,
  subtitle,
  centered = false,
  isActive = false
}) => {
  return (
    <div className={`mb-12 md:mb-16 transition-all duration-300 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}`}>
      <div className={`flex items-center gap-2 mb-3.5 ${centered ? 'justify-center' : ''}`}>
        {number && (
          <span
            className={`code-mono text-xs font-semibold tracking-wider px-2.5 py-1 rounded-md transition-all duration-300 flex items-center gap-1.5 ${
              isActive
                ? 'bg-[#4E6B56] text-white shadow-xs ring-2 ring-[#4E6B56]/30 dark:bg-[#6B8E75] dark:text-[#121413] dark:ring-[#6B8E75]/40 scale-105'
                : 'text-[#4E6B56] bg-[#4E6B56]/10 dark:text-[#82A88D] dark:bg-[#6B8E75]/15'
            }`}
          >
            {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-[#121413] animate-pulse" />}
            {number}
          </span>
        )}
        {badge && (
          <span className={`text-xs uppercase tracking-widest font-semibold transition-colors duration-300 ${
            isActive ? 'text-[#4E6B56] dark:text-[#82A88D]' : 'text-[#616763] dark:text-[#9BA49E]'
          }`}>
            {badge}
          </span>
        )}
      </div>

      <h2 className="editorial-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-[#191C1B] dark:text-[#F4F3ED] leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[#616763] dark:text-[#9BA49E] leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};
