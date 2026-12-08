---
name: threeui-3d-paper
description: Integrate 3D Paper (ThreeDPaper) from ThreeUI (Three.js). Four translucent 3D paper certificates that bend like suspended glass, spanning the original Nocturne edition, Site of the Year, Japanese recognition, and a formal certificate design.
---

# Integrate `<ThreeDPaper />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ThreeDPaper`
- **Category:** Three.js
- **Runtime:** Bundled Three.js r149 + custom GLSL + CanvasTexture
- **Source revision:** `SHA-256 8ec1b71c0dbc`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Four translucent 3D paper certificates that bend like suspended glass, spanning the original Nocturne edition, Site of the Year, Japanese recognition, and a formal certificate design.

## Current Configured Usage

```tsx
<ThreeDPaper />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/3d-paper.json](https://threeui.com/source-code/3d-paper.json)
- Local scraped files:
  - [`src/shaders/3d-paper/sources/3d-paper.html`](code/src/shaders/3d-paper/sources/3d-paper.html)
  - [`src/shaders/3d-paper/sources/3d-paper-site-of-the-year.html`](code/src/shaders/3d-paper/sources/3d-paper-site-of-the-year.html)
  - [`src/shaders/3d-paper/sources/3d-paper-japanese.html`](code/src/shaders/3d-paper/sources/3d-paper-japanese.html)
  - [`src/shaders/3d-paper/sources/3d-paper-certificate.html`](code/src/shaders/3d-paper/sources/3d-paper-certificate.html)
  - [`src/shaders/3d-paper/ThreeDPaper.tsx`](code/src/shaders/3d-paper/ThreeDPaper.tsx)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ThreeDPaper />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
