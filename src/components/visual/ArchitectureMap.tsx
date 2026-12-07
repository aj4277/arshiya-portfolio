import React from 'react';
import { Database, Cpu, Layout, Sparkles, Server } from 'lucide-react';

export const ArchitectureMap: React.FC = () => {
  return (
    <div className="bg-[#FAF9F5] dark:bg-[#1C201E] border border-[#E8E5DD] dark:border-[#2E3631] rounded-xl p-5 md:p-6 my-6">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E8E5DD] dark:border-[#2E3631]">
        <Server className="w-5 h-5 text-[#4E6B56] dark:text-[#82A88D]" />
        <h4 className="font-semibold text-base text-[#191C1B] dark:text-[#F4F3ED]">
          System Architecture & Data Flow
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Layer 1: Client / UI */}
        <div className="bg-white dark:bg-[#161917] rounded-lg p-4 border border-[#E8E5DD] dark:border-[#2E3631] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#4E6B56] dark:text-[#82A88D]">
              <Layout className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Frontend Layer</span>
            </div>
            <h5 className="font-medium text-sm text-[#191C1B] dark:text-[#F4F3ED] mb-2">React + TypeScript UI</h5>
            <ul className="text-xs text-[#616763] dark:text-[#9BA49E] space-y-1.5">
              <li>• Material UI & MUI X DataGrid</li>
              <li>• MUI X Charts & Recharts</li>
              <li>• Agent Trace Logs & Stage History</li>
              <li>• Natural Language Q&A Chatbot</li>
            </ul>
          </div>
          <div className="mt-3 pt-2 border-t border-[#F0ECE1] dark:border-[#2E3631] text-[11px] code-mono text-[#4E6B56] dark:text-[#82A88D]">
            Zustand State · Axios Client
          </div>
        </div>

        {/* Layer 2: API & Multi-Agent Orchestration */}
        <div className="bg-white dark:bg-[#161917] rounded-lg p-4 border-2 border-[#C8D8CC] dark:border-[#354D3D] shadow-xs flex flex-col justify-between relative">
          <span className="absolute -top-2.5 right-3 bg-[#4E6B56] dark:bg-[#6B8E75] text-white dark:text-[#121413] text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Workflow
          </span>
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#4E6B56] dark:text-[#82A88D]">
              <Cpu className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Backend & Agent Graph</span>
            </div>
            <h5 className="font-medium text-sm text-[#191C1B] dark:text-[#F4F3ED] mb-2">FastAPI + LangGraph</h5>
            <ul className="text-xs text-[#616763] dark:text-[#9BA49E] space-y-1.5">
              <li>• 8-Stage Typed State Workflow</li>
              <li>• Google Gemini 2.5 Flash Summaries</li>
              <li>• Gemini 1.5 & rule-based fallbacks</li>
              <li>• FastAPI, Uvicorn & Pydantic</li>
            </ul>
          </div>
          <div className="mt-3 pt-2 border-t border-[#F0ECE1] dark:border-[#2E3631] text-[11px] code-mono text-[#4E6B56] dark:text-[#82A88D]">
            AgentState TypedDict Pipeline
          </div>
        </div>

        {/* Layer 3: Vector Index & Storage */}
        <div className="bg-white dark:bg-[#161917] rounded-lg p-4 border border-[#E8E5DD] dark:border-[#2E3631] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#4E6B56] dark:text-[#82A88D]">
              <Database className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Search & Persistence</span>
            </div>
            <h5 className="font-medium text-sm text-[#191C1B] dark:text-[#F4F3ED] mb-2">FAISS + Scikit-learn + MySQL</h5>
            <ul className="text-xs text-[#616763] dark:text-[#9BA49E] space-y-1.5">
              <li>• FAISS (Sentence Transformers all-MiniLM-L6-v2)</li>
              <li>• pdfplumber PDF Parsing & Pandas</li>
              <li>• RandomForestClassifier (100 trees)</li>
              <li>• MySQL metadata & pipeline audit history</li>
            </ul>
          </div>
          <div className="mt-3 pt-2 border-t border-[#F0ECE1] dark:border-[#2E3631] text-[11px] code-mono text-[#4E6B56] dark:text-[#82A88D]">
            SQLAlchemy ORM · Vector Index
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-[#EEF4F0] dark:bg-[#1A261E] border border-[#C8D8CC] dark:border-[#354D3D] flex items-center gap-2.5 text-xs text-[#3B5342] dark:text-[#82A88D]">
        <Sparkles className="w-4 h-4 shrink-0 text-[#4E6B56] dark:text-[#82A88D]" />
        <span>
          <strong>Workflow Summary:</strong> HR creates job opening → FastAPI triggers eight-stage LangGraph workflow → FAISS retrieves relevant profiles → Fit & readiness scoring runs → Gemini generates structured summaries → MySQL stores matches and pipeline state.
        </span>
      </div>
    </div>
  );
};
