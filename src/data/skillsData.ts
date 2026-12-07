import type { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    title: 'Programming & Databases',
    description: 'Core languages and relational databases used across application development and data tasks.',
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
    description: 'Frameworks and protocols explored in capstone projects and intensive FDE training.',
    iconName: 'Bot',
    skills: [
      { name: 'LangGraph', tag: 'core' },
      { name: 'LangChain', tag: 'core' },
      { name: 'CrewAI', tag: 'core' },
      { name: 'Generative AI Workflows', tag: 'core' },
      { name: 'Prompt Engineering', tag: 'core' },
      { name: 'Multi-Agent Systems', tag: 'core' },
      { name: 'MCP', tag: 'exploring' },
      { name: 'A2A', tag: 'exploring' }
    ]
  },
  {
    title: 'AI Techniques & Vector Search',
    description: 'Retrieval-augmented generation, vector indexing, and machine learning foundations.',
    iconName: 'Brain',
    skills: [
      { name: 'Retrieval-Augmented Generation (RAG)', tag: 'core' },
      { name: 'FAISS Vector Search', tag: 'core' },
      { name: 'Sentence Embeddings', tag: 'core' },
      { name: 'Scikit-learn', tag: 'core' },
      { name: 'Random Forest', tag: 'core' },
      { name: 'Natural Language Processing', tag: 'core' }
    ]
  },
  {
    title: 'Data Engineering',
    description: 'Data modelling, pipeline workflows, and tabular data preparation tools.',
    iconName: 'Database',
    skills: [
      { name: 'Apache Airflow', tag: 'core' },
      { name: 'Data Modelling', tag: 'core' },
      { name: 'ETL Concepts', tag: 'core' },
      { name: 'Data Pipelines', tag: 'core' },
      { name: 'Pandas', tag: 'core' },
      { name: 'NumPy', tag: 'core' },
      { name: 'Apache SeaTunnel', tag: 'exploring' }
    ]
  },
  {
    title: 'Cloud & Backend',
    description: 'Backend APIs, privacy-aware text processing, and cloud learning foundations.',
    iconName: 'Server',
    skills: [
      { name: 'FastAPI', tag: 'core' },
      { name: 'AWS', tag: 'exploring' },
      { name: 'REST APIs', tag: 'core' },
      { name: 'Microsoft Presidio', tag: 'core' },
      { name: 'Django', tag: 'core' },
      { name: 'Shell Scripting', tag: 'exploring' }
    ]
  },
  {
    title: 'Frontend & Tools',
    description: 'Modern frontend interfaces, version control, API testing, and test automation tools.',
    iconName: 'Layout',
    skills: [
      { name: 'React', tag: 'core' },
      { name: 'Tailwind CSS', tag: 'core' },
      { name: 'Vite', tag: 'core' },
      { name: 'Git & GitHub', tag: 'core' },
      { name: 'VS Code', tag: 'core' },
      { name: 'Postman', tag: 'core' },
      { name: 'pytest', tag: 'core' }
    ]
  }
];
