---
name: threeui-condensation
description: Integrate Condensation (CondensationBackground) from ThreeUI (Backgrounds). A transparent field of growing condensation bubbles that merge, fall, and resolve into soft water splash rings.
---

# Integrate `<CondensationBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `CondensationBackground`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 9c831fa0203c`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A transparent field of growing condensation bubbles that merge, fall, and resolve into soft water splash rings.

## Current Configured Usage

```tsx
<CondensationBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/condensation.json](https://threeui.com/source-code/condensation.json)
- Local scraped files:
  - [`src/shaders/condensation/CondensationBackground.tsx`](code/src/shaders/condensation/CondensationBackground.tsx)
  - [`src/shaders/condensation/condensationRenderer.ts`](code/src/shaders/condensation/condensationRenderer.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<CondensationBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
