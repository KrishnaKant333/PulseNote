# Product & Interaction Specification — PulseNote (WC26-05)

**Authoritative Source:** Vyonex Winter Cohort 2026 — Task `WC26-05` Technical Assessment Brief (Round 3).

---

## 1. Mandatory Page Sections

| # | Section | Brief Requirement | Current Repo Status |
|---|---|---|---|
| 1 | **Hero** | Crisp dark-mode hero with value proposition, macOS/Windows download badge, and live preview anchor | Shell in `Hero.tsx` (currently uses a combined `macOS 14+ & Windows 11` badge; dedicated download badges planned for Phase 2) |
| 2 | **Interactive Product Demo** | Voice transcript → structured Markdown conversion box | Implemented in `ProductDemo.tsx` |
| 3 | **3-Step Workflow** | `Capture` → `Structure` → `Sync to Git/Obsidian` | Shell in `Workflow.tsx` (layout differentiation planned for Phase 4) |
| 4 | **Developer Features** | Key developer-focused capabilities | Shell in `Features.tsx` (layout differentiation planned for Phase 4) |
| 5 | **Pricing** | Transparent 2-tier pricing (`Indie Free` vs. `Pro`) | Implemented in `Pricing.tsx` |
| 6 | **Changelog** | Recent changelog snippet | Implemented in `Changelog.tsx` |
| 7 | **Footer** | Site footer | Implemented in `Footer.tsx` |

---

## 2. Mandatory Interactive Behavior & Edge Cases

### A. Interactive Product Demo (`ProductDemo.tsx`, `useClipboard.ts`)
- **Presets:** `Standup Update` (`standup`, default on load), `Bug Report` (`bug`), `Architecture Decision` (`adr`).
- **Preset Switching:** Clicking a preset tab sets `aria-selected="true"`, updates `tabpanel` linkage, and dynamically switches:
  - Simulated audio transcript text and duration (`00:24`, `00:31`, `00:38`).
  - Formatted Markdown output and target file path (`daily/2026-12-07.md`, `issues/sync-lock-timeout.md`, `docs/adr/014-local-sqlite-index.md`).
- **Active Tab Visuals:** Active tab uses `--color-accent` border, `--color-accent-tint` background, and `--color-accent` text.
- **Clipboard Copy:**
  - `Copy Markdown` invokes `navigator.clipboard.writeText(activePreset.markdown)` with a hidden `textarea` + `document.execCommand('copy')` fallback.
  - On success, button label changes to `Copied!` for `2000ms` (repeated clicks reset the timer cleanly).
  - **Edge Case / Planned Fix (Phase 3):** Add `try/catch` around `navigator.clipboard.writeText` and surface a non-crashing fallback/error state if clipboard permissions are denied.
- **Empty-State Guard:** Falls back to `DEMO_PRESETS[0]` if an ID lookup ever misses.
- **Keyboard Operation:** Tabs are native `<button role="tab">` elements (`Tab` + `Enter`/`Space`). *Planned (Phase 3):* `ArrowLeft`/`ArrowRight` and `Home`/`End` tablist navigation.

### B. Navigation & Mobile Menu (`Navbar.tsx`)
- **Desktop (`>= 768px`):** Sticky header with smooth-scroll anchor links (`#demo`, `#workflow`, `#features`, `#pricing`, `#changelog`) and primary CTAs (`#demo`, `#pricing`).
- **Mobile (`< 768px`):** `MENU` / `CLOSE` toggle (`aria-expanded`, `aria-controls="mobile-nav"`) opens `.nav-mobile-drawer`; selecting any link closes the drawer. *Planned (Phase 6):* Close drawer on `Escape`.

### C. Hero & Pricing Controls (`Hero.tsx`, `Pricing.tsx`)
- **Hero CTAs:** `Live Preview` (`#demo`) and `Compare Indie & Pro` (`#pricing`). Platform badge and hotkey cue (`⌘ + Shift + Space`) are informational.
- **Pricing:** Static 2-tier comparison (`Indie Free` `$0` vs. `Pro` `$12/month · or $96/year`) with zero fake checkout/backend buttons.
- **Focus & Loading:** All interactive controls expose `--focus-ring` on `:focus-visible`. All preset data is bundled locally (no loading state required).

---

## 3. Non-Functional Requirements & Rubric

- **Responsiveness:** Zero horizontal overflow, legible scaling, and `>= 44px` tap targets at **375px**, **768px**, and **1440px**.
- **Design Fidelity:** Strict adherence to `DESIGN_SYSTEM.md` fonts and hex palette; readable contrast on dark surfaces; zero Lorem Ipsum, cliché copy, or console errors.

### Assessment Deliverables
1. Publicly accessible live deployed URL (Vercel, Netlify, or GitHub Pages; no login wall).
2. Public GitHub repository with clean commits.
3. `README.md` with 3–5 bullet points stating AI tools used and manual fixes/refinements made.

### Evaluation Weights
| Criteria | Weight |
|---|---|
| Visual Taste, Brand Fit & Non-AI Look | 30% |
| Mobile (375px), Tablet (768px) & Desktop (1440px) Responsiveness | 25% |
| Interactive Feature Quality, UX & Edge-Case Handling | 25% |
| Code Cleanliness, Structure & Manual Refinement | 20% |

---

## 4. Mandatory vs. Optional Enhancements
- **Mandatory:** All 7 sections, 3 preset modes with dynamic transcript/Markdown switching, working `Copy Markdown` → `Copied!` state, working mobile nav, strict tokens, responsive verification, and submission deliverables.
- **Optional (Not Required by Brief):** Raw-vs-rendered Markdown preview toggle (`TBD`), interactive monthly/annual billing toggle, arrow-key tablist navigation (Phase 3), and cleanup of unused Vite starter files (Phase 6).
