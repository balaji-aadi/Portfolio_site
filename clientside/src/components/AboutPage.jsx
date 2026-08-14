import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Skills from "./Skills";
import Experience from "./Experience";
import Education from "./Education";
import TransitionEffect from "./TransitionEffect";

const TiltCard = ({ children, className = "" }) => {
  const ref = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useTransform(y, [0, 1], [12, -12]);
  const rotateY = useTransform(x, [0, 1], [-12, 12]);
  const springX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width);
    y.set(mouseY / height);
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
        perspective: 1000,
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
    { id: 10, imgPath: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg", name: "C++" },
    { id: 11, imgPath: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", name: "Python" },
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
    "System Design",
  ];

  const stats = [
    { value: "300+", label: "DSA Problems solved" },
    { value: "10+", label: "Live Projects" },
    { value: "2.5+", label: "Years of Experience" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.03 * i },
    }),
  };
  const wordVariants = {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0 },
  };

  const titleWords = "Passion Fuels Purpose!".split(" ");

  return (
    <main className="flex w-full flex-col items-center justify-center overflow-x-hidden">
      <TransitionEffect />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 md:mb-24">
        {/* PAGE TITLE */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black text-center leading-tight flex flex-wrap justify-center gap-x-3 gap-y-2 mt-12 md:mt-20"
        >
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariants}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={
                word === "Purpose"
                  ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent inline-block"
                  : ""
              }
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* HERO GRID: BIO & IMAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start w-full mt-16 md:mt-24">
          {/* Left: Biography Card */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl md:rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 md:p-10 lg:p-12 overflow-y-auto max-h-[80vh] md:max-h-none no-scrollbar"
              >
                {/* Decorative top badge */}
                <div className="mb-8 inline-flex items-center space-x-3 bg-white px-5 py-2.5 rounded-full border border-black/5 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
                  </span>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-black/80">
                    Biography
                  </span>
                </div>

                <div className="text-black/80 max-w-none space-y-6 md:space-y-8 font-medium leading-relaxed">
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold leading-snug text-black">
                    Hey, I’m a Developer with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">2.5+ years of experience</span> building scalable and high-performance web applications. I specialize in designing efficient backend systems using Node.js and Express, along with creating responsive, optimized frontends using React.
                  </p>
                  <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full my-6"></div>
                  <p className="text-base sm:text-lg md:text-xl leading-relaxed">
                    I’ve contributed to <strong className="text-black group relative inline-block"><span className="relative z-10">10+ production-level projects</span><span className="absolute bottom-1 left-0 w-full h-3 bg-yellow-300/60 -z-10 transform -rotate-1 rounded"></span></strong>, including business management and employee self-service platforms, where I focused on performance optimization, clean architecture, and seamless user experience. My work includes implementing secure authentication systems, designing RESTful APIs, and improving application performance using techniques like code splitting and memoization.
                  </p>
                  <p className="text-base sm:text-lg md:text-xl leading-relaxed">
                    I enjoy solving real-world problems through technology and continuously improving my skills in system design, scalability, and modern web architecture. My goal is to build impactful products and grow as a strong engineer in a product-based environment.
                  </p>
                </div>
              </motion.div>
          </div>

          {/* Right: Profile Image Section */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-sm lg:max-w-md"
            >
                <TiltCard className="origin-center">
                <div
                    style={{ transform: "translateZ(24px)" }}
                    className="rounded-2xl border-2 border-black bg-white p-3 shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] transition-all duration-300"
                >
                    <img
                    src="/my_image.png"
                    alt="Balaji Aadesh"
                    className="w-full h-auto rounded-xl object-cover aspect-[3/4]"
                    />
                </div>
                </TiltCard>
            </motion.div>
          </div>
        </div>

        {/* STATS SECTION */}
        <section className="w-full mt-16 md:mt-24">
          <div className="w-full max-w-6xl mx-auto px-4 perspective-1000">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24, rotateX: 20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.05, rotateY: 4, rotateX: 2 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="rounded-2xl border-2 border-black bg-white p-8 md:p-10 shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] transition-all flex flex-col items-center justify-center text-center backface-hidden"
                >
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 120 }}
                    className="block text-5xl sm:text-6xl md:text-7xl font-bold text-black mb-3"
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-sm sm:text-base font-bold text-black/60 uppercase tracking-widest">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="w-full mt-20 md:mt-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-center mb-12 md:mb-16"
          >
            Skills & Expertise
          </motion.h2>

          <div className="mb-12 md:mb-16">
            <h3 className="text-sm font-black uppercase tracking-[0.6em] text-neutral-300 text-center mb-8 md:mb-10">Tech Stack</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8 place-items-center max-w-6xl mx-auto w-full">
              {techSkills.map((data, i) => (
                <motion.div
                  key={data.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 100 }}
                >
                  <Skills id={data.id} path={data.imgPath} name={data.name} />
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.6em] text-neutral-300 text-center mb-8 md:mb-10">Deployment & DevOps</h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap justify-center items-center gap-4 md:gap-6 w-full max-w-4xl mx-auto"
            >
              {deploymentSkills.map((name, i) => (
                <motion.span
                  key={name}
                  variants={wordVariants}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  whileHover={{ scale: 1.1, y: -4, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
                  className="inline-flex items-center px-6 py-3 rounded-full text-sm md:text-base font-bold bg-white border-2 border-black text-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all cursor-default whitespace-nowrap"
                >
                  {name}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="w-full mt-20 md:mt-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-center mb-12 md:mb-16"
          >
            Experience
          </motion.h2>
          <Experience />
        </section>

        {/* EDUCATION SECTION */}
        <section className="w-full mt-20 md:mt-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-center mb-12 md:mb-16"
          >
            Education
          </motion.h2>
          <Education />
        </section>
      </div>
    </main>
  );
};

export default AboutPage;
