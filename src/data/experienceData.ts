import type { ExperienceItem } from '../types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'prodapt-ai-data',
    role: 'Software Engineer / Forward Deployed Engineer (FDE) Trainee',
    company: 'Prodapt',
    location: 'Chennai, Tamil Nadu, India',
    period: 'Feb 2026 – Present',
    type: 'Full-time / AI & Data Practice',
    team: 'AI & Data Practice',
    overview: 'Contributing to enterprise-scale telecom solutions across data engineering, cloud systems, and generative AI agent orchestration. Concurrently selected for Prodapt\'s Forward Deployed Engineer (FDE) cohort alongside SoftBank and the SoftBank–OpenAI venture (SBOA).',
    contributions: [
      {
        title: 'Forward Deployed Engineering (FDE) Track — Global Cohort',
        summary: 'Selected for an intensive 40-day FDE immersion (Oct – Dec 2026), training alongside international delegates from SoftBank and the SoftBank–OpenAI venture (SBOA). Developing capabilities across enterprise problem decomposition, cross-cultural technical consulting, and production Generative AI solution deployments.',
        skills: ['FDE Architecture', 'Client Problem Discovery', 'Cross-Cultural Consulting', 'Enterprise GenAI', 'Solution Engineering'],
        safeScopeNotes: 'Collaborative curriculum covering technical solution architecture and executive client engagement with global partners.'
      },
      {
        title: 'Privacy & Governance Guardrails in Enterprise GenAI',
        summary: 'Engineered a privacy-centric layer for enterprise LLM integrations. Implemented Microsoft Presidio-based scripts to detect personally identifiable information (PII), highlight sensitive entities, and enforce automated masking before payloads are dispatched to language models.',
        skills: ['Python', 'Microsoft Presidio', 'PII Detection', 'Data Masking', 'GenAI Security', 'LLM Guardrails'],
        safeScopeNotes: 'Generic architectural description. Proprietary prompts, internal schema names, and company data are strictly protected.'
      },
      {
        title: 'Database Operations & Operations Dashboard Support',
        summary: 'Architected and maintained PostgreSQL database schemas for an enterprise analytics dashboard. Wrote automated Python ETL scripts to ingest, normalize, and validate Excel-based datasets into structured schemas, ensuring data integrity for downstream visualization.',
        skills: ['PostgreSQL', 'Python Scripting', 'ETL Data Loading', 'Schema Formulation', 'React Integration'],
        safeScopeNotes: 'Internal database credentials, operational metric values, and company dashboard designs are strictly omitted.'
      },
      {
        title: 'Workflow Automation & Cloud Data Pipelines',
        summary: 'Built and orchestrated data pipelines and automated shell routines on AWS cloud infrastructure, facilitating efficient data transformation and supporting AI agent systems for operational business intelligence.',
        skills: ['AWS', 'Data Pipelines', 'Shell Scripting', 'Workflow Automation', 'Business Intelligence'],
        safeScopeNotes: 'Infrastructure architecture and deployment configurations adhere to enterprise security policies.'
      }
    ],
    confidentialityNote: 'All project descriptions are published in compliance with enterprise confidentiality guidelines. Proprietary project titles, client data, and internal schemas are intentionally represented as generic architectural implementations.'
  }
];
