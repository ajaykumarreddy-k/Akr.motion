---
name: threeui-bookshelf
description: Integrate Bookshelf (BookshelfScene) from ThreeUI (Three.js). The exact seven-volume Bookshelf collection with its authored room, carousel shelf, individual cover artwork, foil, pages, inspection, opening, and page-turn system.
---

# Integrate `<BookshelfScene />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `BookshelfScene`
- **Category:** Three.js
- **Runtime:** Three.js r165
- **Source revision:** `6ef16625e670b0285bb689bdebffc1d728c6deb1`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact seven-volume Bookshelf collection with its authored room, carousel shelf, individual cover artwork, foil, pages, inspection, opening, and page-turn system.

## Current Configured Usage

```tsx
<BookshelfScene />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/bookshelf.json](https://threeui.com/source-code/bookshelf.json)
- Local scraped files:
  - [`src/shaders/bookshelf/BookshelfScene.tsx`](code/src/shaders/bookshelf/BookshelfScene.tsx)
  - [`src/shaders/bookshelf/bookshelfRenderer.js`](code/src/shaders/bookshelf/bookshelfRenderer.js)
  - [`src/shaders/bookshelf/three165/OrbitControls.js`](code/src/shaders/bookshelf/three165/OrbitControls.js)
  - [`src/shaders/bookshelf/three165/RoomEnvironment.js`](code/src/shaders/bookshelf/three165/RoomEnvironment.js)
  - [`src/shaders/bookshelf/three165/RoundedBoxGeometry.js`](code/src/shaders/bookshelf/three165/RoundedBoxGeometry.js)
  - [`src/shaders/bookshelf/three165/RectAreaLightUniformsLib.js`](code/src/shaders/bookshelf/three165/RectAreaLightUniformsLib.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<BookshelfScene />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
