import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";

const Details = ({ education, time, title, info, index = 0 }) => {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="my-4 first:mt-0 last:mb-0 w-full flex flex-col items-start justify-between"
    >
      <div className="rounded-xl p-5 border-2 border-black/5 bg-white/50 hover:border-black/15 hover:shadow-[4px_4px_0_0_rgba(0,0,0,0.06)] transition-all duration-300">
        <h3 className="capitalize font-bold 2xl:text-2xl sm:lg">{education}</h3>
        <span className="capitalize font-medium text-black/75 sm:text-sm">
          {time} | {title}
        </span>
        <p className="w-full text-black font-medium sm:text-md">{info}</p>
      </div>
    </motion.li>
  );
};

const Education = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="my-8 md:my-10">
      <div ref={ref} className="w-full max-w-3xl mx-auto relative">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-0 top-2 w-[2px] h-full bg-black origin-top sm:left-4"
        />

        <ul className="w-full flex flex-col items-start justify-between sm:ml-6 ml-5">
          <Details
            index={0}
            education="Bachelor of Technology in Computer Science"
            time="August 2019 - June 2023"
            title="ITM University, Gwalior"
            info="Relevant courses included Data Structures and Algorithms, Computer Systems Engineering, and Web development."
          />
          <Details
            index={1}
            education="Senior Secondary (XII)"
            time="June 2017 - May 2018"
            title="Sri Chaitanya Junior College"
            info="Completed my 12th successfully and scored 84 percentage and have a first divison in school."
          />
          <Details
            index={2}
            education="Secondary School (X)"
            time="May 2015 - March 2016"
            title="Sri Chaitanya School"
            info="Completed my 10th successfully and scored 87 percentage and have a first divison in school."
          />
        </ul>
      </div>
    </div>
  );
};

export default Education;
