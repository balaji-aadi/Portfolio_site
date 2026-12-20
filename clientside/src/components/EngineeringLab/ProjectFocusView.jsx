import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MdArrowBack,
  MdArrowForward,
  MdChevronLeft,
  MdChevronRight,
  MdPlayCircleOutline
} from "react-icons/md";

export const ProjectFocusView = ({
  project,
  index,
  total,
  onBackToConstellation,
  onPrevProject,
  onNextProject,
  onOpenCaseStudy
}) => {
  const [mediaError, setMediaError] = useState(false);

  if (!project) return null;

  const isVideo = project.media?.toLowerCase().endsWith(".mp4");
  const mediaUrl = project.media ? `${process.env.PUBLIC_URL || ""}/${project.media}` : null;

  const engineeringFocus = (project.engineeringHighlights || [])
    .slice(0, 3)
    .map((item) => item.title);

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-30 pointer-events-auto flex flex-col justify-between p-6 sm:p-10 md:px-16 md:py-10 text-left select-none overflow-y-auto lab-scrollbar"
    >
      {/* 1. TOP BAR: Back to Systems & System Index */}
      <div className="w-full flex items-center justify-between pb-4 border-b border-slate-200/80">
        <button
          onClick={onBackToConstellation}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-500 hover:text-[#E34234] transition-colors group"
        >
          <MdArrowBack size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO SYSTEMS MAP</span>
        </button>

        <span className="text-xs font-mono text-slate-500 uppercase tracking-widest font-semibold">
          SYSTEM 0{index + 1} / 0{total}
        </span>
      </div>

      {/* 2. MAIN SPLIT COMPOSITION */}
      <div className="w-full max-w-7xl mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center py-6">
        
        {/* LEFT: Editorial Typography & System Narrative (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E34234]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E34234]">
              SYSTEM 0{index + 1}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              {project.metadata?.type || project.tags}
            </span>
          </div>

          {/* Large Dominant Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-slate-900 font-inter tracking-tight leading-none">
            {project.title}
          </h1>

          {/* Classification & Narrative */}
          <div className="space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#E34234]">
              {project.tags || project.metadata?.type}
            </p>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl">
              {project.objective || project.subtitle || project.summary}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 max-w-lg">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-1 font-semibold">
                ROLE
              </span>
              <p className="text-xs font-bold text-slate-800 uppercase font-inter">
                {project.metadata?.role || "Full Stack Developer"}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-1 font-semibold">
                STATUS
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <p className="text-xs font-bold text-slate-800 uppercase font-inter">
                  {project.metadata?.status || "Production System"}
                </p>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="space-y-2 max-w-lg">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block font-semibold">
              TECHNOLOGY STACK
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(project.techStackPills || ["React", "Node.js"]).map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-mono font-medium text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Engineering Focus */}
          {engineeringFocus.length > 0 && (
            <div className="space-y-2 max-w-lg">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block font-semibold">
                ENGINEERING FOCUS
              </span>
              <ul className="space-y-1 text-xs text-slate-700 font-mono">
                {engineeringFocus.map((pt, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E34234]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Primary Action Button */}
          <div className="pt-2">
            <button
              onClick={() => onOpenCaseStudy(project.id)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 text-white hover:bg-[#E34234] text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-md group"
            >
              <span>VIEW CASE STUDY</span>
              <MdArrowForward size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* RIGHT: Real Project Visual (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.12)] relative group">
            {mediaUrl && !mediaError ? (
              isVideo ? (
                <div className="w-full h-full relative">
                  <video
                    src={mediaUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    onError={() => setMediaError(true)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/75 backdrop-blur-sm text-[9px] font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1 pointer-events-none">
                    <MdPlayCircleOutline size={13} className="text-[#E34234]" />
                    <span>LIVE PREVIEW</span>
                  </div>
                </div>
              ) : (
                <img
                  src={mediaUrl}
                  alt={project.title}
                  onError={() => setMediaError(true)}
                  className="w-full h-full object-cover"
                />
              )
            ) : (
              /* Fallback Topology Blueprint in crisp light style */
              <div className="w-full h-full p-8 flex flex-col justify-between bg-gradient-to-br from-slate-50 to-slate-100 text-slate-700">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-semibold">
                    SYSTEM TOPOLOGY // {project.id}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#E34234]" />
                </div>
                <p className="text-xs font-mono text-slate-800 line-clamp-3">
                  {project.architecture?.diagram || "Architecture Pipeline: Client UI → Express Gateway → Modular Services → DB"}
                </p>
                <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold">
                  PRODUCTION SYSTEM SPECIFICATION
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. BOTTOM BAR: Direct Previous / Next System Navigation */}
      <div className="w-full flex items-center justify-between pt-4 border-t border-slate-200/80 text-xs font-mono">
        <button
          onClick={onPrevProject}
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 uppercase tracking-wider transition-colors font-bold"
        >
          <MdChevronLeft size={20} />
          <span>PREVIOUS SYSTEM</span>
        </button>

        <span className="text-slate-400 font-bold tracking-widest">
          SYSTEM 0{index + 1} OF 0{total}
        </span>

        <button
          onClick={onNextProject}
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 uppercase tracking-wider transition-colors font-bold"
        >
          <span>NEXT SYSTEM</span>
          <MdChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectFocusView;
