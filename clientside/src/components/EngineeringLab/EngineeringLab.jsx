import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { modernProjects } from "../projectList";
import LabCanvas3D from "./LabCanvas3D";
import StageOverlayUI from "./StageOverlayUI";
import ProjectFocusView from "./ProjectFocusView";
import LabCaseStudy from "./LabCaseStudy";
import LabNavigation from "./LabNavigation";
import "./engineeringLab.css";

const STAGES = [
  { id: "software", label: "Software" },
  { id: "systems", label: "Systems" },
  { id: "built", label: "Built Systems" },
  { id: "intelligence", label: "Intelligence" },
  { id: "robotics", label: "Robotics" },
];

export const EngineeringLab = () => {
  const [stage, setStage] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const stageParam = urlParams.get("stage");
      if (stageParam !== null) {
        const parsed = parseInt(stageParam, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < STAGES.length) return parsed;
      }
    }
    return 2; // Stage 03 Built Systems (Robotic Arm Interaction Hero)
  });
  const [projectMode, setProjectMode] = useState("constellation"); // "constellation" | "focus"
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [isReadingCaseStudy, setIsReadingCaseStudy] = useState(false);

  const totalProjects = modernProjects.length;
  const isFocusMode = stage === 2 && projectMode === "focus" && activeProjectIndex !== null;
  const activeProject = activeProjectIndex !== null ? modernProjects[activeProjectIndex] : null;

  // Next / Previous Stage
  const nextStage = useCallback(() => {
    setStage((prev) => Math.min(STAGES.length - 1, prev + 1));
    setProjectMode("constellation");
    setActiveProjectIndex(null);
  }, []);

  const prevStage = useCallback(() => {
    setStage((prev) => Math.max(0, prev - 1));
    setProjectMode("constellation");
    setActiveProjectIndex(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // 1. Reading Case Study Mode
      if (isReadingCaseStudy) {
        if (e.key === "Escape") setIsReadingCaseStudy(false);
        return;
      }

      // 2. Project Focus Mode
      if (isFocusMode) {
        if (e.key === "Escape") {
          setProjectMode("constellation");
          setActiveProjectIndex(null);
          return;
        }
        if (e.key === "ArrowRight") {
          setActiveProjectIndex((prev) => (prev + 1) % totalProjects);
        } else if (e.key === "ArrowLeft") {
          setActiveProjectIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
        }
        return;
      }

      // 3. Normal Stage Navigation
      if (e.key === "ArrowRight") nextStage();
      else if (e.key === "ArrowLeft") prevStage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextStage, prevStage, isFocusMode, isReadingCaseStudy, totalProjects]);

  // Case Study Full-Screen View
  if (isReadingCaseStudy && activeProject) {
    return (
      <LabCaseStudy
        project={activeProject}
        index={activeProjectIndex}
        total={totalProjects}
        onReturnToLab={() => setIsReadingCaseStudy(false)}
        onNextProject={() => {
          if (activeProjectIndex < totalProjects - 1) {
            setActiveProjectIndex((prev) => prev + 1);
          }
        }}
        onPrevProject={() => {
          if (activeProjectIndex > 0) {
            setActiveProjectIndex((prev) => prev - 1);
          }
        }}
      />
    );
  }

  return (
    <div
      className="relative w-full h-[calc(100vh-80px)] min-h-[640px] overflow-hidden lab-container lab-grid-bg select-none font-inter flex flex-col items-center justify-center"
    >
      {/* 3D CONTINUOUS EVOLVING CANVAS */}
      <LabCanvas3D
        activeStage={stage}
        projects={modernProjects}
        isFocusMode={isFocusMode}
        selectedProjectId={activeProject ? activeProject.id : null}
        hoveredProjectId={hoveredProjectId}
        onHoverProject={setHoveredProjectId}
        onSelectProject={(id) => {
          const idx = modernProjects.findIndex((p) => p.id === id);
          if (idx !== -1) {
            setActiveProjectIndex(idx);
            setProjectMode("focus");
          }
        }}
      />

      {/* STAGE NARRATIVE OVERLAY (Only visible in Constellation & other stages) */}
      {!isFocusMode && (
        <StageOverlayUI
          stage={stage}
          onNextStage={nextStage}
          onPrevStage={prevStage}
          totalProjects={totalProjects}
        />
      )}

      {/* PROJECT FOCUS VIEW (Full Viewport Editorial Inspector) */}
      <AnimatePresence>
        {isFocusMode && activeProject && (
          <ProjectFocusView
            project={activeProject}
            index={activeProjectIndex}
            total={totalProjects}
            onBackToConstellation={() => {
              setProjectMode("constellation");
              setActiveProjectIndex(null);
            }}
            onPrevProject={() => {
              setActiveProjectIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
            }}
            onNextProject={() => {
              setActiveProjectIndex((prev) => (prev + 1) % totalProjects);
            }}
            onOpenCaseStudy={() => setIsReadingCaseStudy(true)}
          />
        )}
      </AnimatePresence>

      {/* PERSISTENT LAB TIMELINE DOCK (Hidden during Focus Mode!) */}
      {!isFocusMode && (
        <LabNavigation
          stage={stage}
          setStage={(newStage) => {
            setStage(newStage);
            setProjectMode("constellation");
            setActiveProjectIndex(null);
          }}
          stages={STAGES}
          projects={modernProjects}
          selectedProjectId={activeProject ? activeProject.id : null}
          onSelectProject={(id) => {
            const idx = modernProjects.findIndex((p) => p.id === id);
            if (idx !== -1) {
              setStage(2);
              setActiveProjectIndex(idx);
              setProjectMode("focus");
            }
          }}
        />
      )}
    </div>
  );
};

export default EngineeringLab;
