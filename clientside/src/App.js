import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import Footer from "./components/Footer";
import ProjectsPage from "./components/ProjectsPage";
import Gallery from "./components/Gallery";
import TransitionEffect from "./components/TransitionEffect";
import ScrollToTop from "./components/ScrollToTop";
import CustomCursor from "./components/CustomCursor";

const AppContent = () => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827] font-Montserrat">
      <ScrollToTop />
      <CustomCursor />
      <TransitionEffect key={pathname} />
      <Navbar />
      <div className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <div className="bg-white text-[#111827] font-Montserrat min-h-screen selection:bg-[#E34234] selection:text-white">
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </div>
  );
};

export default App;
