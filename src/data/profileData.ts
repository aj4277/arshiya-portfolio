import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Arshiya Jaleel',
  headline: 'Software Engineer | Generative AI | Agentic AI | Data Engineering',
  subheadline: 'Building practical software solutions and exploring intelligent applications powered by AI and data workflows.',
  summary: 'Software Engineer at Prodapt with a B.Tech in Computer Science and Engineering (IoT specialisation), developing skills across Generative AI, Agentic AI, backend engineering, and data-driven applications.',
  aboutText: [
    "I'm Arshiya Jaleel, a Software Engineer at Prodapt with a background in Computer Science and Engineering (IoT specialisation). I'm focused on growing in Generative AI, Agentic AI, databases, backend engineering, and data-driven application development.",
    "Through my professional contributions and independently developed technical projects, I have gained hands-on experience with Python, FastAPI, React, PostgreSQL, MySQL, and AI-assisted workflows. Alongside my full-time role, I also completed Prodapt's Forward Deployed Engineer (FDE) intensive training programme as a professional development track covering system design, RAG, agentic workflows, and AI guardrails.",
    "I value continuous learning, adaptability, active listening, and collaboration. Before writing code, I focus on understanding the problem clearly and exploring how practical software can address real business needs."
  ],
  strengths: [
    {
      title: 'Software Engineering & Backend Development',
      description: 'Building structured web applications and REST APIs using Python, FastAPI, Django, React, and TypeScript.'
    },
    {
      title: 'Generative AI & Agentic Workflows',
      description: 'Developing RAG pipelines and multi-stage agent workflows in projects using LangGraph, LangChain, CrewAI, and FAISS.'
    },
    {
      title: 'Database Management & Data Operations',
      description: 'Working with PostgreSQL, MySQL, and DBeaver to organise schemas, prepare datasets, and run Python data-loading scripts.'
    },
    {
      title: 'Privacy-Aware AI Applications',
      description: 'Implementing PII detection and data masking workflows with Microsoft Presidio prior to LLM interactions.'
    },
    {
      title: 'Adaptability, Communication & Continuous Learning',
      description: 'Listening attentively to requirements, collaborating across teams, and steadily expanding skills across new technologies.'
    }
  ],
  beyondTheCode: [
    {
      title: 'Toastmasters Champion Evaluator',
      description: 'Recognized as Champion Evaluator at Toastmasters International in Saudi Arabia (2017).',
      icon: 'Award'
    },
    {
      title: 'Community CS Educator',
      description: 'Volunteered through Community Connect to teach Computer Science to Class 9 students at Kumari Matriculation Higher Secondary School.',
      icon: 'GraduationCap'
    },
    {
      title: 'School Editorial Board',
      description: 'Contributed to selecting and reviewing articles for the school magazine at International Indian School, Al-Jubail.',
      icon: 'BookOpen'
    }
  ],
  socials: {
    email: 'jarshiya24@gmail.com',
    linkedin: 'https://www.linkedin.com/in/arshiya-jaleel-0b2570251/',
    github: 'https://github.com/aj4277',
    resumeUrl: `${import.meta.env.BASE_URL}resume/Arshiya_Jaleel_Resume.pdf`,
    location: 'Chennai, Tamil Nadu, India'
  }
};
