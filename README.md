# Santhosh Kollu — Portfolio

A personal portfolio presenting my work and experience across AI, software engineering, and creative web development. The site includes sections for my background, skills, projects, experience and certifications, leadership, and contact information.

## Built with

- React and Vite
- Tailwind CSS
- Framer Motion, GSAP, and Lenis for animation and smooth scrolling
- Three.js for 3D visuals

## Run locally

You’ll need Node.js 18 or later and npm.

```bash
npm install
npm run dev
```

Vite prints a local URL in the terminal. Open it in your browser to view the site.

## Build

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Project layout

- `src/components/` — portfolio sections and reusable interface components
- `src/data/portfolioData.js` — portfolio content, including profile details, skills, and projects
- `src/assets/` — assets imported by the application
- `public/` — static assets served directly, including the resume and portrait
