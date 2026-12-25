# Zahra Qorbany — Developer Portfolio

Interactive 3D software developer portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **WebGL / Three.js**, and **Vite 6**.

Set inside a Westworld-inspired robotics laboratory (`DELOS`), visitors can explore the full procedural 3D lab—complete with robotic arms, host chamber, illuminated shelving, curved holographic displays, bloom, depth of field, and physically based studio lighting—and open four interactive React modules: **Profile**, **Projects**, **Tech Stack**, and **About & Contact**.

## Stack

- **React 19 + TypeScript** — strict typing across portfolio data, window state, and scene bridge
- **Tailwind CSS v4** — CSS-first `@theme` tokens with a unified dark-steel surface system
- **WebGL / Three.js Engine** — custom procedural robotics laboratory with RectAreaLight studio illumination, curved holographic displays, depth-of-field, bloom, and film-grade post-processing
- **Vite 6** — fast dev server and isolated chunk splitting for the 3D engine and UI

## Performance Details

- **Modal-aware WebGL loop** — the 3D render loop, post-processing composer, and pointer raycasting pause automatically while a portfolio window is open or the browser tab is hidden.
- **StrictMode-safe WebGL bootstrap** — the scene runtime uses a singleton mount controller so development double-mounts reuse the same WebGL context cleanly.
- **rAF-throttled card spotlights** — hover light updates run inside `requestAnimationFrame` and are disabled on touch devices.
- **Externalized static assets** — all project screenshots, portraits, and CV PDF live in `public/` rather than inline base64 payloads.

## Project Structure

```text
public/
├── images/
│   ├── portrait.webp
│   ├── portrait-lab.webp
│   └── projects/        # Project showcase screenshots
└── resume/
    └── Zahra-Qorbany-CV.pdf

src/
├── components/
│   ├── scene/           # LabCanvas (3D mount wrapper, loader, raycast hover hint)
│   ├── shell/           # WindowFrame, Dock, ModuleRail
│   ├── ui/              # HannibalCallout, SectionHeading
│   └── views/           # ProfileView, ProjectsView, ProjectCaseView, TechStackView, AboutView
├── data/                # Typed profile, projects, and technical practice records
├── hooks/               # useWindowManager, useCardSpotlight
├── scene/
│   ├── engine/          # Full procedural DELOS WebGL robotics laboratory runtime
│   └── mountLabEngine.ts
└── types/               # Shared TypeScript definitions
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment

Includes `.github/workflows/deploy.yml` for automated deployment to **GitHub Pages**, or connect the repository directly to **Vercel** / **Netlify**.
