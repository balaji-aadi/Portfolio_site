import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import { MdArrowOutward, MdClose, MdChevronLeft, MdChevronRight, MdHistory, MdSecurity, MdArchitecture, MdTerminal } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import TransitionEffect from "./TransitionEffect";
import { modernProjects } from "./projectList";

// --- 🏷️ SUBTLE WATERMARK ---
const Watermark = () => (
  <div className="fixed bottom-10 right-14 z-[100] pointer-events-none select-none opacity-20">
    <span className="text-[12px] font-black uppercase tracking-[1.5em] text-neutral-400 font-inter">Aadi.</span>
  </div>
);

// --- 🛡️ COMPONENT-LEVEL "PROP-LOCK" (Isolated Case Study) ---
const ProjectCaseStudy = ({ project, onClose, onNext, onPrev }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const st = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (scrollRef.current) {
            scrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, 60);
    return () => clearTimeout(st);
  }, [project.id]);

  const RenderMedia = ({ src }) => {
    const isVideo = src?.toLowerCase().endsWith(".mp4");
    if (isVideo) {
        return (
            <video 
                key={src} src={`/${src}`} autoPlay loop muted playsInline 
                poster={`/${project.media.replace('.mp4', '.png')}`} 
                className="w-full h-full object-cover" 
            />
        );
    }
    return <img src={`/${src}`} alt="" className="w-full h-full object-cover" />;
  };

  const CaseSection = ({ title, items, tag }) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="mt-12 md:mt-40 first:mt-12 w-full text-left border-t border-black/5 pt-20">
        <div className="flex flex-col gap-4 mb-24 md:mb-32">
            <p className="text-[10px] font-black tracking-[0.8em] text-neutral-300 uppercase font-inter">{tag || "Narrative"}</p>
            <h3 className="text-3xl md:text-5xl font-inter font-black text-gray-950 tracking-tight uppercase leading-none">{title}</h3>
        </div>

        <div className="space-y-32 md:space-y-56">
          {items.map((item, idx) => (
            <div 
                key={idx} 
                className={`flex ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 md:gap-24 items-center w-full px-4 md:px-0 transition-all duration-700 ease-in-out`}
            >
                {/* Media Board */}
                <div className="w-full lg:w-1/2 aspect-video rounded-xl md:rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-2 md:p-3 border border-black/5 group hover:scale-[1.02] transition-transform duration-500">
                    <div className="w-full h-full rounded-lg md:rounded-[2rem] overflow-hidden bg-black/5 relative">
                        <RenderMedia src={item.media} />
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </div>
                </div>

                {/* Text Data */}
                <div className={`w-full lg:w-1/2 text-left space-y-6 md:space-y-8 ${idx % 2 === 0 ? "lg:pl-12" : "lg:pr-12"}`}>
                    <div className="space-y-2">
                        <p className="text-[10px] font-black tracking-[0.5em] uppercase text-rose-500 font-inter">{idx + 1} / {items.length}</p>
                        <h4 className="text-2xl md:text-4xl font-inter font-black text-gray-950 tracking-tighter uppercase leading-tight">{item.title}</h4>
                    </div>
                    <p className="text-base md:text-xl text-neutral-500 leading-[1.8] font-inter font-normal antialiased max-w-2xl">{item.description}</p>
                    
                    <div className="flex items-center gap-4 pt-4">
                        <div className="w-12 h-[1px] bg-black/10"></div>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-300">Detailed Report</span>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <motion.div 
        key={project.id}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center w-full min-h-screen bg-white z-40"
    >
        <div className="w-full max-w-[1300px] px-4">
            <div className="bg-white/40 backdrop-blur-[60px] rounded-xl md:rounded-[1.5rem] border border-black/5 overflow-hidden flex flex-col shadow-2xl h-[88vh] max-h-[1000px]">
                {/* Header Nav */}
                <div className="flex justify-between items-center p-6 border-b border-black/5 backdrop-blur-3xl bg-white/95 shrink-0 z-10">
                    <div className="flex gap-4">
                        <button onClick={onPrev} className="p-4 bg-black/5 hover:bg-black/10 rounded-full transition-all text-gray-800"><MdChevronLeft size={24} /></button>
                        <button onClick={onNext} className="p-4 bg-black/5 hover:bg-black/10 rounded-full transition-all text-gray-800"><MdChevronRight size={24} /></button>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.8em] text-neutral-400 font-inter">{project.title}</span>
                    <button onClick={onClose} className="p-4 bg-black text-white hover:bg-gray-800 rounded-full transition-all shadow-lg"><MdClose size={24} /></button>
                </div>

                {/* SCROLLABLE CASE STUDY */}
                <div 
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-16 bg-white/40 scroll-smooth items-center flex flex-col pt-16 md:pt-20 overflow-x-hidden"
                >
                    <div className="max-w-[1300px] w-full pb-12">
                        
                        {/* ⚖️ TWO-SIDED HEADER SYNC ⚖️ */}
                        <div className="mb-10 text-left space-y-16">
                            <h1 className="text-6xl md:text-[6.5rem] xl:text-[7.5rem] font-inter font-black leading-[0.8] text-gray-950 antialiased tracking-tighter uppercase">{project.title}</h1>
                            
                            <div className="grid grid-cols-2 lg:grid-cols-2 gap-16 md:gap-24 items-start">
                                {/* LEFT META */}
                                <div className="space-y-8">
                                    <p className="text-[10px] font-black tracking-[0.8em] uppercase text-neutral-300 font-inter">Global Objective</p>
                                    <h4 className="text-3xl font-semibold text-gray-800 font-inter leading-relaxed">{project.objective}</h4>
                                </div>

                                {/* RIGHT STRATEGY */}
                                <div className="space-y-8">
                                    <p className="text-[10px] font-black tracking-[0.8em] uppercase text-neutral-400 font-inter">Core System Narrative</p>
                                    <p className="text-lg text-neutral-500 font-inter font-normal leading-[1.8] antialiased">{project.summary}</p>
                                </div>
                            </div>
                        </div>

                        {/* MODULAR SECTIONS */}
                        <CaseSection title="Technical Highlights" items={project.highlights} tag="Study 01" />
                        <CaseSection title="System Challenges" items={project.challenges} tag="Study 02" />
                        <CaseSection title="Security Governance" items={project.security} tag="Study 03" />

                        {/* ARCHITECTURE BLOCKS */}
                        {(project.systemDesign || project.devops) && (
                            <div className="mt-28 py-20 border-y border-black/5 w-full text-left grid grid-cols-2 lg:grid-cols-2 gap-16 md:gap-24">
                                {project.systemDesign && (
                                    <div className="space-y-10">
                                        <div className="flex items-center gap-4">
                                            <div className="p-4 bg-black/5 rounded-xl text-gray-800"><MdArchitecture size={24} /></div>
                                            <h4 className="text-2xl font-inter font-black text-gray-950 uppercase tracking-tight">System Design</h4>
                                        </div>
                                        <p className="text-lg text-neutral-500 font-inter font-normal leading-[1.8]">{project.systemDesign}</p>
                                    </div>
                                )}
                                {project.devops && (
                                    <div className="space-y-10">
                                        <div className="flex items-center gap-4">
                                            <div className="p-4 bg-black/5 rounded-xl text-gray-800"><MdTerminal size={24} /></div>
                                            <h4 className="text-2xl font-inter font-black text-gray-950 uppercase tracking-tight">Infrastructure</h4>
                                        </div>
                                        <p className="text-lg text-neutral-500 font-inter font-normal leading-[1.8]">{project.devops}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ACTIONS */}
                        <div className="mt-32 flex flex-col md:flex-row gap-8 w-full pb-20">
                            {project.links?.live && (
                                <Link to={project.links.live} target="_blank" className="flex-[2] text-center bg-gray-950 text-white py-12 rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-4 font-inter text-lg">Launch Interaction <MdArrowOutward size={24} /></Link>
                            )}
                            {project.links?.github && (
                                <Link to={project.links.github} target="_blank" className="flex-1 text-center bg-black/5 text-gray-800 py-12 rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-black/10 transition-all font-inter text-lg">View Source Code</Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
  );
};

// --- 🏙️ MAIN PROJECT MATRIX ENGINE ---
const ModernProjectsView = () => {
  const [selectedId, setSelectedId] = useState(modernProjects[0].id);
  const [viewMode, setViewMode] = useState("list"); 
  const [isSelectionLocked, setIsSelectionLocked] = useState(false);

  const activeProject = useMemo(() => {
    return modernProjects.find(p => p.id === selectedId) || modernProjects[0];
  }, [selectedId]);

  const selectAndOpen = (id) => {
    if (isSelectionLocked) return;
    setIsSelectionLocked(true);
    setSelectedId(id);
    setViewMode("details");
    setTimeout(() => setIsSelectionLocked(false), 850);
  };

  const navigateTo = (direction) => {
    const currentIndex = modernProjects.findIndex(p => p.id === selectedId);
    let nextIndex;
    if (direction === "next") {
        nextIndex = (currentIndex + 1) % modernProjects.length;
    } else {
        nextIndex = (currentIndex - 1 + modernProjects.length) % modernProjects.length;
    }
    setSelectedId(modernProjects[nextIndex].id);
  };

  const RenderRegistyMedia = ({ src }) => {
    const isVideo = src?.toLowerCase().endsWith(".mp4");
    if (isVideo) {
        return (
            <video 
                key={src} src={`/${src}`} autoPlay loop muted playsInline 
                poster={`/${activeProject.media.replace('.mp4', '.png')}`} 
                className="w-full h-full object-cover" 
            />
        );
    }
    return <img src={`/${src}`} alt="" className="w-full h-full object-cover" />;
  };

  return (
    <div className="relative w-full min-h-screen bg-white font-inter select-none pb-24 overflow-x-hidden flex flex-col items-center">
      <TransitionEffect />
      <Watermark />
      
      {/* VERTICAL BLUEPRINT BACKGROUND */}
      <div className="absolute inset-0 z-0 flex justify-center gap-12 md:gap-20 opacity-[0.03] pointer-events-none">
        {[...Array(12)].map((_, i) => (
            <div key={i} className="w-[1px] h-full bg-black"></div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "list" ? (
          <motion.div 
              key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full flex flex-col items-center overflow-x-hidden"
          >
              <div className="w-full max-w-7xl text-center z-20 relative pt-12">
                  <h1 className="text-4xl sm:text-6xl mb-[1rem] md:text-[5.5rem] font-inter font-black leading-[0.9] text-gray-950 antialiased tracking-tight uppercase">
                      Software Engineer | <br className="hidden md:block"/> Scalable Systems 
                  </h1>
                  <div className="flex flex-col items-center mb-8">
                      <div className="w-32 h-[1px] bg-black/10"></div>
                      <p className="text-gray-500 text-[10px] md:text-xs font-black tracking-widest py-8 uppercase font-inter">
                          👉 Shipping scalable, production-ready applications since 2021
                      </p>
                      <div className="w-32 h-[1px] bg-black/10"></div>
                  </div>
              </div>

              <div className="relative z-10 w-full max-w-[1450px] px-6 md:px-12 flex flex-col xl:flex-row gap-8 xl:gap-16 items-center xl:items-stretch min-h-[65vh]">
                  {/* LEFT: Project Board */}
                  <div className="w-full xl:w-[46%] flex items-center justify-center relative py-4">
                      <div className="relative w-full aspect-[16/11]">
                          <div className="absolute top-0 left-0 right-0 bottom-0 bg-white shadow-[0_40px_90px_rgba(0,0,0,0.06)] border border-black/5 rounded-xl p-4 overflow-hidden">
                              <div className="w-full h-full bg-[#0a0a0c] overflow-hidden relative shadow-inner">
                                  <RenderRegistyMedia src={activeProject.media} />
                              </div>
                          </div>
                      </div>
                  </div>
                  {/* RIGHT: Selection Matrix (Densified) */}
                  <div className="w-full xl:w-[54%] flex items-center justify-center relative">
                      <div className="w-full bg-white/40 backdrop-blur-[60px] rounded-xl border border-black/5 overflow-hidden flex flex-col shadow-2xl h-[80vh] max-h-[850px]">
                          <div className="relative pt-16 md:pt-18 px-12 md:px-16 flex flex-col h-full overflow-hidden">
                              <h2 className="text-gray-400 text-[8px] font-black mb-10 tracking-[0.8em] uppercase font-inter text-left px-2">Technical Matrix Ref.</h2>
                              <div className="flex-1 overflow-y-auto space-y-10 pr-4 custom-scrollbar pb-24">
                                  {modernProjects.map((proj) => (
                                      <div 
                                          key={proj.id}
                                          className={`group cursor-pointer transition-all duration-300 relative text-left py-1.5 ${selectedId === proj.id ? "opacity-100 translate-x-4" : "opacity-15 hover:opacity-100 translate-x-0"}`}
                                          onMouseEnter={() => !isSelectionLocked && setSelectedId(proj.id)}
                                          onClick={() => selectAndOpen(proj.id)}
                                      >
                                          <h2 className="text-gray-900 text-4xl sm:text-6xl md:text-[4rem] font-inter font-black leading-[0.85] antialiased group-hover:text-rose-600 transition-colors uppercase tracking-tight">{proj.title}</h2>
                                          <p className="text-gray-500 text-[9px] tracking-[0.5em] font-black mt-2.5 uppercase font-inter border-t border-black/5 pt-2.5 inline-block">{proj.tags}</p>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </motion.div>
        ) : (
          <ProjectCaseStudy 
            key={activeProject.id} 
            project={activeProject} 
            onClose={() => setViewMode("list")}
            onNext={() => navigateTo("next")}
            onPrev={() => navigateTo("prev")}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ModernProjectsView;
