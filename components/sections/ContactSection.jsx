"use client";

import { useState } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiClock,
} from "react-icons/fi";
import FadeUp from "@/components/ui/FadeUp";
import SectionLabel from "@/components/ui/SectionLabel";
import { SOCIAL_LINKS } from "@/lib/data";
import emailjs from "@emailjs/browser";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   await new Promise((res) => setTimeout(res, 800)); // simulate send
  //   setSent(true);
  //   setLoading(false);
  //   setForm({ name: "", email: "", message: "" });
  //   setTimeout(() => setSent(false), 4000);
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const brij = {
      name: form.name,
      email: form.email,
      message: form.message,
    };

    console.log("brij1", brij);

    try {
      await emailjs.send(
        "service_tkxqffp",
        "template_fot2s7a",
        {
          to_name: "Brij",
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        "bxL4tw-_zXMC4FQi_",
      );

      setSent(true);
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setSent(false), 4000);
    } catch (error) {
      console.error("Email sending failed:", error);
    }

    setLoading(false);
  };
  const infoItems = [
    { icon: <FiMail size={18} />, label: SOCIAL_LINKS.email },
    { icon: <FiMapPin size={18} />, label: "Ahmedabad, India" },
  ];

  const socialItems = [
    // {
    //   href: SOCIAL_LINKS.github,
    //   icon: <FiGithub size={20} />,
    //   label: "GitHub",
    // },
    {
      href: SOCIAL_LINKS.linkedin,
      icon: <FiLinkedin size={20} />,
      label: "LinkedIn",
    },
    {
      href: `mailto:${SOCIAL_LINKS.email}`,
      icon: <FiMail size={20} />,
      label: "Email",
    },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:px-16 lg:px-24"
    >
      <FadeUp>
        <SectionLabel text="// contact" />
        <h2
          className="mb-16 font-syne font-black tracking-[-1.5px] text-white"
          style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
        >
          Let&apos;s Build
          <br />
          Together
        </h2>
      </FadeUp>

      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Info */}
        <FadeUp delay={100}>
          <p className="mb-8 text-[15px] font-light leading-[1.85] text-white/50">
            Have an exciting project? I&apos;d love to hear about it. Drop me a
            message and I&apos;ll get back to you within 24 hours.
          </p>

          <div className="mb-8 flex flex-col gap-4">
            {infoItems.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-brand-indigo/20 bg-brand-indigo/10 text-brand-indigo">
                  {item.icon}
                </div>
                <span className="text-sm text-white/55">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex gap-3">
            {socialItems.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="glass flex h-12 w-12 items-center justify-center rounded-[14px] text-white/55 transition-all hover:-translate-y-1 hover:border-brand-indigo/30 hover:bg-brand-indigo/10 hover:text-brand-indigo-muted"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </FadeUp>

        {/* Form */}
        <FadeUp delay={200}>
          {sent ? (
            <div className="flex items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-10 text-center">
              <div>
                <p className="mb-2 text-2xl">✓</p>
                <p className="text-sm font-semibold text-emerald-400">
                  Message sent! I&apos;ll get back to you soon.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
              noValidate
            >
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-[13px] font-medium text-white/55"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="What's your name?"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder-white/25 outline-none transition-all focus:border-brand-indigo/50 focus:bg-brand-indigo/[0.06]"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-[13px] font-medium text-white/55"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="What's your email?"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder-white/25 outline-none transition-all focus:border-brand-indigo/50 focus:bg-brand-indigo/[0.06]"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-[13px] font-medium text-white/55"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="What do you want to say?"
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="resize-y rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder-white/25 outline-none transition-all focus:border-brand-indigo/50 focus:bg-brand-indigo/[0.06]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-1 w-full rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(99,102,241,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_50px_rgba(99,102,241,0.5)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending…" : "Send Message ✦"}
              </button>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
