# FINN Garage

A speculative subscriber dashboard concept for [FINN](https://www.finn.com) — built as a portfolio piece to explore what the next generation of the FINN companion app might feel like.

**Live demo:** _deployed to Vercel_

## What it is

A three-page React app that imagines FINN as a full subscriber dashboard:

1. **My Car** — your current subscription with a rotating 3D hero, km tracking, CO₂ saved counter, and activity feed.
2. **Browse Fleet** — the full car catalogue with filters, sorting, and live 3D previews in every card.
3. **Car Detail** — a configurator with interactive 3D model, live color swap, term picker, and one-click subscribe.
4. **Swap** — recommendations for the subscriber's next car based on their driving pattern.

## Why the 3D?

Every car in the app is rendered in real-time 3D using **React Three Fiber**. Models are built procedurally from Three.js primitives — no heavy GLB downloads, color swaps are instant, and the whole 3D runtime is lazy-split into its own chunk.

## Stack

- **React 19** + **TypeScript** + **Vite**
- **React Three Fiber** + **drei** (3D)
- **Tailwind CSS** (FINN-matching minimal dark theme)
- **Framer Motion** (transitions, number counters, progress bars)
- **Zustand** (client state with persist)
- **React Router v7** (client-side navigation)

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Building

```bash
npm run build
npm run preview
```

## Deploy to Vercel

The repo includes a `vercel.json` with SPA rewrites and asset cache headers.

```bash
npx vercel
```

---

Built by Surabhi — not affiliated with FINN. Trademarks belong to their respective owners.
