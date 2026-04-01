import FadeUp from "@/components/ui/FadeUp";
import SectionLabel from "@/components/ui/SectionLabel";
import { TIMELINE } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:px-16 lg:px-24"
    >
      <FadeUp>
        <SectionLabel text="// experience" />
        <h2 className="mb-4 font-syne font-black tracking-[-1.5px] text-white"
            style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>
          My Journey
        </h2>
        <p className="mb-16 max-w-xl text-[15px] font-light leading-[1.75] text-white/45">
          Where I&apos;ve worked and what I&apos;ve built along the way.
        </p>
      </FadeUp>

      {/* Timeline */}
      <div className="relative max-w-2xl pl-9">
        {/* Vertical line */}
        <div className="timeline-line absolute bottom-2 left-[7px] top-2 w-0.5 rounded-full" />

        {TIMELINE.map((item, i) => (
          <FadeUp key={item.year} delay={i * 120}>
            <div className="relative mb-12">
              {/* Dot */}
              <div className="absolute -left-9 top-1 h-4 w-4 rounded-full border-[3px] border-[#050507] bg-gradient-to-br from-brand-indigo to-brand-violet shadow-[0_0_20px_rgba(99,102,241,0.7)]" />

              <p className="mb-1.5 text-[11px] font-semibold tracking-[1px] text-brand-indigo">
                {item.year}
              </p>
              <h3 className="mb-0.5 font-syne text-xl font-bold text-white">
                {item.role}
              </h3>
              <p className="mb-3 text-sm text-white/45">@ {item.company}</p>
              <p className="max-w-lg text-[14px] font-light leading-[1.75] text-white/50">
                {item.desc}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
