import React from 'react';
import { Database, Cpu, Layout, Sparkles, Server } from 'lucide-react';

export const ArchitectureMap: React.FC = () => {
  return (
    <div className="bg-[#FAF9F5] border border-[#E8E5DD] rounded-xl p-5 md:p-6 my-6">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E8E5DD]">
        <Server className="w-5 h-5 text-[#4E6B56]" />
        <h4 className="font-semibold text-base text-[#191C1B]">
          System Architecture & Data Flow
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Layer 1: Client / UI */}
        <div className="bg-white rounded-lg p-4 border border-[#E8E5DD] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#4E6B56]">
              <Layout className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Frontend Layer</span>
            </div>
            <h5 className="font-medium text-sm text-[#191C1B] mb-2">React + TypeScript UI</h5>
            <ul className="text-xs text-[#616763] space-y-1.5">
              <li>• Material UI & MUI X DataGrid</li>
              <li>• Recharts Analytics Dashboards</li>
              <li>• Stage-by-Stage Agent Trace Visualizer</li>
              <li>• Natural Language Recruiter Chatbot</li>
            </ul>
          </div>
          <div className="mt-3 pt-2 border-t border-[#F0ECE1] text-[11px] code-mono text-[#4E6B56]">
            Zustand State · Axios Client
          </div>
        </div>

        {/* Layer 2: API & Multi-Agent Orchestration */}
        <div className="bg-white rounded-lg p-4 border-2 border-[#C8D8CC] shadow-xs flex flex-col justify-between relative">
          <span className="absolute -top-2.5 right-3 bg-[#4E6B56] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Core Engine
          </span>
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#4E6B56]">
              <Cpu className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Backend & Agent Graph</span>
            </div>
            <h5 className="font-medium text-sm text-[#191C1B] mb-2">FastAPI + LangGraph</h5>
            <ul className="text-xs text-[#616763] space-y-1.5">
              <li>• 8-Stage Typed State Machine</li>
              <li>• Google Gemini 2.5 Flash Synthesis</li>
              <li>• Rule-based offline fallbacks</li>
              <li>• Asynchronous API routing & Pydantic</li>
            </ul>
          </div>
          <div className="mt-3 pt-2 border-t border-[#F0ECE1] text-[11px] code-mono text-[#4E6B56]">
            AgentState TypedDict Pipeline
          </div>
        </div>

        {/* Layer 3: Vector Index & Storage */}
        <div className="bg-white rounded-lg p-4 border border-[#E8E5DD] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#4E6B56]">
              <Database className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Search & Persistence</span>
            </div>
            <h5 className="font-medium text-sm text-[#191C1B] mb-2">FAISS + Scikit-Learn + MySQL</h5>
            <ul className="text-xs text-[#616763] space-y-1.5">
              <li>• FAISS (SentenceTransformers all-MiniLM-L6-v2)</li>
              <li>• 2,400+ resume vector index</li>
              <li>• RandomForestClassifier (100 trees)</li>
              <li>• MySQL candidate metadata & audit logs</li>
            </ul>
          </div>
          <div className="mt-3 pt-2 border-t border-[#F0ECE1] text-[11px] code-mono text-[#4E6B56]">
            SQLAlchemy ORM · Vector Store
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-[#EEF4F0] border border-[#C8D8CC] flex items-center gap-2.5 text-xs text-[#3B5342]">
        <Sparkles className="w-4 h-4 shrink-0 text-[#4E6B56]" />
        <span>
          <strong>Data Flow:</strong> Recruiter submits job criteria → FastAPI triggers LangGraph → FAISS retrieves top profiles via cosine similarity → ML RandomForest predicts candidate index → Gemini synthesizes structured summary → MySQL persists trace and shortlist.
        </span>
      </div>
    </div>
  );
};
