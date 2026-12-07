# Mohd Amir Khan — Portfolio

Personal portfolio built with **React 19, Vite, Tailwind CSS and Framer Motion**. Deployed on Vercel at https://portfolio-new-beryl-zeta.vercel.app.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run lint
```

## Editing content

All text, projects, skills, education and certifications live in
[`src/data/profile.js`](src/data/profile.js). Components only handle layout and animation.

Project screenshots go in `public/projects/` (WebP, ~1600px wide).

## Contact form

The form sends through [Web3Forms](https://web3forms.com). Set `VITE_WEB3FORMS_KEY`
in `.env.local` and in Vercel's environment variables (see `.env.example`).
Without a key, the form falls back to opening the visitor's email app.

## Structure

```
src/
  data/profile.js        site content
  components/            Nav, Hero, Marquee, Work, BuildFlowVisual, About,
                         Skills, Journey, Contact, Footer
  components/ui/         shared motion helpers (Reveal, Magnetic, SectionHeading…)
```
