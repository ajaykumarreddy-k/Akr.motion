---
name: threeui-liquid-form
description: Integrate Liquid Form (LiquidFormBackground) from ThreeUI (Backgrounds). A centered silver ray-marched liquid form with authored studio reflections and pointer-responsive camera drift.
---

# Integrate `<LiquidFormBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `LiquidFormBackground`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL
- **Source revision:** `SHA-256 acc0cbacb914`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A centered silver ray-marched liquid form with authored studio reflections and pointer-responsive camera drift.

## Current Configured Usage

```tsx
<LiquidFormBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/liquid-form.json](https://threeui.com/source-code/liquid-form.json)
- Local scraped files:
  - [`src/shaders/liquid-form/LiquidFormBackground.tsx`](code/src/shaders/liquid-form/LiquidFormBackground.tsx)
  - [`src/shaders/liquid-form/liquidFormShaders.ts`](code/src/shaders/liquid-form/liquidFormShaders.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<LiquidFormBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
