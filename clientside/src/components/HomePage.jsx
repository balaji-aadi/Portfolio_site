import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HireMe from "./HireMe";
import { AiOutlineCloudDownload } from "react-icons/ai";
import TransitionEffect from "./TransitionEffect";

const HomePage = () => {
  return (
    <div className="h-screen w-full overflow-hidden">
      <TransitionEffect />

      <div className="w-full h-full">
        <div className="flex h-auto w-full flex-row md:flex-col md:h-full">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:hidden md:inline-block md:w-[1/2] mt-[-7rem]"
          >
            <img src="/bg.png" alt="loading..." className="w-full h-auto" />
          </motion.div>

          <div className="w-full mt-10 px-10 text-black md:mt-0 md:w-auto lg:mt-[40rem]">
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl font-bold w-18 py-4 md:text-2xl"
            >
              Turning Vision Into Reality With Code And Design.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-md font-semibold md:text-sm"
            >
              As a skilled developer, I am dedicated to turning ideas
              into innovative web applications. Explore my latest projects and
              articles, showcasing my expertise in designing, development and deployment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center py-4 gap-3 lg:mx-40 md:mx-0"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={"/resume.pdf"}
                  target={"_blank"}
                  className="flex items-center bg-black text-white p-2.5 px-6 
                    rounded-lg text-lg font-semibold hover:bg-white hover:text-black border 
                    border-solid border-transparent hover:border-black transition-colors duration-200"
                  download={true}
                >
                  Resume <AiOutlineCloudDownload className="w-6 ml-1" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={"mailto:balajiaadi2000@gmail.com"}
                  target={"_blank"}
                  className="text-lg font-medium text-black underline"
                >
                  Contact
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <HireMe />

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute right-0 bottom-5 lg:bottom-12 inline-block w-24 md:hidden lg:inline-block"
      >
        <img src="/tubelight.png" alt="" className="w-auto h-full" />
      </motion.div>
    </div>
  );
};

export default HomePage;
