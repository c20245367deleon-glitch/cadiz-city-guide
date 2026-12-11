# Cadiz City Guide

A multi-page cultural heritage, local tourism, and festival guide to Cadiz City, Negros Occidental. Built with Astro, Tailwind CSS v4, and GSAP.

## Live links

- Website: https://cadiz-city-guide.vercel.app
- Public source repository: https://github.com/c20245367deleon-glitch/cadiz-city-guide

## Pages

- `/` — destination introduction and featured highlights
- `/landmarks` — local places and nature
- `/festivals` — annual and community celebrations, plus visitor etiquette
- `/visit` — practical travel notes and an accessible inquiry form

## Development

```sh
npm install
npm run dev
npm run build
npm run preview
```

Requires Node.js 22.23.4 or newer.

## Structure

- `src/components/` — reusable site chrome, cards, section headers, and form
- `src/layouts/` — shared page layout
- `src/data/` — landmark and festival content
- `src/pages/` — Astro file-based routes
- `src/scripts/animations.js` — GSAP entrance, scroll reveal, and progress effects
- `src/styles/global.css` — Tailwind v4 theme tokens and responsive site styles

The color-theme selection is saved in local storage. GSAP animations are skipped when reduced motion is requested. The visitor form is a presentation-only demo and does not send or store submissions. Some event dates, access details, and travel conditions can change; confirm them with the City Government of Cadiz before travelling.

## Deployment

The site is a static Astro build. Import the repository into Vercel and use the default Astro build settings (`npm run build`, output directory `dist`).
