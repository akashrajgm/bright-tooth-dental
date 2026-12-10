"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Sparkles, ExternalLink, X, Code2 } from "lucide-react";

export default function CreatorSignature() {
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Magnetic pull spring values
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

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const handleClick = async () => {
    const nextState = !open;
    setOpen(nextState);

    if (nextState && btnRef.current) {
      try {
        const rect = btnRef.current.getBoundingClientRect();
        const originX = (rect.left + rect.width / 2) / window.innerWidth;
        const originY = (rect.top + rect.height / 2) / window.innerHeight;
        const mod = await import("canvas-confetti");
        mod.default({
          particleCount: 45,
          spread: 65,
          startVelocity: 26,
          scalar: 0.75,
          origin: { x: originX, y: originY },
          colors: ["#7AB2B1", "#088395", "#fbbf24", "#ffffff"],
          disableForReducedMotion: true,
        });
      } catch {}
    }
  };

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      {/* ── Glassmorphic Creator Card Popover ───────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            role="dialog"
            aria-label="Website Creator Credit"
            className="absolute bottom-full right-0 mb-3 w-72 sm:w-80 rounded-2xl p-5 border border-[#7AB2B1]/40 shadow-2xl z-50 text-left"
            style={{
              background: "linear-gradient(155deg, rgba(10, 37, 51, 0.98) 0%, rgba(9, 99, 126, 0.95) 100%)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55), 0 0 30px rgba(122, 178, 177, 0.2)",
            }}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close creator card"
              className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7AB2B1] to-[#088395] flex items-center justify-center text-[#0A2533] font-serif font-bold text-base shadow-md">
                AR
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-base font-bold text-white tracking-wide">
                    Akash Raj
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </div>
                <p className="text-[11px] font-medium text-[#7AB2B1]">
                  Full-Stack &amp; AI Experience Architect
                </p>
              </div>
            </div>

            <p className="text-xs text-white/80 leading-relaxed mb-4">
              Designed &amp; engineered with zero-trust security, Next.js speed, and conversion-first dental UX.
            </p>

            <a
              href="https://github.com/akashrajgm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-[#7AB2B1]/40 text-white font-semibold text-xs flex items-center justify-between transition-all duration-200 group"
            >
              <span className="flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-[#7AB2B1]" />
                View Akash Raj on GitHub
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[#7AB2B1] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Magnetic Signature Trigger ──────────────────────── */}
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
        aria-label="Website crafted by Akash Raj — click for creator details"
        className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-transparent hover:border-[#7AB2B1]/40 hover:bg-white/5 transition-colors duration-300 cursor-pointer group focus:outline-none"
      >
        {/* Subtle floating sparkle on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="text-amber-300"
            >
              <Sparkles className="w-3 h-3" />
            </motion.span>
          )}
        </AnimatePresence>

        <span className="text-[11px] text-white/45 group-hover:text-white/75 transition-colors">
          Crafted by
        </span>

        {/* Unique signature styling + liquid shimmer on hover */}
        <span className="relative inline-block pb-0.5">
          <span
            className="font-serif italic text-[13px] font-semibold tracking-wide transition-all duration-500 bg-clip-text"
            style={
              hovered || open
                ? {
                    backgroundImage:
                      "linear-gradient(110deg, #7AB2B1 0%, #ffffff 35%, #fbbf24 65%, #7AB2B1 100%)",
                    backgroundSize: "200% auto",
                    color: "transparent",
                    WebkitBackgroundClip: "text",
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
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: hovered || open ? 1 : 0,
                opacity: hovered || open ? 1 : 0,
              }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="sigGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7AB2B1" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </motion.button>
    </div>
  );
}
