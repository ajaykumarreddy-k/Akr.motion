---
name: threeui-crt
description: Integrate CRT (CrtBackground) from ThreeUI (Backgrounds). One sharpened curved-glass CRT tube driving four screens: the Matrix-era boot terminal, a monochrome film leader, a noise-torn blue signal fault, and an 8-bit console title.
---

# Integrate `<CrtBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `CrtBackground`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL + Canvas 2D
- **Source revision:** `SHA-256 860a1eb1d4c9`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

One sharpened curved-glass CRT tube driving four screens: the Matrix-era boot terminal, a monochrome film leader, a noise-torn blue signal fault, and an 8-bit console title.

## Current Configured Usage

```tsx
<CrtBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/crt.json](https://threeui.com/source-code/crt.json)
- Local scraped files:
  - [`src/shaders/crt/CrtBackground.tsx`](code/src/shaders/crt/CrtBackground.tsx)
  - [`src/shaders/crt/crtRenderer.ts`](code/src/shaders/crt/crtRenderer.ts)
  - [`src/shaders/crt/crtShaders.ts`](code/src/shaders/crt/crtShaders.ts)
  - [`src/shaders/crt/crtScreens.ts`](code/src/shaders/crt/crtScreens.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<CrtBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
