---
name: threeui-expanse-field
description: Integrate Expanse Field (ExpanseField) from ThreeUI (Three.js). The exact full-screen Three.js ShaderMaterial expanse isolated without editorial text or navigation.
---

# Integrate `<ExpanseField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ExpanseField`
- **Category:** Three.js
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 ab59bc2faa9d`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact full-screen Three.js ShaderMaterial expanse isolated without editorial text or navigation.

## Current Configured Usage

```tsx
<ExpanseField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/expanse-field.json](https://threeui.com/source-code/expanse-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/digital-expanse.html`](code/src/shaders/neuform-isolated/sources/digital-expanse.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ExpanseField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
