import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiGrid,
  FiList,
  FiLock,
  FiMapPin,
  FiTrendingUp
} from "react-icons/fi";
import ProjectCardPreview from "./ProjectCardPreview";

const CATEGORY_FILTERS = [
  "All",
  "Enterprise & ERP",
  "Marketplaces",
  "Real-Time & SaaS"
];

const getLeadMetric = (project) =>
  Array.isArray(project?.impactMetrics) && project.impactMetrics.length > 0
    ? project.impactMetrics[0]
    : null;

const ImpactMetricBadge = ({ metric, compact = false }) => {
  if (!metric) return null;
  return (
    <div
      className={`inline-flex items-center rounded-full bg-[#111827] text-white font-semibold max-w-full shadow-sm ${
        compact
          ? "gap-1.5 px-2.5 py-0.5 text-[10px]"
          : "gap-2 px-3 py-1.5 text-[11px]"
      }`}
    >
      <FiTrendingUp
        size={compact ? 10 : 12}
        className="text-[#E34234] shrink-0"
      />
      <span className="font-mono font-bold text-[#E34234] shrink-0">
        {metric.value}
      </span>
      <span className="truncate text-neutral-100">{metric.label}</span>
    </div>
  );
};

export const ProjectDirectoryView = ({ projects = [], onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    CATEGORY_FILTERS.slice(1).forEach((cat) => {
      counts[cat] = projects.filter((p) => p.categoryGroup === cat).length;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.categoryGroup === activeCategory);
  }, [projects, activeCategory]);

  return (
    <div className="w-full bg-white text-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {/* =================================================================
            HEADER & SUMMARY BAR
            ================================================================= */}
        <header className="pb-6 sm:pb-8 border-b border-neutral-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF3F1] border border-[#FECDC9] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#E34234] animate-pulse" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E34234]">
                  Selected Works • {String(projects.length).padStart(2, "0")} Systems
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111827] leading-[1.25]">
                Engineered <span className="text-[#E34234]">Systems</span> &amp;
                Case Studies
              </h1>

              <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                Production web applications, multi-branch CRMs, geofenced HRMS
                platforms, and real-time dispatch ecosystems architected
                end-to-end.
              </p>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-2.5 text-center sm:text-left">
                <div className="text-lg sm:text-xl font-extrabold text-[#E34234]">
                  {String(projects.length).padStart(2, "0")}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mt-0.5">
                  Projects
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-2.5 text-center sm:text-left">
                <div className="text-lg sm:text-xl font-extrabold text-[#111827]">
                  03
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mt-0.5">
                  Regions
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-2.5 text-center sm:text-left">
                <div className="text-lg sm:text-xl font-extrabold text-[#E34234]">
                  MERN
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mt-0.5">
                  &amp; SQL Core
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* =================================================================
            CONTROLS: CATEGORY PILLS + VIEW TOGGLE
            ================================================================= */}
        <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer inline-flex items-center gap-2 border ${
                    isActive
                      ? "bg-[#E34234] text-white border-[#E34234] shadow-sm"
                      : "bg-white text-[#111827] border-neutral-200 hover:border-[#E34234] hover:text-[#E34234]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div
            className="inline-flex self-start sm:self-auto items-center p-1 rounded-full border border-neutral-200 bg-neutral-50 shrink-0"
            role="group"
            aria-label="Project layout view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#E34234] text-white shadow-sm"
                  : "text-[#111827] hover:text-[#E34234]"
              }`}
              aria-label="Grid view"
            >
              <FiGrid size={14} />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#E34234] text-white shadow-sm"
                  : "text-[#111827] hover:text-[#E34234]"
              }`}
              aria-label="List view"
            >
              <FiList size={14} />
              <span>List</span>
            </button>
          </div>
        </div>

        {/* =================================================================
            GRID / LIST VIEW WITH FRAMER MOTION TRANSITIONS
            ================================================================= */}
        <AnimatePresence mode="wait">
          {viewMode === "grid" && filteredProjects.length > 0 && (
            <motion.div
              key={`grid-${activeCategory}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
            >
              {filteredProjects.map((project, idx) => {
                const isFlagship = project.id === "crm-system";
                const leadMetric = getLeadMetric(project);
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5 }}
                    transition={{
                      duration: 0.25,
                      delay: Math.min(idx * 0.04, 0.16)
                    }}
                    onClick={() => onSelectProject(project)}
                    className={`group rounded-3xl bg-white overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-300 cursor-pointer hover:border-[#E34234]/60 hover:shadow-[0_24px_48px_-14px_rgba(17,24,39,0.12)] ${
                      isFlagship
                        ? "border-2 border-[#111827]/85 shadow-[0_12px_30px_-10px_rgba(17,24,39,0.12)]"
                        : "border border-neutral-200 shadow-sm"
                    }`}
                  >
                    {/* Flush Visual Stage */}
                    <div className="h-56 sm:h-60 w-full border-b border-neutral-200/80 overflow-hidden">
                      <ProjectCardPreview project={project} variant="flush" />
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Meta Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-[#E34234]">
                              {project.indexLabel}
                            </span>
                            {isFlagship && (
                              <span className="px-2 py-0.5 rounded-full bg-[#E34234] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                                Featured
                              </span>
                            )}
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3F1] border border-[#FECDC9] text-[11px] font-semibold text-[#E34234]">
                              {project.categoryPill}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5 text-[11px] font-mono text-neutral-500">
                            {project.region && (
                              <span className="inline-flex items-center gap-1">
                                <FiMapPin size={11} className="text-[#E34234]" />
                                {project.region.split("•")[0].trim()}
                              </span>
                            )}
                            <span>• {project.duration}</span>
                          </div>
                        </div>

                        {/* Title & Objective */}
                        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#111827] group-hover:text-[#E34234] transition-colors">
                          {project.title}
                        </h2>

                        <p className="mt-2 text-sm text-neutral-600 leading-relaxed line-clamp-2">
                          {project.objective || project.subtitle}
                        </p>
                      </div>

                      {/* Impact Metric Badge & Stack Pills */}
                      <div className="mt-4 space-y-2.5">
                        <ImpactMetricBadge metric={leadMetric} />

                        <div className="flex flex-wrap gap-1.5">
                          {(project.techStackPills || [])
                            .slice(0, 4)
                            .map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-lg bg-neutral-100/90 border border-neutral-200/70 text-[11px] font-medium text-[#111827]"
                              >
                                {tech}
                              </span>
                            ))}
                          {(project.techStackPills?.length || 0) > 4 && (
                            <span className="px-2 py-1 rounded-lg text-[11px] font-mono text-neutral-500">
                              +{project.techStackPills.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Sleek Card Footer Strip */}
                    <div className="px-5 sm:px-6 py-3.5 bg-neutral-50/80 border-t border-neutral-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 min-w-0">
                        <span className="truncate">
                          {project.metadata?.role || "Full Stack Developer"}
                        </span>
                        {project.isPrivate && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-neutral-200 text-neutral-600 shrink-0">
                            <FiLock size={9} className="text-[#E34234]" /> NDA
                          </span>
                        )}
                      </div>

                      <div className="inline-flex items-center gap-2 text-xs font-bold text-[#111827] group-hover:text-[#E34234] transition-colors shrink-0">
                        <span>Case Study</span>
                        <span className="w-7 h-7 rounded-full border border-neutral-200 bg-white group-hover:bg-[#E34234] group-hover:border-[#E34234] group-hover:text-white flex items-center justify-center transition-all">
                          <FiArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}

          {/* =================================================================
              LIST VIEW (SCANNABLE ARCHITECTURAL INDEX)
              ================================================================= */}
          {viewMode === "list" && filteredProjects.length > 0 && (
            <motion.div
              key={`list-${activeCategory}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="rounded-3xl border border-neutral-200 bg-white overflow-hidden shadow-sm"
            >
              {/* Desktop Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-neutral-50 border-b border-neutral-200 text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                <div className="col-span-1">No.</div>
                <div className="col-span-5">Project &amp; Scope</div>
                <div className="col-span-2">Domain</div>
                <div className="col-span-3">Core Stack</div>
                <div className="col-span-1 text-right">Study</div>
              </div>

              <div className="divide-y divide-neutral-200">
                {filteredProjects.map((project) => {
                  const leadMetric = getLeadMetric(project);
                  return (
                  <div
                    key={project.id}
                    onClick={() => onSelectProject(project)}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 sm:px-6 py-5 items-center hover:bg-[#FFF8F7] transition-colors cursor-pointer"
                  >
                    {/* Index */}
                    <div className="md:col-span-1 flex items-center justify-between md:block">
                      <span className="text-xs font-mono font-bold text-[#E34234]">
                        {project.indexLabel}
                      </span>
                      <span className="md:hidden text-xs font-mono text-neutral-500">
                        {project.duration}
                      </span>
                    </div>

                    {/* Title & Objective */}
                    <div className="md:col-span-5 pr-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base sm:text-lg font-bold text-[#111827] group-hover:text-[#E34234] transition-colors">
                          {project.title}
                        </h3>
                        {project.isPrivate && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 text-neutral-600">
                            <FiLock size={9} /> NDA
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-1 line-clamp-1">
                        {project.objective}
                      </p>
                    </div>

                    {/* Domain & Region */}
                    <div className="md:col-span-2 flex md:flex-col items-start gap-2 md:gap-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3F1] border border-[#FECDC9] text-[11px] font-semibold text-[#E34234]">
                        {project.categoryPill}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-500">
                        {project.region?.split("•")[0].trim()} •{" "}
                        {project.duration}
                      </span>
                    </div>

                    {/* Core Stack & Impact Metric */}
                    <div className="md:col-span-3 space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {(project.techStackPills || []).slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-neutral-100 text-[11px] font-medium text-[#111827]"
                          >
                            {tech}
                          </span>
                        ))}
                        {(project.techStackPills?.length || 0) > 3 && (
                          <span className="px-1.5 py-0.5 text-[11px] font-mono text-neutral-400">
                            +{project.techStackPills.length - 3}
                          </span>
                        )}
                      </div>
                      <ImpactMetricBadge metric={leadMetric} compact />
                    </div>

                    {/* Action */}
                    <div className="md:col-span-1 flex justify-end">
                      <span className="w-9 h-9 rounded-full border border-neutral-200 bg-white text-[#111827] group-hover:bg-[#E34234] group-hover:border-[#E34234] group-hover:text-white flex items-center justify-center transition-all">
                        <FiArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProjectDirectoryView;
