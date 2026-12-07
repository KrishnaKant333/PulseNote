# AGENTS.md — Mandatory Coding Agent Operating Rules

All AI coding agents and contributors working in this repository **must** follow this protocol without exception.

---

## 1. Documentation-First Development
Before implementing any change, you **must**:
1. Read `AGENTS.md`.
2. Read `context/PROJECT_CONTEXT.md` and `context/TECHNICAL_CONTEXT.md`.
3. Read `specs/PRODUCT_SPEC.md`, `specs/DESIGN_SYSTEM.md`, and `specs/IMPLEMENTATION_PLAN.md`.
4. Inspect the existing implementation in `src/` and `index.html`.
5. Identify the exact files that need modification.
6. Explain the proposed changes briefly before editing.
7. Implement **only** the requested scope.

---

## 2. Incremental Implementation & Restricted Scope
- **Never** perform an autonomous full-site redesign unless explicitly requested.
- Work on **one defined phase at a time** (per `specs/IMPLEMENTATION_PLAN.md`).
- Preserve already-approved sections; do **not** modify unrelated components or overwrite working functionality.
- Avoid unnecessary dependencies (`package.json` changes require explicit justification).
- Do **not** refactor working code without a concrete engineering reason.

---

## 3. Design Discipline
- Strictly follow `specs/DESIGN_SYSTEM.md`:
  - Colors: `#0D0E12`, `#F4F4F5`, `#F59E0B`, `#1E2028` (and opacity derivatives only).
  - Fonts: `Syne` (600–700), `Work Sans` (400–500), `JetBrains Mono` (400–500).
- Avoid all prohibited AI-generated design patterns in `specs/DESIGN_SYSTEM.md`.
- Every section must have a deliberate, product-oriented composition; avoid repetitive card layouts across consecutive sections and decorative elements without functional purpose.

---

## 4. Engineering Discipline
- Use strict TypeScript (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly` in `tsconfig.app.json`).
- Maintain clean separation across `src/components/`, `src/data/`, `src/hooks/`, and `src/styles/`.
- Reuse existing utilities (`useClipboard`) and avoid duplicated logic.
- Handle errors and edge cases explicitly (e.g., clipboard permission failures, missing preset fallback).
- Maintain accessible semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, ARIA roles, `:focus-visible`).
- Ensure responsive layouts across **375px**, **768px**, and **1440px** with zero horizontal overflow.

---

## 5. Anti-Hallucination Protocol
- **Never** invent existing functionality, backend APIs, audio recording engines, or filesystem integrations.
- **Never** claim a feature works or tests/builds pass without verifying and executing them after your final edit.
- If a requirement conflicts with the existing implementation, report the conflict before making architectural changes.
- If information is missing, ask for clarification or mark it `TBD` rather than guessing.
- Do **not** silently change the product concept or design direction.

---

## 6. Testing & Completion Reporting
After **every** implementation task:
1. List all modified and created files.
2. Explain significant design and engineering decisions.
3. Run `npm run build` and `npm run lint` and report actual observed results.
4. Identify any outstanding issues or edge cases.
5. Update `specs/IMPLEMENTATION_PLAN.md` **only** when the corresponding work has genuinely been completed and verified.
