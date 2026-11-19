export interface SocialLinks {
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  phone?: string;
  location: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  subheadline: string;
  summary: string;
  aboutText: string[];
  strengths: {
    title: string;
    description: string;
  }[];
  beyondTheCode: {
    title: string;
    description: string;
    icon: string;
  }[];
  socials: SocialLinks;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  institution: string;
  location: string;
  description: string;
  highlights?: string[];
  badge?: string;
  category: 'education' | 'career';
}

export interface ExperienceContribution {
  title: string;
  summary: string;
  skills: string[];
  safeScopeNotes?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  team: string;
  overview: string;
  contributions: ExperienceContribution[];
  confidentialityNote?: string;
}

export interface WorkflowStage {
  step: number;
  name: string;
  summary: string;
  techOrMethod: string;
  details: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  architectureNotes: string;
  workflowStages?: WorkflowStage[];
  mlComponent?: {
    model: string;
    description: string;
    disclaimer: string;
  };
  keyCapabilities: string[];
  learnings: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: 'ai-agents' | 'data-engineering' | 'full-stack';
  categoryLabel: string;
  period: string;
  featured?: boolean;
  technologies: string[];
  summary: string;
  bullets: string[];
  caseStudy?: ProjectCaseStudy;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  tag?: 'core' | 'exploring' | 'specialized';
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: 'ai' | 'data' | 'cloud' | 'software';
  badgeLabel?: string;
  credentialUrl?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  badge?: string;
}
