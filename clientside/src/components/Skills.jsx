import React from "react";
import { motion } from "framer-motion";

const Skills = ({ path, name }) => {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="group w-full rounded-2xl border border-neutral-200 bg-white p-3.5 sm:p-4 flex flex-col items-center justify-center gap-2.5 hover:border-[#E34234] hover:shadow-[4px_4px_0_0_#E34234] transition-colors duration-200"
    >
      <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-neutral-50 group-hover:bg-[#FFF3F1] p-2 transition-colors">
        <img src={path} alt={name} className="w-full h-full object-contain" />
      </div>
      <p className="text-center text-xs sm:text-sm font-bold text-[#111827] group-hover:text-[#E34234] transition-colors">
        {name}
      </p>
    </motion.div>
  );
};

export default Skills;
