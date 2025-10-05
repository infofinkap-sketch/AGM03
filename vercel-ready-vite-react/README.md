# AGM & Statutory Docs Builder — Vercel-ready (Vite + React)

This repo is a clean Vite + React scaffold prepared for **GitHub → Vercel** deployment.

## Quick Start

```bash
npm i
npm run dev
```

Open `src/App.jsx` and **paste your existing single-file React app** (UI + logic) into the `<App />` component. If your code already has a default-exported component, replace `<App />` entirely with it.

## Build & Preview (production)

```bash
npm run build
npm run preview
```

## Deploy to GitHub, then Vercel

1. Create a new GitHub repo (public or private).
2. Initialize and push:
   ```bash
   git init
   git add .
   git commit -m "feat: initial Vercel-ready Vite React scaffold"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
3. Go to [Vercel](https://vercel.com/import) → **Add New Project** → **Import Git Repository**.
4. Framework preset: **Vite** (auto-detected).
5. Build command: `npm run build` (auto).
   Output directory: `dist` (auto).
6. Deploy.

### Routing (SPA)
`vercel.json` includes a rewrite rule that routes unknown paths to `/` while leaving `/assets/*` and real files alone. If you later add an API or special routes, adjust this file accordingly.

## Notes
- If you host under a subpath (e.g., GitHub Pages), set `base: './'` in `vite.config.ts`. Vercel root deploys do **not** need this.
- For TypeScript, rename files to `.tsx` and install `typescript` + `@types/react` + `@types/react-dom`.
