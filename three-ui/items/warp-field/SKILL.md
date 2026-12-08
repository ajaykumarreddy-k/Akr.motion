---
name: threeui-warp-field
description: Integrate Warp Field (WarpFieldBackground) from ThreeUI (Three.js). Nexus’s focused hero warp: 400 emerald additive streaks and 40 luminous tiles streaming through an authored deep-space fog field.
---

# Integrate `<WarpFieldBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `WarpFieldBackground`
- **Category:** Three.js
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 bd7c486164d8`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Nexus’s focused hero warp: 400 emerald additive streaks and 40 luminous tiles streaming through an authored deep-space fog field.

## Current Configured Usage

```tsx
<WarpFieldBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/warp-field.json](https://threeui.com/source-code/warp-field.json)
- Local scraped files:
  - [`src/shaders/warp-field/WarpFieldBackground.tsx`](code/src/shaders/warp-field/WarpFieldBackground.tsx)
  - [`src/shaders/warp-field/warpFieldRenderer.ts`](code/src/shaders/warp-field/warpFieldRenderer.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<WarpFieldBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
