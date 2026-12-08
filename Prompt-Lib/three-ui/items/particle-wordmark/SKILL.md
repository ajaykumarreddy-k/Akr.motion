---
name: threeui-particle-wordmark
description: Integrate Particle Wordmark (ParticleWordmark) from ThreeUI (Text Animation). The Shaders wordmark materializes through a seeded field of drifting dots and squares, isolated from the source footer and synchronized across light and dark surfaces.
---

# Integrate `<ParticleWordmark />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ParticleWordmark`
- **Category:** Text Animation
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 8d2cfccf1140`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The Shaders wordmark materializes through a seeded field of drifting dots and squares, isolated from the source footer and synchronized across light and dark surfaces.

## Current Configured Usage

```tsx
<ParticleWordmark />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/particle-wordmark.json](https://threeui.com/source-code/particle-wordmark.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/epilude-footer.html`](code/src/shaders/neuform-isolated/sources/epilude-footer.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ParticleWordmark />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
