---
name: threeui-ashen-books
description: Integrate Ashen Books (AshenBooks) from ThreeUI (3D Assets). Ten illustrated art books with satin covers, custom cloth and paper shaders, and fully authored spines and back covers. Extracted from ashen-press.
---

# Integrate `<AshenBooks />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `AshenBooks`
- **Category:** 3D Assets
- **Runtime:** Three.js + authored book materials
- **Source revision:** `sha256:5fe2554e578acac5d55cb466a9564440e7767e38797981f8e829dfd2de0bc90f`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Ten illustrated art books with satin covers, custom cloth and paper shaders, and fully authored spines and back covers. Extracted from ashen-press.

## Current Configured Usage

```tsx
<AshenBooks />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/ashen-books.json](https://threeui.com/source-code/ashen-books.json)
- Local scraped files:
  - [`src/shaders/ashen-books/AshenBooks.tsx`](code/src/shaders/ashen-books/AshenBooks.tsx)
  - [`src/shaders/book-asset-host/BookAssetHost.tsx`](code/src/shaders/book-asset-host/BookAssetHost.tsx)
  - [`public/3d-assets/books/ashen/assets.js`](code/public/3d-assets/books/ashen/assets.js)
  - [`public/3d-assets/books/ashen/fonts.js`](code/public/3d-assets/books/ashen/fonts.js)
  - [`public/3d-assets/books/ashen/model.js`](code/public/3d-assets/books/ashen/model.js)
  - [`public/3d-assets/books/ashen/preview.html`](code/public/3d-assets/books/ashen/preview.html)
  - [`public/3d-assets/books/runtime/style.css`](code/public/3d-assets/books/runtime/style.css)
  - [`public/3d-assets/books/runtime/resources.js`](code/public/3d-assets/books/runtime/resources.js)
  - [`public/3d-assets/books/runtime/viewer.js`](code/public/3d-assets/books/runtime/viewer.js)
  - [`public/3d-assets/books/runtime/fonts/inter-OFL.txt`](code/public/3d-assets/books/runtime/fonts/inter-OFL.txt)
  - [`public/3d-assets/books/runtime/fonts/ebgaramond-OFL.txt`](code/public/3d-assets/books/runtime/fonts/ebgaramond-OFL.txt)
  - [`public/3d-assets/books/ashen/README.md`](code/public/3d-assets/books/ashen/README.md)
  - [`public/3d-assets/books/runtime/framing.js`](code/public/3d-assets/books/runtime/framing.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `public/3d-assets/books/ashen/assets/0a8598dcca86bab3315c7334be6b8df4b736c8bdc87b07619d96dfeb66cb110e.webp` (saved at `assets/public/3d-assets/books/ashen/assets/0a8598dcca86bab3315c7334be6b8df4b736c8bdc87b07619d96dfeb66cb110e.webp`)
- `public/3d-assets/books/ashen/assets/47b837a2b28f88aa24d30438538e9748b94b204abdc15f1c46d8268ef3769a96.webp` (saved at `assets/public/3d-assets/books/ashen/assets/47b837a2b28f88aa24d30438538e9748b94b204abdc15f1c46d8268ef3769a96.webp`)
- `public/3d-assets/books/ashen/assets/6e7ca2b81419181bc04e65239912f93460a885f1db4702b6b50a9aecb542fa51.webp` (saved at `assets/public/3d-assets/books/ashen/assets/6e7ca2b81419181bc04e65239912f93460a885f1db4702b6b50a9aecb542fa51.webp`)
- `public/3d-assets/books/ashen/assets/7a7731c5736df687b81fa8e44a0a6163c648b38fe3d1851fbacf384340d7a954.webp` (saved at `assets/public/3d-assets/books/ashen/assets/7a7731c5736df687b81fa8e44a0a6163c648b38fe3d1851fbacf384340d7a954.webp`)
- `public/3d-assets/books/ashen/assets/9595f12a99f2021856ffd5b2f358ece9fb7c0fd8c1f525d805f2a31e56293ecf.webp` (saved at `assets/public/3d-assets/books/ashen/assets/9595f12a99f2021856ffd5b2f358ece9fb7c0fd8c1f525d805f2a31e56293ecf.webp`)
- `public/3d-assets/books/ashen/assets/a184e2ef47f01f5b43624ca164e33074280bf3c63cc0e7e9fe40e3cf7206a2ec.webp` (saved at `assets/public/3d-assets/books/ashen/assets/a184e2ef47f01f5b43624ca164e33074280bf3c63cc0e7e9fe40e3cf7206a2ec.webp`)
- `public/3d-assets/books/ashen/assets/b9856cdba111a3947a3ab349e6d9bf1192000a3e5c574ede1eac7e57a54a7960.webp` (saved at `assets/public/3d-assets/books/ashen/assets/b9856cdba111a3947a3ab349e6d9bf1192000a3e5c574ede1eac7e57a54a7960.webp`)
- `public/3d-assets/books/ashen/assets/cea3ddd8878b8f98dd57b179e7643b1114de7cef6507aa426e1e22470e7f6303.webp` (saved at `assets/public/3d-assets/books/ashen/assets/cea3ddd8878b8f98dd57b179e7643b1114de7cef6507aa426e1e22470e7f6303.webp`)
- `public/3d-assets/books/ashen/assets/e7aa7c9dc017cd79747e7b9737431d779e62b9a803cb096898ac05f1befba9f1.webp` (saved at `assets/public/3d-assets/books/ashen/assets/e7aa7c9dc017cd79747e7b9737431d779e62b9a803cb096898ac05f1befba9f1.webp`)
- `public/3d-assets/books/ashen/assets/eb64ecbe1764600c7e2be8a313b1b5df94c5c3cf40364a8c1a4c1396593865ae.webp` (saved at `assets/public/3d-assets/books/ashen/assets/eb64ecbe1764600c7e2be8a313b1b5df94c5c3cf40364a8c1a4c1396593865ae.webp`)
- `public/3d-assets/books/runtime/fonts/c940764593d0fe5d596be327ca7558855e018039fb78509aa21921fd3644c3e4.woff2` (saved at `assets/public/3d-assets/books/runtime/fonts/c940764593d0fe5d596be327ca7558855e018039fb78509aa21921fd3644c3e4.woff2`)
- `public/3d-assets/books/runtime/fonts/68fd4b247dde89984ee835d99953d235e4927be2b1b732ad81173b519869cee8.woff2` (saved at `assets/public/3d-assets/books/runtime/fonts/68fd4b247dde89984ee835d99953d235e4927be2b1b732ad81173b519869cee8.woff2`)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<AshenBooks />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
