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
    <div className="bg-[#F8F7F3] dark:bg-[#1C201E] border border-[#E8E5DD] dark:border-[#2E3631] rounded-xl p-5 md:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E8E5DD] dark:border-[#2E3631]">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#4E6B56] dark:text-[#82A88D]" />
          <h4 className="font-semibold text-base text-[#191C1B] dark:text-[#F4F3ED]">
            8-Stage LangGraph Workflow
          </h4>
        </div>
        <span className="code-mono text-xs text-[#616763] dark:text-[#9BA49E] bg-white dark:bg-[#161917] px-2.5 py-1 rounded border border-[#E8E5DD] dark:border-[#2E3631]">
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
                    ? 'bg-[#4E6B56] dark:bg-[#6B8E75] text-white dark:text-[#121413] shadow-xs'
                    : 'bg-white dark:bg-[#161917] text-[#616763] dark:text-[#9BA49E] hover:text-[#191C1B] dark:hover:text-[#F4F3ED] hover:bg-[#EEF4F0] dark:hover:bg-[#1A261E] border border-[#E8E5DD] dark:border-[#2E3631]'
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isActive ? 'bg-white/20 text-white dark:bg-[#121413]/20 dark:text-[#121413]' : 'bg-[#E8E5DD] dark:bg-[#2E3631] text-[#191C1B] dark:text-[#F4F3ED]'
                }`}>
                  {stage.step}
                </span>
                <span>{stage.name}</span>
              </button>
              {idx < stages.length - 1 && (
                <ChevronRight className="w-3.5 h-3.5 text-[#B8B3A4] dark:text-[#5E6862] shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Active Stage Deep-Dive Card */}
      <div className="bg-white dark:bg-[#161917] rounded-lg p-5 border border-[#E8E5DD] dark:border-[#2E3631] shadow-xs transition-all duration-300">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#4E6B56]/10 dark:bg-[#6B8E75]/15 text-[#4E6B56] dark:text-[#82A88D] flex items-center justify-center text-xs font-bold code-mono">
              0{selectedStage.step}
            </span>
            <h5 className="font-semibold text-lg text-[#191C1B] dark:text-[#F4F3ED]">
              {selectedStage.name}
            </h5>
          </div>
          <span className="code-mono text-xs font-medium px-2.5 py-1 bg-[#EEF4F0] dark:bg-[#1A261E] text-[#3B5342] dark:text-[#82A88D] rounded-md border border-[#C8D8CC] dark:border-[#354D3D]">
            {selectedStage.techOrMethod}
          </span>
        </div>

        <p className="text-sm md:text-base text-[#191C1B] dark:text-[#D5DAD6] leading-relaxed mb-3">
          {selectedStage.summary}
        </p>

        <div className="bg-[#FAF9F5] dark:bg-[#1C201E] rounded-md p-3 text-xs md:text-sm text-[#616763] dark:text-[#9BA49E] border border-[#E8E5DD] dark:border-[#2E3631] flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#4E6B56] dark:text-[#82A88D] shrink-0 mt-0.5" />
          <span>{selectedStage.details}</span>
        </div>

        {/* Step Navigation footer */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F0ECE1] dark:border-[#2E3631] text-xs text-[#616763] dark:text-[#9BA49E]">
          <span>Stage {selectedStage.step} of {stages.length}</span>
          <div className="flex items-center gap-2">
            {selectedStage.step > 1 && (
              <button
                type="button"
                onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
                className="hover:text-[#191C1B] dark:hover:text-[#F4F3ED] px-2 py-1 rounded hover:bg-[#F5F3EC] dark:hover:bg-[#222724] cursor-pointer"
              >
                Previous Stage
              </button>
            )}
            {selectedStage.step < stages.length && (
              <button
                type="button"
                onClick={() => setActiveStep(prev => Math.min(stages.length, prev + 1))}
                className="flex items-center gap-1 text-[#4E6B56] dark:text-[#82A88D] font-medium hover:text-[#3B5342] dark:hover:text-[#A3C7AD] px-2 py-1 rounded hover:bg-[#EEF4F0] dark:hover:bg-[#1A261E] cursor-pointer"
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
