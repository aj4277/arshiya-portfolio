import type { JourneyMilestone } from '../types/portfolio';

export const journeyData: JourneyMilestone[] = [
  {
    id: 'prodapt-swe',
    period: 'July 2026 – Present',
    title: 'Software Engineer',
    institution: 'Prodapt',
    location: 'Chennai, India',
    badge: 'Current Role',
    category: 'career',
    description: 'Contributing to enterprise software development initiatives involving application development, backend engineering, PostgreSQL database operations, and privacy-aware AI workflows.',
    highlights: [
      'Honored with Prodapt "Rising Rookie of the Month" (September 2026)',
      'Contributed PII detection and masking workflows using Microsoft Presidio for an AI-oriented data engineering accelerator',
      'Supported PostgreSQL schema creation and Excel dataset loading for an enterprise Revenue & Operations Dashboard'
    ],
    nestedDevelopment: {
      title: 'Professional Development: FDE Intensive Training',
      period: 'October – December 2026',
      description: 'Intensive professional development programme completed alongside full-time software engineering responsibilities.',
      topics: [
        'Python',
        'FastAPI',
        'React',
        'Generative AI',
        'Retrieval-Augmented Generation (RAG)',
        'Agentic AI & Multi-Agent Workflows',
        'Model Context Protocol (MCP)',
        'Agent-to-Agent Protocol (A2A)',
        'AI Guardrails & Responsible AI',
        'System Design & Solution Architecture',
        'Practical Exercises & Capstone Projects',
        'FDE-Oriented Problem-Solving & Client-Focused Engineering'
      ]
    }
  },
  {
    id: 'prodapt-training',
    period: 'February 2026 – June 2026',
    title: 'Technical Training',
    institution: 'Prodapt',
    location: 'Chennai, India',
    badge: 'Foundational Training',
    category: 'career',
    description: 'Completed foundational technical training in software engineering and application development, gaining practical exposure to backend development, databases, and emerging technologies.',
    highlights: [
      'Independently developed the AI-Powered HR Recruitment Assistant as an individual training capstone project',
      'Gained practical experience with Python, FastAPI, React, TypeScript, relational databases, and LLM-based workflows'
    ]
  },
  {
    id: 'srm-ist',
    period: '2022 – 2026',
    title: 'B.Tech Computer Science and Engineering (IoT Specialisation)',
    institution: 'SRM Institute of Science and Technology',
    location: 'Chennai, India',
    badge: 'CGPA: 8.99/10',
    category: 'education',
    description: 'Completed undergraduate degree in Computer Science and Engineering with an Internet of Things (IoT) specialisation.',
    highlights: [
      'SPDC Scholarship: Recipient of the Scholarship Programme for Diaspora Children (Ministry of External Affairs, Government of India)',
      'Community Connect: Volunteered to teach Computer Science to Class 9 students at Kumari Matriculation Higher Secondary School',
      'Coursework: Data Structures, Algorithms, Database Systems, IoT, Machine Learning, and Cloud Foundations'
    ]
  },
  {
    id: 'iis-jubail',
    period: '2008 – 2022',
    title: 'School Education — Computer Science Stream',
    institution: 'International Indian School, Al-Jubail',
    location: 'Al-Jubail, Saudi Arabia',
    badge: 'Class 10 & 12',
    category: 'education',
    description: 'Completed schooling in the Computer Science stream (Class 10 in 2020, Class 12 in 2022).',
    highlights: [
      'Champion Evaluator, Toastmasters International, Saudi Arabia (2017)',
      'Member of the School Editorial Board, contributing to selecting and reviewing articles for school magazines'
    ]
  }
];
