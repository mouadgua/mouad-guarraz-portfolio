# Mouad Guarraz — Portfolio

Personal portfolio of **Mouad Guarraz**, Full Stack Developer & Student Ambassador at the CMC,
based in Rabat, Morocco.

Dark monochrome design: pure black background, white foreground, Instrument Serif italics for
accents, liquid-glass surfaces, and scroll-driven motion.

## Stack

- **React 19** + **Vite** + **TypeScript**
- **Tailwind CSS** with an HSL design-token system (`src/index.css`)
- **Framer Motion** — shared `fadeUp` helper and a scroll-driven word reveal
- **hls.js** — HLS background video in the contact section
- shadcn/ui-style primitives in `src/components/ui`

## Getting started

```bash
npm install
npm run dev
```

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
```

## Editing the content

All personal content lives in [`src/lib/profile.ts`](src/lib/profile.ts) — name, title, bio,
contact details, education and skills. Change it there and every section follows.

Projects are defined at the top of
[`src/components/sections/Projects.tsx`](src/components/sections/Projects.tsx). Each entry takes a
title, description, stack tags and a link; leave `href` as `"#"` and the card hides its arrow.

## Structure

```
src/
├── components/
│   ├── icons/       Social + tech marks (hand-drawn SVG)
│   ├── sections/    Hero, Stack, About, Work, Projects, Education, Contact, Footer
│   └── ui/          Button, Input primitives
└── lib/             profile data, animation helpers, cn()
```
