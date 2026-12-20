import React from "react";
import { motion } from "framer-motion";

const WIPE_EASE = [0.22, 1, 0.36, 1];

const TransitionEffect = () => {
  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-[100] bg-[#E34234] will-change-transform"
        style={{ backfaceVisibility: "hidden" }}
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ duration: 0.7, ease: WIPE_EASE }}
      />

      <motion.div
        className="pointer-events-none fixed inset-0 z-[90] bg-white will-change-transform"
        style={{ backfaceVisibility: "hidden" }}
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ delay: 0.14, duration: 0.7, ease: WIPE_EASE }}
      />

      <motion.div
        className="pointer-events-none fixed inset-0 z-[80] bg-[#111827] will-change-transform"
        style={{ backfaceVisibility: "hidden" }}
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ delay: 0.28, duration: 0.7, ease: WIPE_EASE }}
      />
    </>
  );
};

export default TransitionEffect;
