import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'hr-recruitment-assistant',
    title: 'AI-Powered Multi-Agent HR Recruitment Assistant',
    tagline: '8-stage LangGraph workflow for semantic resume retrieval, fit scoring, and candidate shortlisting across 2,400+ resumes.',
    category: 'ai-agents',
    categoryLabel: 'Multi-Agent AI & RAG',
    period: 'June 2026',
    featured: true,
    technologies: [
      'LangGraph',
      'LangChain',
      'Google Gemini',
      'FAISS',
      'Sentence Transformers',
      'FastAPI',
      'React',
      'TypeScript',
      'Scikit-Learn',
      'MySQL'
    ],
    summary: 'An autonomous, multi-agent recruitment intelligence platform that transforms raw resume screening into an auditable, multi-stage evaluation pipeline. Combines semantic vector search, deterministic skill gap analysis, and Gemini-powered synthesis.',
    bullets: [
      'Developed an AI-powered recruitment platform leveraging RAG, FAISS vector search, and LangGraph multi-agent workflows to retrieve, evaluate, and rank candidates from 2,400+ resumes.',
      'Built a full-stack solution with FastAPI and React, implementing candidate fit scoring, resume summarization, hiring recommendations, and analytics dashboards.'
    ],
    caseStudy: {
      overview: 'Conceived and independently engineered as a comprehensive capstone project, this application tackles the cognitive overhead of manual resume screening across large applicant pools (tested against 2,400+ candidate profiles). It orchestrates a linear 8-stage state graph where specialized agent nodes extract requirements, execute vector retrieval, evaluate skill depth, compute fit scores, and synthesize structured summaries.',
      problemStatement: 'Recruiters sorting through thousands of applicants face significant time bottlenecks and keyword mismatches. Traditional boolean search fails to recognize semantic equivalencies (e.g., "PyTorch" vs "Deep Learning"), while single-shot LLM prompts hallucinate scoring criteria and lack auditability. The solution was to design an 8-stage deterministic state graph where each evaluation phase has transparent intermediate outputs and rule-based fallbacks.',
      architectureNotes: 'Built on a decoupled full-stack architecture: React/TypeScript on the frontend with interactive score dashboards and agent trace visualizers; FastAPI on the backend handling asynchronous LangGraph execution; FAISS indexing embeddings produced by SentenceTransformers (all-MiniLM-L6-v2); and MySQL storing applicant metadata, interview schedules, and audit trails.',
      workflowStages: [
        {
          step: 1,
          name: 'Requirement Extraction',
          summary: 'Normalizes job title, required technical skills, and educational qualifications into an AgentState TypedDict schema.',
          techOrMethod: 'Regex & Schema Normalization',
          details: 'Transforms unstructured job descriptions into structured search vectors and explicit skill constraint arrays.'
        },
        {
          step: 2,
          name: 'Semantic Candidate Retrieval',
          summary: 'Executes high-density semantic search across pre-computed vector indices to shortlist top candidates.',
          techOrMethod: 'FAISS + all-MiniLM-L6-v2',
          details: 'Performs vector similarity search over 2,400+ resumes, applying initial domain filters and similarity thresholds.'
        },
        {
          step: 3,
          name: 'Skill Gap Evaluation',
          summary: 'Computes matched, missing, and bonus adjacent technical competencies for each candidate profile.',
          techOrMethod: 'Deterministic Skill Taxonomy Matching',
          details: 'Separates exact matches from related competencies, producing transparent percentage match breakdowns.'
        },
        {
          step: 4,
          name: 'Multi-Factor Fit Scoring',
          summary: 'Synthesizes semantic relevance, skill overlap, years of experience, and educational alignment into a composite score.',
          techOrMethod: 'Weighted Scoring Engine',
          details: 'Balances semantic cosine similarity with concrete qualification weights to prevent keyword stuffing bias.'
        },
        {
          step: 5,
          name: 'Interview Readiness Assessment',
          summary: 'Validates candidate profile against mandatory role prerequisites to assess interview viability.',
          techOrMethod: 'Prerequisite Logic Rules',
          details: 'Flags critical qualification gaps before presenting candidates to hiring managers.'
        },
        {
          step: 6,
          name: 'Recommendation Tiering',
          summary: 'Classifies evaluated candidates into actionable decision brackets.',
          techOrMethod: 'Threshold Tiering (Strongly Recommend → Reject)',
          details: 'Creates clear recommendation buckets to assist recruiters in fast-tracking high-conviction profiles.'
        },
        {
          step: 7,
          name: 'Structured Resume Summary',
          summary: 'Generates concise, bulleted candidate executive summaries highlighting strengths, growth areas, and alignment.',
          techOrMethod: 'Google Gemini 2.5 Flash (with 1.5 Fallback)',
          details: 'Uses prompt templates with strict schema outputs. Includes an offline rule-based fallback summary for resilience.'
        },
        {
          step: 8,
          name: 'Supervisor & Ranking Node',
          summary: 'Sorts final candidate state graph by composite score and selects the top-N candidates for recruiter review.',
          techOrMethod: 'LangGraph State Supervisor',
          details: 'Compiles agent execution traces and persists evaluated pipelines into MySQL for human recruiter review.'
        }
      ],
      mlComponent: {
        model: 'Scikit-learn RandomForestClassifier (100 Trees, Max Depth 12)',
        description: 'Trained on historical candidate feature sets (years of experience, normalized skill match ratios, degree alignment) to generate a supplemental predictive fit index.',
        disclaimer: 'Responsible AI Note: The machine learning predictions function strictly as experimental decision-support signals. All hiring decisions remain under human authority to ensure fair, transparent, and ethical recruiting practices.'
      },
      keyCapabilities: [
        'Agent trace logging with stage-by-stage state inspection',
        'Natural-language chatbot allowing HR to ask contextual questions about candidate resumes',
        'Interactive candidate profile inspector with matched/missing skill visualizer',
        'Interview scheduling and structured feedback recording module',
        'Full candidate pipeline tracking and immutable audit history'
      ],
      learnings: [
        'Stateful agent graphs (LangGraph) provide significantly higher auditability and reliability compared to monolithic prompt chains.',
        'Hybrid evaluation (combining deterministic skill matrices with semantic FAISS retrieval) prevents semantic hallucinations.',
        'Designing graceful fallbacks (e.g. Gemini 2.5 Flash → 1.5 Flash → rule-based generator) is critical for enterprise reliability.'
      ]
    }
  },
  {
    id: 'telecom-multi-agent',
    title: 'Telecom Multi-Agent Customer Support & Billing Assistant',
    tagline: 'CrewAI multi-agent orchestration for telecom billing resolution and network analytics with Apache Airflow tracing.',
    category: 'ai-agents',
    categoryLabel: 'Multi-Agent Systems & Data',
    period: 'March 2026',
    featured: false,
    technologies: [
      'CrewAI',
      'Python',
      'Apache Airflow',
      'SQL',
      'LLMs',
      'Workflow Automation'
    ],
    summary: 'A multi-agent customer query resolution and billing intelligence system designed to process complex telecom datasets, triage customer issues, and automate billing dispute reporting.',
    bullets: [
      'Developed a CrewAI-based multi-agent system to process telecom customer, billing, and network datasets, enabling intelligent customer query resolution and operational insights.',
      'Designed Apache Airflow DAGs for workflow orchestration, execution tracing, automated notifications, and email-based reporting to improve process efficiency.'
    ]
  },
  {
    id: 'payroll-management-system',
    title: 'Cloud-Hosted Payroll Management System',
    tagline: 'Normalized relational database architecture on AWS RDS for automated salary computations and reporting.',
    category: 'data-engineering',
    categoryLabel: 'Data Engineering & Cloud',
    period: 'Sep 2025',
    featured: false,
    technologies: [
      'AWS RDS',
      'SQL',
      'Database Modeling',
      'Python',
      'Data Integrity',
      'ETL'
    ],
    summary: 'A cloud-hosted payroll database system engineered to automate complex salary deductions, employee record lifecycle management, and tax compliance reporting.',
    bullets: [
      'Developed a cloud-hosted payroll database on AWS RDS to automate salary calculations, employee record management, and reporting workflows.',
      'Designed normalized database schemas and optimized SQL queries to ensure secure, scalable, and accurate payroll processing.'
    ]
  },
  {
    id: 'floral-mapping-system',
    title: 'Floral Mapping & Botanical Exploration System',
    tagline: 'Geospatial web application connecting botanical taxonomy with interactive Google Maps exploration.',
    category: 'full-stack',
    categoryLabel: 'Full-Stack & Geospatial',
    period: 'Academic Project',
    featured: false,
    technologies: [
      'Django',
      'Python',
      'Google Maps API',
      'Geospatial Data',
      'HTML/CSS',
      'SQLite'
    ],
    summary: 'An interactive botanical mapping portal enabling researchers and students to discover, map, and document regional medicinal plants using geospatial visualization.',
    bullets: [
      'Engineered a location-based botanical mapping system integrating Google Maps API to catalog and visualize medicinal plants across regions.',
      'Built Django backend routes and dynamic geospatial query filters to enable researchers to discover medicinal flora by territory and usage.'
    ]
  }
];
