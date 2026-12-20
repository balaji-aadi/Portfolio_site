import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdArrowBack,
  MdArrowForward,
  MdClose,
  MdFullscreen,
  MdLockOutline,
  MdCode
} from "react-icons/md";

// Lightbox for media zoom
const MediaLightbox = ({ src, onClose }) => {
  if (!src) return null;
  const isVideo = src.toLowerCase().endsWith(".mp4");
  const fullUrl = `${process.env.PUBLIC_URL || ""}/${src}`;

  return (
    <div
      className="fixed inset-0 z-[1000] bg-black/95 flex items-center justify-center p-4 md:p-10"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        aria-label="Close Preview"
      >
        <MdClose size={24} />
      </button>
      <div
        className="relative max-w-6xl max-h-[88vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {isVideo ? (
          <video
            src={fullUrl}
            controls
            autoPlay
            className="w-full h-auto max-h-[85vh] rounded-lg object-contain shadow-2xl"
          />
        ) : (
          <img
            src={fullUrl}
            alt=""
            className="w-full h-auto max-h-[85vh] rounded-lg object-contain shadow-2xl"
          />
        )}
      </div>
    </div>
  );
};

export const LabCaseStudy = ({
  project,
  index,
  total,
  onReturnToLab,
  onNextProject,
  onPrevProject
}) => {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [project.id]);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full min-h-screen bg-white text-slate-900 font-sans pb-24 select-text"
    >
      {/* Lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <MediaLightbox
            src={lightboxSrc}
            onClose={() => setLightboxSrc(null)}
          />
        )}
      </AnimatePresence>

      {/* STICKY EDITORIAL TOP BAR (Full Width) */}
      <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 sm:px-12 md:px-16 lg:px-20 py-4 flex items-center justify-between">
        <button
          onClick={onReturnToLab}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 hover:text-[#E34234] transition-colors"
        >
          <MdArrowBack size={18} />
          <span>BACK TO SYSTEMS LAB</span>
        </button>

        <span className="text-xs font-mono text-slate-700 uppercase tracking-widest hidden sm:block font-bold">
          SYSTEM 0{index + 1} / 0{total}
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={onPrevProject}
            disabled={index === 0}
            className="text-xs font-mono text-slate-700 hover:text-slate-950 disabled:opacity-30 disabled:pointer-events-none transition-colors font-bold"
          >
            PREV
          </button>
          <span className="text-slate-300">/</span>
          <button
            onClick={onNextProject}
            disabled={index === total - 1}
            className="text-xs font-mono text-slate-700 hover:text-slate-950 disabled:opacity-30 disabled:pointer-events-none transition-colors font-bold"
          >
            NEXT
          </button>
        </div>
      </div>

      {/* ARTICLE CONTENT WRAPPER: Expansive Full Page View (Zero artificial narrow margins) */}
      <article className="w-full px-6 sm:px-12 md:px-16 lg:px-20 pt-10 md:pt-14 space-y-16 text-left">
        {/* ================= 01. ARTICLE HEADER (Full Width) ================= */}
        <header className="space-y-6 pb-10 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-mono text-[#E34234] uppercase tracking-widest font-black">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E34234]" />
            <span>SYSTEM 0{index + 1}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-700 font-bold">{project.metadata?.type || project.tags}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 uppercase tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed max-w-5xl">
            {project.subtitle || project.objective}
          </p>

          {/* Metadata Grid (Spans Full Width across screen) */}
          {project.metadata && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200 mt-6">
              {Object.entries(project.metadata).map(([key, value]) => (
                <div key={key} className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                    {key}
                  </span>
                  <p className="text-xs font-bold text-slate-900 uppercase">{value}</p>
                </div>
              ))}
            </div>
          )}
        </header>

        {/* ================= 02 & 03. PROBLEM & SOLUTION (Side-by-side on wide screens) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Problem Statement */}
          {project.problemStatement && (
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
                02 — THE PROBLEM STATEMENT
              </span>
              <div className="p-6 rounded-2xl bg-slate-50 border-l-4 border-[#E34234] border-y border-r border-slate-200">
                <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed italic">
                  "{project.problemStatement}"
                </p>
              </div>
            </div>
          )}

          {/* Solution Overview */}
          {project.summary && (
            <div className={`space-y-3 ${project.problemStatement ? "lg:col-span-7" : "lg:col-span-12"}`}>
              <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
                03 — SYSTEM OVERVIEW & SOLUTION
              </span>
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ================= 04. ARCHITECTURE & DATA FLOW (Full Width) ================= */}
        {project.architecture && (
          <section className="space-y-6">
            <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
              04 — ARCHITECTURE & TOPOLOGY
            </span>

            {project.architecture.diagram && (
              <div className="p-5 md:p-6 rounded-2xl bg-slate-900 border border-slate-800 overflow-x-auto shadow-inner">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-2 font-bold">
                  DATA PIPELINE FLOW
                </span>
                <code className="text-xs md:text-sm font-mono text-emerald-400 whitespace-nowrap font-semibold">
                  {project.architecture.diagram}
                </code>
              </div>
            )}

            {project.architecture.layers && project.architecture.layers.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
                {project.architecture.layers.map((layer, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                      LAYER 0{i + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-950 uppercase">{layer.name}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{layer.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= 05. ENGINEERING HIGHLIGHTS (Full Width Multi-Column) ================= */}
        {((project.engineeringHighlights && project.engineeringHighlights.length > 0) ||
          (project.highlights && project.highlights.length > 0)) && (
          <section className="space-y-6">
            <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
              05 — ENGINEERING DECISIONS & HIGHLIGHTS
            </span>

            {project.engineeringHighlights && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {project.engineeringHighlights.map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-xs font-mono font-black text-[#E34234]">0{i + 1}</span>
                    <h4 className="text-base font-bold text-slate-950 uppercase">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{item.description}</p>
                  </div>
                ))}
              </div>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                {project.highlights.map((h, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                        FEATURE 0{idx + 1}
                      </span>
                      <h4 className="text-lg font-bold text-slate-950 uppercase">{h.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{h.description}</p>
                    </div>

                    {h.media && h.media.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {h.media.map((src, mIdx) => (
                          <div
                            key={mIdx}
                            onClick={() => setLightboxSrc(src)}
                            className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer group shadow-xs"
                          >
                            <img
                              src={`${process.env.PUBLIC_URL || ""}/${src}`}
                              alt=""
                              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                              onError={(e) => {
                                e.target.style.display = "none";
                              }}
                            />
                            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <MdFullscreen size={24} className="text-white" />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= 06. SECURITY & PERFORMANCE ================= */}
        {(project.securityDetails || project.performanceOptimization) && (
          <section className="space-y-6">
            <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
              06 — SECURITY & PERFORMANCE
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {project.securityDetails && (
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                    Security Governance
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.securityDetails.list.map((item, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded bg-slate-200/70 text-[11px] font-bold text-slate-800 font-mono"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {project.securityDetails.explanation}
                  </p>
                </div>
              )}

              {project.performanceOptimization && (
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                    Performance Optimization
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.performanceOptimization.list.map((item, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded bg-slate-200/70 text-[11px] font-bold text-slate-800 font-mono"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {project.performanceOptimization.explanation}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ================= 07. TECHNICAL CHALLENGES ================= */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="space-y-6">
            <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
              07 — TECHNICAL CHALLENGES
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.challenges.map((c, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-xs font-mono font-black text-[#E34234]">CHALLENGE 0{i + 1}</span>
                  <h4 className="text-base font-bold text-slate-950 uppercase">{c.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">{c.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= 08. TECHNOLOGY STACK ================= */}
        {project.techStackPills && (
          <section className="space-y-4">
            <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
              08 — TECHNOLOGY STACK
            </span>
            <div className="flex flex-wrap gap-2">
              {project.techStackPills.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ================= 09. LIVE SYSTEM OR CONFIDENTIALITY ================= */}
        <section className="space-y-4 pt-8 border-t border-slate-200">
          <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-[#E34234] block">
            09 — DEPLOYMENT & AVAILABILITY
          </span>

          {!project.isPrivate ? (
            <div className="flex flex-wrap gap-4 pt-2">
              {project.links?.live && (
                <Link
                  to={project.links.live}
                  target="_blank"
                  className="px-6 py-3 rounded-xl bg-[#E34234] hover:bg-[#c93226] text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-sm"
                >
                  <span>LAUNCH SYSTEM</span>
                  <MdArrowForward size={16} />
                </Link>
              )}
              {project.links?.github && (
                <Link
                  to={project.links.github}
                  target="_blank"
                  className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 border border-slate-200"
                >
                  <MdCode size={16} />
                  <span>VIEW REPOSITORY</span>
                </Link>
              )}
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
              <MdLockOutline size={22} className="text-[#E34234] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-950 uppercase">
                  Enterprise Confidentiality
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Source code and internal live deployments for this enterprise platform are protected under client non-disclosure agreements.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Bottom Return Action */}
        <div className="pt-10 pb-8 flex justify-center">
          <button
            onClick={onReturnToLab}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-slate-950 hover:bg-[#E34234] text-white text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-md"
          >
            <MdArrowBack size={18} />
            <span>RETURN TO SYSTEMS LAB</span>
          </button>
        </div>
      </article>
    </motion.div>
  );
};

export default LabCaseStudy;
