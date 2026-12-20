import React from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

export const LabNavigation = ({
  stage,
  setStage,
  stages = [],
  projects = [],
  selectedProjectId,
  onSelectProject
}) => {
  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-full max-w-3xl px-4 pointer-events-none select-none">
      {/* Sleek, Centered Navigation Dock (Light Mode, Zero Wastage) */}
      <div className="flex items-center justify-between gap-3 px-3 py-1.5 rounded-xl bg-white/95 border border-slate-300 shadow-[0_8px_25px_rgba(0,0,0,0.08)] backdrop-blur-xl pointer-events-auto">
        
        {/* Stage Navigation */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setStage(Math.max(0, stage - 1))}
            disabled={stage === 0}
            className="p-1 rounded-md hover:bg-slate-100 text-slate-700 hover:text-slate-950 disabled:opacity-25 disabled:pointer-events-none transition-colors"
            title="Previous Stage"
          >
            <MdChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-1">
            {stages.map((st, i) => {
              const isActive = stage === i;
              return (
                <button
                  key={st.id}
                  onClick={() => {
                    setStage(i);
                    if (i !== 2 && onSelectProject) onSelectProject(null);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-150 ${
                    isActive
                      ? "bg-slate-950 text-white font-bold shadow-xs"
                      : "hover:bg-slate-100 text-slate-700 hover:text-slate-950 font-semibold"
                  }`}
                >
                  <span className={`text-[11px] font-mono font-bold ${isActive ? "text-[#E34234]" : "text-slate-500"}`}>
                    0{i + 1}
                  </span>
                  <span className="text-[11px] font-sans font-bold tracking-wider uppercase hidden sm:inline">
                    {st.label}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setStage(Math.min(stages.length - 1, stage + 1))}
            disabled={stage === stages.length - 1}
            className="p-1 rounded-md hover:bg-slate-100 text-slate-700 hover:text-slate-950 disabled:opacity-25 disabled:pointer-events-none transition-colors"
            title="Next Stage"
          >
            <MdChevronRight size={20} />
          </button>
        </div>

        {/* Quick Project Jump Badges in Stage 2 (Built Systems) */}
        {stage === 2 && (
          <div className="flex items-center gap-1 pl-2 border-l border-slate-300">
            {projects.map((p, idx) => {
              const isSelected = p.id === selectedProjectId;
              const shortLabels = [
                "01 CRM",
                "02 ESS",
                "03 DELIVERY",
                "04 AGRI",
                "05 BOOKING",
                "06 OUTBOX",
                "07 KHAYATE",
                "08 ERP"
              ];
              const label = shortLabels[idx] || `0${idx + 1}`;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectProject(p.id)}
                  className={`px-2 py-1 rounded-md text-[10px] font-mono font-bold transition-all ${
                    isSelected
                      ? "bg-[#E34234] text-white shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-950"
                  }`}
                  title={p.title}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default LabNavigation;
