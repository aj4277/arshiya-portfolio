import React from 'react';

interface SectionHeaderProps {
  number?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  badge,
  title,
  subtitle,
  centered = false
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}`}>
      <div className={`flex items-center gap-2 mb-3 ${centered ? 'justify-center' : ''}`}>
        {number && (
          <span className="code-mono text-xs font-semibold tracking-wider text-[#4E6B56] bg-[#4E6B56]/10 px-2 py-0.5 rounded">
            {number}
          </span>
        )}
        {badge && (
          <span className="text-xs uppercase tracking-widest text-[#616763] font-medium">
            {badge}
          </span>
        )}
      </div>

      <h2 className="editorial-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-[#191C1B] leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[#616763] leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};
