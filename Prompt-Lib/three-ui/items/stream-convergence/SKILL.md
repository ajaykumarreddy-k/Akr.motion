---
name: threeui-stream-convergence
description: Integrate Stream Convergence (StreamConvergenceBackground) from ThreeUI (Backgrounds). Three chromatically separated violet wavefronts crossing a rotated fluid field with the exact authored vignette.
---

# Integrate `<StreamConvergenceBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `StreamConvergenceBackground`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL
- **Source revision:** `SHA-256 f56c9d3d680d`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Three chromatically separated violet wavefronts crossing a rotated fluid field with the exact authored vignette.

## Current Configured Usage

```tsx
<StreamConvergenceBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/stream-convergence.json](https://threeui.com/source-code/stream-convergence.json)
- Local scraped files:
  - [`src/shaders/stream-convergence/StreamConvergenceBackground.tsx`](code/src/shaders/stream-convergence/StreamConvergenceBackground.tsx)
  - [`src/shaders/stream-convergence/streamConvergenceShaders.ts`](code/src/shaders/stream-convergence/streamConvergenceShaders.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<StreamConvergenceBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
