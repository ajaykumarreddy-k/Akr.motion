---
name: threeui-wireframe-forms
description: Integrate Wireframe Forms (WireframeForms) from ThreeUI (UI Elements). A family of rotating wireframe forms, with the cube, crossed cylinders, and nested sphere isolated as individual variants.
---

# Integrate `<WireframeForms />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `WireframeForms`
- **Category:** UI Elements
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 828c6a635b54`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A family of rotating wireframe forms, with the cube, crossed cylinders, and nested sphere isolated as individual variants.

## Current Configured Usage

```tsx
<WireframeForms />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/wireframe-forms.json](https://threeui.com/source-code/wireframe-forms.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/wireframe-forms.html`](code/src/shaders/neuform-isolated/sources/wireframe-forms.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<WireframeForms />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
