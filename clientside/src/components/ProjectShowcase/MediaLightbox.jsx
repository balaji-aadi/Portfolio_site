import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { MdClose } from "react-icons/md";

export const MediaLightbox = ({ src, onClose, title = "Media Preview" }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!src) return null;
  const isVideo =
    src.toLowerCase().endsWith(".mp4") || src.toLowerCase().endsWith(".webm");
  const fullUrl =
    src.startsWith("http") || src.startsWith("/") ? src : `/${src}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 z-20 p-3 rounded-full bg-white/10 hover:bg-[#E34234] text-white transition-colors cursor-pointer"
        aria-label="Close Lightbox"
      >
        <MdClose size={24} />
      </button>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {isVideo ? (
          <video
            src={fullUrl}
            controls
            autoPlay
            className="max-w-full max-h-[80vh] rounded-xl shadow-2xl object-contain bg-black"
          />
        ) : (
          <img
            src={fullUrl}
            alt={title}
            className="max-w-full max-h-[80vh] rounded-xl shadow-2xl object-contain bg-neutral-950"
          />
        )}
        {title && (
          <p className="mt-3 text-sm text-neutral-300 font-mono text-center">
            {title}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

export default MediaLightbox;
