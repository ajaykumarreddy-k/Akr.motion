---
name: threeui-bell-field
description: Integrate Bell Field (BellFieldBackground) from ThreeUI (Backgrounds). A Chladni-inspired bell-mode field with authored nodal metal patterns, automatic strike rings, pointer drift, and rising foundry embers.
---

# Integrate `<BellFieldBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `BellFieldBackground`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL + Canvas 2D
- **Source revision:** `SHA-256 b56d6a6a51f2`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A Chladni-inspired bell-mode field with authored nodal metal patterns, automatic strike rings, pointer drift, and rising foundry embers.

## Current Configured Usage

```tsx
<BellFieldBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/bell-field.json](https://threeui.com/source-code/bell-field.json)
- Local scraped files:
  - [`src/shaders/bell-field/BellFieldBackground.tsx`](code/src/shaders/bell-field/BellFieldBackground.tsx)
  - [`src/shaders/bell-field/bellFieldShaders.ts`](code/src/shaders/bell-field/bellFieldShaders.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<BellFieldBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
