"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp  = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } } };

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-84px)] sm:min-h-[calc(100vh-76px)] flex items-center overflow-hidden bg-[#FFFFFF]"
    >
      {/* ── Decorative BG elements ────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[55%] h-[65%]"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, rgba(8,131,149,0.12) 0%, rgba(9,99,126,0.06) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[40%] h-[40%]"
          style={{
            background:
              "radial-gradient(ellipse at 20% 80%, rgba(235,245,247,0.9) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-24 left-6 w-40 h-40 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #09637E 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 lg:pt-4 pb-16 relative z-10">

        {/* ── Left: Editorial Copy (7 cols on large screens) ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 lg:col-span-7"
        >
          {/* Trust badge */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EBF5F7] border border-[#7AB2B1]/30 text-[#09637E] text-xs font-bold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-[#09637E] text-[#09637E]" />
              5.0 ★ Rating | 100+ Google Reviews
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Comfort-Focused Procedures
            </span>
          </motion.div>

          {/* Headline — Primary SEO & Local GEO Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-navy leading-[1.1] tracking-tight"
          >
            Bright Tooth Multispecialty Dental Care
            <span className="block mt-2 text-2xl sm:text-3xl md:text-4xl font-normal italic gradient-text-teal">
              Best Dental Clinic in Kumaraswamy Layout, Bengaluru
            </span>
          </motion.h1>

          {/* Sub copy — Natural & Contextually Rich Local Authority */}
          <motion.p
            variants={fadeUp}
            className="text-brand-navy/75 text-sm md:text-base font-light leading-relaxed max-w-2xl"
          >
            Looking for expert dental care in Kumaraswamy Layout, Bengaluru? Visit Bright Tooth Multispecialty Dental Care for painless root canals, braces, cosmetic dentistry, and family dental care by Dr. Devika Hiremath and Dr. Shadakshari. Experience gentle, sterile, hospital-grade dentistry designed for your complete comfort. Call +91 78925 20522 to schedule your visit today.
          </motion.p>

          {/* Stats Bar (updated to exact request) */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-100 max-w-2xl"
          >
            {[
              { v: "100+", l: "Google Reviews" },
              { v: "5+ Years",  l: "Clinical Care"  },
              { v: "Comfort", l: "Focused Care"  },
              { v: "Open All 7 Days", l: "Weekly Care"    },
            ].map((s) => (
              <div key={s.l} className="flex flex-col">
                <span className="font-serif text-lg sm:text-2xl font-bold text-[#09637E] leading-tight">{s.v}</span>
                <span className="text-[10px] font-bold text-brand-navy/55 uppercase tracking-wider mt-1 leading-tight">{s.l}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
            <a
              href="#booking"
              onClick={() => trackEvent("book_appointment_click", { location: "hero" })}
              className="btn-teal px-8 py-4 rounded-full text-white font-bold flex items-center justify-center gap-2 group flex-1 sm:flex-initial"
            >
              Reserve a Slot
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+917892520522"
              onClick={() => trackEvent("phone_call_click", { location: "hero" })}
              className="px-8 py-4 rounded-full border-2 border-[#09637E]/30 text-[#09637E] font-bold text-center hover:bg-[#EBF5F7] transition-all duration-300 flex items-center justify-center gap-2 flex-1 sm:flex-initial"
            >
              Call +91 78925 20522
            </a>
          </motion.div>
        </motion.div>

        {/* ── Right Column: Premium Cropped 3D Video Component ── */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center min-h-[420px] lg:min-h-[480px]">
          {/* Radial depth background layer */}
          <div
            className="absolute inset-0 pointer-events-none blur-3xl opacity-60 bg-radial"
            style={{
              background: "radial-gradient(circle, rgba(8,131,149,0.2) 0%, rgba(9,99,126,0.05) 50%, transparent 70%)",
            }}
          />

          {/* Unified Video Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] z-10 rounded-3xl overflow-hidden shadow-2xl border border-[#7AB2B1]/30 bg-white"
          >
            <video
              src="/3d_component.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover transform scale-[1.08] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/15 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>

      </div>

      {/* Bottom fade into CredibilityMarquee */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-[#09637E] pointer-events-none" />
    </section>
  );
}
