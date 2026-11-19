import React from 'react';
import { ArrowDown, Sparkles, ArrowUpRight, BookOpen, Layers, Award } from 'lucide-react';
import { profileData } from '../data/profileData';

interface HeroSectionProps {
  onOpenCaseStudy: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCaseStudy }) => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
      {/* Subtle background gradient circle */}
      <div className="absolute top-12 right-0 -z-10 w-96 h-96 bg-[#EEF4F0]/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 -z-10 w-80 h-80 bg-[#FEF7EE]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Status pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white border border-[#E8E5DD] shadow-2xs mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[#191C1B] font-medium">Prodapt AI & Data Practice</span>
          <span className="text-[#B8B3A4]">·</span>
          <span className="text-[#616763]">{profileData.socials.location}</span>
        </div>

        {/* Main Title & Headline */}
        <div className="max-w-4xl space-y-4">
          <h1 className="editorial-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#191C1B] leading-[1.08]">
            {profileData.name}
          </h1>
          
          <p className="text-xl sm:text-2xl lg:text-3xl font-normal text-[#4E6B56] leading-snug">
            {profileData.headline}
          </p>

          <p className="text-base sm:text-lg text-[#616763] max-w-2xl font-normal leading-relaxed pt-2">
            {profileData.subheadline}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-8 pb-12">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-white bg-[#4E6B56] hover:bg-[#3B5342] shadow-xs transition-all cursor-pointer"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-[#191C1B] hover:text-[#4E6B56] bg-white hover:bg-[#F5F3EC] border border-[#E8E5DD] shadow-xs transition-all cursor-pointer group"
          >
            <Sparkles className="w-4 h-4 text-[#4E6B56]" />
            <span>Read Flagship Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#828884] group-hover:text-[#4E6B56] transition-colors" />
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-[#616763] hover:text-[#191C1B] transition-colors cursor-pointer"
          >
            <span>Get in Touch</span>
          </a>
        </div>

        {/* 3 Metric/Trait Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#E8E5DD]">
          
          <div className="card-pop bg-white p-5 rounded-xl border border-[#E8E5DD] shadow-2xs cursor-pointer group">
            <div className="flex items-center gap-2 text-[#4E6B56] mb-2">
              <Layers className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xs uppercase tracking-wider font-semibold">Specialization</span>
            </div>
            <h4 className="font-semibold text-base text-[#191C1B] mb-1 group-hover:text-[#4E6B56] transition-colors">
              Multi-Agent & GenAI Systems
            </h4>
            <p className="text-xs text-[#616763] leading-relaxed">
              Hands-on engineering with LangGraph state graphs, FAISS vector retrieval, RAG, and Microsoft Presidio PII masking.
            </p>
          </div>

          <div className="card-pop bg-white p-5 rounded-xl border border-[#E8E5DD] shadow-2xs cursor-pointer group">
            <div className="flex items-center gap-2 text-[#4E6B56] mb-2">
              <BookOpen className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xs uppercase tracking-wider font-semibold">Academic Foundation</span>
            </div>
            <h4 className="font-semibold text-base text-[#191C1B] mb-1 group-hover:text-[#4E6B56] transition-colors">
              B.Tech CSE (IoT) · 8.99 CGPA
            </h4>
            <p className="text-xs text-[#616763] leading-relaxed">
              SRM Institute of Science & Tech · SPDC Scholar awarded by the Ministry of External Affairs, Government of India.
            </p>
          </div>

          <div className="card-pop bg-white p-5 rounded-xl border border-[#E8E5DD] shadow-2xs cursor-pointer group">
            <div className="flex items-center gap-2 text-[#4E6B56] mb-2">
              <Award className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xs uppercase tracking-wider font-semibold">Credentials</span>
            </div>
            <h4 className="font-semibold text-base text-[#191C1B] mb-1 group-hover:text-[#4E6B56] transition-colors">
              9+ Verified Certifications
            </h4>
            <p className="text-xs text-[#616763] leading-relaxed">
              Certified across Databricks, Google Generative AI, Anthropic Claude, DeepLearning.AI, AWS, and IBM.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
