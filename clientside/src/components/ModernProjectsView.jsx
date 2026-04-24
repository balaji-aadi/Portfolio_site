import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import { MdArrowOutward, MdClose, MdChevronLeft, MdChevronRight, MdHistory, MdSecurity, MdArchitecture, MdTerminal, MdFullscreen } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import TransitionEffect from "./TransitionEffect";
import { modernProjects } from "./projectList";

// --- 🏷️ SUBTLE WATERMARK ---
const Watermark = () => (
  <div className="fixed bottom-10 right-14 z-[100] pointer-events-none select-none opacity-20 hidden md:block">
    <span className="text-[12px] font-black uppercase tracking-[1.5em] text-neutral-400 font-inter">Aadi.</span>
  </div>
);

// --- 🖼️ LIGHTBOX COMPONENT ---
const Lightbox = ({ src, onClose }) => {
    if (!src) return null;
    const isVideo = src.toLowerCase().endsWith(".mp4");

    return (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={onClose}
        >
            <button className="absolute top-8 right-8 text-white hover:scale-110 transition-transform p-4 bg-white/10 rounded-full">
                <MdClose size={32} />
            </button>
            <div className="w-full h-full flex items-center justify-center relative" onClick={e => e.stopPropagation()}>
                {isVideo ? (
                    <video src={`/${src}`} autoPlay controls className="max-w-full max-h-full rounded-xl shadow-2xl" />
                ) : (
                    <img src={`/${src}`} alt="Full view" className="max-w-full max-h-full object-contain rounded-xl shadow-2xl" />
                )}
            </div>
        </motion.div>
    );
};

