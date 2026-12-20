import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdLock,
  MdLockOpen,
  MdAddPhotoAlternate,
  MdClose
} from "react-icons/md";
import { galleryList } from "./galleryList";

const Gallery = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [secretCode, setSecretCode] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(180);
  const [showSyncModal, setShowSyncModal] = useState(false);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (secretCode === "BalajiAadi2000") {
      setIsUnlocked(true);
      setShowUnlockModal(false);
      setSecretCode("");
      setError("");
      setTimeLeft(180);
    } else {
      setError("Incorrect Secret Code. Access Denied.");
    }
  };

  const handleManualLock = () => {
    setIsUnlocked(false);
    setTimeLeft(180);
  };

  useEffect(() => {
    let interval = null;
    if (isUnlocked && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsUnlocked(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isUnlocked, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const categories = ["All", ...new Set(galleryList.map((item) => item.category))];

  const filteredItems = galleryList.filter((item) => {
    return filter === "All" || item.category === filter;
  });

  return (
    <main className="w-full bg-white text-[#111827] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {/* Header Section */}
        <header className="pb-6 sm:pb-8 border-b border-neutral-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF3F1] border border-[#FECDC9] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#E34234]" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E34234]">
                  Registry 02 • Visual Archives
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111827] leading-[1.25]">
                Visual <span className="text-[#E34234]">Archives</span>
              </h1>

              <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                A curated collection of professional milestones, certificates,
                and behind-the-scenes glimpses into my engineering workspace.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                isUnlocked ? handleManualLock() : setShowUnlockModal(true)
              }
              className={`inline-flex w-full md:w-auto justify-center items-center gap-2.5 px-6 py-3 rounded-full border text-xs font-bold uppercase tracking-widest transition-all shrink-0 cursor-pointer ${
                isUnlocked
                  ? "bg-[#FFF3F1] border-[#FECDC9] text-[#E34234] hover:bg-[#E34234] hover:text-white"
                  : "bg-[#111827] border-[#111827] text-white hover:bg-[#E34234] hover:border-[#E34234]"
              }`}
            >
              {isUnlocked ? (
                <>
                  <MdLockOpen size={18} />
                  <span>Vault Unlocked ({formatTime(timeLeft)})</span>
                </>
              ) : (
                <>
                  <MdLock size={18} />
                  <span>Unlock Private Vault</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Category Filters */}
        <div className="py-6 sm:py-8 flex flex-wrap gap-2.5">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border cursor-pointer ${
                  isActive
                    ? "bg-[#E34234] text-white border-[#E34234] shadow-sm"
                    : "bg-white text-[#111827] border-neutral-200 hover:border-[#E34234] hover:text-[#E34234]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout="position"
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="group relative aspect-square bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200 hover:border-[#E34234] cursor-pointer shadow-sm hover:shadow-[6px_6px_0_0_#E34234] transition-[border-color,box-shadow] duration-300"
              onClick={() => {
                if (item.isPrivate && !isUnlocked) {
                  setShowUnlockModal(true);
                } else {
                  setSelectedImage(item);
                }
              }}
            >
              <div
                className={`w-full h-full transition-all duration-500 ${
                  item.isPrivate && !isUnlocked
                    ? "blur-2xl scale-110 grayscale"
                    : "group-hover:scale-105"
                }`}
              >
                <img
                  src={item.isPrivate && !isUnlocked ? "" : `/${item.src}`}
                  alt={item.isPrivate && !isUnlocked ? "Confidential" : item.title}
                  decoding="async"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Locked Overlay */}
              {item.isPrivate && !isUnlocked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111827]/40 backdrop-blur-sm transition-colors group-hover:bg-[#111827]/55 p-4 text-center">
                  <div className="p-3.5 bg-white/15 backdrop-blur-md rounded-full text-white mb-2.5 border border-white/20">
                    <MdLock size={28} />
                  </div>
                  <span className="text-white text-[11px] font-mono font-bold uppercase tracking-[0.2em]">
                    Confidential Content
                  </span>
                </div>
              )}

              {/* Hover Info */}
              {(!item.isPrivate || isUnlocked) && (
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                  <p className="text-[#E34234] text-[10px] font-mono font-bold uppercase tracking-widest mb-1 bg-white/95 self-start px-2 py-0.5 rounded">
                    {item.category}
                  </p>
                  <h4 className="text-white text-base font-bold leading-snug mt-1">
                    {item.title}
                  </h4>
                </div>
              )}
            </motion.div>
          ))}

          {/* Add Image Card - Only visible when unlocked */}
          {isUnlocked && (
            <motion.div
              layout="position"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square border-2 border-dashed border-neutral-300 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-[#E34234] transition-colors cursor-pointer bg-neutral-50 group p-4"
              onClick={() => setShowSyncModal(true)}
            >
              <div className="p-4 bg-white rounded-full text-neutral-400 group-hover:text-[#E34234] border border-neutral-200 transition-colors">
                <MdAddPhotoAlternate size={28} />
              </div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500 group-hover:text-[#E34234]">
                Add Archive
              </span>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>

      {/* Sync Instructions Modal */}
      <AnimatePresence>
        {showSyncModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6"
          >
            <div
              className="absolute inset-0 bg-[#111827]/85 backdrop-blur-md"
              onClick={() => setShowSyncModal(false)}
            />
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-10 relative z-[110] shadow-2xl border border-neutral-200"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E34234] flex items-center justify-center rounded-xl text-white">
                    <MdAddPhotoAlternate size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#E34234] uppercase">
                      Archive System
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827]">
                      Sync Protocol
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFF3F1] text-[#E34234] flex items-center justify-center text-[10px] font-mono font-bold">
                      01
                    </span>
                    <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                      Place image files in{" "}
                      <code className="bg-neutral-100 px-2 py-0.5 rounded text-[#E34234] font-bold">
                        public/gallery/
                      </code>
                      .
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFF3F1] text-[#E34234] flex items-center justify-center text-[10px] font-mono font-bold">
                      02
                    </span>
                    <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                      Run{" "}
                      <code className="bg-neutral-100 px-2 py-0.5 rounded text-[#E34234] font-bold">
                        node sync-gallery.js
                      </code>{" "}
                      from your terminal.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFF3F1] text-[#E34234] flex items-center justify-center text-[10px] font-mono font-bold">
                      03
                    </span>
                    <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                      Prefix filenames with{" "}
                      <span className="text-[#E34234] font-bold">
                        &ldquo;private_&rdquo;
                      </span>{" "}
                      to lock behind the vault automatically.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowSyncModal(false)}
                  className="w-full py-3.5 bg-[#111827] hover:bg-[#E34234] text-white rounded-full text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Got It
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unlock Modal */}
      <AnimatePresence>
        {showUnlockModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6"
          >
            <div
              className="absolute inset-0 bg-[#111827]/85 backdrop-blur-md"
              onClick={() => setShowUnlockModal(false)}
            />
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-10 relative z-[110] shadow-2xl border border-neutral-200"
            >
              <div className="text-center space-y-6">
                <div className="mx-auto w-16 h-16 bg-[#E34234] flex items-center justify-center rounded-2xl shadow-md text-white">
                  <MdLock size={32} />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-2xl font-extrabold text-[#111827]">
                    Access Vault
                  </h3>
                  <p className="text-neutral-600 text-sm font-medium">
                    Enter the secret code to reveal confidential visual records.
                  </p>
                </div>

                <form onSubmit={handleUnlock} className="space-y-4">
                  <input
                    autoFocus
                    type="password"
                    placeholder="ENTER SECRET CODE"
                    className="w-full px-5 py-3.5 bg-neutral-100 border border-neutral-200 focus:border-[#E34234] focus:bg-white rounded-2xl text-center font-bold tracking-[0.25em] outline-none transition-all uppercase placeholder:tracking-normal text-[#111827]"
                    value={secretCode}
                    onChange={(e) => setSecretCode(e.target.value)}
                  />
                  {error && (
                    <p className="text-[#E34234] text-xs font-bold uppercase tracking-wider">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#E34234] hover:bg-[#c83225] text-white rounded-full font-bold uppercase text-xs tracking-widest transition-colors shadow-sm cursor-pointer"
                  >
                    Authorize Access
                  </button>
                </form>

                <button
                  type="button"
                  onClick={() => setShowUnlockModal(false)}
                  className="text-xs font-bold text-neutral-500 hover:text-[#E34234] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999999] bg-black/95 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:bg-[#E34234] transition-colors p-3 bg-white/10 rounded-full z-[100000] cursor-pointer"
              aria-label="Close image preview"
            >
              <MdClose size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              className="w-full h-full max-w-5xl max-h-[90vh] flex flex-col items-center justify-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={`/${selectedImage.src}`}
                alt={selectedImage.title}
                className="w-auto h-auto max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="mt-5 text-center space-y-1.5">
                <p className="text-[#E34234] text-xs font-mono font-bold uppercase tracking-[0.25em]">
                  {selectedImage.category} • {selectedImage.date}
                </p>
                <h2 className="text-white text-lg sm:text-2xl font-bold">
                  {selectedImage.title}
                </h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
