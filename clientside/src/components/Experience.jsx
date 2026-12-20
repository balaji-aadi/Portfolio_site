import React from "react";
import { motion } from "framer-motion";

const Details = ({
  position,
  company,
  companyLink,
  time,
  address,
  tasks = [],
  techStack = [],
  index = 0
}) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative pl-6 sm:pl-8"
    >
      {/* Timeline Dot */}
      <span className="absolute -left-[7px] top-7 w-3.5 h-3.5 rounded-full bg-[#E34234] ring-4 ring-white" />

      <div className="w-full rounded-2xl p-5 sm:p-7 border border-neutral-200 bg-white hover:border-[#E34234] transition-colors shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 mb-4 pb-4 border-b border-neutral-100">
          <h3 className="font-bold text-lg sm:text-xl text-[#111827]">
            {position}{" "}
            <a
              href={companyLink}
              target="_blank"
              rel="noreferrer"
              className="text-[#E34234] hover:underline block sm:inline mt-0.5 sm:mt-0"
            >
              @{company}
            </a>
          </h3>

          <span className="inline-flex items-center self-start lg:self-auto px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs sm:text-sm font-mono font-semibold text-[#111827] shrink-0">
            {time} • {address}
          </span>
        </div>

        <ul className="list-disc leading-relaxed space-y-2 text-neutral-600 font-medium text-sm sm:text-[15px] ml-4">
          {tasks.map((task, i) => (
            <li key={i} className="pl-1">
              {task}
            </li>
          ))}
        </ul>

        {techStack.length > 0 && (
          <div className="mt-6 pt-5 border-t border-neutral-100">
            <span className="block text-[11px] font-mono font-bold uppercase tracking-widest text-[#E34234] mb-2.5">
              Tech Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-[#FFF3F1] border border-[#FECDC9] text-xs font-semibold text-[#111827]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.li>
  );
};

const Experience = () => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="relative border-l-2 border-neutral-200 ml-2 sm:ml-4">
        <ul className="space-y-8">
          <Details
            index={0}
            position="Full Stack Software Engineer"
            company="Nable Invent Solutions Pvt. Ltd."
            companyLink="/Experience_Letter.pdf"
            time="Oct 2023 – Mar 2026"
            address="Bilaspur, Chhattisgarh"
            tasks={[
              "Developed and maintained 10+ production web applications, including CRM, ERP, business management, and Employee Self-Service platforms.",
              "Designed and implemented RESTful APIs using Node.js and Express.js with cursor-based pagination, multi-field dynamic filtering, schema validation, and centralized error handling.",
              "Built interactive React interfaces, including drag-and-drop lead management boards, quotation workflows, role-based dashboards, and employee management modules.",
              "Optimized frontend performance through code splitting, lazy loading, memoization, and debouncing, reducing unnecessary re-renders and API requests.",
              "Implemented authentication, role-based access control (RBAC), protected routes, and centralized state management using Redux Toolkit and Redux Persist.",
              "Integrated third-party APIs and payment gateways with webhook signature verification, idempotent status checks, and automated retry handling.",
              "Took ownership of production bug fixes, evolving client requirements, and feature enhancements across both frontend and backend services."
            ]}
            techStack={[
              "JavaScript",
              "React.js",
              "Redux Toolkit",
              "Node.js",
              "Express.js",
              "MongoDB",
              "MySQL",
              "PostgreSQL",
              "Tailwind CSS"
            ]}
          />

          <Details
            index={1}
            position="Intern"
            company="Dave’s Brother Technology"
            companyLink="/Experience_Letter.pdf"
            time="Jan 2023 – Apr 2023"
            address="Jabalpur, Madhya Pradesh"
            tasks={[
              "Collaborated in a team to develop a website dashboard feature, empowering users to create, update, and delete items with an improved user interface.",
              "Worked on core applications using frontend technologies involving React and Redux Toolkit.",
              "Developed backend infrastructure and robust endpoints to seamlessly support the new features."
            ]}
            techStack={["React.js", "Node.js", "Express.js", "MongoDB"]}
          />
        </ul>
      </div>
    </div>
  );
};

export default Experience;
