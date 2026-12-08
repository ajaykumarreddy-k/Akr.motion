---
name: threeui-elements
description: Integrate Elements (ElementsCollection) from ThreeUI (Backgrounds). Water, lightning, fire, condensation, and a painterly generative tree collected as one elemental family across WebGL2 and Canvas 2D.
---

# Integrate `<ElementsCollection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ElementsCollection`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL2 + Canvas 2D
- **Source revision:** `SHA-256 7a6871fe99fa`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Water, lightning, fire, condensation, and a painterly generative tree collected as one elemental family across WebGL2 and Canvas 2D.

## Current Configured Usage

```tsx
<ElementsCollection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/elements.json](https://threeui.com/source-code/elements.json)
- Local scraped files:
  - [`src/shaders/elements/ElementsCollection.tsx`](code/src/shaders/elements/ElementsCollection.tsx)
  - [`src/shaders/elements/ElementsBackground.tsx`](code/src/shaders/elements/ElementsBackground.tsx)
  - [`src/shaders/elements/sources/elemental-marks.html`](code/src/shaders/elements/sources/elemental-marks.html)
  - [`src/shaders/elements/GenerativeTree.tsx`](code/src/shaders/elements/GenerativeTree.tsx)
  - [`src/shaders/elements/sources/generative-tree.html`](code/src/shaders/elements/sources/generative-tree.html)
  - [`src/shaders/condensation/CondensationBackground.tsx`](code/src/shaders/condensation/CondensationBackground.tsx)
  - [`src/shaders/condensation/condensationRenderer.ts`](code/src/shaders/condensation/condensationRenderer.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ElementsCollection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
