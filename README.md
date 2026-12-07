# PulseNote

**PulseNote** is a distraction-free, local-first voice-to-Markdown productivity app built for software engineers and product managers. This repository contains the single-page SaaS landing page and interactive product demo for **Vyonex Winter Cohort 2026 — Task WC26-05**.

> **Scope Note:** This web application is a frontend landing page with an interactive simulated transcript-to-Markdown preview. It does not perform live microphone recording, local Whisper inference, or direct Git/Obsidian filesystem synchronization in the browser.

---

## Tech Stack
- **Framework:** React 19
- **Language:** TypeScript (strict mode)
- **Build Tool:** Vite 8
- **Styling:** Custom CSS (`tokens.css`, `global.css`, `components.css`)
- **Typography:** Google Fonts (`Syne`, `Work Sans`, `JetBrains Mono`)
- **Linting:** ESLint 10 + `typescript-eslint`

---

## Functionality Overview
- **Matte Dark-Mode Hero:** Value proposition, platform availability (`macOS 14+ & Windows 11`), keyboard capture hint, and live preview anchor.
- **Interactive Product Demo:** Switch between **Standup Update**, **Bug Report**, and **Architecture Decision** presets to inspect simulated voice transcripts and formatted Markdown output, with a working **Copy Markdown** button (`Copied!` confirmation).
- **3-Step Workflow:** `Capture` → `Structure` → `Sync to Git / Obsidian`.
- **Developer Capabilities:** Local-first positioning, plain `.md` output, schema-driven templates, keyboard-first UX, and Obsidian routing overview.
- **2-Tier Pricing:** `Indie Free` (`$0`) vs. `Pro` (`$12/month`).
- **Recent Changelog:** Versioned release notes (`v2.4.1`, `v2.4.0`, `v2.3.2`).
- **Responsive Navigation:** Sticky header with mobile navigation drawer.

---

## Project Structure
```text
pulsenote/
├── context/            # PROJECT_CONTEXT.md, TECHNICAL_CONTEXT.md
├── specs/              # PRODUCT_SPEC.md, DESIGN_SYSTEM.md, IMPLEMENTATION_PLAN.md
├── src/
│   ├── components/     # Navbar, Hero, ProductDemo, Workflow, Features, Pricing, Changelog, Footer
│   ├── data/           # demoPresets.ts (Standup, Bug Report, ADR)
│   ├── hooks/          # useClipboard.ts
│   ├── styles/         # tokens.css, global.css, components.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── AGENTS.md
└── README.md
```

---

## Local Development

### Prerequisites
- Node.js 20+ and npm

### Installation & Commands
```bash
npm install
npm run dev      # Start Vite development server
npm run build    # Type-check (tsc -b) and build production bundle to dist/
npm run lint     # Run ESLint across the repository
npm run preview  # Preview production build locally
```

---

## Deployment
Run `npm run build` to generate the static `dist/` bundle, then deploy `dist/` to **Vercel**, **Netlify**, or **GitHub Pages** (no backend or environment variables required).

---

## AI-Assisted Development Disclosure
*(To be finalized prior to submission with verified tool names and manual refinements)*
- **AI Tools Used:** `[TBD — e.g., Antigravity / Cursor / Claude / etc.]`
- **Manual Refinements & Debugging:**
  - `[TBD — e.g., Refined responsive breakpoints at 375px, 768px, and 1440px]`
  - `[TBD — e.g., Audited strict color tokens and removed off-palette hover values]`
  - `[TBD — e.g., Added clipboard error handling and keyboard tablist navigation]`
