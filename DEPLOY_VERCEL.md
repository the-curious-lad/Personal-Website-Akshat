# Deploying Akshat's Portfolio to Vercel

This project is pre-configured for **Vercel** via `vercel.json` (`buildCommand: "npm run build"`, `outputDirectory: "dist"`, `framework: "vite"`). No environment variables or backend databases are required.

---

## Option A: GitHub + Vercel (Recommended — Auto-Deploys on Every Update)

1. **Create a new GitHub repository** (e.g., `portfolio` under `the-curious-lad`).
2. **Push this folder (`Personal Website`) to GitHub:**
   ```bash
   cd "C:\Users\hp\OneDrive\Desktop\Personal Website"
   git remote add origin https://github.com/the-curious-lad/portfolio.git
   git push -u origin main
   ```
3. **Import in Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
   - Select the `portfolio` repository and click **Import**.
   - Confirm settings (auto-detected from `vercel.json`):
     - **Framework Preset:** Vite
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
     - **Environment Variables:** None needed
   - Click **Deploy**.
4. **Future updates (like adding new projects):**
   - Edit `src/data/projects.ts` (and optionally `src/components/ProjectVisual.tsx`).
   - Run `npm run build` locally to verify, then `git add . && git commit -m "..." && git push`.
   - Vercel automatically rebuilds and updates your live URL within ~30 seconds.

---

## Option B: Direct Deploy via Vercel CLI (No GitHub Repo Required)

1. Open PowerShell or Command Prompt inside this folder:
   ```bash
   cd "C:\Users\hp\OneDrive\Desktop\Personal Website"
   ```
2. Log in to Vercel once:
   ```bash
   npx vercel login
   ```
3. Deploy to production:
   ```bash
   npx vercel --prod
   ```
   Follow the prompts (accept defaults — `dist` is already configured).

---

## Local Commands Reference

- **Start local dev server (hot reload):** `npm run dev`
- **Build for production:** `npm run build`
- **Preview production build:** `npm run preview`