// --- 🛡️ COMPONENT-LEVEL "PROP-LOCK" (Isolated Case Study) ---
const ProjectCaseStudy = ({ project, onClose, onNext, onPrev }) => {
  const scrollRef = useRef(null);
  const [activeMedia, setActiveMedia] = useState(null);

  useEffect(() => {
    const st = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (scrollRef.current) {
            scrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, 60);
    return () => clearTimeout(st);
  }, [project.id]);

  const RenderMedia = ({ src, className = "" }) => {
    const isVideo = src?.toLowerCase().endsWith(".mp4");
    return (
        <div 
            className={`relative group cursor-pointer overflow-hidden rounded-xl bg-black/5 ${className}`}
            onClick={() => setActiveMedia(src)}
        >
            {isVideo ? (
                <video 
                    key={src} src={`/${src}`} autoPlay loop muted playsInline 
                    className="w-full h-full object-cover" 
                />
            ) : (
                <img src={`/${src}`} alt="" className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white scale-75 group-hover:scale-100 transition-transform">
                    <MdFullscreen size={24} />
                </div>
            </div>
        </div>
    );
  };

  const CaseSection = ({ title, items, tag }) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="mt-20 md:mt-40 first:mt-12 w-full text-left border-t border-black/5 pt-16 md:pt-20">
        <div className="flex flex-col gap-4 mb-16 md:mb-32">
            <p className="text-[10px] font-black tracking-[0.8em] text-neutral-300 uppercase font-inter">{tag || "Narrative"}</p>
            <h3 className="text-3xl md:text-5xl font-inter font-black text-gray-950 tracking-tight uppercase leading-none">{title}</h3>
        </div>

        <div className="space-y-32 md:space-y-56">
          {items.map((item, idx) => (
            <div 
                key={idx} 
                className={`flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 md:gap-24 items-center w-full transition-all duration-700 ease-in-out`}
            >
                {/* Media Board */}
                <div className="w-full lg:w-1/2 flex flex-col gap-4">
                    {Array.isArray(item.media) ? (
                        <div className="relative group/media">
                            <div 
                                className="flex gap-4 w-full overflow-x-auto pb-4 no-scrollbar snap-x"
                                onScroll={(e) => {
                                    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
                                    const index = Math.round((scrollLeft / (scrollWidth - clientWidth)) * (item.media.length - 1));
                                    const indicator = document.getElementById(`media-indicator-${idx}-${item.title}`);
                                    if (indicator) indicator.innerText = `${index + 1} / ${item.media.length}`;
                                }}
                            >
                                {item.media.map((m, mIdx) => (
                                    <RenderMedia key={mIdx} src={m} className="min-w-[280px] md:min-w-[400px] aspect-video snap-start" />
                                ))}
                            </div>
                            <div className="flex justify-start mt-2">
                                <span id={`media-indicator-${idx}-${item.title}`} className="text-[10px] font-black tracking-widest text-rose-500 bg-rose-50 px-3 py-1 rounded-full uppercase">
                                    1 / {item.media.length}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <RenderMedia src={item.media} className="aspect-video" />
                    )}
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
        <AnimatePresence>
            {activeMedia && <Lightbox src={activeMedia} onClose={() => setActiveMedia(null)} />}
        </AnimatePresence>

        <div className="w-full max-w-[1400px] px-4 md:px-6">
            <div className="bg-white/40 backdrop-blur-[60px] rounded-xl md:rounded-[2.5rem] border border-black/5 overflow-hidden flex flex-col shadow-2xl h-[92vh] md:h-[88vh] max-h-[1000px] my-4">
                {/* Header Nav */}
                <div className="flex justify-between items-center p-3 md:p-6 border-b border-black/5 backdrop-blur-3xl bg-white/95 shrink-0 z-10">
                    <div className="flex gap-2">
                        <button onClick={onPrev} className="p-2 md:p-3 bg-black/5 hover:bg-black/10 rounded-full transition-all text-gray-800"><MdChevronLeft size={20} /></button>
                        <button onClick={onNext} className="p-2 md:p-3 bg-black/5 hover:bg-black/10 rounded-full transition-all text-gray-800"><MdChevronRight size={20} /></button>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 font-inter truncate px-4 hidden sm:block">{project.title}</span>
                    <button onClick={onClose} className="p-2 md:p-3 bg-black text-white hover:bg-gray-800 rounded-full transition-all shadow-lg"><MdClose size={20} /></button>
                </div>

                {/* SCROLLABLE CASE STUDY */}
                <div 
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-16 bg-white/40 scroll-smooth items-center flex flex-col pt-12 md:pt-20 overflow-x-hidden"
                >
                    <div className="max-w-[1300px] w-full pb-12">
                        
                        {/* ⚖️ TWO-SIDED HEADER SYNC ⚖️ */}
                        <div className="mb-10 text-left space-y-8 md:space-y-16">
                            <h1 className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-inter font-black leading-tight text-gray-950 antialiased tracking-tighter uppercase">{project.title}</h1>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-start">
                                {/* LEFT META */}
                                <div className="space-y-4 md:space-y-8">
                                    <p className="text-[10px] font-black tracking-[0.8em] uppercase text-neutral-300 font-inter">Global Objective</p>
                                    <h4 className="text-xl md:text-3xl font-semibold text-gray-800 font-inter leading-relaxed">{project.objective}</h4>
                                </div>

                                {/* RIGHT STRATEGY */}
                                <div className="space-y-4 md:space-y-8">
                                    <p className="text-[10px] font-black tracking-[0.8em] uppercase text-neutral-400 font-inter">Core System Narrative</p>
                                    <p className="text-base md:text-lg text-neutral-500 font-inter font-normal leading-[1.8] antialiased">{project.summary}</p>
                                </div>
                            </div>
                        </div>

                        {/* MODULAR SECTIONS */}
                        <CaseSection title="Technical Highlights" items={project.highlights} tag="Study 01" />
                        <CaseSection title="System Challenges" items={project.challenges} tag="Study 02" />
                        <CaseSection title="Security Governance" items={project.security} tag="Study 03" />

                        {/* ARCHITECTURE BLOCKS */}
                        {(project.systemDesign || project.devops) && (
                            <div className="mt-20 md:mt-28 py-16 md:py-20 border-y border-black/5 w-full text-left grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24">
                                {project.systemDesign && (
                                    <div className="space-y-6 md:space-y-10">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 md:p-4 bg-black/5 rounded-xl text-gray-800"><MdArchitecture size={24} /></div>
                                            <h4 className="text-xl md:text-2xl font-inter font-black text-gray-950 uppercase tracking-tight">System Design</h4>
                                        </div>
                                        <p className="text-base md:text-lg text-neutral-500 font-inter font-normal leading-[1.8]">{project.systemDesign}</p>
                                    </div>
                                )}
                                {project.devops && (
                                    <div className="space-y-6 md:space-y-10">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 md:p-4 bg-black/5 rounded-xl text-gray-800"><MdTerminal size={24} /></div>
                                            <h4 className="text-xl md:text-2xl font-inter font-black text-gray-950 uppercase tracking-tight">Infrastructure</h4>
                                        </div>
                                        <p className="text-base md:text-lg text-neutral-500 font-inter font-normal leading-[1.8]">{project.devops}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ACTIONS - Conditionally hidden for private projects */}
                        {!project.isPrivate && (
                            <div className="mt-32 flex flex-col md:flex-row gap-8 w-full pb-20">
                                {project.links?.live && (
                                    <Link to={project.links.live} target="_blank" className="flex-[2] text-center bg-gray-950 text-white py-8 md:py-12 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-4 font-inter text-lg">Launch Interaction <MdArrowOutward size={24} /></Link>
                                )}
                                {project.links?.github && (
                                    <Link to={project.links.github} target="_blank" className="flex-1 text-center bg-black/5 text-gray-800 py-8 md:py-12 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-black/10 transition-all font-inter text-lg">View Source Code</Link>
                                )}
                            </div>
                        )}
                        
                        {project.isPrivate && (
                            <div className="mt-32 flex flex-col items-center justify-center gap-4 py-20 border-t border-black/5">
                                <p className="text-[10px] font-black tracking-[1em] uppercase text-neutral-300">Confidentiality Note</p>
                                <p className="text-neutral-400 font-inter text-sm md:text-base italic">Interaction and source code for this enterprise project are currently under NDA.</p>
                            </div>
                        )}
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
      <div className="absolute inset-0 z-0 flex justify-center gap-8 md:gap-20 opacity-[0.03] pointer-events-none">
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
              <div className="w-full max-w-7xl text-center z-20 relative px-4">
                  <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-inter font-black leading-tight text-gray-950 antialiased tracking-tight uppercase mb-4 pt-4 lg:whitespace-nowrap">
                      Software Engineer | Scalable Systems 
                  </h1>
                  <div className="flex flex-col items-center mb-12">
                      <div className="w-20 md:w-32 h-[1px] bg-black/10"></div>
                      <p className="text-gray-500 text-[10px] md:text-sm font-black tracking-widest py-6 uppercase font-inter">
                          👉 Shipping scalable, production-ready applications since 2021
                      </p>
                      <div className="w-20 md:w-32 h-[1px] bg-black/10"></div>
                  </div>
              </div>

              <div className="relative z-10 w-full max-w-[1450px] px-4 md:px-8 lg:px-12 flex flex-col lg:flex-row gap-12 items-center lg:items-start min-h-[60vh]">
                  {/* LEFT: Project Board */}
                  <div className="w-full lg:w-1/2 flex items-center justify-center relative py-4">
                      <div className="relative w-full aspect-video lg:aspect-[16/11] max-w-2xl lg:max-w-none">
                          <div className="absolute inset-0 bg-white shadow-2xl border border-black/5 rounded-xl p-2 md:p-4 overflow-hidden">
                              <div className="w-full h-full bg-[#0a0a0c] overflow-hidden relative shadow-inner rounded-lg">
                                  <RenderRegistyMedia src={activeProject.media} />
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* RIGHT: Selection Matrix */}
                  <div className="w-full lg:w-1/2 flex items-center justify-center relative">
                      <div className="w-full bg-white/40 backdrop-blur-3xl rounded-2xl border border-black/5 overflow-hidden flex flex-col shadow-xl">
                          <div className="relative py-8 md:py-12 px-6 md:px-12 flex flex-col h-[60vh] md:h-[75vh] lg:h-[85vh]">
                              <h2 className="text-gray-400 text-[10px] font-black mb-8 tracking-[0.6em] uppercase font-inter text-left">Technical Matrix Ref.</h2>
                              <div className="flex-1 overflow-y-auto space-y-8 pr-2 no-scrollbar pb-12">
                                  {modernProjects.map((proj) => (
                                      <div 
                                          key={proj.id}
                                          className={`group cursor-pointer transition-all duration-300 relative text-left ${selectedId === proj.id ? "opacity-100 translate-x-4" : "opacity-30 hover:opacity-100 translate-x-0"}`}
                                          onMouseEnter={() => !isSelectionLocked && setSelectedId(proj.id)}
                                          onClick={() => selectAndOpen(proj.id)}
                                      >
                                          <h2 className="text-gray-900 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-inter font-black leading-tight antialiased group-hover:text-rose-600 transition-colors uppercase tracking-tight">{proj.title}</h2>
                                          <p className="text-gray-500 text-[10px] tracking-widest font-black mt-2 uppercase font-inter border-t border-black/5 pt-2 inline-block">{proj.tags}</p>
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
