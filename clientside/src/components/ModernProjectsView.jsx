import React, { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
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

    const content = (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999999] bg-black/95 flex items-center justify-center p-2 md:p-8"
            onClick={onClose}
        >
            <button className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:scale-110 transition-transform p-3 md:p-4 bg-white/10 rounded-full z-[100]">
                <MdClose size={24} className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            <div className="w-full h-full max-w-[95vw] max-h-[95vh] flex items-center justify-center relative" onClick={e => e.stopPropagation()}>
                {isVideo ? (
                    <video src={process.env.PUBLIC_URL + '/' + src} autoPlay controls className="w-full h-auto max-h-[90vh] object-contain rounded-xl shadow-2xl" />
                ) : (
                    <img src={process.env.PUBLIC_URL + '/' + src} alt="Full view" className="w-full h-auto max-h-[90vh] object-contain rounded-xl shadow-2xl" />
                )}
            </div>
        </motion.div>
    );

    return createPortal(content, document.body);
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
    const isVideo = typeof src === 'string' && src.toLowerCase().endsWith(".mp4");
    return (
        <div 
            className={`relative group cursor-pointer overflow-hidden rounded-xl bg-black/5 ${className}`}
            onClick={() => setActiveMedia(src)}
        >
            {isVideo ? (
                <video 
                    key={src} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    controls
                    className="w-full h-full object-contain" 
                >
                    <source src={process.env.PUBLIC_URL + '/' + src} type="video/mp4" />
                </video>
            ) : (
                <img src={process.env.PUBLIC_URL + '/' + src} alt="" className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white scale-75 group-hover:scale-100 transition-transform">
                    <MdFullscreen size={24} />
                </div>
            </div>
        </div>
    );
  };

  const MediaSlider = ({ media }) => {
    const [index, setIndex] = useState(0);

    if (!media || media.length === 0) return null;

    if (!Array.isArray(media)) {
        return <RenderMedia src={media} className="aspect-video" />;
    }

    const nextSlide = () => setIndex((prev) => (prev + 1) % media.length);
    const prevSlide = () => setIndex((prev) => (prev - 1 + media.length) % media.length);

    return (
        <div className="relative group w-full aspect-video rounded-xl overflow-hidden bg-black/5 shadow-lg">
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full"
                >
                    <RenderMedia src={media[index]} className="w-full h-full" />
                </motion.div>
            </AnimatePresence>

            {media.length > 1 && (
                <>
                    {/* Navigation Buttons */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                        <MdChevronLeft size={24} />
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                        <MdChevronRight size={24} />
                    </button>

                    {/* Indicator */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {media.map((_, i) => (
                            <div 
                                key={i} 
                                className={`w-1.5 h-1.5 rounded-full transition-all ${index === i ? "bg-white w-4" : "bg-white/40"}`}
                            />
                        ))}
                    </div>
                    
                    {/* Counter Tag */}
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full">
                        <span className="text-[10px] font-black text-white tracking-widest uppercase">
                            {index + 1} / {media.length}
                        </span>
                    </div>
                </>
            )}
        </div>
    );
  };

  const CaseSection = ({ title, items, tag }) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="mt-12 md:mt-20 first:mt-12 w-full text-left border-t border-black/5 pt-8 md:pt-12">
        <div className="flex flex-col gap-4 mb-8 md:mb-16">
            <p className="text-[10px] font-black tracking-[0.8em] text-neutral-300 uppercase font-inter">{tag || "Narrative"}</p>
            <h3 className="text-3xl md:text-5xl font-inter font-black text-gray-950 tracking-tight uppercase leading-none">{title}</h3>
        </div>

        <div className="space-y-12 md:space-y-20">
          {items.map((item, idx) => {
            const hasMedia = item.media && item.media.length > 0;
            return (
            <div 
                key={idx} 
                className={`flex flex-col ${hasMedia ? (idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse") : ""} gap-8 md:gap-24 items-center w-full transition-all duration-700 ease-in-out`}
            >
                {/* Media Board (Slider) */}
                {hasMedia && (
                <div className="w-full lg:w-1/2">
                    <MediaSlider media={item.media} />
                </div>
                )}

                {/* Text Data */}
                <div className={`w-full ${hasMedia ? 'lg:w-1/2' : 'lg:w-full'} text-left space-y-6 md:space-y-8 ${hasMedia ? (idx % 2 === 0 ? "lg:pl-12" : "lg:pr-12") : ""}`}>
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
          )})}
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
                            
                            {project.techStackPills && (
                                <div className="flex flex-wrap gap-2 md:gap-3">
                                    {project.techStackPills.map((pill, i) => (
                                        <span key={i} className="px-3 py-1.5 md:px-4 md:py-2 bg-black/5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest text-gray-800">{pill}</span>
                                    ))}
                                </div>
                            )}

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-start border-t border-black/5 pt-8 md:pt-16">
                                {/* LEFT META */}
                                <div className="space-y-4 md:space-y-8">
                                    <p className="text-[10px] font-black tracking-[0.8em] uppercase text-neutral-300 font-inter">Global Objective</p>
                                    <h4 className="text-xl md:text-3xl font-semibold text-gray-800 font-inter leading-relaxed">{project.subtitle || project.objective}</h4>
                                    
                                    {project.metadata && (
                                        <div className="grid grid-cols-2 gap-4 pt-8 border-t border-black/5">
                                            {Object.entries(project.metadata).map(([key, val]) => (
                                                <div key={key}>
                                                    <p className="text-[10px] font-black tracking-widest uppercase text-neutral-400 mb-1">{key}</p>
                                                    <p className="text-xs md:text-sm font-semibold text-gray-800">{val}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* RIGHT STRATEGY */}
                                <div className="space-y-4 md:space-y-8">
                                    <p className="text-[10px] font-black tracking-[0.8em] uppercase text-neutral-400 font-inter">Core System Narrative</p>
                                    <p className="text-base md:text-lg text-neutral-500 font-inter font-normal leading-[1.8] antialiased">{project.summary}</p>
                                </div>
                            </div>
                        </div>

                        {/* PROBLEM STATEMENT */}
                        {project.problemStatement && (
                            <div className="my-10 md:my-16 p-6 md:p-10 bg-black/5 rounded-[2rem] border border-black/10 text-center relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-2 h-full bg-rose-500"></div>
                                <p className="text-[10px] font-black tracking-[1em] uppercase text-rose-500 mb-8">The Problem Statement</p>
                                <h3 className="text-xl md:text-3xl lg:text-4xl font-inter font-medium text-gray-800 leading-relaxed max-w-4xl mx-auto italic">
                                    "{project.problemStatement}"
                                </h3>
                            </div>
                        )}

                        {/* MODULAR SECTIONS */}
                        <CaseSection title={project.engineeringHighlights ? "Core System Features" : "Technical Highlights"} items={project.highlights} tag="Study 01" />
                        
                        {project.engineeringHighlights && (
                            <div className="mt-12 md:mt-20 border-t border-black/5 pt-8 md:pt-12 text-left">
                                <div className="flex flex-col gap-4 mb-8 md:mb-12">
                                    <p className="text-[10px] font-black tracking-[0.8em] text-neutral-300 uppercase font-inter">Engineering 02</p>
                                    <h3 className="text-3xl md:text-5xl font-inter font-black text-gray-950 tracking-tight uppercase leading-none">Engineering Highlights</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                    {project.engineeringHighlights.map((item, i) => (
                                        <div key={i} className="p-6 md:p-8 bg-white border border-black/5 shadow-lg rounded-[2rem] hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                                            <p className="text-[10px] font-black tracking-widest text-rose-500 mb-6 uppercase border-b border-black/5 pb-4 inline-block">0{i+1}</p>
                                            <h4 className="text-xl md:text-2xl font-black text-gray-950 mb-4">{item.title}</h4>
                                            <p className="text-neutral-500 leading-relaxed">{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ARCHITECTURE BLOCKS */}
                        {project.architecture && typeof project.architecture === 'object' ? (
                            <div className="mt-12 md:mt-20 border-t border-black/5 pt-8 md:pt-12 text-left">
                                <div className="flex flex-col gap-4 mb-8 md:mb-12">
                                    <p className="text-[10px] font-black tracking-[0.8em] text-neutral-300 uppercase font-inter">Architecture 03</p>
                                    <h3 className="text-3xl md:text-5xl font-inter font-black text-gray-950 tracking-tight uppercase leading-none">System Architecture</h3>
                                </div>
                                <div className="bg-gray-950 p-6 md:p-10 rounded-[2.5rem] text-white">
                                    <div className="font-mono text-xs md:text-sm text-emerald-400 mb-8 md:mb-12 p-4 md:p-6 bg-white/5 rounded-xl border border-white/10 overflow-x-auto whitespace-nowrap">
                                        {project.architecture.diagram}
                                    </div>
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                                        {project.architecture.layers.map((layer, i) => (
                                            <div key={i} className="space-y-4">
                                                <h4 className="text-lg font-black tracking-widest text-white/90 uppercase">{layer.name}</h4>
                                                <p className="text-white/60 text-sm leading-relaxed">{layer.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (project.systemDesign || project.devops) ? (
                            <div className="mt-12 md:mt-16 py-8 md:py-12 border-y border-black/5 w-full text-left grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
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
                        ) : null}

                        <CaseSection title="Engineering Challenges" items={project.challenges} tag="Study 04" />

                        {/* TECHNICAL DEEP DIVES */}
                        {(project.securityDetails || project.performanceOptimization || project.futureScaling) && (
                            <div className="mt-12 md:mt-20 border-t border-black/5 pt-8 md:pt-12 text-left">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                                    {project.securityDetails && (
                                        <div className="space-y-8">
                                            <h4 className="text-xl font-black text-gray-950 uppercase tracking-tight flex items-center gap-3"><MdSecurity size={24} className="text-rose-500" /> Security</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {project.securityDetails.list.map((t, i) => <span key={i} className="text-xs px-3 py-1.5 bg-rose-50 border border-rose-100 text-rose-600 rounded-md font-semibold shadow-sm">{t}</span>)}
                                            </div>
                                            <p className="text-neutral-500 text-sm leading-relaxed">{project.securityDetails.explanation}</p>
                                        </div>
                                    )}
                                    {project.performanceOptimization && (
                                        <div className="space-y-8">
                                            <h4 className="text-xl font-black text-gray-950 uppercase tracking-tight flex items-center gap-3"><MdArchitecture size={24} className="text-blue-500" /> Performance</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {project.performanceOptimization.list.map((t, i) => <span key={i} className="text-xs px-3 py-1.5 bg-blue-50 border border-blue-100 text-blue-600 rounded-md font-semibold shadow-sm">{t}</span>)}
                                            </div>
                                            <p className="text-neutral-500 text-sm leading-relaxed">{project.performanceOptimization.explanation}</p>
                                        </div>
                                    )}
                                    {project.futureScaling && (
                                        <div className="space-y-8">
                                            <h4 className="text-xl font-black text-gray-950 uppercase tracking-tight flex items-center gap-3"><MdArrowOutward size={24} className="text-emerald-500" /> Future Scaling</h4>
                                            <div className="flex flex-col gap-3">
                                                {project.futureScaling.map((t, i) => (
                                                    <div key={i} className="flex items-center gap-3 text-sm text-neutral-600 font-medium bg-black/5 px-4 py-2 rounded-lg">
                                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> {t}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                        
                        {project.security && !project.securityDetails && (
                            <CaseSection title="Security Governance" items={project.security} tag="Study 05" />
                        )}

                        {project.learnings && (
                            <div className="mt-12 md:mt-20 p-6 md:p-10 bg-gray-900 text-white rounded-[2rem] shadow-2xl text-left relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 opacity-10"><MdArchitecture size={200} /></div>
                                <h4 className="text-[10px] font-black tracking-[0.8em] text-neutral-400 uppercase font-inter mb-6 relative z-10">Key Learnings</h4>
                                <p className="text-base md:text-xl leading-relaxed font-medium relative z-10">{project.learnings}</p>
                            </div>
                        )}

                        {/* ACTIONS - Conditionally hidden for private projects */}
                        {!project.isPrivate && (
                            <div className="mt-16 flex flex-col md:flex-row gap-6 w-full pb-12">
                                {project.links?.live && (
                                    <Link to={project.links.live} target="_blank" className="flex-[2] text-center bg-gray-950 text-white py-6 md:py-8 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-4 font-inter text-lg">Launch Interaction <MdArrowOutward size={24} /></Link>
                                )}
                                {project.links?.github && (
                                    <Link to={project.links.github} target="_blank" className="flex-1 text-center bg-black/5 text-gray-800 py-6 md:py-8 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-black/10 transition-all font-inter text-lg">View Source Code</Link>
                                )}
                            </div>
                        )}
                        
                        {project.isPrivate && (
                            <div className="mt-16 flex flex-col items-center justify-center gap-4 py-12 border-t border-black/5">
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

  const RenderRegistryMedia = ({ src }) => {
    const isVideo = src?.toLowerCase().endsWith(".mp4");
    if (isVideo) {
        return (
            <video 
                key={src} 
                autoPlay 
                loop 
                muted 
                playsInline 
                controls
                className="w-full h-full object-contain"
                style={{ backgroundColor: '#000' }}
            >
                <source src={process.env.PUBLIC_URL + '/' + src} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        );
    }
    return <img src={process.env.PUBLIC_URL + '/' + src} alt="" className="w-full h-full object-cover" />;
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
                                  <RenderRegistryMedia src={activeProject.media} />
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
