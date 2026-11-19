import React, { useState } from 'react';
import type { WorkflowStage } from '../../types/portfolio';
import { CheckCircle2, ChevronRight, Layers, ArrowRight } from 'lucide-react';

interface LangGraphWorkflowProps {
  stages: WorkflowStage[];
}

export const LangGraphWorkflow: React.FC<LangGraphWorkflowProps> = ({ stages }) => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const selectedStage = stages.find(s => s.step === activeStep) || stages[0];

  return (
    <div className="bg-[#F8F7F3] border border-[#E8E5DD] rounded-xl p-5 md:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E8E5DD]">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#4E6B56]" />
          <h4 className="font-semibold text-base text-[#191C1B]">
            8-Stage LangGraph State Machine
          </h4>
        </div>
        <span className="code-mono text-xs text-[#616763] bg-white px-2.5 py-1 rounded border border-[#E8E5DD]">
          Shared AgentState TypedDict
        </span>
      </div>

      {/* Pipeline Step Badges (Horizontal scroll on mobile) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-5 scrollbar-thin">
        {stages.map((stage, idx) => {
          const isActive = stage.step === activeStep;
          return (
            <React.Fragment key={stage.step}>
              <button
                type="button"
                onClick={() => setActiveStep(stage.step)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#4E6B56] text-white shadow-xs'
                    : 'bg-white text-[#616763] hover:text-[#191C1B] hover:bg-[#EEF4F0] border border-[#E8E5DD]'
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#E8E5DD] text-[#191C1B]'
                }`}>
                  {stage.step}
                </span>
                <span>{stage.name}</span>
              </button>
              {idx < stages.length - 1 && (
                <ChevronRight className="w-3.5 h-3.5 text-[#B8B3A4] shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Active Stage Deep-Dive Card */}
      <div className="bg-white rounded-lg p-5 border border-[#E8E5DD] shadow-xs transition-all duration-300">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#4E6B56]/10 text-[#4E6B56] flex items-center justify-center text-xs font-bold code-mono">
              0{selectedStage.step}
            </span>
            <h5 className="font-semibold text-lg text-[#191C1B]">
              {selectedStage.name}
            </h5>
          </div>
          <span className="code-mono text-xs font-medium px-2.5 py-1 bg-[#EEF4F0] text-[#3B5342] rounded-md border border-[#C8D8CC]">
            {selectedStage.techOrMethod}
          </span>
        </div>

        <p className="text-sm md:text-base text-[#191C1B] leading-relaxed mb-3">
          {selectedStage.summary}
        </p>

        <div className="bg-[#FAF9F5] rounded-md p-3 text-xs md:text-sm text-[#616763] border border-[#E8E5DD] flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#4E6B56] shrink-0 mt-0.5" />
          <span>{selectedStage.details}</span>
        </div>

        {/* Step Navigation footer */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F0ECE1] text-xs text-[#616763]">
          <span>Stage {selectedStage.step} of {stages.length}</span>
          <div className="flex items-center gap-2">
            {selectedStage.step > 1 && (
              <button
                type="button"
                onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
                className="hover:text-[#191C1B] px-2 py-1 rounded hover:bg-[#F5F3EC] cursor-pointer"
              >
                Previous Stage
              </button>
            )}
            {selectedStage.step < stages.length && (
              <button
                type="button"
                onClick={() => setActiveStep(prev => Math.min(stages.length, prev + 1))}
                className="flex items-center gap-1 text-[#4E6B56] font-medium hover:text-[#3B5342] px-2 py-1 rounded hover:bg-[#EEF4F0] cursor-pointer"
              >
                Next Stage <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
