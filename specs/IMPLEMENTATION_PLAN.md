# Implementation Plan — PulseNote

Status values: `COMPLETED`, `IN PROGRESS`, `PARTIAL (SHELL DONE)`, `NOT STARTED`.

---

## Phase 0: Documentation & Project Foundation
- **Objective:** Establish design tokens, base CSS, folder architecture, TypeScript/Vite build health, and consolidated documentation.
- **Dependencies:** None.
- **Acceptance Criteria:** `npm run build` and `npm run lint` pass with zero errors; all 7 target documentation files (`context/*`, `specs/*`, `AGENTS.md`, `README.md`) are accurate and consistent.
- **Status:** `COMPLETED` (Code foundation compiled cleanly; documentation system consolidated).

## Phase 1: Brand Identity & Navigation
- **Objective:** Replace the boxed-initial `PN` mark with a bespoke minimal technical mark and polish sticky/mobile navigation.
- **Dependencies:** Phase 0.
- **Acceptance Criteria:** Bespoke brand mark in `Navbar.tsx` and `Footer.tsx`; mobile drawer supports `Escape` key close.
- **Status:** `PARTIAL (SHELL DONE)`

## Phase 2: Hero Composition & First-Screen Experience
- **Objective:** Elevate Hero visual hierarchy with dedicated macOS/Windows download badges and crisp first-screen framing.
- **Dependencies:** Phase 1.
- **Acceptance Criteria:** Distinct macOS and Windows badges, value proposition, `#demo` anchor, and hotkey cue balanced at 375px, 768px, and 1440px.
- **Status:** `PARTIAL (SHELL DONE)`

## Phase 3: Interactive Product Demo
- **Objective:** Harden `ProductDemo.tsx` and `useClipboard.ts` for clipboard failure handling and keyboard tablist navigation.
- **Dependencies:** Phase 0.
- **Acceptance Criteria:** `Standup Update`, `Bug Report`, and `Architecture Decision` switch cleanly; `Copy Markdown` handles permission failures gracefully and shows `Copied!` on success; `ArrowLeft`/`ArrowRight` tab navigation works.
- **Status:** `PARTIAL (SHELL DONE)`

## Phase 4: Workflow & Feature Sections
- **Objective:** Differentiate `Workflow.tsx` and `Features.tsx` layouts so consecutive sections do not share repetitive 3-column card grids.
- **Dependencies:** Phase 0.
- **Acceptance Criteria:** `Workflow` uses a distinct sequential pipeline layout; `Features` uses a structured developer-native layout with zero generic icon-in-circle cards.
- **Status:** `PARTIAL (SHELL DONE)`

## Phase 5: Pricing, Changelog & Footer
- **Objective:** Refine visual hierarchy across `Pricing.tsx`, `Changelog.tsx`, and `Footer.tsx`.
- **Dependencies:** Phase 1.
- **Acceptance Criteria:** Clear `Indie Free` vs. `Pro` visual distinction, crisp monospace changelog entries, and clean footer with zero dead links.
- **Status:** `PARTIAL (SHELL DONE)`

## Phase 6: Responsive, Accessibility & Visual Refinement
- **Objective:** Audit 375px, 768px, and 1440px viewports, contrast ratios, unused Vite starter files, and strict token compliance.
- **Dependencies:** Phases 1–5.
- **Acceptance Criteria:** Zero horizontal overflow; no off-palette hexes (replace `#d97706` hover in `components.css`); zero console errors; unused starter files removed if safe.
- **Status:** `NOT STARTED`

## Phase 7: Production Verification, Deployment & Submission
- **Objective:** Run final build/lint checks, finalize `README.md` AI-assisted disclosure, deploy publicly, and submit.
- **Dependencies:** Phase 6.
- **Acceptance Criteria:** `npm run build` and `npm run lint` pass; live URL accessible without login wall; `README.md` lists verified AI tools and 3–5 manual refinements.
- **Status:** `NOT STARTED`
