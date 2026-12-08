---
name: threeui-topo-field
description: Integrate Topo Field (TopoField) from ThreeUI (Backgrounds). A raw-WebGL topography field with flowing elevation bands.
---

# Integrate `<TopoField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `TopoField`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL
- **Source revision:** `SHA-256 70dbdaaec639`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A raw-WebGL topography field with flowing elevation bands.

## Current Configured Usage

```tsx
<TopoField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/topo-field.json](https://threeui.com/source-code/topo-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/topo-field.html`](code/src/shaders/neuform-isolated/sources/topo-field.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<TopoField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
