import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const Skills = ({ id, path, name }) => {
  const ref = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useTransform(y, [0, 1], [18, -18]);
  const rotateY = useTransform(x, [0, 1], [-18, 18]);
  const springX = useSpring(rotateX, { stiffness: 250, damping: 25 });
  const springY = useSpring(rotateY, { stiffness: 250, damping: 25 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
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
      className="flex flex-col items-center justify-center p-3 perspective-1000"
    >
      <motion.div
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        className="relative p-3 sm:p-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl shadow-lg group cursor-pointer backface-hidden"
        whileHover={{
          scale: 1.08,
          boxShadow: "0 25px 50px -12px rgba(99, 102, 241, 0.4)",
          transition: { duration: 0.2 },
        }}
      >
        <div style={{ transform: "translateZ(20px)" }} className="relative">
          <img
            src={path}
            alt={name}
            className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain"
          />
        </div>
        {/* Hover overlay with 3D feel */}
        <div
          style={{ transform: "translateZ(8px)" }}
          className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl sm:rounded-2xl backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <span className="text-white text-lg font-semibold">{name}</span>
        </div>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-sm sm:text-base font-medium mt-2"
      >
        {name}
      </motion.p>
    </motion.div>
  );
};

export default Skills;
