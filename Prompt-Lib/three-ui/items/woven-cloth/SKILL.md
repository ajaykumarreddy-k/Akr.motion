---
name: threeui-woven-cloth
description: Integrate Woven Cloth (WovenCloth) from ThreeUI (Three.js). A Three.js woven-cloth simulation with Woven Cloth typography printed into its procedural textile so every letter deforms with the fabric, and three companion cloths woven around the same Verlet sheet.
---

# Integrate `<WovenCloth />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `WovenCloth`
- **Category:** Three.js
- **Runtime:** Three.js r160
- **Source revision:** `SHA-256 9bfd56ef7579`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A Three.js woven-cloth simulation with Woven Cloth typography printed into its procedural textile so every letter deforms with the fabric, and three companion cloths woven around the same Verlet sheet.

## Current Configured Usage

```tsx
<WovenCloth />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/woven-cloth.json](https://threeui.com/source-code/woven-cloth.json)
- Local scraped files:
  - [`src/shaders/woven-cloth/WovenCloth.tsx`](code/src/shaders/woven-cloth/WovenCloth.tsx)
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/lumina-weavers-cloth.html`](code/src/shaders/neuform-isolated/sources/lumina-weavers-cloth.html)
  - [`src/shaders/woven-cloth/woven-cloth-iridescent.html`](code/src/shaders/woven-cloth/woven-cloth-iridescent.html)
  - [`src/shaders/woven-cloth/woven-cloth-atelier.html`](code/src/shaders/woven-cloth/woven-cloth-atelier.html)
  - [`src/shaders/woven-cloth/woven-cloth-washi.html`](code/src/shaders/woven-cloth/woven-cloth-washi.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<WovenCloth />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
