# Brij — Frontend Developer Portfolio

A modern, dark-themed personal portfolio built with **Next.js 14 (JavaScript)**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 📁 Folder & File Structure

```
brij-portfolio/
│
├── app/                          ← Next.js App Router
│   ├── layout.jsx                ← Root layout: fonts, metadata, CSS import
│   └── page.jsx                  ← Homepage: imports and assembles all sections
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx            ← Sticky glass navbar + mobile hamburger menu
│   │   └── Footer.jsx            ← Simple footer
│   │
│   ├── sections/
│   │   ├── HeroSection.jsx       ← Typing animation, floating avatar, CTA buttons
│   │   ├── AboutSection.jsx      ← Bio paragraph, stat cards, tech chips
│   │   ├── SkillsSection.jsx     ← Animated skill cards with scroll-triggered bars
│   │   ├── ProjectsSection.jsx   ← Project cards with live demo + GitHub links
│   │   ├── ExperienceSection.jsx ← Animated vertical timeline
│   │   └── ContactSection.jsx    ← Contact form with success state + social icons
│   │
│   └── ui/
│       ├── BackgroundOrbs.jsx    ← Floating gradient glow orbs (fixed background)
│       ├── FadeUp.jsx            ← Framer Motion scroll-reveal wrapper component
│       ├── SectionLabel.jsx      ← Small uppercase section tag (reusable)
│       └── TypingText.jsx        ← Typewriter animation hook component
│
├── lib/
│   └── data.js                   ← ⭐ ALL content lives here — edit to personalise
│
├── styles/
│   └── globals.css               ← Tailwind directives + custom CSS utilities
│
├── public/
│   ├── images/                   ← Drop project screenshots here
│   └── resume.pdf                ← Add your resume here for the download button
│
├── jsconfig.json                 ← Path alias config (@/ → root)
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── package.json
```

---

## ✏️ How to Customise

All portfolio content is centralised in **`lib/data.js`** — no need to touch individual components.

| Export         | What it controls                            |
|----------------|---------------------------------------------|
| `TYPING_WORDS` | Hero typing animation words                 |
| `STATS`        | About section stat cards (numbers + labels) |
| `TECH_CHIPS`   | About section technology tags               |
| `SKILLS`       | Skill cards with icon, level %, and color   |
| `PROJECTS`     | Project cards with links, tech, description |
| `TIMELINE`     | Experience section timeline items           |
| `SOCIAL_LINKS` | GitHub, LinkedIn, Email links               |

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| **Next.js 14** | App Router, SSR, routing |
| **JavaScript (.jsx)** | No TypeScript — plain JS |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Page & scroll animations |
| **react-intersection-observer** | Scroll-trigger for reveal effects |
| **react-icons** | FiGithub, FiLinkedin, FiMail, etc. |

---

## 📦 Production Build

```bash
npm run build
npm start
```
