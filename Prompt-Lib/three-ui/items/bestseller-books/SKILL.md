---
name: threeui-bestseller-books
description: Integrate Bestseller Books (BestsellerBooks) from ThreeUI (3D Assets). Three dimensional field manuals with animated artwork, layered paper edges, and a gently opening cover. Extracted from bestsellers-book-showcase.
---

# Integrate `<BestsellerBooks />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `BestsellerBooks`
- **Category:** 3D Assets
- **Runtime:** CSS 3D + cover video
- **Source revision:** `sha256:7c1ed1ca4a4c58f1c33956c84edd8f7ba450ea0312df718701e634a207568138`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Three dimensional field manuals with animated artwork, layered paper edges, and a gently opening cover. Extracted from bestsellers-book-showcase.

## Current Configured Usage

```tsx
<BestsellerBooks />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/bestseller-books.json](https://threeui.com/source-code/bestseller-books.json)
- Local scraped files:
  - [`src/shaders/bestseller-books/BestsellerBooks.tsx`](code/src/shaders/bestseller-books/BestsellerBooks.tsx)
  - [`src/shaders/book-asset-host/BookAssetHost.tsx`](code/src/shaders/book-asset-host/BookAssetHost.tsx)
  - [`public/3d-assets/books/bestsellers/assets.js`](code/public/3d-assets/books/bestsellers/assets.js)
  - [`public/3d-assets/books/bestsellers/book.css`](code/public/3d-assets/books/bestsellers/book.css)
  - [`public/3d-assets/books/bestsellers/editions.js`](code/public/3d-assets/books/bestsellers/editions.js)
  - [`public/3d-assets/books/bestsellers/preview.html`](code/public/3d-assets/books/bestsellers/preview.html)
  - [`public/3d-assets/books/bestsellers/viewer.js`](code/public/3d-assets/books/bestsellers/viewer.js)
  - [`public/3d-assets/books/runtime/style.css`](code/public/3d-assets/books/runtime/style.css)
  - [`public/3d-assets/books/runtime/resources.js`](code/public/3d-assets/books/runtime/resources.js)
  - [`public/3d-assets/books/bestsellers/README.md`](code/public/3d-assets/books/bestsellers/README.md)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `public/3d-assets/books/bestsellers/assets/5f73c2c9094bbeef04fdc241909a4672235142882112ec15c6d130f89bf5fd16.jpg` (saved at `assets/public/3d-assets/books/bestsellers/assets/5f73c2c9094bbeef04fdc241909a4672235142882112ec15c6d130f89bf5fd16.jpg`)
- `public/3d-assets/books/bestsellers/assets/6b3318cc6a7da610e3a55369131b20a2419cda826d558da09da284f09582956d.mp4` (saved at `assets/public/3d-assets/books/bestsellers/assets/6b3318cc6a7da610e3a55369131b20a2419cda826d558da09da284f09582956d.mp4`)
- `public/3d-assets/books/bestsellers/assets/76a7b0b20e4992f91bb5febf2fa8edd2d33fd4b7bb0cda5f8ae0fffdff9d5a7e.mp4` (saved at `assets/public/3d-assets/books/bestsellers/assets/76a7b0b20e4992f91bb5febf2fa8edd2d33fd4b7bb0cda5f8ae0fffdff9d5a7e.mp4`)
- `public/3d-assets/books/bestsellers/assets/99df6a45ad1f9dd7e47b65c064df0ae58c7c22069fadd9aa896754c3bad27123.jpg` (saved at `assets/public/3d-assets/books/bestsellers/assets/99df6a45ad1f9dd7e47b65c064df0ae58c7c22069fadd9aa896754c3bad27123.jpg`)
- `public/3d-assets/books/bestsellers/assets/aabcdc51e4d9f6c4cbf6656bbd3447d6b50814507395f9e5bd0efecd7c1b22b3.mp4` (saved at `assets/public/3d-assets/books/bestsellers/assets/aabcdc51e4d9f6c4cbf6656bbd3447d6b50814507395f9e5bd0efecd7c1b22b3.mp4`)
- `public/3d-assets/books/bestsellers/assets/eafc13621b9605d30356b7d4396072b2593a46e0c47c96d17ba60ca03d98f925.jpg` (saved at `assets/public/3d-assets/books/bestsellers/assets/eafc13621b9605d30356b7d4396072b2593a46e0c47c96d17ba60ca03d98f925.jpg`)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<BestsellerBooks />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
