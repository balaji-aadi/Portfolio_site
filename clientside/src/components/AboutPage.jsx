import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Skills from "./Skills";
import Experience from "./Experience";
import Education from "./Education";

const TiltCard = ({ children, className = "" }) => {
  const ref = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useTransform(y, [0, 1], [10, -10]);
  const rotateY = useTransform(x, [0, 1], [-10, 10]);
  const springX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };
  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const AboutPage = () => {
  const techSkills = [
    { id: 1, imgPath: "/html.png", name: "HTML" },
    { id: 2, imgPath: "/css.png", name: "CSS" },
    { id: 3, imgPath: "/js.png", name: "JavaScript" },
    { id: 4, imgPath: "/reactjs.png", name: "React" },
    { id: 5, imgPath: "/redux.png", name: "Redux" },
    { id: 6, imgPath: "/tailwindcss.png", name: "Tailwind" },
    { id: 7, imgPath: "/nodejs.png", name: "Node.js" },
    { id: 8, imgPath: "/mongodb.png", name: "MongoDB" },
    { id: 9, imgPath: "/mysql.png", name: "MySQL" },
    {
      id: 10,
      imgPath:
        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
      name: "C++"
    },
    {
      id: 11,
      imgPath:
        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      name: "Python"
    }
  ];

  const deploymentSkills = [
    "Git",
    "GitHub",
    "GitHub Actions",
    "CI/CD",
    "Nginx",
    "PM2",
    "Docker",
    "Kubernetes",
    "System Design"
  ];

  const stats = [
    { value: "300+", label: "DSA Problems Solved" },
    { value: "10+", label: "Live Projects" },
    { value: "2.5+", label: "Years of Experience" }
  ];

  return (
    <main className="w-full bg-white text-[#111827] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {/* PAGE HEADER */}
        <header className="pb-6 sm:pb-8 border-b border-neutral-200 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF3F1] border border-[#FECDC9] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#E34234]" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E34234]">
              Profile &amp; Background
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111827] leading-[1.25]"
          >
            Passion Fuels <span className="text-[#E34234]">Purpose.</span>
          </motion.h1>

          <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            Full-stack software developer building resilient backend services and
            responsive frontend interfaces for production systems.
          </p>
        </header>

        {/* HERO GRID: BIO & PORTRAIT */}
        <section className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-5"
            >
              <div className="inline-flex items-center gap-2.5 bg-[#FFF3F1] px-4 py-1.5 rounded-full border border-[#FECDC9]">
                <span className="w-2 h-2 rounded-full bg-[#E34234] animate-pulse" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#E34234]">
                  Biography
                </span>
              </div>

              <p className="text-lg sm:text-xl lg:text-[1.35rem] font-bold leading-snug text-[#111827]">
                I&apos;m a Full Stack Developer with{" "}
                <span className="text-[#E34234]">
                  2.5+ years of experience
                </span>{" "}
                building production-ready web applications using React, Node.js,
                and Express.js.
              </p>

              <div className="w-16 h-1 bg-[#E34234] rounded-full" />

              <p className="text-sm sm:text-[15px] lg:text-base text-neutral-600 leading-relaxed font-medium">
                I&apos;ve contributed to{" "}
                <strong className="text-[#111827] underline decoration-[#E34234] decoration-2 underline-offset-4">
                  10+ production projects
                </strong>
                , including CRM, ERP, and Employee Self-Service platforms. My
                experience spans frontend development, REST API design, database
                modelling, third-party integrations, and application performance
                optimization.
              </p>

              <p className="text-sm sm:text-[15px] lg:text-base text-neutral-600 leading-relaxed font-medium">
                I&apos;ve taken ownership of features across the development
                lifecycle, from understanding business requirements and
                implementing solutions to resolving production issues.
              </p>

              <p className="text-sm sm:text-[15px] lg:text-base text-[#111827] leading-relaxed font-semibold">
                I&apos;m particularly interested in backend engineering, system
                design, and building reliable, scalable applications.
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-xs sm:max-w-sm lg:max-w-md"
            >
              <TiltCard>
                <div className="rounded-2xl border-2 border-[#111827] bg-white p-3 shadow-[8px_8px_0_0_#111827] hover:shadow-[10px_10px_0_0_#E34234] hover:border-[#E34234] transition-all duration-300">
                  <img
                    src="/my_image.png"
                    alt="Balaji Aadesh"
                    decoding="async"
                    className="w-full h-auto rounded-xl object-cover aspect-[3/4]"
                  />
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="mt-12 sm:mt-14 lg:mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl border-2 border-[#111827] bg-white p-6 sm:p-8 shadow-[6px_6px_0_0_#111827] hover:border-[#E34234] hover:shadow-[6px_6px_0_0_#E34234] transition-[border-color,box-shadow] duration-200 flex flex-col items-center justify-center text-center"
              >
                <span className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#E34234] mb-1.5">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#111827] uppercase tracking-widest">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION - Compact & Symmetrically Centered (Zero Grid Gaps) */}
        <section className="mt-12 sm:mt-14 lg:mt-16 space-y-8">
          <div className="text-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#E34234]">
              Capabilities
            </span>
            <h2 className="mt-2 font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#111827]">
              Skills &amp; <span className="text-[#E34234]">Expertise</span>
            </h2>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-neutral-400 text-center">
              Tech Stack
            </h3>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-5xl mx-auto">
              {techSkills.map((data, i) => (
                <motion.div
                  key={data.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="w-[calc(50%-0.375rem)] sm:w-32 md:w-36"
                >
                  <Skills id={data.id} path={data.imgPath} name={data.name} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-neutral-400 text-center">
              Deployment &amp; DevOps
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3 max-w-4xl mx-auto">
              {deploymentSkills.map((name, i) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white border border-neutral-300 text-[#111827] hover:border-[#E34234] hover:text-[#E34234] hover:bg-[#FFF3F1] transition-colors cursor-default"
                >
                  {name}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="mt-12 sm:mt-14 lg:mt-16 space-y-8">
          <div className="text-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#E34234]">
              Career Timeline
            </span>
            <h2 className="mt-2 font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#111827]">
              Work <span className="text-[#E34234]">Experience</span>
            </h2>
          </div>
          <Experience />
        </section>

        {/* EDUCATION SECTION */}
        <section className="mt-12 sm:mt-14 lg:mt-16 space-y-8">
          <div className="text-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#E34234]">
              Academic Foundation
            </span>
            <h2 className="mt-2 font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#111827]">
              <span className="text-[#E34234]">Education</span>
            </h2>
          </div>
          <Education />
        </section>
      </div>
    </main>
  );
};

export default AboutPage;
