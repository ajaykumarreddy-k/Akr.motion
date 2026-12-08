---
name: threeui-particle-network
description: Integrate Particle Network (ParticleNetwork) from ThreeUI (Backgrounds). A sharp, thin-stroke particle network field with crisp retina trails.
---

# Integrate `<ParticleNetwork />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ParticleNetwork`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 bc7bffdc48a9`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A sharp, thin-stroke particle network field with crisp retina trails.

## Current Configured Usage

```tsx
<ParticleNetwork />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/particle-network.json](https://threeui.com/source-code/particle-network.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/particle-network.html`](code/src/shaders/neuform-isolated/sources/particle-network.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ParticleNetwork />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
