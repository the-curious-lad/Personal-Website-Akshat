# Akshat Mani Tripathi — No. 07 | Developer Portfolio

A cinematic, editorial developer portfolio inspired by **Santiago Bernabéu night stadium architecture**, **Real Madrid royal typography**, and **Cristiano Ronaldo's iconic No. 7 era** — crafted to communicate backend, distributed systems, and AI engineering credibility.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with bespoke Bernabéu dark/navy/gold tokens
- **Motion:** Framer Motion (`MotionConfig reducedMotion="user"` for full accessibility)
- **Icons:** Lucide React
- **Architecture:** 100% static frontend-first, data-driven via `src/data/`

## Project Structure

```text
akshat-portfolio/
├── public/
│   ├── images/
│   │   ├── akshat-portrait.jpg
│   │   └── stadium-night.jpg
│   ├── favicon.svg
│   └── 404.html
├── src/
│   ├── components/
│   │   ├── ContactSection.tsx
│   │   ├── EuropeanGlory.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── LeadershipEducation.tsx
│   │   ├── Navbar.tsx
│   │   ├── PlayerAttributes.tsx
│   │   ├── PlayerDossier.tsx
│   │   ├── Preloader.tsx
│   │   ├── ProjectModal.tsx
│   │   └── TrophyCabinet.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── stats.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

This runs `tsc --noEmit` followed by `vite build`, outputting static assets to `dist/`.

## Deployment

The `dist/` directory is a pure static bundle compatible with:

- **Vercel:** Connect repository or run `npx vercel --prod` (Build command: `npm run build`, Output directory: `dist`)
- **Netlify:** Build command `npm run build`, Publish directory `dist`
- **GitHub Pages:** Build `dist/` and publish to `gh-pages` branch (or set `base` in `vite.config.ts` if hosted under a subpath)

No environment variables or backend services are required.
