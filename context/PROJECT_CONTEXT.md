# Project Context — PulseNote

## 1. Product Identity
- **Product Name:** PulseNote
- **Assessment Reference:** Vyonex Winter Cohort 2026 — Task `WC26-05` (Round 3 Technical Assessment)
- **Category:** Voice-to-Markdown Productivity App (Indie SaaS Landing Page)
- **Repository State:** Single-page marketing and interactive-demo frontend built with React, TypeScript, and Vite.

## 2. Core Problem & Target Audience
Software engineers and technical product managers frequently capture standup updates, bug observations, and architecture decisions mid-context. General dictation tools output unstructured prose or lock notes in proprietary cloud databases, forcing manual reformatting before notes can live in Git repositories or Obsidian vaults.
- **Primary Audience:** Software engineers working in terminals, IDEs, Git repositories, and plain-text Markdown workflows.
- **Secondary Audience:** Technical product managers maintaining specs, bug reports, and decision logs in Markdown knowledge bases.

## 3. Positioning & Local-First Philosophy
PulseNote is positioned as a **distraction-free, local-first voice-to-Markdown tool** that converts spoken thoughts into deterministic, plain `.md` files (CommonMark with optional YAML frontmatter) on the user's machine—ready for Git or Obsidian with zero cloud lock-in.

## 4. Scope & Exclusions
- **In Scope (This Repository):** A responsive single-page landing page with an interactive, client-side simulated transcript-to-Markdown preview.
- **Out of Scope / Not Implemented:** Real microphone recording, Web Audio capture, local Whisper inference, backend APIs, authentication, payments, native desktop installers, or actual Git/Obsidian filesystem writes.

## 5. Open Assumptions
- **Release Version:** UI copy currently uses `v2.4` / `v2.4.1` (matching the brief's `v2.4` example).
- **Platform Download Badges:** Whether macOS/Windows badges stay informational, open instructions, or link externally is `TBD`.
- **Submission Metadata:** Candidate details, deadline, and live URL are outside the repository and `TBD`.
