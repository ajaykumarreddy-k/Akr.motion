---
name: threeui-kibori-assets
description: Integrate Kibori (KiboriAssets) from ThreeUI (3D Assets). 10 independent objects extracted from Kibori, with authored geometry and materials and a reusable Three.js factory.
---

# Integrate `<KiboriAssets />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `KiboriAssets`
- **Category:** 3D Assets
- **Runtime:** Three.js 0.169.0 + standalone object factories
- **Source revision:** `sha256:81d3014c0d164775817d6f77b0641199f3ccc5d7d10f861e1d9192a7a0c7cf8e`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

10 independent objects extracted from Kibori, with authored geometry and materials and a reusable Three.js factory.

## Current Configured Usage

```tsx
<KiboriAssets />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/kibori-assets.json](https://threeui.com/source-code/kibori-assets.json)
- Local scraped files:
  - [`public/3d-assets/seven/kibori/README.md`](code/public/3d-assets/seven/kibori/README.md)
  - [`public/3d-assets/seven/kibori/asanoha/model.js`](code/public/3d-assets/seven/kibori/asanoha/model.js)
  - [`public/3d-assets/seven/kibori/asanoha/preview.html`](code/public/3d-assets/seven/kibori/asanoha/preview.html)
  - [`public/3d-assets/seven/kibori/dogu-maki/model.js`](code/public/3d-assets/seven/kibori/dogu-maki/model.js)
  - [`public/3d-assets/seven/kibori/dogu-maki/preview.html`](code/public/3d-assets/seven/kibori/dogu-maki/preview.html)
  - [`public/3d-assets/seven/kibori/hake/model.js`](code/public/3d-assets/seven/kibori/hake/model.js)
  - [`public/3d-assets/seven/kibori/hake/preview.html`](code/public/3d-assets/seven/kibori/hake/preview.html)
  - [`public/3d-assets/seven/kibori/kanna/model.js`](code/public/3d-assets/seven/kibori/kanna/model.js)
  - [`public/3d-assets/seven/kibori/kanna/preview.html`](code/public/3d-assets/seven/kibori/kanna/preview.html)
  - [`public/3d-assets/seven/kibori/oire-nomi/model.js`](code/public/3d-assets/seven/kibori/oire-nomi/model.js)
  - [`public/3d-assets/seven/kibori/oire-nomi/preview.html`](code/public/3d-assets/seven/kibori/oire-nomi/preview.html)
  - [`public/3d-assets/seven/kibori/seigaiha/model.js`](code/public/3d-assets/seven/kibori/seigaiha/model.js)
  - [`public/3d-assets/seven/kibori/seigaiha/preview.html`](code/public/3d-assets/seven/kibori/seigaiha/preview.html)
  - [`public/3d-assets/seven/kibori/tansu/model.js`](code/public/3d-assets/seven/kibori/tansu/model.js)
  - [`public/3d-assets/seven/kibori/tansu/preview.html`](code/public/3d-assets/seven/kibori/tansu/preview.html)
  - [`public/3d-assets/seven/kibori/through-tenon/model.js`](code/public/3d-assets/seven/kibori/through-tenon/model.js)
  - [`public/3d-assets/seven/kibori/through-tenon/preview.html`](code/public/3d-assets/seven/kibori/through-tenon/preview.html)
  - [`public/3d-assets/seven/kibori/urushi/model.js`](code/public/3d-assets/seven/kibori/urushi/model.js)
  - [`public/3d-assets/seven/kibori/urushi/preview.html`](code/public/3d-assets/seven/kibori/urushi/preview.html)
  - [`public/3d-assets/seven/kibori/yakisugi/model.js`](code/public/3d-assets/seven/kibori/yakisugi/model.js)
  - [`public/3d-assets/seven/kibori/yakisugi/preview.html`](code/public/3d-assets/seven/kibori/yakisugi/preview.html)
  - [`public/3d-assets/seven/runtime/style.css`](code/public/3d-assets/seven/runtime/style.css)
  - [`public/3d-assets/seven/runtime/viewer.js`](code/public/3d-assets/seven/runtime/viewer.js)
  - [`src/shaders/kibori-assets/KiboriAssets.tsx`](code/src/shaders/kibori-assets/KiboriAssets.tsx)
  - [`src/shaders/seven-asset-frame/SevenAssetFrame.tsx`](code/src/shaders/seven-asset-frame/SevenAssetFrame.tsx)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<KiboriAssets />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
