import React from "react";
import TransitionEffect from "./TransitionEffect";
import ModernProjectsView from "./ModernProjectsView";

const ProjectsPage = () => {
  return (
    <main className="w-full flex items-center justify-center min-h-screen">
      <TransitionEffect />
      <div className="w-full flex justify-center max-w-full">
         <ModernProjectsView />
      </div>
    </main>
  );
};

export default ProjectsPage;
