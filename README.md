# Arshiya Jaleel — Professional Portfolio

A polished, responsive, content-centric professional portfolio website showcasing Arshiya Jaleel's journey from school and university (SRM IST, B.Tech CSE IoT, SPDC Scholar) to early-career Software Engineer at Prodapt (AI & Data practice).

## Key Highlights

- **Design System:** Warm minimalist editorial aesthetic (warm ivory `#FAF9F5`, charcoal typography `#191C1B`, muted sage accents `#4E6B56`, and serif headings with clean UI sans-serif).
- **Primary Technical Showcase:** Interactive slide-over deep-dive Case Study Drawer for the **AI-Powered Multi-Agent HR Recruitment Assistant** (2,400+ resumes benchmark) featuring:
  - 8-stage interactive LangGraph state machine visualization
  - Decoupled full-stack system architecture map
  - Scikit-learn RandomForestClassifier predictive scoring details with Responsible AI transparency note
- **Safe Enterprise Contributions:** High-level architectural descriptions of Prodapt work (Microsoft Presidio PII detection/masking guardrails and PostgreSQL dashboard/ETL operations) with zero disclosure of proprietary names, metrics, or client data.
- **Categorized Skills:** Real, verifiable skills grouped by functional area with zero arbitrary percentage bars.
- **9 Verified Certifications & Honors:** Databricks, Google Generative AI Leader, Anthropic Claude Certified Developer, DeepLearning.AI, AWS Academy, IBM, Prodapt Rising Rookie, and SPDC Scholarship.
- **Live Resume Integration:** Direct PDF view/download at `public/resume/Arshiya_Jaleel_Resume.pdf`.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React + custom SVGs
- **Typography:** Newsreader / Playfair Display (Serif), Plus Jakarta Sans (Sans-serif), JetBrains Mono (Code)

## Quick Start

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run production build
npm run build

# Preview production build locally
npm run preview
```

## Structure

```text
src/
├── types/portfolio.ts          # Strictly typed schemas
├── data/                       # Modular, editable data files
│   ├── profileData.ts
│   ├── journeyData.ts
│   ├── experienceData.ts
│   ├── projectsData.ts
│   ├── skillsData.ts
│   └── certificationsData.ts
├── components/
│   ├── layout/                 # Navbar, Footer
│   ├── ui/                     # SectionHeader, CopyEmailButton, CaseStudyModal, Icons
│   └── visual/                 # LangGraphWorkflow, ArchitectureMap
└── sections/                   # Hero, About, Journey, Experience, Projects, Skills, Certs, Contact
```
