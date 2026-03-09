# Fortytwo Labs — π-Control Homepage

Premium, production-style homepage for **Fortytwo Labs**, positioning **π-Control** as foundational trust infrastructure for post-quantum, mission-critical digital systems.

## Overview

This project delivers a deep-tech homepage experience designed for:
- CISO / CIO leadership
- CTOs and platform architects
- security architects
- government and defense leaders
- enterprise digital platform builders

The page frames π-Control as a **cryptographic trust layer**, not a point-security tool.

## Experience Highlights

- Dark graphite/black visual system with copper/bronze accents
- Large, confident enterprise typography
- Grid-based architectural sectioning
- Subtle motion with Framer Motion
- Sticky top navigation
- Trust fabric architecture diagram (abstract SVG)
- Fully responsive layout

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion

## Project Structure

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Running Locally

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

## Preview

The homepage includes the following complete sections:
1. Hero
2. Trust strip
3. What is π-Control
4. Problem framing
5. Platform capabilities
6. Platform solutions
7. Industries
8. Why Fortytwo Labs
9. Partner ecosystem
10. Vision
11. Final CTA

> Note: In this execution environment, npm registry access returned `403 Forbidden`, so dependency installation and live preview could not be executed here. The commands above are the exact local steps to run and preview the site in a normal network-enabled environment.

## Deployment Notes

- Build output is generated to `dist/` by Vite.
- Suitable for deployment to static hosting platforms (e.g., Vercel, Netlify, S3 + CDN, Nginx static host).
- Ensure long-term caching for static assets and short caching for `index.html`.

## Brand / Design Intent

The UI intentionally avoids:
- stock people imagery
- cartoon cyber graphics
- lock-icon clichés
- bright consumer SaaS styling

Instead, it emphasizes **infrastructure-grade trust architecture** through restrained motion, compositional structure, and cryptographic system language.
