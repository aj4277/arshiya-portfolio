import type { JourneyMilestone } from '../types/portfolio';

export const journeyData: JourneyMilestone[] = [
  {
    id: 'fde-program',
    period: 'Oct 2026 – Dec 2026',
    title: 'Forward Deployed Engineer (FDE) Immersion Program',
    institution: 'Prodapt & Global Partners (SoftBank / SBOA)',
    location: 'Chennai, India',
    badge: 'Global AI Cohort',
    category: 'career',
    description: 'Selected for an intensive 40-day Forward Deployed Engineer (FDE) training cohort alongside international engineers from SoftBank and the SoftBank–OpenAI venture (SBOA).',
    highlights: [
      'Bridging production Generative AI architecture with client-facing discovery, problem decomposition, and solution consulting',
      'Cross-cultural collaboration with global delegates from SoftBank and the SoftBank–OpenAI ecosystem',
      'Comprehensive curriculum encompassing enterprise solution architecture, executive communication, and high-stakes deployment'
    ]
  },
  {
    id: 'prodapt-swe',
    period: 'July 2026 – Present',
    title: 'Software Engineer — AI & Data Practice',
    institution: 'Prodapt',
    location: 'Chennai, Tamil Nadu, India',
    badge: 'Current Role',
    category: 'career',
    description: 'Working on enterprise AI and data systems. Developing privacy-aware GenAI workflows, Presidio PII masking, and PostgreSQL database architectures.',
    highlights: [
      'Honored with Prodapt "Rising Rookie of the Month" (September 2026) for enterprise delivery in AI & Data',
      'Engineered pre-LLM PII detection and automated masking pipelines using Microsoft Presidio',
      'Managed PostgreSQL database schemas and automated Python data loading workflows'
    ]
  },
  {
    id: 'prodapt-intern',
    period: 'Feb 2026 – June 2026',
    title: 'AI Intern / Technical Training',
    institution: 'Prodapt',
    location: 'Chennai, Tamil Nadu, India',
    badge: 'Capstone Achievement',
    category: 'career',
    description: 'Intensive engineering immersion in Cloud Computing (AWS), Data Engineering, and Generative AI multi-agent architectures.',
    highlights: [
      'Independently architected the AI-Powered Multi-Agent HR Recruitment Assistant capstone',
      'Implemented an 8-stage LangGraph workflow and FAISS vector retrieval across 2,400+ resumes',
      'Integrated Scikit-learn predictive modeling and Gemini LLM synthesis'
    ]
  },
  {
    id: 'srm-ist',
    period: '2022 – 2026',
    title: 'B.Tech in Computer Science & Engineering (IoT Specialization)',
    institution: 'SRM Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu, India',
    badge: 'CGPA: 8.99 / 10',
    category: 'education',
    description: 'Graduated with Distinction in CSE with Internet of Things specialization. Awarded the competitive Government of India SPDC Scholarship covering up to 80% tuition fees.',
    highlights: [
      'SPDC Scholarship: Prestigious grant awarded by the Ministry of External Affairs (Govt. of India) for Indian diaspora students, covering 80% tuition fees based on sustained top-tier academic records',
      'Community Connect: Volunteered teaching Computer Science fundamentals to Class 9 students at Kumari Matriculation School',
      'Coursework: Data Structures, Algorithms, Database Systems, IoT, Machine Learning, Cloud Foundations'
    ]
  },
  {
    id: 'iis-jubail',
    period: '2008 – 2022',
    title: 'Senior Secondary Education — Computer Science Stream',
    institution: 'International Indian School, Al-Jubail',
    location: 'Jubail, Saudi Arabia',
    badge: 'Class 10 & 12',
    category: 'education',
    description: 'Completed foundational schooling in Saudi Arabia in the Computer Science stream (10th in 2020, 12th in 2022) with consistent academic honors leading to national scholarship qualification.',
    highlights: [
      'Consistent academic distinction across schooling, earning nomination and selection for the GOI SPDC diaspora scholarship',
      'Champion Evaluator, Toastmasters International Saudi Arabia (2017) at age 13',
      'Curated and reviewed student literary work as a School Editorial Board member'
    ]
  }
];
