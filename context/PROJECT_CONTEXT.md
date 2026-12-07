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
PulseNote is positioned as a **distraction-free, local-first voice-to-Markdown workspace**. The intended desktop direction is to convert spoken thoughts into deterministic, plain `.md` files with optional YAML frontmatter for Git or Obsidian workflows. This repository currently demonstrates that concept through a website rather than implementing a desktop application.

## 4. Scope & Exclusions
- **In Scope (This Repository):** A responsive single-page landing page with an interactive, client-side simulated transcript-to-Markdown preview using bundled preset data.
- **Out of Scope / Not Implemented:** Real microphone recording, Web Audio capture, local Whisper inference, backend APIs, authentication, payments, native desktop installers, actual Git/Obsidian filesystem writes, or speech processing.
- **Planned Desktop Functionality:** Local recording and transcription, Markdown export to the local filesystem, Git automation, and Obsidian vault routing may be included in the intended product but are not operational here.

## 5. Demonstrated Presets

The interactive demo contains three predefined modes:
- `Standup Update`
- `Bug Report`
- `Architecture Decision`

Each mode displays a simulated spoken transcript and a corresponding formatted Markdown sample. Preset switching and clipboard copying are real browser interactions; the transcript and Markdown values are static client-side data.

## 6. Illustrative Product Copy

- The `v2.4` changelog entries are fictional website demonstration content. They must not be described as verified publication history.
- Platform availability badges communicate that desktop builds are coming soon.
- Pricing values and tier names are landing-page presentation copy, not evidence of implemented checkout or payment services.

## 7. Open Submission Information

- Candidate details, submission deadline, and the final live deployed URL are outside the implementation and must be confirmed before submission.
