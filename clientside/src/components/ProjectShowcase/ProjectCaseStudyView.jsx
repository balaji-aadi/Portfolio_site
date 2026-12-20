import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowUp,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiGithub,
  FiMaximize2,
  FiPlay,
  FiPause,
  FiShield,
  FiCpu,
  FiZap,
  FiLock,
  FiServer,
  FiAlertTriangle,
  FiCheckCircle,
  FiLayers,
  FiUser,
  FiClock
} from "react-icons/fi";
import MediaLightbox from "./MediaLightbox";
import ProjectCardPreview from "./ProjectCardPreview";

const TOC_ITEMS = [
  { id: "overview", num: "01", label: "Problem & Overview" },
  { id: "modules", num: "02", label: "Core Modules" },
  { id: "architecture", num: "03", label: "System Architecture" },
  { id: "engineering", num: "04", label: "Engineering & Challenges" },
  { id: "governance", num: "05", label: "Performance & Security" },
  { id: "roadmap", num: "06", label: "Roadmap & Learnings" }
];

const SectionHeading = ({ num, eyebrow, title }) => (
  <div className="space-y-1.5">
    <div className="flex items-center gap-2.5">
      <span className="px-2 py-0.5 rounded-md bg-[#FFF3F1] border border-[#FECDC9] text-[11px] font-mono font-bold text-[#E34234]">
        {num}
      </span>
      <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E34234]">
        {eyebrow}
      </span>
      <span className="flex-1 h-px bg-neutral-200/80 ml-2" />
    </div>
    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111827] leading-[1.25]">
      {title}
    </h2>
  </div>
);

