# Product & Interaction Specification — PulseNote (WC26-05)

**Authoritative Source:** Vyonex Winter Cohort 2026 — Task `WC26-05` Technical Assessment Brief (Round 3).

---

## 1. Mandatory Page Sections

| # | Section | Brief Requirement | Current Repo Status |
|---|---|---|---|
| 1 | **Hero** | Crisp dark-mode hero with value proposition, macOS/Windows availability, and live preview anchor | Implemented in `Hero.tsx`; separate availability labels identify macOS and Windows desktop builds as coming soon |
| 2 | **Interactive Product Demo** | Voice transcript → structured Markdown conversion box | Implemented as a simulated preset switcher in `ProductDemo.tsx`; no live audio or transcription |
| 3 | **3-Step Workflow** | `Capture` → `Structure` → `Sync to Git/Obsidian` | Implemented in `Workflow.tsx` as a presentation pipeline; export and synchronization are upcoming desktop functionality |
| 4 | **Developer Features** | Key developer-focused capabilities | Implemented in alternating editorial rows in `Features.tsx` |
| 5 | **Pricing** | Transparent 2-tier pricing (`Indie Free` vs. `Pro`) | Implemented in `Pricing.tsx`; no checkout or payment backend |
| 6 | **Changelog** | Recent changelog snippet | Illustrative content implemented in `Changelog.tsx`; entries are not verified release history |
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
  - On clipboard failure, the button shows `Copy Failed` and a polite status message explains manual-copy fallback.
- **Empty-State Guard:** Falls back to `DEMO_PRESETS[0]` if an ID lookup ever misses.
- **Keyboard Operation:** Tabs are native `<button role="tab">` elements. Arrow Left/Right and Home/End navigation is implemented.

### B. Navigation & Mobile Menu (`Navbar.tsx`)
- **Desktop (`>= 768px`):** Sticky header with smooth-scroll anchor links (`#demo`, `#workflow`, `#features`, `#pricing`, `#changelog`) and primary CTAs (`#demo`, `#pricing`).
-**Mobile (`< 768px`):** `MENU` / `CLOSE` toggle (`aria-expanded`, `aria-controls="mobile-nav"`) opens `.nav-mobile-drawer`; selecting any link closes the drawer, and `Escape` closes it and restores toggle focus.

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
- **Mandatory:** All 7 sections, 3 preset modes with dynamic transcript/Markdown switching, working `Copy Markdown` → `Copied!` state, working mobile nav, strict tokens, and submission deliverables.
- **Optional (Not Required by Brief):** Raw-vs-rendered Markdown preview toggle, interactive monthly/annual billing toggle, and cleanup of unused Vite starter files (Phase 6).
