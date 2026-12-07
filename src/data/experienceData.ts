import type { ExperienceItem } from '../types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'prodapt-swe',
    role: 'Software Engineer',
    company: 'Prodapt',
    location: 'Chennai, India',
    period: 'July 2026 – Present',
    type: 'Full-time',
    overview: 'Working on enterprise software development initiatives involving application development, backend engineering, database operations, and emerging technologies.',
    contributions: [
      {
        title: 'Data Engineering Assistant (DEA) – PII & Governance',
        subtitle: 'Professional Contribution',
        summary: 'Contributed within the PII & Governance functionality of an AI-oriented data engineering accelerator to support privacy-aware AI workflows.',
        bullets: [
          'Implemented PII detection functionality using Microsoft Presidio.',
          'Integrated detection results into the application interface to flag sensitive information.',
          'Implemented masking of detected PII before information was sent to the LLM.',
          'Contributed to privacy-aware AI workflows by helping prevent sensitive information from being exposed during LLM interactions.'
        ],
        skills: ['Python', 'Microsoft Presidio', 'PII Detection', 'Data Masking', 'Generative AI']
      },
      {
        title: 'Revenue & Operations Dashboard',
        subtitle: 'Professional Contribution',
        summary: 'Contributed primarily on the database side for an enterprise dashboard designed to provide visibility into revenue and operational metrics.',
        bullets: [
          'Contributed to PostgreSQL database operations supporting the Revenue & Operations Dashboard.',
          'Uploaded Excel-based datasets and wrote Python scripts to create tables across multiple PostgreSQL schemas.',
          'Used DBeaver for database management and data organisation.',
          'Provided limited frontend support and participated in dashboard logo selection.'
        ],
        skills: ['Python', 'PostgreSQL', 'SQL', 'DBeaver', 'FastAPI', 'React', 'TypeScript']
      },
      {
        title: 'FDE Professional Development',
        subtitle: 'Internal Training · Oct – Dec 2026',
        summary: 'Completed an intensive internal Forward Deployed Engineer (FDE) training and professional development programme alongside full-time responsibilities.',
        bullets: [
          'Strengthened technical engineering, system design, and solution architecture skills using Python, FastAPI, and React.',
          'Explored RAG, Generative AI, Agentic AI, Model Context Protocol (MCP), Agent-to-Agent Protocol (A2A), and AI guardrails.',
          'Completed practical assignments, capstone projects, and FDE-oriented problem-solving and client-focused engineering exercises.'
        ],
        skills: ['Python', 'FastAPI', 'React', 'RAG', 'Generative AI', 'Agentic AI', 'MCP', 'A2A', 'AI Guardrails', 'System Design']
      }
    ]
  }
];
