---
name: threeui-amber-halftone
description: Integrate Amber Halftone (AmberHalftone) from ThreeUI (Backgrounds). An animated amber-to-white halftone point field on a dark plane.
---

# Integrate `<AmberHalftone />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `AmberHalftone`
- **Category:** Backgrounds
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 3d9ebb64a15a`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

An animated amber-to-white halftone point field on a dark plane.

## Current Configured Usage

```tsx
<AmberHalftone />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/amber-halftone.json](https://threeui.com/source-code/amber-halftone.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/amber-halftone.html`](code/src/shaders/neuform-isolated/sources/amber-halftone.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<AmberHalftone />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
