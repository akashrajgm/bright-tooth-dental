"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Sparkles, X } from "lucide-react";

export default function CreatorSignature() {
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Magnetic pull spring values for footer trigger
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    mouseX.set(dx);
    mouseY.set(dy);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Trigger details smoothly right after cursive name finishes drawing
  useEffect(() => {
    if (!open) return;

    setShowDetails(false);
    const timer = setTimeout(() => {
      setShowDetails(true);
    }, 1350);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleClick = async () => {
    setOpen(true);
    if (btnRef.current) {
      try {
        const rect = btnRef.current.getBoundingClientRect();
        const originX = (rect.left + rect.width / 2) / window.innerWidth;
        const originY = (rect.top + rect.height / 2) / window.innerHeight;
        const mod = await import("canvas-confetti");
        mod.default({
          particleCount: 55,
          spread: 75,
          startVelocity: 28,
          scalar: 0.8,
          origin: { x: originX, y: originY },
          colors: ["#ffffff", "#31AAA9", "#F8E0A4"],
          disableForReducedMotion: true,
        });
      } catch {}
    }
  };

  const active = hovered || open;
  const nameLetters = ["A", "k", "a", "s", "h", "\u00A0", "R", "a", "j"];

  return (
    <div className="relative inline-flex items-center">
      {/* ── Full-Screen Blurred Welcome Experience (Portal) ─── */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                onClick={() => setOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Website Creator Welcome Showcase"
                className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10 select-none"
                style={{
                  minHeight: "100dvh",
                  background: "rgba(6, 10, 14, 0.72)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                }}
              >
                {/* Close (X) Button — Top Right, Easy Mobile Tap Target */}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: 0.2, duration: 0.25 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(false);
                  }}
                  aria-label="Close welcome screen"
                  className="fixed top-5 right-5 sm:top-8 sm:right-8 z-[110] w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
                >
                  <X className="w-5 h-5" />
                </motion.button>

                {/* Single Unified Scene: Cursive "Akash Raj" stays on screen while logo & text reveal below */}
                <motion.div
                  layout
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center px-3"
                >
                  {/* 1. Cursive "Akash Raj" Letter-by-Letter */}
                  <motion.div
                    layout
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <div
                      className="flex items-baseline justify-center py-2"
                      style={{
                        fontFamily:
                          "'Snell Roundhand', 'Apple Chancery', 'Brush Script MT', 'Segoe Script', cursive",
                      }}
                    >
                      {nameLetters.map((char, idx) => (
                        <motion.span
                          key={idx}
                          initial={{
                            opacity: 0,
                            y: 24,
                            scale: 0.85,
                            filter: "blur(8px)",
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            filter: "blur(0px)",
                          }}
                          transition={{
                            duration: 0.42,
                            delay: idx * 0.1,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="text-5xl sm:text-7xl md:text-8xl font-normal text-white tracking-normal inline-block"
                          style={{
                            textShadow: "0 0 28px rgba(255, 255, 255, 0.25)",
                          }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </div>

                    {/* Flowing calligraphic pen flourish underneath */}
                    <svg
                      viewBox="0 0 260 18"
                      fill="none"
                      className="w-48 sm:w-64 h-4 -mt-1 overflow-visible"
                    >
                      <motion.path
                        d="M4 12 C 65 2, 175 18, 256 6"
                        stroke="url(#welcomePenGrad)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                          delay: 0.7,
                          duration: 0.75,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                      <defs>
                        <linearGradient id="welcomePenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                          <stop offset="50%" stopColor="#31AAA9" />
                          <stop offset="100%" stopColor="#F8E0A4" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </motion.div>

                  {/* 2. Details & Clean Monogram Logo Revealed Below the Same Name */}
                  <AnimatePresence>
                    {showDetails && (
                      <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-7 flex flex-col items-center"
                      >
                        {/* Clean Minimal Frosted-Glass AR Logo */}
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.08, type: "spring", stiffness: 260, damping: 20 }}
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center bg-white/10 border border-white/30 text-white shadow-xl mb-4 backdrop-blur-md"
                          style={{
                            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.25)",
                          }}
                        >
                          <span className="font-serif font-black text-xl sm:text-2xl tracking-tighter text-white">
                            AR
                          </span>
                        </motion.div>

                        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-[#31AAA9]">
                          Web Design &amp; Development
                        </p>

                        <p className="text-sm sm:text-base text-white/90 font-light max-w-md leading-relaxed mt-3">
                          Designed and built for{" "}
                          <span className="text-white font-medium">
                            Bright Tooth Multispeciality Dental Care
                          </span>
                          .
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* ── Magnetic Footer Signature Trigger ───────────────── */}
      <motion.button
        ref={btnRef}
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={open}
        aria-label="Website crafted by Akash Raj — click to open welcome showcase"
        className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border transition-all duration-300 cursor-pointer group focus:outline-none ${
          active
            ? "border-[#F8E0A4]/55 bg-gradient-to-r from-[#A82020]/30 via-black/40 to-[#31AAA9]/25 shadow-[0_0_20px_rgba(49,170,169,0.28)]"
            : "border-transparent hover:border-[#F8E0A4]/40"
        }`}
      >
        <AnimatePresence>
          {active && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="text-[#F8E0A4]"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </motion.span>
          )}
        </AnimatePresence>

        <span
          className={`text-[11px] transition-colors duration-300 ${
            active ? "text-white font-medium" : "text-white/45 group-hover:text-white"
          }`}
        >
          Crafted by
        </span>

        {/* Signature styling with #F8E0A4 / #31AAA9 / #A82020 mixed gradient */}
        <span className="relative inline-block pb-0.5">
          <span
            className="font-serif italic text-[15px] font-extrabold tracking-wide transition-all duration-300"
            style={
              active
                ? {
                    backgroundImage:
                      "linear-gradient(105deg, #F8E0A4 0%, #31AAA9 52%, #A82020 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                    filter: "drop-shadow(0 0 8px rgba(248, 224, 164, 0.35))",
                  }
                : {
                    color: "rgba(255, 255, 255, 0.72)",
                  }
            }
          >
            Akash Raj
          </span>

          {/* Animated SVG handwritten signature flourish */}
          <svg
            viewBox="0 0 120 12"
            fill="none"
            className="absolute left-0 -bottom-0.5 w-full h-2.5 overflow-visible pointer-events-none"
          >
            <motion.path
              d="M2 8 C 28 2, 65 11, 118 4"
              stroke="url(#sigGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: active ? 1 : 0,
                opacity: active ? 1 : 0,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="sigGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A82020" />
                <stop offset="50%" stopColor="#F8E0A4" />
                <stop offset="100%" stopColor="#31AAA9" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </motion.button>
    </div>
  );
}
