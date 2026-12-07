# Technical Context — PulseNote

## 1. Verified Stack
Inspected from `package.json`, `tsconfig.app.json`, `vite.config.ts`, `eslint.config.js`, and `index.html`:
- **Framework:** React `^19.3.1` (`react`, `react-dom`)
- **Language:** TypeScript `~6.0.3`
- **Build Tool:** Vite `^8.4.0` (`@vitejs/plugin-react` `^6.3.0`)
- **Styling:** Custom CSS (`tokens.css`, `global.css`, `components.css`); Tailwind CSS is **not** installed
- **Icons:** Lucide React `^1.88.0`
- **Fonts:** Google Fonts in `index.html` (`Syne` 600/700, `Work Sans` 400/500, `JetBrains Mono` 400/500)
- **Linting:** ESLint `^10.15.0` (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## 2. Repository Structure
```text
pulsenote/
├── context/
│   ├── PROJECT_CONTEXT.md
│   └── TECHNICAL_CONTEXT.md
├── specs/
│   ├── PRODUCT_SPEC.md
│   ├── DESIGN_SYSTEM.md
│   └── IMPLEMENTATION_PLAN.md
├── public/
├── src/
│   ├── assets/               # Removed Vite starter assets (hero.png, react.svg, vite.svg)
│   ├── components/           # Navbar, Hero, ProductDemo, Workflow, Features, Pricing, Changelog, Footer
│   ├── data/
│   │   └── demoPresets.ts    # PresetId, DemoPreset, DEMO_PRESETS
│   ├── hooks/
│   │   └── useClipboard.ts   # Clipboard copy hook with timed confirmation
│   ├── styles/
│   │   ├── tokens.css        # Design tokens
│   │   ├── global.css        # Reset, base typography, layout helpers
│   │   └── components.css    # Component styles
│   ├── App.tsx
│   ├── main.tsx
│   ├── App.css               # Removed Vite starter stylesheet
│   └── index.css             # Removed Vite starter stylesheet
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── AGENTS.md
└── README.md
```

## 3. Architecture & Engineering Conventions
- **CSS Cascade (`src/main.tsx`):** Imports `tokens.css` → `global.css` → `components.css` in order. Uses kebab-case class names.
- **Data & Hooks:** `demoPresets.ts` exports typed preset data (`'standup' | 'bug' | 'adr'`); `useClipboard.ts` wraps `navigator.clipboard.writeText` with a `document.execCommand('copy')` fallback and cleanup timer.
- **Interactive Scope:** The demo is entirely client-side. It uses predefined preset objects and does not contain microphone APIs, speech models, filesystem APIs, Git operations, or Obsidian integrations.
- **Naming:** `PascalCase.tsx` with named exports for components (`App.tsx` also exports default); `camelCase.ts` for data and hooks.
- **TypeScript (`tsconfig.app.json`):** `target: "es2023"`, `jsx: "react-jsx"`, `noUnusedLocals: true`, `noUnusedParameters: true`, `verbatimModuleSyntax: true` (`import type` required for types), `erasableSyntaxOnly: true`, `noFallthroughCasesInSwitch: true`.
- **Accessibility & Responsiveness:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), ARIA tablist/toggle attributes, `:focus-visible` outlines, `44px` (`2.75rem`) minimum tap targets, mobile-first `@media (min-width: 768px)` breakpoints, tested at `375px`, `768px`, and `1440px` with zero horizontal overflow.

## 4. Commands
- `npm run dev` — Start Vite dev server
- `npm run build` — Run `tsc -b && vite build`
- `npm run lint` — Run `eslint .`
- `npm run preview` — Preview production build
