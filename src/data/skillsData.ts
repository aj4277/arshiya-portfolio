import type { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    title: 'Programming & Databases',
    description: 'Core languages and relational data modeling used in application engineering and data pipelines.',
    iconName: 'Code',
    skills: [
      { name: 'Python', tag: 'core' },
      { name: 'SQL', tag: 'core' },
      { name: 'TypeScript', tag: 'core' },
      { name: 'JavaScript', tag: 'core' },
      { name: 'Java', tag: 'core' },
      { name: 'PostgreSQL', tag: 'core' },
      { name: 'MySQL', tag: 'core' }
    ]
  },
  {
    title: 'Agentic AI & Orchestration',
    description: 'Frameworks for multi-agent workflows, state graph machines, and LLM integrations.',
    iconName: 'Bot',
    skills: [
      { name: 'LangGraph', tag: 'specialized' },
      { name: 'LangChain', tag: 'specialized' },
      { name: 'CrewAI', tag: 'specialized' },
      { name: 'Generative AI Workflows', tag: 'core' },
      { name: 'Prompt Engineering', tag: 'core' },
      { name: 'Multi-Agent Systems', tag: 'specialized' }
    ]
  },
  {
    title: 'AI Techniques & Vector Search',
    description: 'Retrieval Augmented Generation (RAG), vector similarity search, and machine learning.',
    iconName: 'Brain',
    skills: [
      { name: 'RAG Architecture', tag: 'core' },
      { name: 'FAISS Vector Search', tag: 'specialized' },
      { name: 'Sentence Embeddings', tag: 'core' },
      { name: 'Scikit-Learn', tag: 'core' },
      { name: 'Random Forest', tag: 'core' },
      { name: 'Natural Language Processing (NLP)', tag: 'core' }
    ]
  },
  {
    title: 'Data Engineering & Pipelines',
    description: 'ETL orchestration, workflow tracing, and high-performance data transformations.',
    iconName: 'Database',
    skills: [
      { name: 'Apache Airflow', tag: 'specialized' },
      { name: 'Data Modeling', tag: 'core' },
      { name: 'ETL Concepts', tag: 'core' },
      { name: 'Data Pipelines', tag: 'core' },
      { name: 'Pandas & NumPy', tag: 'core' },
      { name: 'Apache SeaTunnel', tag: 'exploring' }
    ]
  },
  {
    title: 'Cloud & Backend Systems',
    description: 'API development, cloud hosting, and secure data privacy integrations.',
    iconName: 'Server',
    skills: [
      { name: 'FastAPI', tag: 'core' },
      { name: 'AWS (RDS, S3, Cloud)', tag: 'core' },
      { name: 'REST APIs', tag: 'core' },
      { name: 'Microsoft Presidio (PII Masking)', tag: 'specialized' },
      { name: 'Django', tag: 'core' },
      { name: 'Shell Scripting', tag: 'core' }
    ]
  },
  {
    title: 'Frontend & Modern Tools',
    description: 'Interactive UI components, state management, and modern development tooling.',
    iconName: 'Layout',
    skills: [
      { name: 'React', tag: 'core' },
      { name: 'Tailwind CSS', tag: 'core' },
      { name: 'Vite', tag: 'core' },
      { name: 'Git & GitHub', tag: 'core' },
      { name: 'VS Code & Postman', tag: 'core' },
      { name: 'pytest', tag: 'core' }
    ]
  }
];
