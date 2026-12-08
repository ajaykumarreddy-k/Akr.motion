---
name: threeui-data-field
description: Integrate Data Field (DataField) from ThreeUI (Three.js). The exact global-data Three.js visual isolated from its dashboard frame and text content.
---

# Integrate `<DataField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `DataField`
- **Category:** Three.js
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 c03bd8acda07`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact global-data Three.js visual isolated from its dashboard frame and text content.

## Current Configured Usage

```tsx
<DataField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/data-field.json](https://threeui.com/source-code/data-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/vertex-9.html`](code/src/shaders/neuform-isolated/sources/vertex-9.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<DataField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
