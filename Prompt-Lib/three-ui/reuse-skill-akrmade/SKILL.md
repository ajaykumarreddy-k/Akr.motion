---
name: reuse-skill-akrmade
description: "reuse-skill akrmade — Master orchestrator ('one pin') for all 130 scraped free ThreeUI components. Picks matching components from the library, selects images and design tokens from the user's existing site, and remakes/integrates the ThreeUI code cleanly into the target codebase."
---

# Reuse-Skill Akrmade (ThreeUI Master Pin)

This single skill ("one pin") groups all **130 scraped free ThreeUI components** under `../items/` so you can discover, preview, adapt, remake, and integrate any of them into an existing website without hunting across dozens of files.

## Where Everything Lives

- **Full categorized index (130 items):** [`catalog-index.md`](catalog-index.md)
- **Machine-readable catalog:** [`../catalog.json`](../catalog.json)
- **Integration & remake playbook:** [`integration-playbook.md`](integration-playbook.md)
- **Per-component folders:** `../items/<id>/`
  - `preview.<ext>` — Thumbnail image of the component
  - `SKILL.md` — Component-specific integration brief
  - `usage.md` — Props, variants, and file manifest
  - `meta.json` — Structured metadata & asset info
  - `code/` — Complete scraped source files (`.tsx`, `.ts`, `.css`, `.html`, GLSL)
  - `assets/` — Downloaded binary assets (when included)

---

## End-to-End Workflow

Follow these steps whenever the user asks to add, remake, or iterate a ThreeUI effect/section/button/background onto their site:

### Step 1: Inspect the Target Site First
Before choosing or editing code, scan the user's project:
1. Identify the framework (`React`, `Vite`, `Next.js`, `Astro`, `HTML/CSS/JS`), TypeScript usage, and styling system (Tailwind, CSS Modules, global CSS).
2. Extract the site's **brand palette** (background, foreground, accent colors) and **fonts**.
3. **Pick images from the user's site**: scan `public/`, `src/assets/`, `assets/`, `images/`, or existing `<img>` / texture references in the codebase. Collect real local image/video/SVG paths from the user's site so you can map them into any image, card, book, hero, or WebGL texture slot in the ThreeUI component.

### Step 2: Pick the Right ThreeUI Component(s)
1. Search [`catalog-index.md`](catalog-index.md) or query [`../catalog.json`](../catalog.json) by category (`Backgrounds`, `Buttons`, `Sections`, `Hero`, `Landing Pages`, `3D Assets`, `Text Animation`, `UI Elements`, `Three.js`, `CSS`), runtime, or keywords.
2. If visual confirmation helps, inspect the candidate's `../items/<id>/preview.<ext>` image (or show options to the user).
3. Read the chosen item's:
   - `../items/<id>/usage.md`
   - `../items/<id>/SKILL.md`
   - Exact source files inside `../items/<id>/code/`

### Step 3: Remake & Integrate (Never Blindly Paste)
Follow [`integration-playbook.md`](integration-playbook.md) for the component's runtime:
- **Preserve the core mechanic**: keep the exact GLSL shaders, Three.js scene graph, Canvas 2D physics, or CSS motion from `code/`.
- **Remake the skin to fit the existing site**:
  - Replace ThreeUI/demo copy, labels, and links with the user's real content.
  - **Swap in images picked from the user's site** (using root-relative `/images/...` or local imports) — never leave `threeui.com` or `aura.build` hotlinks.
  - Map colors and typography to the target site's CSS variables / Tailwind theme.
- **Isolate styles & lifecycle**:
  - Scope CSS so `threeui.css` or section resets never clobber the host site.
  - Size `<canvas>` to its parent container via `ResizeObserver` and cap DPR at `2`.
  - Clean up `requestAnimationFrame`, listeners, and `renderer.dispose()` on unmount.
- **Install only needed deps** (e.g. `three`, `@types/three`) if not already in `package.json`.

### Step 4: Verify
1. Run the project's typecheck and build (`npm run build` / `tsc --noEmit`).
2. Confirm no missing assets, no broken relative paths, and no console/WebGL errors in the browser.
3. Summarize what was integrated, which site images/tokens were wired in, and any props exposed for further iteration.
