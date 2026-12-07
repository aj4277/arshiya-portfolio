import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'data-engineering-assistant',
    title: 'Data Engineering Assistant (DEA)',
    tagline: 'PII detection, interface flagging, and automated masking for privacy-aware AI workflows.',
    category: 'professional',
    categoryLabel: 'Professional Project',
    period: '2026',
    featured: false,
    technologies: [
      'Python',
      'Microsoft Presidio',
      'PII Detection',
      'Data Masking',
      'Generative AI'
    ],
    summary: 'An AI-oriented data engineering accelerator designed to simplify repetitive data engineering workflows through Generative AI capabilities.',
    bullets: [
      'Implemented PII detection using Microsoft Presidio within the PII & Governance tab.',
      'Integrated detection results into the interface to identify and flag sensitive information.',
      'Implemented masking before information was sent to the LLM.',
      'Supported privacy-conscious AI interactions through sensitive-data protection.'
    ]
  },
  {
    id: 'revenue-operations-dashboard',
    title: 'Revenue & Operations Dashboard',
    tagline: 'PostgreSQL schema management and Excel dataset loading for enterprise operational visibility.',
    category: 'professional',
    categoryLabel: 'Professional Project',
    period: '2026',
    featured: false,
    technologies: [
      'Python',
      'PostgreSQL',
      'SQL',
      'DBeaver',
      'FastAPI',
      'React',
      'TypeScript'
    ],
    summary: 'An enterprise dashboard designed to centralise revenue and operational metrics, supporting business visibility and data-driven decision-making.',
    bullets: [
      'Worked primarily on PostgreSQL database operations using DBeaver.',
      'Uploaded Excel-based datasets and wrote Python scripts to create tables across multiple database schemas.',
      'Supported data organisation for financial and operational dashboard requirements.',
      'Contributed to limited frontend activities.'
    ]
  },
  {
    id: 'hr-recruitment-assistant',
    title: 'AI-Powered HR Recruitment Assistant',
    tagline: 'Eight-stage LangGraph workflow for semantic resume retrieval, skill matching, fit scoring, and candidate shortlisting.',
    category: 'individual',
    categoryLabel: 'Individual Training Capstone',
    period: 'Feb – June 2026',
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
      'Scikit-learn',
      'MySQL'
    ],
    summary: 'An AI-powered recruitment assistant designed to automate resume screening, candidate retrieval, skill matching, fit scoring, and candidate shortlisting through a multi-stage agentic workflow.',
    bullets: [
      'Independently developed an eight-stage agentic workflow using LangGraph and Gemini 2.5 Flash.',
      'Integrated FAISS semantic search and Sentence Transformers for contextual resume retrieval and job requirement matching.',
      'Implemented candidate evaluation, fit scoring, interview readiness, and recommendations.',
      'Developed the application using React, TypeScript, FastAPI, and MySQL, with a Random Forest hiring prediction model.'
    ],
    caseStudy: {
      overview: 'Independently developed during foundational technical training (February – June 2026), this application assists HR workflows by organising resume screening and candidate shortlisting. It combines semantic candidate retrieval, an eight-stage LangGraph state workflow, Gemini-generated structured summaries, and a Random Forest prediction component.',
      problemStatement: 'Manual resume screening involves repetitive review of candidate profiles against job requirements. Keyword-only filtering can miss semantically related skills, while unstructured single-prompt LLM summaries lack transparency. Designing a deterministic eight-stage state graph provides structured intermediate outputs, skill breakdowns, and fallback resilience.',
      architectureNotes: 'Built with a React and TypeScript frontend, a FastAPI backend orchestrating the LangGraph TypedDict state machine, Sentence Transformers (all-MiniLM-L6-v2) with FAISS for semantic vector retrieval, and MySQL via SQLAlchemy for persisting job openings, candidate matches, interview schedules, and pipeline tracking.',
      workflowStages: [
        {
          step: 1,
          name: 'Requirement Extraction',
          summary: 'Normalises job title, required technical skills, and educational qualifications into a shared AgentState TypedDict.',
          techOrMethod: 'Schema Normalisation',
          details: 'Transforms job descriptions into structured query inputs and explicit skill criteria for downstream stages.'
        },
        {
          step: 2,
          name: 'Candidate Retrieval',
          summary: 'Creates an embedding-based query and uses FAISS semantic search to retrieve relevant candidate profiles.',
          techOrMethod: 'FAISS + all-MiniLM-L6-v2',
          details: 'Applies semantic similarity retrieval along with domain and relevance filtering.'
        },
        {
          step: 3,
          name: 'Skill Evaluation',
          summary: 'Identifies matched, missing, and additional skills for each retrieved candidate profile.',
          techOrMethod: 'Skill Alignment Logic',
          details: 'Computes structured skill-match breakdowns to make strengths and gaps transparent.'
        },
        {
          step: 4,
          name: 'Fit Scoring',
          summary: 'Combines semantic relevance, skills alignment, experience, and education into an overall candidate fit score.',
          techOrMethod: 'Composite Scoring Logic',
          details: 'Weights multiple evaluation criteria to provide a structured comparison across candidates.'
        },
        {
          step: 5,
          name: 'Interview Readiness',
          summary: 'Evaluates experience, skills, education, and critical-skill alignment to assess interview readiness.',
          techOrMethod: 'Readiness Checks',
          details: 'Highlights whether key role prerequisites are met before shortlisting.'
        },
        {
          step: 6,
          name: 'Recommendation',
          summary: 'Assigns recommendation tiers such as Strongly Recommend, Recommend, Consider, and Reject.',
          techOrMethod: 'Tiered Classification',
          details: 'Organises candidates into actionable shortlisting buckets for recruiter review.'
        },
        {
          step: 7,
          name: 'Resume Summary',
          summary: 'Uses Gemini 2.5 Flash to generate structured candidate summaries covering strengths, weaknesses, expertise, and suitability.',
          techOrMethod: 'Google Gemini 2.5 Flash (with Fallback)',
          details: 'Includes fallback handling (Gemini 1.5 Flash and rule-based offline summary) for reliability.'
        },
        {
          step: 8,
          name: 'Supervisor',
          summary: 'Sorts evaluated candidates by fit score and selects the top N candidates for the shortlist.',
          techOrMethod: 'LangGraph Supervisor Node',
          details: 'Finalises the workflow state and persists trace logs and candidate rankings in MySQL.'
        }
      ],
      mlComponent: {
        model: 'Scikit-learn RandomForestClassifier (100 Trees, Max Depth 12)',
        description: 'Integrated a Random Forest classification component as part of the recruitment application\'s prediction functionality alongside the multi-stage LangGraph evaluation.',
        disclaimer: 'Responsible AI Note: Model predictions are experimental decision-support signals only and must not independently determine hiring decisions. Final candidate evaluation and hiring decisions remain entirely with human reviewers.'
      },
      keyCapabilities: [
        'Job opening creation and structured requirement storage',
        'Candidate matching, shortlisting, and profile inspection',
        'Score breakdown, agent trace logs, and stage history',
        'Interview scheduling, feedback recording, and pipeline tracking',
        'Natural-language chatbot for questions about candidates and jobs'
      ],
      learnings: [
        'Structuring multi-step evaluations as a stateful LangGraph pipeline improves clarity and stage-by-stage traceability.',
        'Combining semantic FAISS retrieval with explicit skill matching helps surface relevant candidates while keeping gaps visible.',
        'Building fallback paths around LLM calls keeps the application resilient when external API responses vary.'
      ]
    }
  },
  {
    id: 'telecom-multi-agent',
    title: 'Telecom Multi-Agent Customer Support & Billing Assistant',
    tagline: 'Multi-agent telecom dataset processing, query triage, and Airflow-orchestrated reporting.',
    category: 'individual',
    categoryLabel: 'Individual Project',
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
    summary: 'A multi-agent customer query resolution and billing intelligence system designed to process telecom datasets, support customer issue triage, and automate reporting workflows.',
    bullets: [
      'Developed a CrewAI-based multi-agent workflow to process telecom customer, billing, and network datasets for query resolution support.',
      'Designed Apache Airflow DAGs for workflow orchestration, execution tracing, automated notifications, and reporting.'
    ]
  },
  {
    id: 'floral-mapping-system',
    title: 'Floral Mapping & Botanical Exploration System',
    tagline: 'Interactive botanical mapping portal connecting medicinal plant information with geospatial exploration.',
    category: 'academic',
    categoryLabel: 'Academic Project',
    period: 'Academic Project',
    featured: false,
    technologies: [
      'Django',
      'Python',
      'Google Maps API',
      'Geospatial Data',
      'HTML/CSS'
    ],
    summary: 'An interactive botanical mapping application connecting medicinal plant information with geospatial exploration.',
    bullets: [
      'Built a web application integrating Django and the Google Maps API to explore medicinal plant locations.',
      'Structured plant dataset information to support interactive map-based browsing and recommendations.'
    ]
  }
];
