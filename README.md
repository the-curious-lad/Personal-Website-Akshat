# Akshat Mani Tripathi — Portfolio

An editorial engineering portfolio with a quiet Real Madrid palette (`#0B0E14` / `#101A30` / `#C8A96A` / `#F8F7F2`) and an understated `07` motif, focused on backend engineering, distributed systems, and AI applications.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with Cinzel, Plus Jakarta Sans, and JetBrains Mono
- **Motion:** Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons:** Lucide React
- **Architecture:** Static frontend-first, data-driven via `src/data/`

## Project Structure

```text
Personal Website/
├── public/
│   ├── images/
│   │   ├── backgrounds/bernabeu-night.jpg
│   │   ├── details/akshat-portrait.jpg
│   │   └── stadium/bernabeu-new-ucl.jpg
│   ├── favicon.svg
│   └── 404.html
├── src/
│   ├── components/
│   │   ├── ArchitectureDiagram.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── ExperienceEducation.tsx
│   │   ├── FeaturedProjectRow.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProofStrip.tsx
│   │   ├── RoyalCrest.tsx
│   │   └── SkillsSection.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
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

Runs `tsc --noEmit` followed by `vite build`, outputting static assets to `dist/`.

## Deployment

Configured for static deployment on **Vercel** (`vercel.json` handles clean static serving and fallback routing):

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** None required

Add your resume PDF at `public/resume.pdf` if you want to link it from the navigation bar and hero section.
