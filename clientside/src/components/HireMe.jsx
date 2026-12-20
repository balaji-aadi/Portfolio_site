import React from "react";
import { motion } from "framer-motion";

const HireMe = ({ className = "" }) => {
  return (
    <>
      {/* DESKTOP: Fixed Bottom Corners */}
      <div className="hidden xl:flex fixed left-8 bottom-8 z-40 items-center justify-center">
        <div className="w-28 h-28 flex items-center justify-center relative">
          <img
            src="/rotatebg.png"
            alt=""
            className="animate-spin-slow w-full opacity-90"
          />
          <a
            href="mailto:balajiaadi2000@gmail.com"
            className="flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#E34234] rounded-full text-white shadow-md border-2 border-[#E34234] w-14 h-14 text-xs hover:bg-[#111827] hover:border-[#111827] font-bold outline-none transition-colors"
          >
            Hire Me
          </a>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden xl:block fixed right-10 bottom-10 z-40 w-14 animate-bulb-glow"
      >
        <img src="/tubelight.png" alt="" className="w-full h-auto" />
      </motion.div>

      {/* MOBILE / TABLET: Inline / Positioned Badge */}
      <div className={`xl:hidden ${className}`}>
        <div className="w-20 h-20 flex items-center justify-center relative">
          <img
            src="/rotatebg.png"
            alt=""
            className="animate-spin-slow w-full opacity-90"
          />
          <a
            href="mailto:balajiaadi2000@gmail.com"
            className="flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#E34234] rounded-full text-white shadow-md border border-[#E34234] w-11 h-11 text-[10px] hover:bg-[#111827] hover:border-[#111827] font-bold outline-none transition-colors"
          >
            Hire Me
          </a>
        </div>
      </div>
    </>
  );
};

export default HireMe;
