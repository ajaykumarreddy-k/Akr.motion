---
name: threeui-fluid-field
description: Integrate Fluid Field (FluidFieldBackground) from ThreeUI (Three.js). A blue-violet fluid ShaderMaterial, isolated from the surrounding editor interface.
---

# Integrate `<FluidFieldBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `FluidFieldBackground`
- **Category:** Three.js
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 ee863f4e0155`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A blue-violet fluid ShaderMaterial, isolated from the surrounding editor interface.

## Current Configured Usage

```tsx
<FluidFieldBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/fluid-field.json](https://threeui.com/source-code/fluid-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/aura-ui-fluid.html`](code/src/shaders/neuform-isolated/sources/aura-ui-fluid.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<FluidFieldBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
