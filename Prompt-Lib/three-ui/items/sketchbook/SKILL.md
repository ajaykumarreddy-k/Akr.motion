---
name: threeui-sketchbook
description: Integrate Sketchbook (Sketchbook) from ThreeUI (CSS). The exact Singapore paper sketchbook with nested-strip page curls, direct dragging, tilt, zoom, a movable magnifying glass, and its complete authored plate set.
---

# Integrate `<Sketchbook />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `Sketchbook`
- **Category:** CSS
- **Runtime:** DOM + CSS 3D
- **Source revision:** `3938bc8def563f89ed587e52ac35ddc056c0a5f0`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact Singapore paper sketchbook with nested-strip page curls, direct dragging, tilt, zoom, a movable magnifying glass, and its complete authored plate set.

## Current Configured Usage

```tsx
<Sketchbook />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/sketchbook.json](https://threeui.com/source-code/sketchbook.json)
- Local scraped files:
  - [`src/shaders/sketchbook/Sketchbook.tsx`](code/src/shaders/sketchbook/Sketchbook.tsx)
  - [`src/shaders/sketchbook/sketchbookDocument.js`](code/src/shaders/sketchbook/sketchbookDocument.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `public/sketchbook/bg-wash.jpg` (saved at `assets/public/sketchbook/bg-wash.jpg`)
- `public/sketchbook/bloom.png` (saved at `assets/public/sketchbook/bloom.png`)
- `public/sketchbook/botanic-gardens.png` (saved at `assets/public/sketchbook/botanic-gardens.png`)
- `public/sketchbook/botany-left.png` (saved at `assets/public/sketchbook/botany-left.png`)
- `public/sketchbook/botany-right.png` (saved at `assets/public/sketchbook/botany-right.png`)
- `public/sketchbook/buddha-tooth.png` (saved at `assets/public/sketchbook/buddha-tooth.png`)
- `public/sketchbook/divider.png` (saved at `assets/public/sketchbook/divider.png`)
- `public/sketchbook/gardens-by-the-bay.png` (saved at `assets/public/sketchbook/gardens-by-the-bay.png`)
- `public/sketchbook/instrument-serif-italic.woff2` (saved at `assets/public/sketchbook/instrument-serif-italic.woff2`)
- `public/sketchbook/instrument-serif.woff2` (saved at `assets/public/sketchbook/instrument-serif.woff2`)
- `public/sketchbook/joo-chiat.png` (saved at `assets/public/sketchbook/joo-chiat.png`)
- `public/sketchbook/lau-pa-sat.png` (saved at `assets/public/sketchbook/lau-pa-sat.png`)
- `public/sketchbook/marina-bay-sands.png` (saved at `assets/public/sketchbook/marina-bay-sands.png`)
- `public/sketchbook/marina-bay-skyline.png` (saved at `assets/public/sketchbook/marina-bay-skyline.png`)
- `public/sketchbook/merlion.png` (saved at `assets/public/sketchbook/merlion.png`)
- `public/sketchbook/newsreader.woff2` (saved at `assets/public/sketchbook/newsreader.woff2`)
- `public/sketchbook/singapore-river.png` (saved at `assets/public/sketchbook/singapore-river.png`)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<Sketchbook />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
