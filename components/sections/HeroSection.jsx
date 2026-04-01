"use client";

import { motion } from "framer-motion";
import TypingText from "@/components/ui/TypingText";
import { TYPING_WORDS } from "@/lib/data";
import Image from "next/image";
import ProfileImg from "@/assets/images/profile_photo.png";

export default function HeroSection() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-wrap items-center gap-10 px-6 pt-28 md:px-16 lg:gap-20 lg:px-24"
    >
      {/* ── Text ── */}
      <motion.div
        className="flex-1 basis-80"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Available badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-indigo/25 bg-brand-indigo/10 px-4 py-1.5">
          <span className="h-2 w-2 animate-blink rounded-full bg-brand-indigo" />
          <span className="text-xs font-semibold text-brand-indigo-muted">
            Available for Work
          </span>
        </div>

        {/* Heading */}
        <h1
          className="mb-4 font-syne font-black leading-[1.05] tracking-[-2px]"
          style={{ fontSize: "clamp(42px, 7vw, 84px)" }}
        >
          <span className="block text-white/90">Hi, I&apos;m</span>
          <span className="gradient-text block">Brij</span>
          <span className="block text-white/85">Frontend Dev.</span>
        </h1>

        {/* Typing animation */}
        <div
          className="mb-7 min-h-[40px] font-syne font-bold text-white/60"
          style={{ fontSize: "clamp(20px, 3vw, 28px)" }}
        >
          <TypingText words={TYPING_WORDS} />
        </div>

        {/* Description */}
        <p className="mb-10 max-w-[480px] text-[15px] font-light leading-[1.8] text-white/50">
          I build fast, beautiful, and accessible web experiences — 2.5+ years
          of turning complex problems into elegant, pixel-perfect interfaces
          with React and Next.js.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4">
          {/* <button
            onClick={() => scrollTo("projects")}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_50px_rgba(99,102,241,0.6)]"
          >
            View Projects →
          </button> */}
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/5"
          >
            ⬇ Download Resume
          </a>
        </div>
      </motion.div>

      {/* ── Avatar ── */}
      <motion.div
        className="flex flex-1 basis-56 justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        <div
          className="animate-float rounded-full p-[3px]"
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6, #38bdf8)",
            width: "clamp(320px, 28vw, 320px)",
            height: "clamp(320px, 28vw, 320px)",
            boxShadow:
              "0 0 80px rgba(99,102,241,0.35), 0 0 160px rgba(99,102,241,0.1)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-[#050507]"
            style={{
              background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
            }}
          >
            <Image
              src={ProfileImg}
              alt="Brij Profile"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      {/* <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-[11px] font-medium tracking-[2px] text-white/30">
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
            className="h-4 w-px bg-gradient-to-b from-white/30 to-transparent"
          />
        </div>
      </motion.div> */}
    </section>
  );
}
