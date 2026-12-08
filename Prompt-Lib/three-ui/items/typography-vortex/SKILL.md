---
name: threeui-typography-vortex
description: Integrate Typography Vortex (TypographyVortexCanvas) from ThreeUI (Text Animation). Sable’s complete rotating typography vortex with crisp prerendered rings, drifting glyphs, pointer dissolution, particle dust, and click suction — with dark and light surfaces.
---

# Integrate `<TypographyVortexCanvas />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `TypographyVortexCanvas`
- **Category:** Text Animation
- **Runtime:** Canvas 2D
- **Source revision:** `5a736cd3c1f6f19802f61ebb10e1701b9f7aa26e`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Sable’s complete rotating typography vortex with crisp prerendered rings, drifting glyphs, pointer dissolution, particle dust, and click suction — with dark and light surfaces.

## Current Configured Usage

```tsx
<TypographyVortexCanvas />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/typography-vortex.json](https://threeui.com/source-code/typography-vortex.json)
- Local scraped files:
  - [`src/shaders/typography-vortex/TypographyVortexCanvas.tsx`](code/src/shaders/typography-vortex/TypographyVortexCanvas.tsx)
  - [`src/shaders/typography-vortex/typographyVortexRenderer.ts`](code/src/shaders/typography-vortex/typographyVortexRenderer.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `src/shaders/fonts/fragment-mono.woff2` (fetch from https://threeui.com/src/shaders/fonts/fragment-mono.woff2)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<TypographyVortexCanvas />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
