---
name: threeui-matrix-field
description: Integrate Laser (LaserCollection) from ThreeUI (Backgrounds). Four pointer-reactive laser scenes spanning a preserved matrix junction, atmospheric blade, vanishing array, and halftone relay.
---

# Integrate `<LaserCollection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `LaserCollection`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL
- **Source revision:** `SHA-256 70cc015d5175`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Four pointer-reactive laser scenes spanning a preserved matrix junction, atmospheric blade, vanishing array, and halftone relay.

## Current Configured Usage

```tsx
<LaserCollection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/matrix-field.json](https://threeui.com/source-code/matrix-field.json)
- Local scraped files:
  - [`src/shaders/laser/LaserCollection.tsx`](code/src/shaders/laser/LaserCollection.tsx)
  - [`src/shaders/laser/LaserVariants.tsx`](code/src/shaders/laser/LaserVariants.tsx)
  - [`src/shaders/laser/laserShaders.ts`](code/src/shaders/laser/laserShaders.ts)
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/matrix-field.html`](code/src/shaders/neuform-isolated/sources/matrix-field.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<LaserCollection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
