import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MotionLink = motion(Link);

const Logo = () => {
  return (
    <div className="rounded-full overflow-hidden">
      <MotionLink
        to="/"
        className="w-14 h-14 sm:w-16 sm:h-16 bg-black text-white flex items-center justify-center rounded-full text-sm font-bold shadow-md"
        whileHover={{
          backgroundColor: [
            "#121212",
            "rgba(131,58,180,1)",
            "rgba(253,29,29,1)",
            "rgba(252,176,69,1)",
            "rgba(131,58,180,1)",
            "#121212"
          ],
          scale: 1.05,
          transition: { duration: 1, repeat: Infinity }
        }}
        whileTap={{ scale: 0.96 }}
      >
        AAdi
      </MotionLink>
    </div>
  );
};

export default Logo;
