---
name: threeui-flux-vortex
description: Integrate Flux Vortex (FluxVortex) from ThreeUI (Three.js). A blooming Three.js particle vortex with spiral filaments and post-process glow.
---

# Integrate `<FluxVortex />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `FluxVortex`
- **Category:** Three.js
- **Runtime:** Three.js r160
- **Source revision:** `SHA-256 ec02a0cfd079`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A blooming Three.js particle vortex with spiral filaments and post-process glow.

## Current Configured Usage

```tsx
<FluxVortex />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/flux-vortex.json](https://threeui.com/source-code/flux-vortex.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/flux-vortex.html`](code/src/shaders/neuform-isolated/sources/flux-vortex.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<FluxVortex />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
