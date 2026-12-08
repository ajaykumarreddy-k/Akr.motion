---
name: threeui-energy-orb
description: Integrate Globe (GlobeCollection) from ThreeUI (Backgrounds). Three interactive globe treatments: a smoky procedural energy sphere, a monochrome constellation sculpture, and a dusk network world with live flight arcs.
---

# Integrate `<GlobeCollection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `GlobeCollection`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL + Canvas 2D
- **Source revision:** `SHA-256 03b1b8e2c440 / 3de7fdcb6239 / 7a88f26e4d8`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Three interactive globe treatments: a smoky procedural energy sphere, a monochrome constellation sculpture, and a dusk network world with live flight arcs.

## Current Configured Usage

```tsx
<GlobeCollection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/energy-orb.json](https://threeui.com/source-code/energy-orb.json)
- Local scraped files:
  - [`src/shaders/globe/GlobeCollection.tsx`](code/src/shaders/globe/GlobeCollection.tsx)
  - [`src/shaders/energy-orb/EnergyOrb.tsx`](code/src/shaders/energy-orb/EnergyOrb.tsx)
  - [`src/shaders/energy-orb/energyOrbShaders.ts`](code/src/shaders/energy-orb/energyOrbShaders.ts)
  - [`src/shaders/globe/sources/tangled-constellations.html`](code/src/shaders/globe/sources/tangled-constellations.html)
  - [`src/shaders/globe/sources/network-globe.html`](code/src/shaders/globe/sources/network-globe.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<GlobeCollection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
