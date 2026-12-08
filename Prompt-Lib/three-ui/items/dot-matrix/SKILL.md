---
name: threeui-dot-matrix
description: Integrate Dot Matrix (DotMatrixBackground) from ThreeUI (Three.js). A cyan breathing dot matrix with radial depth fade and smoothed pointer drift, extracted from the exact Neuform uplink background.
---

# Integrate `<DotMatrixBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `DotMatrixBackground`
- **Category:** Three.js
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 de2d7aded998`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A cyan breathing dot matrix with radial depth fade and smoothed pointer drift, extracted from the exact Neuform uplink background.

## Current Configured Usage

```tsx
<DotMatrixBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/dot-matrix.json](https://threeui.com/source-code/dot-matrix.json)
- Local scraped files:
  - [`src/shaders/dot-matrix/DotMatrixBackground.tsx`](code/src/shaders/dot-matrix/DotMatrixBackground.tsx)
  - [`src/shaders/dot-matrix/dotMatrixShaders.ts`](code/src/shaders/dot-matrix/dotMatrixShaders.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<DotMatrixBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
