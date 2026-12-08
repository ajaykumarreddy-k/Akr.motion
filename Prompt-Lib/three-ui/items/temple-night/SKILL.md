---
name: threeui-temple-night
description: Integrate Temple Night (TempleNightScene) from ThreeUI (Three.js). One procedural world engine pointed at four places: Kage’s Kyoto mountain temple after dark, Yosemite Valley under alpenglow, a Presidio park above the Golden Gate, and Lake Louise at dusk — same rig, same foreground plates, same bloom pipeline.
---

# Integrate `<TempleNightScene />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `TempleNightScene`
- **Category:** Three.js
- **Runtime:** Three.js r149
- **Source revision:** `4399487d2fb42bce39c7b032fbbb50d230bf4f0b`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

One procedural world engine pointed at four places: Kage’s Kyoto mountain temple after dark, Yosemite Valley under alpenglow, a Presidio park above the Golden Gate, and Lake Louise at dusk — same rig, same foreground plates, same bloom pipeline.

## Current Configured Usage

```tsx
<TempleNightScene />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/temple-night.json](https://threeui.com/source-code/temple-night.json)
- Local scraped files:
  - [`src/shaders/temple-night/TempleNightScene.tsx`](code/src/shaders/temple-night/TempleNightScene.tsx)
  - [`src/shaders/temple-night/templeNightRenderer.js`](code/src/shaders/temple-night/templeNightRenderer.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<TempleNightScene />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
