import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdLock, MdLockOpen, MdAddPhotoAlternate, MdClose, MdVisibility, MdChevronLeft, MdChevronRight } from "react-icons/md";
import { galleryList } from "./galleryList";

const Gallery = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [secretCode, setSecretCode] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds
  const [showSyncModal, setShowSyncModal] = useState(false);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (secretCode === "BalajiAadi2000") {
      setIsUnlocked(true);
      setShowUnlockModal(false);
      setSecretCode("");
      setError("");
      setTimeLeft(180); // Reset timer to 3 minutes
    } else {
      setError("Incorrect Secret Code. Access Denied.");
    }
  };

  const handleManualLock = () => {
    setIsUnlocked(false);
    setTimeLeft(180);
    // Ensure no persistence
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

  // Format time (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredItems = galleryList.filter((item) => {
    const categoryMatch = filter === "All" || item.category === filter;
    return categoryMatch;
  });

  return (
    <main className="w-full min-h-screen py-3 bg-white font-inter relative overflow-hidden flex flex-col items-center">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 flex justify-center gap-8 md:gap-20 opacity-[0.02] pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-[1px] h-full bg-black"></div>
        ))}
      </div>

      <div className="max-w-7xl w-full px-6 relative z-10">
        {/* Header Section */}
        <div className="mb-16 text-left space-y-6 md:space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 w-full">
            <div>
              <p className="text-[10px] font-black tracking-[0.8em] text-neutral-300 uppercase">Registry 02</p>
              <h2 className="text-4xl md:text-6xl font-black text-gray-950 tracking-tighter uppercase">Visual Archives</h2>
            </div>
            <div className="">
              <button
                onClick={() => isUnlocked ? handleManualLock() : setShowUnlockModal(true)}
                className={`flex w-full md:w-max justify-center items-center gap-3 px-6 py-4 md:py-3 rounded-full border transition-all ${
                  isUnlocked 
                  ? "bg-rose-50 border-rose-200 text-rose-600" 
                  : "bg-black border-black text-white hover:bg-gray-800"
                } font-black uppercase text-[10px] md:text-xs tracking-widest flex-shrink-0`}
              >
                {isUnlocked ? (
                  <><MdLockOpen size={18} /> Vault Unlocked ({formatTime(timeLeft)})</>
                ) : (
                  <><MdLock size={18} /> Unlock Private Vault</>
                )}
              </button>
            </div>
          </div>
          <p className="text-gray-500 max-w-2xl text-sm md:text-base">
            A curated collection of professional milestones, certificates, and behind-the-scenes glimpses into my technical workspace.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-12">
          {["All", ...new Set(galleryList.map((item) => item.category))].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === cat
                  ? "bg-black text-white"
                  : "bg-black/5 text-gray-500 hover:bg-black/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative aspect-square bg-black/5 rounded-2xl overflow-hidden border border-black/5 cursor-pointer shadow-sm hover:shadow-xl transition-all"
              onClick={() => {
                if (item.isPrivate && !isUnlocked) {
                  setShowUnlockModal(true);
                } else {
                  setSelectedImage(item);
                }
              }}
            >
              {/* Image Content - Securely handled src */}
              <div className={`w-full h-full transition-all duration-700 ${item.isPrivate && !isUnlocked ? "blur-2xl scale-110 grayscale" : "group-hover:scale-105"}`}>
                <img
                  src={item.isPrivate && !isUnlocked ? "" : `/${item.src}`}
                  alt={item.isPrivate && !isUnlocked ? "Confidential" : item.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    if (!(item.isPrivate && !isUnlocked)) {
                      e.target.src = "https://via.placeholder.com/400x400?text=" + item.title;
                    }
                  }}
                />
              </div>

              {/* Locked Overlay */}
              {item.isPrivate && !isUnlocked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 backdrop-blur-sm transition-opacity group-hover:bg-black/40">
                  <div className="p-4 bg-white/10 backdrop-blur-xl rounded-full text-white mb-3 shadow-2xl">
                    <MdLock size={32} />
                  </div>
                  <span className="text-white text-[10px] font-black uppercase tracking-[0.3em] drop-shadow-md">Confidential Content</span>
                </div>
              )}

              {/* Hover Info */}
              {(!item.isPrivate || isUnlocked) && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <p className="text-rose-400 text-[10px] font-black uppercase tracking-widest mb-1">{item.category}</p>
                  <h4 className="text-white text-lg font-black uppercase tracking-tight leading-tight">{item.title}</h4>
                </div>
              )}
            </motion.div>
          ))}

          {/* Add Image Card (Simulation) - Only visible when unlocked */}
          {isUnlocked && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="aspect-square border-2 border-dashed border-black/10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-black/30 transition-all cursor-pointer bg-neutral-50 group"
              onClick={() => setShowSyncModal(true)}
            >
              <div className="p-4 bg-black/5 rounded-full text-gray-400 group-hover:text-gray-600 transition-colors">
                <MdAddPhotoAlternate size={32} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Add Archive</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Sync Instructions Modal (Custom Alert) */}
      <AnimatePresence>
        {showSyncModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowSyncModal(false)}></div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white max-w-lg w-full rounded-3xl p-8 md:p-12 relative z-[110] shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
              
              <div className="relative space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-black flex items-center justify-center rounded-xl shadow-lg">
                    <MdAddPhotoAlternate size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black tracking-[0.5em] text-neutral-300 uppercase">Archive System</p>
                    <h3 className="text-2xl font-black text-gray-950 uppercase tracking-tighter">Sync Protocol</h3>
                  </div>
                </div>

                <div className="space-y-6 text-left">
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center text-[10px] font-black">01</span>
                      <p className="text-sm text-gray-600 leading-relaxed font-medium">Place your image files in the <code className="bg-black/5 px-2 py-1 rounded text-rose-600 font-bold">public/gallery/</code> directory.</p>
                    </div>
                    <div className="flex gap-4">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center text-[10px] font-black">02</span>
                      <p className="text-sm text-gray-600 leading-relaxed font-medium">Open your terminal and run <code className="bg-black/5 px-2 py-1 rounded text-rose-600 font-bold">node sync-gallery.js</code>.</p>
                    </div>
                    <div className="flex gap-4">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center text-[10px] font-black">03</span>
                      <p className="text-sm text-gray-600 leading-relaxed font-medium">The gallery registry will refresh automatically with your new archives.</p>
                    </div>
                  </div>

                  <div className="p-6 bg-neutral-50 rounded-2xl border border-black/5">
                    <p className="text-[10px] font-black tracking-widest text-neutral-400 uppercase mb-2">Pro Tip:</p>
                    <p className="text-[11px] text-gray-500 italic leading-relaxed">
                      Prefix your filename with <span className="text-rose-500 font-bold">"private_"</span> to automatically secure it behind the vault lock!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowSyncModal(false)}
                  className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-lg active:scale-[0.98]"
                >
                  I Understand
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
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowUnlockModal(false)}></div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white max-w-md w-full rounded-3xl p-8 md:p-12 relative z-[110] shadow-2xl overflow-hidden"
            >
              {/* Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
              
              <div className="relative text-center space-y-8">
                <div className="mx-auto w-20 h-20 bg-black flex items-center justify-center rounded-2xl shadow-xl rotate-3">
                  <MdLock size={40} className="text-white" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-3xl font-black text-gray-950 uppercase tracking-tighter">Access Vault</h3>
                  <p className="text-gray-500 text-sm font-medium">Please enter the secret synchronization code to reveal confidential visual records.</p>
                </div>

                <form onSubmit={handleUnlock} className="space-y-4">
                  <input
                    autoFocus
                    type="password"
                    placeholder="ENTER SECRET CODE"
                    className="w-full px-6 py-4 bg-gray-100 border-none rounded-2xl text-center font-black tracking-[0.5em] focus:ring-2 focus:ring-black transition-all uppercase placeholder:tracking-normal text-black"
                    value={secretCode}
                    onChange={(e) => setSecretCode(e.target.value)}
                  />
                  {error && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest">{error}</p>}
                  <button
                    type="submit"
                    className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-lg active:scale-[0.98] border-none"
                    style={{ backgroundColor: '#000', color: '#fff' }}
                  >
                    Authorize Access
                  </button>
                </form>

                <button 
                  onClick={() => setShowUnlockModal(false)}
                  className="text-[10px] font-black text-neutral-400 uppercase tracking-widest hover:text-gray-950 transition-colors"
                >
                  Cancel Authorization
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
            className="fixed inset-0 z-[999999] bg-black/95 flex items-center justify-center p-2 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:scale-110 transition-transform p-3 md:p-4 bg-white/10 rounded-full z-[100000]">
              <MdClose size={24} className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="w-full h-full max-w-[95vw] max-h-[95vh] flex flex-col items-center justify-center relative" 
              onClick={e => e.stopPropagation()}
            >
              <img
                src={`/${selectedImage.src}`}
                alt={selectedImage.title}
                className="w-auto h-auto max-w-full max-h-[75vh] md:max-h-[80vh] object-contain rounded-xl shadow-2xl"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/800x600?text=" + selectedImage.title;
                }}
              />
              <div className="mt-4 md:mt-8 text-center space-y-1 md:space-y-2">
                <p className="text-rose-400 text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em]">{selectedImage.category} • {selectedImage.date}</p>
                <h2 className="text-white text-xl md:text-3xl font-black uppercase tracking-tight">{selectedImage.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
