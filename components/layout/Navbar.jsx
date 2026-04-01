"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 right-0 top-0 z-50 flex h-[68px] items-center justify-between px-6 transition-all duration-300 md:px-16 lg:px-24 ${
          scrolled ? "border-b border-white/[0.06] bg-[#050507]/70 backdrop-blur-xl" : ""
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          className="gradient-text font-syne text-xl font-black tracking-tight"
        >
          B.
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 md:flex list-none">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="text-sm font-medium tracking-wide text-white/60 transition-colors hover:text-white"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Hire Me CTA */}
        <button
          onClick={() => scrollTo("contact")}
          className="hidden rounded-lg border border-brand-indigo/30 bg-brand-indigo/10 px-5 py-2 text-sm font-semibold text-brand-indigo-muted transition-all hover:bg-brand-indigo/20 md:block"
        >
          Hire Me
        </button>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="flex flex-col gap-[5px] p-1 md:hidden"
          aria-label="Toggle menu"
        >
          <span className={`h-0.5 w-6 rounded bg-white/80 transition-transform duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-white/80 transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-white/80 transition-transform duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed left-0 right-0 top-[68px] z-40 flex flex-col gap-5 border-b border-white/[0.06] bg-[#050507]/95 px-6 py-7 backdrop-blur-2xl md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-left font-syne text-xl font-bold text-white/90 transition-colors hover:text-brand-indigo-muted"
              >
                {link}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
