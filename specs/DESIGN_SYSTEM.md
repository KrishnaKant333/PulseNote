# Design System & Philosophy — PulseNote

## Part 1: Qualitative Design Principles

PulseNote is the **only dark-mode project** in the Vyonex WC26 cohort. Its visual identity must feel sharp, technical, matte, and developer-native—drawing on the restraint and precision of tools like **Linear** and **Raycast** without copying their branding, colors, or layouts.

### Core Principles
- **Developer-Native:** Resemble high-craft engineering tools (editors, terminals, diff viewers) rather than consumer marketing funnels.
- **Matte Dark Canvas:** Low-glare obsidian background paired with slate surfaces and crisp `1px` hairline borders.
- **Restrained Amber Accents:** Reserve amber strictly for high-signal interactive elements—primary CTAs, active preset tabs, recording indicators, and focus states.
- **Editorial & Technical Typography:** Pair geometric display headings with legible UI body copy and monospace technical artifacts (file paths, hotkeys, version tags, Markdown).
- **Product-Oriented Visuals:** Emphasize real product artifacts over abstract decorative illustrations.
- **Purposeful Layout Variety:** Create visual rhythm through structural differences in content (split-pane demo, sequential workflow, 2-tier comparison, tabular changelog) rather than repetitive card grids.

### Prohibited Anti-Patterns
To protect brand fit (30% of the evaluation rubric), never use:
1. Generic AI-generated SaaS layouts (hero + symmetrical feature grid + testimonial stack).
2. Repetitive 3-column icon-in-circle card grids.
3. Purple-to-blue gradients or multi-stop decorative gradients.
4. Neon glow effects, colored drop shadows, or luminous borders.
5. Glassmorphism (`backdrop-filter: blur()`, translucent frosted panels).
6. Unnecessary pill-shaped elements (`border-radius: 9999px`) where crisp `4px`–`6px` radii belong.
7. Decorative floating shapes, ambient blobs, or gimmick grid backgrounds.
8. Generic boxed-initial logos (replace placeholder two-letter marks with an intentional bespoke mark).
9. Cliché marketing copy (*"Unlock the future of..."*, *"Elevate your experience"*).
10. Meaningless badges or decorative icons without functional/informational state.
11. Identical card geometry across consecutive sections.

---

## Part 2: Exact Technical Design Tokens

All tokens are defined in `src/styles/tokens.css` and loaded via `index.html`. Do not substitute fonts or introduce off-palette colors.

### 1. Color Palette
| Role | Token | Exact Hex | Assigned Usage |
|---|---|---|---|
| **Primary Background** | `--color-bg` | `#0D0E12` | Matte Obsidian — low-glare dark canvas |
| **Primary Text / Ink** | `--color-text` | `#F4F4F5` | Crisp White — headings and body readability |
| **Primary Accent / CTA** | `--color-accent` | `#F59E0B` | Amber Gold — primary CTA, active preset tab, recording indicator |
| **Secondary / Surface** | `--color-surface` | `#1E2028` | Slate — editor panels, cards, hairline containers |

#### Derived Opacity Variants
- `--color-text-muted`: `rgba(244, 244, 245, 0.72)`
- `--color-text-subtle`: `rgba(244, 244, 245, 0.48)`
- `--color-border`: `rgba(244, 244, 245, 0.1)`
- `--color-border-strong`: `rgba(244, 244, 245, 0.2)`
- `--color-surface-subtle`: `rgba(30, 32, 40, 0.55)`
- `--color-accent-tint`: `rgba(245, 158, 11, 0.12)`
- `--color-accent-border`: `rgba(245, 158, 11, 0.42)`
- `--color-accent-ink`: `#0D0E12`

> **Phase 6 Follow-up:** Browser verification will confirm that visible UI states remain within the strict token palette. The implementation plan records the off-palette hover value and responsive verification as pending cleanup/confirmation items.

### 2. Typography
| Role | Google Font | Weights | Token | Usage |
|---|---|---|---|---|
| **Headings / Display** | `Syne` | `600`, `700` | `--font-heading` | `h1`–`h4`, brand wordmark, pricing figures |
| **Body / UI** | `Work Sans` | `400`, `500` | `--font-body` | Body copy, navigation, buttons, descriptions |
| **Accent / Mono** | `JetBrains Mono` | `400`, `500` | `--font-mono` | Markdown output, shortcuts, version tags (`v2.4`), file paths, eyebrows |

**Fluid Type Scale:** `--text-xs` (`0.75rem`), `--text-sm` (`0.875rem`), `--text-base` (`1rem`), `--text-lg` (`1.125rem`), `--text-xl` (`1.25rem`), `--text-2xl` (`clamp(1.5rem, 2.2vw, 1.875rem)`), `--text-3xl` (`clamp(1.875rem, 3vw, 2.5rem)`), `--text-hero` (`clamp(2.35rem, 5vw, 3.85rem)`).

### 3. Spacing, Layout, Borders & States
- **Container:** `--container-max: 1140px`, `--container-px: clamp(1rem, 4vw, 2rem)`.
- **Section Rhythm:** `--section-py: clamp(3.5rem, 7vw, 5.5rem)`, separated by `border-top: 1px solid var(--color-border)`.
- **Radii:** `--radius-sm: 4px`, `--radius-md: 6px`, `--radius-lg: 8px`.
- **Borders:** `1px solid` (`--border-hairline`, `--border-strong`, `--border-accent`); no shadows or glows.
- **Focus Ring (`:focus-visible`):** `--focus-ring: 0 0 0 2px var(--color-bg), 0 0 0 4px var(--color-accent);`
- **Tap Targets & Motion:** Minimum `2.75rem` (`44px`) interactive height; `150ms cubic-bezier(0.2, 0.8, 0.2, 1)` transitions.
