"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import FadeUp from "@/components/ui/FadeUp";
import SectionLabel from "@/components/ui/SectionLabel";
import { PROJECTS } from "@/lib/data";

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="glass flex flex-col overflow-hidden rounded-[20px] transition-all hover:border-brand-indigo/40"
    >
      {/* Thumbnail */}
      <div
        className="relative flex h-[170px] items-center justify-center text-[64px]"
        style={{
          background: `radial-gradient(ellipse at 60% 40%, ${project.color}33 0%, ${project.color}06 70%)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050507]/60" />
        <span className="relative z-10">{project.icon}</span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2.5 font-syne text-[18px] font-bold text-white">
          {project.title}
        </h3>
        <p className="mb-5 flex-1 text-[14px] font-light leading-[1.7] text-white/50">
          {project.desc}
        </p>

        {/* Tech tags */}
        <div className="mb-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/60"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-2.5">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-brand-indigo/25 bg-brand-indigo/10 py-2.5 text-[13px] font-semibold text-brand-indigo-muted transition-all hover:bg-brand-indigo/25"
          >
            <FiExternalLink size={14} /> Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-2.5 text-[13px] font-semibold text-white/60 transition-all hover:bg-white/[0.09]"
          >
            <FiGithub size={14} /> GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:px-16 lg:px-24"
    >
      <FadeUp>
        <SectionLabel text="// projects" />
        <h2 className="mb-4 font-syne font-black tracking-[-1.5px] text-white"
            style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>
          Featured Work
        </h2>
        <p className="mb-14 max-w-xl text-[15px] font-light leading-[1.75] text-white/45">
          A selection of projects I&apos;ve built, shipped, and am proud of.
        </p>
      </FadeUp>

      <div className="grid gap-5 sm:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