export const ProjectCaseStudyView = ({
  project,
  allProjects = [],
  onClose,
  onSelectProject
}) => {
  const [activeSection, setActiveSection] = useState("overview");
  const [lightboxMedia, setLightboxMedia] = useState(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef(null);

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0
      ? allProjects[currentIndex - 1]
      : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0];

  const galleryItems =
    project.galleryMedia && project.galleryMedia.length > 0
      ? project.galleryMedia
      : project.media
      ? [{ src: project.media, label: project.title }]
      : [];

  const activeMedia = galleryItems[activeMediaIndex] || null;
  const activeIsVideo =
    activeMedia &&
    (activeMedia.src.toLowerCase().endsWith(".mp4") ||
      activeMedia.src.toLowerCase().endsWith(".webm"));

  // Reset state & scroll to top on project switch
  useEffect(() => {
    setActiveMediaIndex(0);
    setIsVideoPlaying(true);
    setActiveSection("overview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [project.id]);

  // Escape key returns to directory (when lightbox is closed)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !lightboxMedia) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, lightboxMedia]);

  // Section Scrollspy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0.05 }
    );

    TOC_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [project.id]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const toggleHeroVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsVideoPlaying(true);
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  const architectureNodes = project.architecture?.diagram
    ? project.architecture.diagram
        .split(/→|↔/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const metrics = Array.isArray(project.impactMetrics)
    ? project.impactMetrics.filter((m) => m && (m.value || m.label))
    : [];

  const activeTocIndex = Math.max(
    0,
    TOC_ITEMS.findIndex((item) => item.id === activeSection)
  );
  const progressPercent = ((activeTocIndex + 1) / TOC_ITEMS.length) * 100;

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.3 }}
      className="w-full bg-white text-[#111827]"
    >
      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxMedia && (
          <MediaLightbox
            src={lightboxMedia.src}
            title={lightboxMedia.title}
            onClose={() => setLightboxMedia(null)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {/* =================================================================
            TOP NAVIGATION / BREADCRUMB BAR
            ================================================================= */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-neutral-200">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 bg-white text-[#111827] hover:bg-[#E34234] hover:text-white hover:border-[#E34234] text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm"
          >
            <FiArrowLeft size={15} />
            <span>Back to All Projects</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-[#E34234]">
              Case Study {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(allProjects.length).padStart(2, "0")}
            </span>

            <div className="inline-flex items-center gap-1 border border-neutral-200 rounded-full p-1 bg-neutral-50">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="p-1.5 rounded-full hover:bg-[#E34234] hover:text-white text-[#111827] transition-colors cursor-pointer"
                title={`Previous: ${prevProject?.title}`}
                aria-label="Previous project"
              >
                <FiChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="p-1.5 rounded-full hover:bg-[#E34234] hover:text-white text-[#111827] transition-colors cursor-pointer"
                title={`Next: ${nextProject?.title}`}
                aria-label="Next project"
              >
                <FiChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* =================================================================
            HERO HEADER & METADATA
            ================================================================= */}
        <header className="pt-8 pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#E34234] text-white text-[11px] font-mono font-bold uppercase tracking-wider">
              Project {project.indexLabel || String(currentIndex + 1).padStart(2, "0")}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFF3F1] border border-[#FECDC9] text-xs font-semibold text-[#E34234]">
              {project.categoryPill}
            </span>
            {project.region && (
              <span className="text-xs font-mono text-neutral-500">
                {project.region}
              </span>
            )}
            {project.isPrivate && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[#111827] text-xs font-semibold sm:ml-auto">
                <FiLock size={12} className="text-[#E34234]" />
                NDA Protected System
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111827] leading-[1.25]">
            {project.title}
          </h1>

          <p className="mt-3 text-base sm:text-xl font-semibold text-[#E34234] leading-relaxed max-w-4xl">
            {project.editorialTitle || project.objective}
          </p>

          <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
            {project.summary || project.subtitle}
          </p>

          {/* Optional External Links */}
          {!project.isPrivate && (project.links?.live || project.links?.github) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E34234] text-white text-xs sm:text-sm font-semibold hover:bg-[#c83225] transition-colors shadow-sm"
                >
                  <span>Live Deployment</span>
                  <FiExternalLink size={14} />
                </a>
              )}
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#111827] bg-white text-[#111827] text-xs sm:text-sm font-semibold hover:border-[#E34234] hover:text-[#E34234] transition-colors"
                >
                  <FiGithub size={15} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          )}

          {/* Sleek 4-Column Architectural Specs Bar */}
          <div className="mt-8 rounded-2xl border border-neutral-200 bg-white shadow-sm grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 overflow-hidden">
            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                <FiUser size={12} className="text-[#E34234]" />
                <span>Role</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#111827] mt-1.5">
                {project.metadata?.role || "Full Stack Developer"}
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                <FiCpu size={12} className="text-[#E34234]" />
                <span>Architecture</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#111827] mt-1.5">
                {project.metadata?.architecture || "Modular Services"}
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                <FiClock size={12} className="text-[#E34234]" />
                <span>Timeline</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#111827] mt-1.5">
                {project.duration || "2 Months"}
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-[#FFF3F1]/40">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                <FiCheckCircle size={12} className="text-[#E34234]" />
                <span>Status</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#E34234] mt-1.5">
                {project.metadata?.status || "Production"}
              </div>
            </div>
          </div>

          {/* Optional Impact Metrics KPI Strip (3-column horizontal on sm+, stacked on mobile) */}
          {metrics.length > 0 && (
            <div
              className={`mt-5 rounded-2xl border border-neutral-200 bg-gradient-to-r from-[#FFF8F7] via-white to-neutral-50/80 shadow-sm grid grid-cols-1 ${
                metrics.length === 1
                  ? "sm:grid-cols-1"
                  : metrics.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-3"
              } divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 overflow-hidden`}
            >
              {metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 flex flex-col justify-center"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#E34234]">
                    {metric.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-neutral-600 mt-1 leading-snug">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Row */}
          {project.techStackPills && project.techStackPills.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E34234] mr-1">
                Tech Stack:
              </span>
              {project.techStackPills.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-neutral-100/90 border border-neutral-200/80 text-xs font-semibold text-[#111827]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* =================================================================
            HERO VISUAL SHOWCASE STAGE
            ================================================================= */}
        <section className="mb-12 sm:mb-14">
          {activeMedia ? (
            <div className="rounded-3xl border border-neutral-200 bg-neutral-100/70 p-3 sm:p-5 shadow-sm">
              <div className="relative rounded-2xl overflow-hidden bg-[#111827] border border-neutral-200 aspect-[16/9] max-h-[540px] w-full flex items-center justify-center">
                {activeIsVideo ? (
                  <>
                    <video
                      key={activeMedia.src}
                      ref={videoRef}
                      src={`/${activeMedia.src}`}
                      poster={
                        project.posterMedia ? `/${project.posterMedia}` : undefined
                      }
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-contain bg-[#111827]"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none gap-2">
                      <div className="flex items-center gap-2 pointer-events-auto">
                        <button
                          type="button"
                          onClick={toggleHeroVideo}
                          className="p-2.5 rounded-full bg-white hover:bg-[#E34234] text-[#111827] hover:text-white shadow-md transition-colors cursor-pointer"
                          aria-label={isVideoPlaying ? "Pause video" : "Play video"}
                        >
                          {isVideoPlaying ? (
                            <FiPause size={15} />
                          ) : (
                            <FiPlay size={15} />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxMedia({
                              src: activeMedia.src,
                              title: `${project.title} — ${activeMedia.label}`
                            })
                          }
                          className="p-2.5 rounded-full bg-white hover:bg-[#E34234] text-[#111827] hover:text-white shadow-md transition-colors cursor-pointer"
                          aria-label="Open video fullscreen"
                        >
                          <FiMaximize2 size={15} />
                        </button>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#111827]/80 text-white text-xs font-mono backdrop-blur-md truncate">
                        {activeMedia.label}
                      </span>
                    </div>
                  </>
                ) : (
                  <div
                    className="relative w-full h-full flex items-center justify-center bg-neutral-50 cursor-pointer group"
                    onClick={() =>
                      setLightboxMedia({
                        src: activeMedia.src,
                        title: `${project.title} — ${activeMedia.label}`
                      })
                    }
                  >
                    <img
                      src={`/${activeMedia.src}`}
                      alt={activeMedia.label || project.title}
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111827] group-hover:bg-[#E34234] text-white text-xs font-mono transition-colors shadow-sm">
                      <FiMaximize2 size={12} />
                      <span>Expand</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Gallery Switcher Strip */}
              {galleryItems.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {galleryItems.map((item, idx) => {
                    const isSelected = idx === activeMediaIndex;
                    const isVid = item.src.toLowerCase().endsWith(".mp4");
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => {
                          setActiveMediaIndex(idx);
                          setIsVideoPlaying(true);
                        }}
                        className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer inline-flex items-center gap-2 ${
                          isSelected
                            ? "bg-[#E34234] text-white border-[#E34234] shadow-sm"
                            : "bg-white text-[#111827] border-neutral-200 hover:border-[#E34234] hover:text-[#E34234]"
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] ${
                            isSelected ? "text-white/90" : "text-[#E34234]"
                          }`}
                        >
                          {isVid ? "VID" : "IMG"}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl border border-neutral-200 bg-gradient-to-br from-neutral-50 via-white to-[#FFF8F7] p-5 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-6 h-64 sm:h-72">
                  <ProjectCardPreview project={project} interactive={false} />
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3F1] border border-[#FECDC9] text-[11px] font-mono font-bold uppercase tracking-wider text-[#E34234]">
                    <FiLock size={12} />
                    <span>NDA System • Architecture Overview</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">
                    Core System Deliverables
                  </h2>

                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Production interfaces and client repositories for{" "}
                    <span className="font-bold text-[#111827]">
                      {project.title}
                    </span>{" "}
                    are protected under client NDA. Key engineered modules:
                  </p>

                  <div className="space-y-2.5">
                    {(project.highlights || []).map((h, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 bg-white rounded-xl border border-neutral-200/90 px-4 py-3 shadow-sm"
                      >
                        <FiCheckCircle
                          size={15}
                          className="text-[#E34234] shrink-0 mt-0.5"
                        />
                        <div className="text-xs sm:text-sm">
                          <span className="font-bold text-[#111827]">
                            {h.title}:{" "}
                          </span>
                          <span className="text-neutral-600 line-clamp-1">
                            {h.description}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* =================================================================
            MOBILE STICKY QUICK INDEX BAR
            ================================================================= */}
        <div className="sticky top-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-y border-neutral-200 py-2.5 -mx-4 sm:-mx-6 px-4 sm:px-6 mb-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {TOC_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#E34234] text-white border-[#E34234] shadow-sm"
                      : "bg-white text-[#111827] border-neutral-200"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-bold ${
                      isActive ? "text-white" : "text-[#E34234]"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            TWO-COLUMN DEEP-DIVE CONTENT (STICKY DESKTOP INDEX + CONTENT)
            ================================================================= */}
        <section className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Desktop Sticky Sidebar (No overflow-hidden ancestors!) */}
          <aside className="hidden lg:block lg:w-64 shrink-0">
            <div className="sticky top-8 rounded-2xl border border-neutral-200 bg-white/95 backdrop-blur-md p-4 shadow-[0_12px_30px_-14px_rgba(17,24,39,0.12)] space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#E34234]">
                    Case Study Index
                  </span>
                  <span className="text-[11px] font-mono font-bold text-neutral-400">
                    {String(activeTocIndex + 1).padStart(2, "0")}/06
                  </span>
                </div>
                <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E34234] rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                {TOC_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#E34234] text-white shadow-sm"
                          : "text-[#111827] hover:bg-[#FFF3F1] hover:text-[#E34234]"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] font-bold ${
                          isActive ? "text-white" : "text-[#E34234]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[11px] font-semibold text-neutral-500 hover:text-[#E34234] transition-colors cursor-pointer"
                >
                  ← Directory
                </button>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-500 hover:text-[#E34234] transition-colors cursor-pointer"
                >
                  <FiArrowUp size={12} />
                  <span>Top</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Right Detailed Narrative Content */}
          <div className="flex-1 min-w-0 space-y-14 sm:space-y-16">
            {/* 01. PROBLEM & OVERVIEW */}
            <div id="overview" className="scroll-mt-16 lg:scroll-mt-8 space-y-5">
              <SectionHeading
                num="01"
                eyebrow="Problem & Context"
                title="Why this system was built"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl border border-neutral-200 border-l-4 border-l-[#E34234] bg-[#FFF8F7]/60 shadow-sm">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#E34234] mb-2">
                    Problem Statement
                  </div>
                  <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="p-6 rounded-2xl border border-neutral-200 border-l-4 border-l-[#111827] bg-white shadow-sm">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#111827] mb-2">
                    Solution Scope
                  </div>
                  <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                    {project.objective}
                  </p>
                </div>
              </div>
            </div>

            {/* 02. CORE MODULES & WALKTHROUGHS */}
            <div id="modules" className="scroll-mt-16 lg:scroll-mt-8 space-y-5">
              <SectionHeading
                num="02"
                eyebrow="Core Modules"
                title="Key product capabilities"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {(project.highlights || []).map((h, i) => {
                  const hasMedia = h.media && h.media.length > 0;
                  return (
                    <div
                      key={i}
                      className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#E34234]/60 hover:shadow-[0_14px_30px_-12px_rgba(17,24,39,0.1)] hover:-translate-y-0.5 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF3F1] text-[11px] font-mono font-bold text-[#E34234] uppercase">
                            <FiLayers size={11} />
                            Module {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                          {h.title}
                        </h3>
                        <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                          {h.description}
                        </p>
                      </div>

                      {hasMedia && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                          {h.media.map((src, mIdx) => {
                            const isVid = src.toLowerCase().endsWith(".mp4");
                            return (
                              <div
                                key={mIdx}
                                onClick={() =>
                                  setLightboxMedia({
                                    src,
                                    title: `${h.title} (${mIdx + 1})`
                                  })
                                }
                                className={`relative rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 cursor-pointer group aspect-video ${
                                  h.media.length === 1 ? "sm:col-span-2" : ""
                                }`}
                              >
                                {isVid ? (
                                  <video
                                    src={`/${src}`}
                                    muted
                                    loop
                                    autoPlay
                                    playsInline
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <img
                                    src={`/${src}`}
                                    alt={h.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                )}
                                <div className="absolute top-2 right-2 p-1.5 rounded-full bg-[#111827]/80 group-hover:bg-[#E34234] text-white opacity-90 group-hover:opacity-100 transition-all">
                                  <FiMaximize2 size={12} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 03. SYSTEM ARCHITECTURE */}
            {project.architecture && (
              <div
                id="architecture"
                className="scroll-mt-16 lg:scroll-mt-8 space-y-5"
              >
                <SectionHeading
                  num="03"
                  eyebrow="System Architecture"
                  title="Data pipeline & infrastructure layers"
                />

                {/* Visual Pipeline Flow */}
                {architectureNodes.length > 0 && (
                  <div
                    className="rounded-2xl bg-[#111827] text-white p-6 border border-[#111827] shadow-sm"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                      backgroundSize: "18px 18px"
                    }}
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#E34234] mb-4">
                      Request &amp; Data Flow Topology
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {architectureNodes.map((node, idx) => (
                        <React.Fragment key={idx}>
                          <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm font-mono font-medium text-white flex items-center gap-2">
                            <span className="text-[10px] text-[#E34234] font-bold">
                              0{idx + 1}
                            </span>
                            <span>{node}</span>
                          </div>
                          {idx < architectureNodes.length - 1 && (
                            <span className="text-[#E34234] font-mono text-sm font-bold">
                              →
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* Layer Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(project.architecture.layers || []).map((layer, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl border border-neutral-200 border-t-2 border-t-[#E34234] bg-white shadow-sm"
                    >
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E34234] uppercase mb-2">
                        <FiCpu size={14} />
                        <span>Layer 0{i + 1}</span>
                      </div>
                      <h3 className="font-bold text-base text-[#111827]">
                        {layer.name}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        {layer.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 04. ENGINEERING & CHALLENGES */}
            <div
              id="engineering"
              className="scroll-mt-16 lg:scroll-mt-8 space-y-5"
            >
              <SectionHeading
                num="04"
                eyebrow="Engineering & Challenges"
                title="Technical decisions & trade-offs"
              />

              {project.engineeringHighlights &&
                project.engineeringHighlights.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.engineeringHighlights.map((eh, i) => (
                      <div
                        key={i}
                        className="p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm hover:border-[#E34234]/60 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#111827] mb-2">
                          <span className="p-1.5 rounded-lg bg-[#FFF3F1] text-[#E34234]">
                            <FiZap size={14} />
                          </span>
                          <span>{eh.title}</span>
                        </div>
                        <p className="text-sm text-neutral-600 leading-relaxed">
                          {eh.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

              {project.challenges && project.challenges.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                    Edge Cases &amp; Bottlenecks Resolved
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.challenges.map((c, i) => (
                      <div
                        key={i}
                        className="p-5 rounded-2xl border border-[#FECDC9] bg-[#FFF8F7]"
                      >
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E34234] uppercase mb-1.5">
                          <FiAlertTriangle size={13} />
                          <span>Challenge 0{i + 1}</span>
                        </div>
                        <h3 className="font-bold text-base text-[#111827]">
                          {c.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-neutral-700 leading-relaxed">
                          {c.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 05. PERFORMANCE, SECURITY & DEVOPS */}
            <div
              id="governance"
              className="scroll-mt-16 lg:scroll-mt-8 space-y-5"
            >
              <SectionHeading
                num="05"
                eyebrow="Governance & Operations"
                title="Performance, security & deployment"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {project.performanceOptimization && (
                  <div className="p-6 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-4">
                    <div className="flex items-center gap-2 font-bold text-base text-[#111827]">
                      <span className="p-1.5 rounded-lg bg-[#FFF3F1] text-[#E34234]">
                        <FiZap size={15} />
                      </span>
                      <span>Performance Optimization</span>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {project.performanceOptimization.explanation}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {(project.performanceOptimization.list || []).map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF3F1] border border-[#FECDC9] text-[#E34234] text-xs font-semibold"
                        >
                          <FiCheckCircle size={11} />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.securityDetails && (
                  <div className="p-6 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-4">
                    <div className="flex items-center gap-2 font-bold text-base text-[#111827]">
                      <span className="p-1.5 rounded-lg bg-neutral-100 text-[#E34234]">
                        <FiShield size={15} />
                      </span>
                      <span>Security &amp; Access Control</span>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {project.securityDetails.explanation}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {(project.securityDetails.list || []).map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[#111827] text-xs font-semibold"
                        >
                          <FiShield size={11} className="text-[#E34234]" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {project.devops && (
                <div className="p-5 rounded-2xl border border-neutral-200 bg-neutral-50/90 flex items-start gap-3">
                  <span className="p-2 rounded-xl bg-white border border-neutral-200 text-[#E34234] shrink-0">
                    <FiServer size={16} />
                  </span>
                  <div>
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                      Deployment &amp; DevOps
                    </div>
                    <p className="text-sm text-neutral-700 mt-1 leading-relaxed">
                      {project.devops}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* 06. ROADMAP & LEARNINGS */}
            <div id="roadmap" className="scroll-mt-16 lg:scroll-mt-8 space-y-5">
              <SectionHeading
                num="06"
                eyebrow="Roadmap & Takeaways"
                title="Key learnings & scaling path"
              />

              {project.learnings && (
                <div className="p-6 rounded-2xl border border-neutral-200 border-l-4 border-l-[#E34234] bg-neutral-50/70 shadow-sm">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#E34234] mb-2">
                    Engineering Retrospective
                  </div>
                  <p className="text-sm sm:text-base text-[#111827] leading-relaxed font-medium">
                    {project.learnings}
                  </p>
                </div>
              )}

              {project.futureScaling && project.futureScaling.length > 0 && (
                <div className="p-6 rounded-2xl bg-[#111827] text-white shadow-sm">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#E34234] mb-3">
                    Future Scaling Milestones
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.futureScaling.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-neutral-100"
                      >
                        → {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =================================================================
            BOTTOM PREV / NEXT PROJECT SWITCHER
            ================================================================= */}
        <section className="mt-16 pt-10 border-t border-neutral-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group p-6 rounded-2xl border border-neutral-200 bg-white hover:border-[#E34234]/60 hover:shadow-[0_14px_32px_-12px_rgba(17,24,39,0.1)] transition-all text-left cursor-pointer"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 group-hover:text-[#E34234]">
                <FiChevronLeft size={14} />
                <span>Previous Project</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-[#111827] group-hover:text-[#E34234] transition-colors mt-2">
                {prevProject?.title}
              </div>
              <div className="text-xs text-neutral-500 mt-1 line-clamp-1">
                {prevProject?.categoryPill} • {prevProject?.duration}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group p-6 rounded-2xl border border-neutral-200 bg-white hover:border-[#E34234]/60 hover:shadow-[0_14px_32px_-12px_rgba(17,24,39,0.1)] transition-all text-right cursor-pointer"
            >
              <div className="inline-flex items-center justify-end gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 group-hover:text-[#E34234] w-full">
                <span>Next Project</span>
                <FiChevronRight size={14} />
              </div>
              <div className="text-lg sm:text-xl font-bold text-[#111827] group-hover:text-[#E34234] transition-colors mt-2">
                {nextProject?.title}
              </div>
              <div className="text-xs text-neutral-500 mt-1 line-clamp-1">
                {nextProject?.categoryPill} • {nextProject?.duration}
              </div>
            </button>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default ProjectCaseStudyView;
