/**
 * Single source of truth for everything personal on the site.
 * Sourced from Profile.pdf (LinkedIn export) — edit here, not in the sections.
 */
export const profile = {
  name: "Mouad Guarraz",
  role: "Full Stack Developer",
  title: "Full Stack Developer & Student Ambassador at the CMC",
  bio: "I build dynamic web apps with React, Next.js and Laravel. Ready for new challenges.",
  location: "Rabat, Rabat-Salé-Kénitra, Morocco",
  email: "mouadguarraz@gmail.com",
  phone: "+212 674 45 11 80",
  /** E.164, no spaces — used for the tel: link. */
  phoneHref: "+212674451180",
  linkedin: "https://www.linkedin.com/in/mouad-guarraz-a46174360",
  github: "https://github.com/mouadgua",
  twitter: "https://twitter.com",
} as const

export const education = [
  {
    school: "ISMAGI Agdal",
    degree: "Bachelor's Degree in IoT and Intelligent Systems",
    period: "Present",
    note: "Currently pursuing a degree in IoT and intelligent systems.",
  },
  {
    school: "Cité des Métiers et des Compétences",
    degree: "Higher National Diploma, Information Technology",
    period: "September 2025 — July 2026",
    note: "Student Ambassador at the CMC.",
  },
  {
    school: "ISTA Rabat",
    degree: "Higher National Diploma, IT sector",
    period: "September 2024 — July 2025",
    note: "Foundations in software development and systems.",
  },
] as const

export const skills = [
  { name: "Full-Stack Development", detail: "End-to-end: interface, API, database, deployment." },
  { name: "React", detail: "Component architecture, state, and interfaces that stay fast." },
  { name: "Next.js", detail: "Routing, rendering strategies, and production-ready React apps." },
  { name: "Laravel", detail: "Expressive PHP back ends, REST APIs and clean data models." },
  { name: "Canva", detail: "Visual identity, mockups and assets that match the product." },
  { name: "DaVinci Resolve", detail: "Editing, grading and motion for video content." },
] as const
