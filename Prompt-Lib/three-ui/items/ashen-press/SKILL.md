---
name: threeui-ashen-press
description: Integrate Ashen Press (AshenPress) from ThreeUI (Three.js). A tactile 3D art-book shelf with ten clothbound volumes, embedded illustrated plates, reflective oak furniture, a torn-paper detail reveal, and direct hover, select, flip, and drag interactions.
---

# Integrate `<AshenPress />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `AshenPress`
- **Category:** Three.js
- **Runtime:** Three.js r181 + custom GLSL + CanvasTexture
- **Source revision:** `SHA-256 5fe2554e578a`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A tactile 3D art-book shelf with ten clothbound volumes, embedded illustrated plates, reflective oak furniture, a torn-paper detail reveal, and direct hover, select, flip, and drag interactions.

## Current Configured Usage

```tsx
<AshenPress />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/ashen-press.json](https://threeui.com/source-code/ashen-press.json)
- Local scraped files:
  - [`src/shaders/ashen-press/sources/ashen-press.html`](code/src/shaders/ashen-press/sources/ashen-press.html)
  - [`src/shaders/ashen-press/AshenPress.tsx`](code/src/shaders/ashen-press/AshenPress.tsx)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<AshenPress />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
