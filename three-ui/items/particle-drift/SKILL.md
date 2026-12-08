---
name: threeui-particle-drift
description: Integrate Particle Drift (ParticleDrift) from ThreeUI (Backgrounds). A soft particle drift field lifted from a compute-network hero stage.
---

# Integrate `<ParticleDrift />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ParticleDrift`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 7fad6cc8c54c`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A soft particle drift field lifted from a compute-network hero stage.

## Current Configured Usage

```tsx
<ParticleDrift />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/particle-drift.json](https://threeui.com/source-code/particle-drift.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/particle-drift.html`](code/src/shaders/neuform-isolated/sources/particle-drift.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ParticleDrift />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
