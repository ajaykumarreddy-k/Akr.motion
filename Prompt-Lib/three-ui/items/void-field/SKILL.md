---
name: threeui-void-field
description: Integrate Void Field (VoidField) from ThreeUI (Backgrounds). The exact transparent raw-WebGL void field, detached from the article and typography around it.
---

# Integrate `<VoidField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `VoidField`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL
- **Source revision:** `SHA-256 5238d91eda85`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact transparent raw-WebGL void field, detached from the article and typography around it.

## Current Configured Usage

```tsx
<VoidField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/void-field.json](https://threeui.com/source-code/void-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/void-protocol.html`](code/src/shaders/neuform-isolated/sources/void-protocol.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<VoidField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
