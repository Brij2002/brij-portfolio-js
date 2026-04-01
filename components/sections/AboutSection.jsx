import FadeUp from "@/components/ui/FadeUp";
import SectionLabel from "@/components/ui/SectionLabel";
import { STATS, TECH_CHIPS } from "@/lib/data";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:px-16 lg:px-24"
    >
      <FadeUp>
        <SectionLabel text="// about me" />
        <h2 className="mb-16 font-syne font-black tracking-[-1.5px] text-white"
            style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>
          Crafting Digital
          <br />
          Experiences
        </h2>
      </FadeUp>

      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Bio */}
        <FadeUp delay={100}>
          <p className="mb-5 text-[15px] font-light leading-[1.9] text-white/55">
            I&apos;m a passionate Frontend Developer with{" "}
            <strong className="font-semibold text-brand-indigo-muted">
              2.5 years of experience
            </strong>{" "}
            building production-grade web applications. I thrive at the
            intersection of design and engineering — where beautiful meets functional.
          </p>
          <p className="mb-6 text-[15px] font-light leading-[1.9] text-white/45">
            From real-time chat apps to clinical trial dashboards, I&apos;ve
            shipped features that users love — writing clean, maintainable code
            with a constant focus on performance and accessibility.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {TECH_CHIPS.map((t) => (
              <span
                key={t}
                className="rounded-full border border-brand-indigo/20 bg-brand-indigo/10 px-3.5 py-1.5 text-xs font-semibold text-brand-indigo-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </FadeUp>

        {/* Stats */}
        <FadeUp delay={200}>
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="glass rounded-2xl p-6 transition-all hover:border-brand-indigo/30 hover:bg-white/[0.05]"
              >
                <p className="mb-1 font-syne text-4xl font-black text-white">{s.num}</p>
                <p className="text-[13px] text-white/45">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
