# Zahra Qorbany — Interactive 3D Developer Portfolio

Full-stack software engineer portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **Three.js / WebGL**, **Vite 6**, **Vitest**, **Playwright**, **GitHub Actions**, and a bilingual **OpenAI API + Vercel AI SDK + RAG** portfolio companion.

Set inside a Westworld-inspired robotics laboratory (`DELOS`), visitors can explore the full 3D environment—with studio lighting, robotic arms, curved holographic displays, bloom, and depth-of-field—and open five interactive modules: **Profile**, **Projects**, **Tech Stack**, **About & Contact**, and **Ask Zahra's AI**.

## Stack

- **Core Interface:** React 19, Next.js (concepts), TypeScript, Tailwind CSS v4
- **Creative Experience:** Three.js / WebGL, GSAP, Motion, Rive, Blender
- **Engineering:** Vite 6, GitHub Actions CI/CD, Playwright E2E, Vitest unit tests, Lighthouse performance discipline
- **Intelligence:** OpenAI API, Vercel AI SDK (`api/chat.ts`), and grounded bilingual RAG (`src/lib/aiAssistant.ts`)

## Hybrid AI Assistant (`Ask Zahra's AI`)

- **Works everywhere out of the box:** On static hosts like GitHub Pages, the assistant runs a fast, grounded bilingual (English & Persian) local RAG engine with clickable citations and in-app navigation shortcuts.
- **Live OpenAI streaming on Vercel:** Deploy to Vercel and add `OPENAI_API_KEY` in project environment variables to activate live streaming via `api/chat.ts` (powered by **Vercel AI SDK** + `gpt-4o-mini` + RAG context injection).

## Local Development & Verification

```bash
npm install
npm run dev       # Start Vite dev server
npm run test      # Run Vitest unit tests
npm run build     # Type-check + production bundle
npm run preview   # Preview production build locally
```

Optional Playwright end-to-end tests:

```bash
npx playwright install chromium
npm run test:e2e
```
