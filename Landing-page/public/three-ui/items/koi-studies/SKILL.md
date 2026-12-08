---
name: threeui-koi-studies
description: Integrate Koi Studies (KoiStudies) from ThreeUI (CSS). A tactile stack of three Japanese koi studies with CSS 3D depth, pointer tilt, drag and keyboard navigation, pixel-mask reveals, and animated halftone imagery.
---

# Integrate `<KoiStudies />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `KoiStudies`
- **Category:** CSS
- **Runtime:** DOM + CSS 3D + Canvas 2D + WebGL
- **Source revision:** `SHA-256 32cf6493414a`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A tactile stack of three Japanese koi studies with CSS 3D depth, pointer tilt, drag and keyboard navigation, pixel-mask reveals, and animated halftone imagery.

## Current Configured Usage

```tsx
<KoiStudies />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/koi-studies.json](https://threeui.com/source-code/koi-studies.json)
- Local scraped files:
  - [`src/shaders/koi-studies/KoiStudies.tsx`](code/src/shaders/koi-studies/KoiStudies.tsx)
  - [`public/synthralos-halftone.html`](code/public/synthralos-halftone.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<KoiStudies />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
