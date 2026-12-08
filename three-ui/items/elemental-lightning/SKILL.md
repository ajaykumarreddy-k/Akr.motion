---
name: threeui-elemental-lightning
description: Integrate Lightning Element (ElementsBackground) from ThreeUI (Backgrounds). Violet fBm arcs crawl around the Anthropic contour while pointer proximity pulls the storm closer.
---

# Integrate `<ElementsBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ElementsBackground`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL2
- **Source revision:** `SHA-256 7a6871fe99fa`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Violet fBm arcs crawl around the Anthropic contour while pointer proximity pulls the storm closer.

## Current Configured Usage

```tsx
<ElementsBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/elemental-lightning.json](https://threeui.com/source-code/elemental-lightning.json)
- Local scraped files:
  - [`src/shaders/elements/ElementsBackground.tsx`](code/src/shaders/elements/ElementsBackground.tsx)
  - [`src/shaders/elements/sources/elemental-marks.html`](code/src/shaders/elements/sources/elemental-marks.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ElementsBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
