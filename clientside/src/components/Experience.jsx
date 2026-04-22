import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Link } from "react-router-dom";

const Details = ({
  position,
  company,
  companyLink,
  time,
  address,
  tasks = [],
  techStack,
  index = 0,
}) => {
  return (
    <motion.li
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 8 }}
      className="my-6 first:mt-0 last:mb-0 w-full flex flex-col items-start justify-between"
    >
      <div className="rounded-xl p-6 border-2 border-black/5 bg-white/50 hover:border-black/15 hover:shadow-[6px_6px_0_0_rgba(0,0,0,0.08)] transition-all duration-300">
        <h3 className="capitalize font-bold text-2xl sm:font-semibold mb-4">
          {position}&nbsp;{" "}
          <Link
            to={companyLink}
            target="_blank"
            download={true}
            className="text-purple-600 capitalize sm:text-lg"
          >
            @{company}
          </Link>
        </h3>
        <span className="capitalize font-bold text-black/75 sm:text-sm ">
          {time} | {address}
        </span>

        <ul className="list-disc leading-relaxed mt-4 space-y-2 text-black font-medium sm:text-sm ml-4  pl-4">
          {tasks.map((task, i) => (
            <li key={i} className="pl-1 text-black/80">{task}</li>
          ))}
        </ul>
        {techStack && (
          <div className="mt-6 inline-block bg-black/5 rounded-lg px-4 py-3 border border-black/10">
            <span className="font-bold text-sm uppercase tracking-wider text-black mr-2">Tech Stack:</span>
            <span className="font-medium text-black/75 text-sm">{techStack}</span>
          </div>
        )}
      </div>
    </motion.li>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="my-8 md:my-10">
      <div ref={ref} className="w-full max-w-3xl mx-auto relative flex flex-col gap-8">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-0 top-3 w-[2px] h-full bg-black origin-top sm:left-4"
        />

        <ul className="w-full flex flex-col items-start justify-between sm:ml-6 ml-5">
          <Details
            index={0}
            position="Software Developer"
            company="Nable Invent Solutions Pvt. Ltd."
            companyLink="/Experience_Letter.pdf"
            time="Oct 2023 – Mar 2026"
            address="Bilaspur, Chhattisgarh"
            tasks={[
              "Developed and maintained 10+ production-grade web applications, including business management, CRM, ERP and employee self-service platforms.",
              "Built scalable REST APIs using Node.js and Express, ensuring secure and efficient data handling.",
              "Designed and optimized frontend applications using React, improving performance with techniques like code splitting and memoization.",
              "Implemented state management using Redux Toolkit and Redux Persist, enhancing application stability and user experience.",
              "Developed authentication and authorization systems to ensure data security and role-based access control.",
              "Collaborated with cross-functional teams to deliver high-quality features on time."
            ]}
            techStack="React, Redux Toolkit, Node.js, Express.js, MongoDB, SQL, Tailwind CSS"
          />
        </ul>

        <ul className="w-full flex flex-col items-start justify-between sm:ml-6 ml-5">
          <Details
            index={1}
            position="Intern"
            company="Dave’s Brother Technology"
            companyLink="/Experience_Letter.pdf"
            time="Jan 2023 – Apr 2023"
            address="Jabalpur, Madhya Pradesh"
            tasks={[
              "Collaborated in a team to develop a website dashboard feature, empowering users to create, update, and delete items with an improved user interface.",
              "Worked on core applications using frontend technologies involving React and Redux toolkit.",
              "Developed backend infrastructure and robust endpoints to seamlessly support the new features."
            ]}
            techStack="ReactJs, NodeJs, ExpressJs, MongoDB"
          />
        </ul>
      </div>
    </div>
  );
};

export default Experience;
