---
name: threeui-gallery
description: Integrate Gallery (Gallery) from ThreeUI (UI Elements). The isolated Vantrix hero image ribbon: sixteen curved editorial panels orbiting a vertical cylindrical rail on a quiet paper grid.
---

# Integrate `<Gallery />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `Gallery`
- **Category:** UI Elements
- **Runtime:** Three.js r149
- **Source revision:** `SHA-256 f7a576d4db08`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The isolated Vantrix hero image ribbon: sixteen curved editorial panels orbiting a vertical cylindrical rail on a quiet paper grid.

## Current Configured Usage

```tsx
<Gallery />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/gallery.json](https://threeui.com/source-code/gallery.json)
- Local scraped files:
  - [`src/shaders/gallery/Gallery.tsx`](code/src/shaders/gallery/Gallery.tsx)
  - [`src/shaders/gallery/gallery.css`](code/src/shaders/gallery/gallery.css)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `src/shaders/gallery/assets/gallery-1.webp` (fetch from https://threeui.com/src/shaders/gallery/assets/gallery-1.webp)
- `src/shaders/gallery/assets/gallery-2.webp` (fetch from https://threeui.com/src/shaders/gallery/assets/gallery-2.webp)
- `src/shaders/gallery/assets/gallery-3.webp` (fetch from https://threeui.com/src/shaders/gallery/assets/gallery-3.webp)
- `src/shaders/gallery/assets/gallery-4.webp` (fetch from https://threeui.com/src/shaders/gallery/assets/gallery-4.webp)
- `src/shaders/gallery/assets/gallery-5.webp` (fetch from https://threeui.com/src/shaders/gallery/assets/gallery-5.webp)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<Gallery />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
