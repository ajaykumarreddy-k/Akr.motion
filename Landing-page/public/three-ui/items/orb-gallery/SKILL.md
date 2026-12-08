---
name: threeui-orb-gallery
description: Integrate Orb Gallery (OrbGallery) from ThreeUI (UI Elements). A slowly turning sphere of interface references, built from 190 non-overlapping gallery plates with hover lift, focus dimming, and inertial drag rotation.
---

# Integrate `<OrbGallery />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `OrbGallery`
- **Category:** UI Elements
- **Runtime:** Three.js r149 + embedded WebP atlas + DOM/CSS
- **Source revision:** `SHA-256 fff1d451248b`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A slowly turning sphere of interface references, built from 190 non-overlapping gallery plates with hover lift, focus dimming, and inertial drag rotation.

## Current Configured Usage

```tsx
<OrbGallery />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/orb-gallery.json](https://threeui.com/source-code/orb-gallery.json)
- Local scraped files:
  - [`src/shaders/orb-gallery/sources/orb-gallery.html`](code/src/shaders/orb-gallery/sources/orb-gallery.html)
  - [`src/shaders/orb-gallery/OrbGallery.tsx`](code/src/shaders/orb-gallery/OrbGallery.tsx)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<OrbGallery />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
