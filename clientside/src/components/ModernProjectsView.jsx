import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { modernProjects } from "./projectList";
import ProjectDirectoryView from "./ProjectShowcase/ProjectDirectoryView";
import ProjectCaseStudyView from "./ProjectShowcase/ProjectCaseStudyView";

export const ModernProjectsView = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProject, setSelectedProject] = useState(null);

  // Sync selected project with URL query param ?project=id
  useEffect(() => {
    const projectId = searchParams.get("project");
    if (projectId) {
      const found = modernProjects.find((p) => p.id === projectId);
      if (found) {
        setSelectedProject(found);
        return;
      }
    }
    setSelectedProject(null);
  }, [searchParams]);

  const handleSelectProject = (project) => {
    if (!project) return;
    setSelectedProject(project);
    setSearchParams({ project: project.id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
    setSearchParams({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white relative">
      <AnimatePresence mode="wait">
        {!selectedProject ? (
          <ProjectDirectoryView
            key="directory"
            projects={modernProjects}
            onSelectProject={handleSelectProject}
          />
        ) : (
          <ProjectCaseStudyView
            key={selectedProject.id}
            project={selectedProject}
            allProjects={modernProjects}
            onClose={handleCloseCaseStudy}
            onSelectProject={handleSelectProject}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ModernProjectsView;
