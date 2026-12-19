# Rithik S. — Portfolio

A responsive, single-page portfolio built with React and Vite. The design uses an editorial paper, ink, and cobalt palette to present Rithik's projects, education, technical interests, and contact links.

## Run locally

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/Rithikzz/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Vite prints the local development URL (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Portfolio content

- Intro and profile photo
- About and areas of interest
- Seven selected projects with repository links where available
- Grouped technologies
- Education and student-community experience
- Email, social profiles, and a Formspree contact form
- Downloadable résumé

Project descriptions and links are maintained in `src/Pages/Projects.jsx`. The grouped skill list is in `src/Pages/Portofolio.jsx`. The résumé served by the site is `public/Rithik-Resume.pdf`.

## Design and accessibility

The layout is responsive across desktop and mobile sizes. Navigation supports keyboard use and a mobile menu; scroll reveals respect reduced-motion preferences. The portfolio uses the existing profile photo and does not depend on external project screenshots. Google Fonts are loaded with local system fallbacks.

## Contact form

The contact form posts JSON to the existing Formspree endpoint configured in `src/Pages/Contact.jsx`. Keep that endpoint consistent with the Formspree account if the form destination changes.
