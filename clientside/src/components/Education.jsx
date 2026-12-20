import React from "react";
import { motion } from "framer-motion";

const Details = ({ education, time, title, info, index = 0 }) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative pl-6 sm:pl-8"
    >
      <span className="absolute -left-[7px] top-7 w-3.5 h-3.5 rounded-full bg-[#111827] ring-4 ring-white" />

      <div className="w-full rounded-2xl p-5 sm:p-7 border border-neutral-200 bg-white hover:border-[#E34234] transition-colors shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 mb-2">
          <h3 className="font-bold text-lg sm:text-xl text-[#111827]">
            {education}
          </h3>
          <span className="text-xs sm:text-sm font-mono font-semibold text-[#E34234] shrink-0">
            {time} • {title}
          </span>
        </div>
        <p className="text-sm sm:text-[15px] text-neutral-600 font-medium leading-relaxed">
          {info}
        </p>
      </div>
    </motion.li>
  );
};

const Education = () => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="relative border-l-2 border-neutral-200 ml-2 sm:ml-4">
        <ul className="space-y-6">
          <Details
            index={0}
            education="Bachelor of Technology in Computer Science"
            time="August 2019 - June 2023"
            title="ITM University, Gwalior"
            info="Relevant coursework included Data Structures & Algorithms, Computer Systems Engineering, and Full-Stack Web Development."
          />
          <Details
            index={1}
            education="Senior Secondary (XII)"
            time="June 2017 - May 2018"
            title="Sri Chaitanya Junior College"
            info="Completed Class 12 with 84% and First Division honors."
          />
          <Details
            index={2}
            education="Secondary School (X)"
            time="May 2015 - March 2016"
            title="Sri Chaitanya School"
            info="Completed Class 10 with 87% and First Division honors."
          />
        </ul>
      </div>
    </div>
  );
};

export default Education;
