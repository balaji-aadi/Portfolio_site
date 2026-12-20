import React from "react";
import { motion } from "framer-motion";
import { MdArrowForward } from "react-icons/md";

export const StageOverlayUI = ({
  stage,
  onNextStage,
  totalProjects
}) => {
  const transition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 md:p-14 z-10">
      {/* Top Telemetry Header (Clean Light Mode) */}
      <div className="w-full flex items-center justify-between text-xs font-mono">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-slate-200 shadow-sm backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#E34234] animate-ping" />
          <span className="text-slate-900 font-bold uppercase tracking-widest text-[10px]">
            {stage === 2
              ? `STAGE 03 // BUILT SYSTEMS • ${totalProjects} ARCHITECTURES DEPLOYED`
              : `ENGINEERING SYSTEMS LAB // STAGE 0${stage + 1}`}
          </span>
        </div>

        <span className="text-slate-600 font-mono tracking-wider hidden sm:block font-bold">
          BALAJI AADESH • 2021—2025
        </span>
      </div>

      {/* Left-Aligned Editorial Narrative (3D model sits unblocked on the right/center!) */}
      <div className="w-full max-w-7xl mx-auto flex items-center flex-1 my-auto">
        <div className="max-w-lg lg:max-w-xl text-left pointer-events-auto pl-2 sm:pl-6 lg:pl-10">
          {/* ================= STAGE 01: SOFTWARE ================= */}
          {stage === 0 && (
            <motion.div
              key="stage-software"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={transition}
              className="space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono font-black tracking-[0.25em] uppercase text-[#E34234] block">
                  STAGE 01 // THE FOUNDATION
                </span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-slate-950 tracking-tight leading-none font-sans">
                  SOFTWARE.
                </h2>
              </div>

              <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed max-w-md">
                "Building interfaces, APIs, CRM workflows, and full-stack software systems."
              </p>

              {/* Supported Stack Chips */}
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-mono tracking-widest text-slate-600 uppercase block font-black">
                  CORE STACK & PLATFORMS
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Enterprise CRM", "React", "Next.js", "Node.js", "PostgreSQL", "REST APIs"].map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-white/90 border border-slate-300 text-xs font-mono font-bold text-slate-900 shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onNextStage}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-950 text-white hover:bg-[#E34234] text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-md group"
                >
                  <span>EVOLVE TO SYSTEMS</span>
                  <MdArrowForward size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ================= STAGE 02: SYSTEMS ================= */}
          {stage === 1 && (
            <motion.div
              key="stage-systems"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={transition}
              className="space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono font-black tracking-[0.25em] uppercase text-[#E34234] block">
                  STAGE 02 // ARCHITECTURAL INTEGRATION
                </span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-slate-950 tracking-tight leading-none font-sans">
                  SYSTEMS.
                </h2>
              </div>

              <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed max-w-md">
                "Connecting multi-branch sales pipelines, live tracking, and scalable backend infrastructure."
              </p>

              {/* Systems Engineering Focus */}
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-mono tracking-widest text-slate-600 uppercase block font-black">
                  SYSTEM CAPABILITIES
                </span>
                <div className="flex flex-wrap gap-2">
                  {["CRM PIPELINES", "APIs", "AUTH", "POSTGRESQL", "CACHING", "REAL-TIME", "SCALABILITY"].map((cap, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-white/90 border border-slate-300 text-xs font-mono font-bold text-slate-900 shadow-2xs"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onNextStage}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-950 text-white hover:bg-[#E34234] text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-md group"
                >
                  <span>ENTER BUILT SYSTEMS</span>
                  <MdArrowForward size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ================= STAGE 03: BUILT SYSTEMS ================= */}
          {/* Constellation view: clean and unobstructed */}
          {stage === 2 && null}

          {/* ================= STAGE 04: INTELLIGENCE ================= */}
          {stage === 3 && (
            <motion.div
              key="stage-intelligence"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={transition}
              className="space-y-6"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#E34234] text-[10px] font-mono font-black tracking-widest uppercase">
                  EXPLORING // FUTURE LEARNING DIRECTION
                </div>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-slate-950 tracking-tight leading-none font-sans">
                  INTELLIGENCE.
                </h2>
              </div>

              <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed max-w-md">
                "Expanding from deterministic software systems toward systems that can perceive, learn and make decisions."
              </p>

              <div className="pt-2">
                <button
                  onClick={onNextStage}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-950 text-white hover:bg-[#E34234] text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-md group"
                >
                  <span>REVEAL ROBOTICS VISION</span>
                  <MdArrowForward size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ================= STAGE 05: ROBOTICS & FINAL VISION ================= */}
          {stage === 4 && (
            <motion.div
              key="stage-robotics"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={transition}
              className="space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono font-black tracking-[0.25em] uppercase text-[#E34234] block">
                  STAGE 05 // THE LONG-TERM HORIZON
                </span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-slate-950 tracking-tight leading-none font-sans">
                  FROM CODE <br />
                  TO MACHINES.
                </h2>
              </div>

              {/* Triad Summary (Clean Light Mode) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white/90 border border-slate-200 shadow-sm text-xs font-mono">
                <div className="space-y-1">
                  <span className="text-[#E34234] font-black block text-[11px]">TODAY</span>
                  <p className="text-slate-800 font-medium">Building scalable software systems & web platforms.</p>
                </div>
                <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-3">
                  <span className="text-sky-600 font-black block text-[11px]">NEXT</span>
                  <p className="text-slate-800 font-medium">Exploring intelligent systems & neural models.</p>
                </div>
                <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-3">
                  <span className="text-emerald-600 font-black block text-[11px]">VISION</span>
                  <p className="text-slate-800 font-medium">Software that can perceive, reason and interact with the physical world.</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom spacer */}
      <div className="h-8" />
    </div>
  );
};

export default StageOverlayUI;
