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
    { id: 1, imgPath: "/js.png", name: "JavaScript" },
    { id: 2, imgPath: "/html.png", name: "HTML" },
    { id: 3, imgPath: "/redux.png", name: "Redux" },
    { id: 4, imgPath: "/tailwindcss.png", name: "Tailwind" },
    { id: 5, imgPath: "/reactjs.png", name: "React" },
    { id: 6, imgPath: "/nodejs.png", name: "Node.js" },
    { id: 7, imgPath: "/mysql.png", name: "MySQL" },
    { id: 8, imgPath: "/mongodb.png", name: "MongoDB" },
    { id: 9, imgPath: "/css.png", name: "CSS" },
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
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-black text-center leading-tight flex flex-wrap justify-center gap-x-3 gap-y-2"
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
        <div className="flex">
          {/* Hero Section with 3D and animations */}
          <section className="w-full pt-6 pb-6 md:pb-8 perspective-1000">
            {/* Profile card with 3D mouse-follow tilt */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-6 md:mt-8 max-w-md mx-auto perspective-1000"
            >
              <TiltCard className="origin-center">
                <div
                  style={{ transform: "translateZ(24px)" }}
                  className="rounded-2xl border-2 border-black bg-white p-3 sm:p-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] transition-shadow duration-300"
                >
                  <img
                    // src="/my_image.jpg"
                    src="/my_image.png"
                    alt="Balaji Aadesh"
                    className="w-full h-auto rounded-xl object-cover aspect-[3/4]"
                  />
                </div>
              </TiltCard>
            </motion.div>
          </section>

          {/* Bio */}
          <section className="w-full mt-10 md:mt-14">
            {/* Biography Section - Redesigned */}
            <div className="w-full max-w-5xl mx-auto px-4 mb-20 md:mb-28 perspective-1000">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl md:rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 sm:p-10 md:p-14 overflow-hidden"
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
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold leading-[1.4] text-black">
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
          </section>
        </div>

        {/* Stats Section - Horizontal Row (Grid of 3) relative to main content */}
        <section>
          <div className="w-full max-w-6xl mx-auto px-4 perspective-1000">
            <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-8 lg:gap-6 md:gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24, rotateX: 20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    scale: 1.03,
                    rotateY: 4,
                    rotateX: 2,
                    transition: { duration: 0.2 },
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:shadow-[10px_10px_0_0_rgba(0,0,0,1)] transition-shadow flex flex-col items-center justify-center text-center backface-hidden"
                >
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 120 }}
                    className="block text-5xl sm:text-6xl font-bold text-black mb-2"
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-sm sm:text-base font-medium text-black/75 capitalize">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="w-full mt-12 md:mt-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center mb-8 md:mb-10"
          >
            Skills I Have
          </motion.h2>

          <div className="mb-10">
            <h3 className="text-lg font-semibold uppercase tracking-wider text-black/70 text-center mb-6">
              Tech Stack
            </h3>
            <div className="grid grid-cols-3 gap-4 sm:gap-5 md:gap-6 place-items-center max-w-3xl mx-auto w-full">
              {techSkills.map((data, i) => (
                <motion.div
                  key={data.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 100 }}
                >
                  <Skills id={data.id} path={data.imgPath} name={data.name} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Deployment pills with 3D pop and stagger */}
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wider text-black/70 text-center mb-6">
              Deployment & DevOps
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 w-full max-w-4xl mx-auto"
            >
              {deploymentSkills.map((name, i) => (
                <motion.span
                  key={name}
                  variants={wordVariants}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  whileHover={{
                    scale: 1.08,
                    y: -4,
                    boxShadow: "0 12px 24px -8px rgba(99, 102, 241, 0.4)",
                    transition: { duration: 0.2 },
                  }}
                  className="inline-flex items-center px-3 py-2 sm:px-4 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-slate-100 to-slate-200 border-2 border-black/10 text-black shadow-sm cursor-default whitespace-nowrap"
                >
                  {name}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="w-full mt-12 md:mt-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center mb-8 md:mb-10"
          >
            Experience
          </motion.h2>
          <Experience />
        </section>

        {/* Education Section */}
        <section className="w-full mt-12 md:mt-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center mb-8 md:mb-10"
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
