---
name: threeui-working-volumes
description: Integrate Working Volumes (WorkingVolumes) from ThreeUI (3D Assets). Seven cloth-bound field guides with embossed foil, original cover artwork, endpapers, ribbons, and flexible reading spreads. Extracted from complete-shelf-landing-page.
---

# Integrate `<WorkingVolumes />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `WorkingVolumes`
- **Category:** 3D Assets
- **Runtime:** Three.js + authored book materials
- **Source revision:** `sha256:606f200fed8602c243f40a11c8c364f0e625c57f80e7c97dc76419da207f198e`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Seven cloth-bound field guides with embossed foil, original cover artwork, endpapers, ribbons, and flexible reading spreads. Extracted from complete-shelf-landing-page.

## Current Configured Usage

```tsx
<WorkingVolumes />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/working-volumes.json](https://threeui.com/source-code/working-volumes.json)
- Local scraped files:
  - [`src/shaders/working-volumes/WorkingVolumes.tsx`](code/src/shaders/working-volumes/WorkingVolumes.tsx)
  - [`src/shaders/book-asset-host/BookAssetHost.tsx`](code/src/shaders/book-asset-host/BookAssetHost.tsx)
  - [`public/3d-assets/books/complete/assets.js`](code/public/3d-assets/books/complete/assets.js)
  - [`public/3d-assets/books/complete/fonts.js`](code/public/3d-assets/books/complete/fonts.js)
  - [`public/3d-assets/books/complete/model.js`](code/public/3d-assets/books/complete/model.js)
  - [`public/3d-assets/books/complete/preview.html`](code/public/3d-assets/books/complete/preview.html)
  - [`public/3d-assets/books/runtime/style.css`](code/public/3d-assets/books/runtime/style.css)
  - [`public/3d-assets/books/runtime/resources.js`](code/public/3d-assets/books/runtime/resources.js)
  - [`public/3d-assets/books/runtime/viewer.js`](code/public/3d-assets/books/runtime/viewer.js)
  - [`public/3d-assets/books/runtime/fonts/inter-OFL.txt`](code/public/3d-assets/books/runtime/fonts/inter-OFL.txt)
  - [`public/3d-assets/books/complete/README.md`](code/public/3d-assets/books/complete/README.md)
  - [`public/3d-assets/books/runtime/framing.js`](code/public/3d-assets/books/runtime/framing.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `public/3d-assets/books/complete/assets/30536331bc911f1e9310f2ea44dca373201b83f2b11dac4434f8acf07018e963.webp` (saved at `assets/public/3d-assets/books/complete/assets/30536331bc911f1e9310f2ea44dca373201b83f2b11dac4434f8acf07018e963.webp`)
- `public/3d-assets/books/runtime/fonts/c940764593d0fe5d596be327ca7558855e018039fb78509aa21921fd3644c3e4.woff2` (saved at `assets/public/3d-assets/books/runtime/fonts/c940764593d0fe5d596be327ca7558855e018039fb78509aa21921fd3644c3e4.woff2`)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<WorkingVolumes />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
