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
```

Requires Node.js 22.23.4 or newer.
Set the email environment variables from `.env.example` in a local `.env` file before testing inquiry delivery.

## Structure

- `src/components/` — reusable site chrome, cards, section headers, and form
- `src/layouts/` — shared page layout
- `src/data/` — landmark and festival content
- `src/pages/` — Astro file-based routes
- `src/scripts/animations.js` — GSAP entrance, scroll reveal, and progress effects
- `src/styles/global.css` — Tailwind v4 theme tokens and responsive site styles

The color-theme selection is saved in local storage. GSAP animations are skipped when reduced motion is requested. Visitor inquiries are sent through a Vercel serverless endpoint using Resend; the site does not store submissions. Some event dates, access details, and travel conditions can change; confirm them with the City Government of Cadiz before travelling.

## Contact form email setup

1. Create a Resend account, verify a domain you control, and create an API key. Resend's test sender can only deliver to the address verified with your Resend account; verify a domain to send inquiries to any Gmail inbox.
2. In Vercel, open the project's **Settings → Environment Variables** and add:
   - `RESEND_API_KEY` — your private Resend API key
   - `CONTACT_TO_EMAIL` — the Gmail inbox that should receive inquiries
   - `CONTACT_FROM_EMAIL` — a sender address on your verified domain, for example `Cadiz City Guide <inquiries@example.com>`
3. Add the same variables to a local `.env` file to test locally. `.env` is ignored by Git; never commit or share the API key.
4. Redeploy after setting the Vercel variables, then send a test inquiry from `/visit`. Check the Gmail inbox and spam folder.

The submitter's email is used as the reply-to address. The endpoint validates fields and includes a honeypot field to reduce spam.

## Deployment

The pages are prerendered as a static Astro build, with the contact endpoint deployed as a Vercel serverless function. Import the repository into Vercel and use the default Astro build settings (`npm run build`, output directory `dist`).
