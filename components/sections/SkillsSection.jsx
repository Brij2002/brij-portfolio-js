"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import FadeUp from "@/components/ui/FadeUp";
import SectionLabel from "@/components/ui/SectionLabel";
import { SKILLS } from "@/lib/data";

function SkillCard({ skill, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="glass cursor-default rounded-[18px] p-7 text-center transition-all hover:border-white/15 hover:bg-white/[0.055]"
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 8px 40px ${skill.color}22, 0 0 0 1px ${skill.color}30`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <span className="mb-4 block text-[32px]">{skill.icon}</span>
      <p className="mb-4 font-syne text-[15px] font-bold text-white">{skill.name}</p>

      {/* Progress bar */}
      <div className="mb-2 h-1 overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className="skill-bar h-full rounded-full"
          style={{
            width: inView ? `${skill.level}%` : "0%",
            background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
          }}
        />
      </div>
      <p className="text-[12px] text-white/40">{skill.level}%</p>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:px-16 lg:px-24"
    >
      <FadeUp>
        <SectionLabel text="// skills" />
        <h2 className="mb-4 font-syne font-black tracking-[-1.5px] text-white"
            style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>
          My Toolkit
        </h2>
        <p className="mb-14 max-w-xl text-[15px] font-light leading-[1.75] text-white/45">
          Technologies I use daily to build world-class web experiences.
        </p>
      </FadeUp>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {SKILLS.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </section>
  );
}
