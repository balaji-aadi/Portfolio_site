import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import HireMe from "./HireMe";

const HomePage = () => {
  return (
    <main className="w-full bg-white text-[#111827] relative overflow-x-clip">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 min-h-[calc(100vh-81px)] flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-10 lg:gap-16">
          {/* IMAGE SECTION - Full Scale Hero Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[45%] relative flex justify-center items-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl"
            >
              <img
                src="/bg.png"
                alt="Balaji Aadesh Developer Portrait"
                decoding="async"
                className="w-full h-auto object-contain scale-105 sm:scale-110 lg:scale-[1.28] origin-center"
              />
            </motion.div>
          </motion.div>

          {/* TEXT SECTION */}
          <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF3F1] border border-[#FECDC9] mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#E34234] animate-pulse" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E34234]">
                FULL STACK SOFTWARE ENGINEER
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] font-extrabold tracking-tight text-[#111827] leading-[1.32] sm:leading-[1.28] lg:leading-[1.26] mb-5"
            >
              Building{" "}
              <span className="text-[#E34234]">Scalable Web Applications</span>{" "}
              From Frontend to Backend.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="text-sm sm:text-base lg:text-[17px] text-neutral-600 font-medium leading-relaxed max-w-xl mb-7 sm:mb-8"
            >
              I&apos;m Balaji, a Full Stack Software Engineer with 2.5+ years of
              experience building and maintaining production applications.
              I&apos;ve contributed to 10+ projects, specializing in React,
              Node.js, REST APIs, database design, and performance optimization.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 bg-[#E34234] hover:bg-[#c83225] text-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-sm sm:text-[15px] font-bold transition-colors shadow-md"
                >
                  <span>View My Work</span>
                  <FiArrowRight size={18} />
                </Link>
              </motion.div>

              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-2 bg-[#111827] hover:bg-[#E34234] text-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-sm sm:text-[15px] font-bold transition-colors shadow-md"
              >
                <span>Download Resume</span>
                <FiDownload size={18} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="mailto:balajiaadi2000@gmail.com"
                className="text-sm sm:text-[15px] font-bold text-[#111827] hover:text-[#E34234] underline underline-offset-4 decoration-2 transition-colors px-2 py-2"
              >
                Let&apos;s Connect
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      <HireMe className="fixed right-4 bottom-20 z-40" />
    </main>
  );
};

export default HomePage;
