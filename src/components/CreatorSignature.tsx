"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Sparkles, X } from "lucide-react";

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
          colors: ["#A82020", "#F8E0A4", "#31AAA9", "#ffffff"],
          disableForReducedMotion: true,
        });
      } catch {}
    }
  };

  const active = hovered || open;

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      {/* ── Creator Card Popover ────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            role="dialog"
            aria-label="Website Creator Credit"
            className="absolute bottom-full right-0 mb-3 w-76 sm:w-84 rounded-2xl p-5 border border-[#F8E0A4]/35 shadow-2xl z-50 text-left overflow-hidden bg-[#060708]"
            style={{
              boxShadow:
                "0 24px 60px rgba(0, 0, 0, 0.85), 0 0 32px rgba(49, 170, 169, 0.2)",
            }}
          >
            {/* Animated Multi-Color Dark Gradient Backdrop */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(125deg, #420B0B 0%, #070809 28%, #2E2311 52%, #072929 76%, #420B0B 100%)",
                backgroundSize: "260% 260%",
              }}
              animate={{
                backgroundPosition: ["0% 20%", "100% 80%", "50% 100%", "0% 20%"],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Tactile Film-Grain & Subtle Dot Texture Overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.22] mix-blend-overlay"
              style={{
                backgroundImage:
                  `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #F8E0A4 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close creator card"
              className="absolute top-3.5 right-3.5 z-10 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="relative z-10 flex items-center gap-3.5 mb-3.5">
              {/* Bold & Stylish AR Monogram Emblem */}
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center bg-[#A82020] text-[#F8E0A4] shadow-xl border-2 border-[#F8E0A4]/50 overflow-hidden flex-shrink-0"
                style={{
                  boxShadow: "0 8px 20px rgba(168, 32, 32, 0.45), inset 0 1px 1px rgba(248, 224, 164, 0.35)",
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none opacity-25"
                  style={{
                    background: "linear-gradient(135deg, #F8E0A4 0%, transparent 55%)",
                  }}
                />
                <span className="relative font-serif font-black text-xl tracking-tighter leading-none drop-shadow-sm">
                  AR
                </span>
              </div>

              <div>
                <span
                  className="font-serif text-xl sm:text-2xl font-extrabold tracking-wide text-[#31AAA9] block leading-none"
                  style={{
                    WebkitTextStroke: "0.5px rgba(255, 255, 255, 0.72)",
                    textShadow:
                      "0 0 12px rgba(255, 255, 255, 0.25), 0 1px 3px rgba(0, 0, 0, 0.9)",
                  }}
                >
                  Akash Raj
                </span>
                <p className="text-[11px] font-semibold text-[#F8E0A4] mt-1.5 tracking-wide">
                  Web Design &amp; Development
                </p>
              </div>
            </div>

            <p className="relative z-10 text-xs text-white leading-relaxed">
              Designed and built for Bright Tooth Multispeciality Dental Care.
            </p>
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
