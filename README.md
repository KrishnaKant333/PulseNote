# PulseNote
**Speak naturally. Document intelligently.**

A local-first voice-to-Markdown productivity workspace designed for software engineers and product managers.

## What makes it different

- **Local-first philosophy:** Keeps the product concept grounded in user-controlled Markdown and plain-text workflows.
- **Structured developer output:** Converts predefined spoken-style transcripts into readable, predictable Markdown.
- **Developer-native presentation:** Uses a matte dark interface, technical typography, and real documentation artifacts.
- **No backend dependency:** The website demo runs entirely from bundled preset data in the browser.

## Designed for

- Software engineers
- Product managers
- Technical writers

## Project overview

PulseNote presents the concept of capturing technical thoughts naturally and turning them into Markdown-ready documentation. The current deliverable includes a landing page and a simulated product demo: users can switch among **Standup Update**, **Bug Report**, and **Architecture Decision**, inspect a sample transcript and generated Markdown, and copy the Markdown to the clipboard.

The desktop application features described by the concept, including live recording and transcription, are planned upcoming functionality rather than capabilities of this repository.

## Current website features

- Editorial dark-mode hero with a README-style product preview
- Interactive preset demo for standup updates, bug reports, and architecture decisions
- Keyboard-accessible preset tabs and clipboard copy feedback
- Three-step Capture → Structure → Sync workflow
- Indie Free and Pro pricing presentation
- Illustrative changelog content
- Desktop and mobile navigation, scroll spying, and back-to-top behavior

## Technology stack

- React 19
- TypeScript 6 in strict mode
- Vite 8
- Custom CSS design system
- Lucide React
- ESLint and `typescript-eslint`
- Google Fonts: Syne, Work Sans, and JetBrains Mono

## Project structure

```text
pulsenote/
├── context/            # PROJECT_CONTEXT.md, TECHNICAL_CONTEXT.md
├── specs/              # PRODUCT_SPEC.md, DESIGN_SYSTEM.md, IMPLEMENTATION_PLAN.md
├── src/
│   ├── components/     # Landing page and demo sections
│   ├── data/           # Standup, Bug Report, and ADR preset data
│   ├── hooks/          # Clipboard utility
│   ├── styles/         # tokens.css, global.css, components.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── AGENTS.md
└── README.md
```

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev      # Start Vite development server
npm run build    # Type-check and build production bundle to dist/
npm run lint     # Run ESLint across the repository
npm run preview  # Preview production build locally
```


## AI-assisted development

- **AI tool:** Google Antigravity, GitHub Copilot via Copilot SDK in VS Cod
- **Manual refinement:**  Shaping the overall layout and design of the website.
- **Manual refinement:** Refined markdown object idea in hero section.
- **Manual refinement:** Reviewed documentation accuracy and redundant UI removal and fixes.

## Design philosophy

- Matte dark surfaces
- Restrained amber accents
- Syne headings, Work Sans interface text, and JetBrains Mono technical content
- Distinct editorial layouts rather than repetitive SaaS cards
- Accessible focus states and responsive behavior
- Zero unnecessary cloud or proprietary dependencies in the current website implementation