---
name: threeui-sylva-living-world
description: Integrate Sylva Living World (SylvaLivingWorldScene) from ThreeUI (Three.js). A scene-only procedural world that shifts from living green moss roots into mossy boughs in Sakura blossom, Maple autumn leaf, or Sequoia foliage — each in its own light.
---

# Integrate `<SylvaLivingWorldScene />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `SylvaLivingWorldScene`
- **Category:** Three.js
- **Runtime:** Three.js r149
- **Source revision:** `SHA-256 fd922291297d`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A scene-only procedural world that shifts from living green moss roots into mossy boughs in Sakura blossom, Maple autumn leaf, or Sequoia foliage — each in its own light.

## Current Configured Usage

```tsx
<SylvaLivingWorldScene />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/sylva-living-world.json](https://threeui.com/source-code/sylva-living-world.json)
- Local scraped files:
  - [`src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx`](code/src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx)
  - [`src/shaders/sylva-living-world/sources/inner-green-3d.html`](code/src/shaders/sylva-living-world/sources/inner-green-3d.html)
  - [`src/shaders/sylva-living-world/sources/inner-green-assets/three.min.js`](code/src/shaders/sylva-living-world/sources/inner-green-assets/three.min.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<SylvaLivingWorldScene />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
