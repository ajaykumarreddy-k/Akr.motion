---
name: threeui-flow-field
description: Integrate Flow Field (FlowField) from ThreeUI (Backgrounds). A warm Canvas 2D flow field with 2,500 simplex-driven amber, gold, and coral particle trails plus pointer repulsion.
---

# Integrate `<FlowField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `FlowField`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 78eaf8ce3431`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A warm Canvas 2D flow field with 2,500 simplex-driven amber, gold, and coral particle trails plus pointer repulsion.

## Current Configured Usage

```tsx
<FlowField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/flow-field.json](https://threeui.com/source-code/flow-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/flow-field.html`](code/src/shaders/neuform-isolated/sources/flow-field.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<FlowField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
