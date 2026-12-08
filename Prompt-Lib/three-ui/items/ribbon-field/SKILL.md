---
name: threeui-ribbon-field
description: Integrate Ribbon Field (RibbonFieldBackground) from ThreeUI (Backgrounds). An exact cyan, indigo, and purple WebGL ribbon field resolved through an animated seven-pixel dot matrix.
---

# Integrate `<RibbonFieldBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `RibbonFieldBackground`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL
- **Source revision:** `SHA-256 1367c970ac4a`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

An exact cyan, indigo, and purple WebGL ribbon field resolved through an animated seven-pixel dot matrix.

## Current Configured Usage

```tsx
<RibbonFieldBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/ribbon-field.json](https://threeui.com/source-code/ribbon-field.json)
- Local scraped files:
  - [`src/shaders/ribbon-field/RibbonFieldBackground.tsx`](code/src/shaders/ribbon-field/RibbonFieldBackground.tsx)
  - [`src/shaders/ribbon-field/ribbonFieldShaders.ts`](code/src/shaders/ribbon-field/ribbonFieldShaders.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<RibbonFieldBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
