---
name: threeui-interface-lines
description: Integrate Interface Lines (InterfaceLines) from ThreeUI (Backgrounds). A faint interface line-field background for dense system UI stages.
---

# Integrate `<InterfaceLines />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `InterfaceLines`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 93ad384d1422`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A faint interface line-field background for dense system UI stages.

## Current Configured Usage

```tsx
<InterfaceLines />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/interface-lines.json](https://threeui.com/source-code/interface-lines.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/interface-lines.html`](code/src/shaders/neuform-isolated/sources/interface-lines.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<InterfaceLines />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
