# Nuva: Supplement Landing Page Template

A product landing page for a daily vitamin brand. Most of the story is told through scroll animation: the hero bottle opens, vitamin chips fly in, and pinned scenes play as you scroll down.

Built with **React 19, Vite, Tailwind CSS v4, GSAP ScrollTrigger and Lenis**.

## Features

- A pinned, scroll-scrubbed story sequence: hero, a "too many bottles" shelf, chips flying in, and the capsule reveal
- Pinned scenes in the Formula, Fewer Pills and Ritual sections, with smooth Lenis scrolling synced to ScrollTrigger
- A working cart drawer (React context) with a subscription price selector in the nav
- A floating pill navbar that changes tone over dark sections
- Marquee, testimonials, product block, FAQ accordion, CTA and footer
- Self-hosted fonts through `@fontsource`, with no external CDN
- Responsive: heavy pinned scenes run only on desktop (≥ 1024px), and smaller screens get a static layout
- Respects `prefers-reduced-motion`

## Sections

Story (hero) → Formula → Fewer Pills → Marquee → Ritual → Swap → Testimonials → Product → FAQ → CTA → Footer

## Tech stack

| | |
|---|---|
| Framework | React 19 + TypeScript, Vite |
| Styling | Tailwind CSS v4 (design tokens in `@theme` in `src/index.css`) |
| Animation | GSAP 3 + ScrollTrigger (`@gsap/react`) |
| Smooth scroll | Lenis |
| Fonts | Schibsted Grotesk, Hanken Grotesk, Instrument Serif |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Customize

- **Colours and fonts:** `src/index.css` (`--cream`, `--green`, `--orange`, `--butter` and so on)
- **Sections:** one file per section in `src/sections/`
- **Cart and prices:** `src/lib/cart.tsx`
- **Images:** `public/images/`
- **GSAP and Lenis setup:** `src/lib/gsap.ts`

## Project structure

```
src/
  App.tsx            page layout and section order
  components/        Nav, CartDrawer, Logo, icons
  sections/          Story, Formula, FewerPills, Ritual, Swap, ...
  lib/               cart context, GSAP + Lenis setup
public/images/       product shots, avatars, lifestyle photos
```

## Deploy

`npm run build` writes a static site to `dist/`, so it runs on any static host.

**Cloudflare Pages:**

| Setting | Value |
|---|---|
| Framework preset | React (Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |

It also works on Vercel and Netlify with the same build command and output folder.

**Cloudflare Workers** (Workers Builds, deploy command `npx wrangler deploy`): use build command `npm run build`. [wrangler.jsonc](wrangler.jsonc) already points Wrangler at the build folder. If your Worker has a different name, change `name` in that file to match it.
