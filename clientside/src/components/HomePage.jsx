import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HireMe from "./HireMe";
import { AiOutlineCloudDownload } from "react-icons/ai";
import TransitionEffect from "./TransitionEffect";

const HomePage = () => {
  return (
    <div className="min-h-screen w-full lg:h-screen lg:overflow-hidden bg-white">
      <TransitionEffect />

      <div className="w-full min-h-[calc(100vh-80px)] flex items-center justify-center py-12 lg:py-0 overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-[1400px] px-6 md:px-12 lg:px-16 gap-8 lg:gap-20">
          
          {/* IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[45%] relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl">
              <img src="/bg.png" alt="Hero" className="w-full h-auto object-contain scale-110 lg:scale-[1.35]" />
            </div>
          </motion.div>

          {/* TEXT SECTION */}
          <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left relative py-8">
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1] mb-8"
            >
              Turning Vision Into Reality With Code And Design.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-xl text-gray-700 font-semibold max-w-2xl mb-12"
            >
              As a skilled developer, I am dedicated to turning ideas
              into innovative web applications. Explore my latest projects and
              articles, showcasing my expertise in designing, development and deployment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-6 lg:gap-10"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={"/resume.pdf"}
                  target={"_blank"}
                  className="flex items-center bg-black text-white p-2 px-5 lg:p-4 lg:px-10 
                    rounded-lg lg:rounded-xl text-base lg:text-2xl font-bold hover:bg-white hover:text-black border 
                    border-solid border-transparent hover:border-black transition-colors duration-200 shadow-xl"
                  download={true}
                >
                  Resume <AiOutlineCloudDownload className="w-5 lg:w-8 ml-2 lg:ml-3" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={"mailto:balajiaadi2000@gmail.com"}
                  target={"_blank"}
                  className="text-base lg:text-2xl font-bold text-black underline underline-offset-4 lg:underline-offset-8 decoration-2"
                >
                  Contact
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <HireMe className="absolute top-24 right-4 z-40 lg:hidden" />
    </div>
  );
};

export default HomePage;
