---
name: threeui-nebula
description: Integrate Nebula (NebulaBackground) from ThreeUI (Three.js). The exact indigo Three.js ShaderMaterial nebula with four-octave FBM, pointer drift, breathing light, and vignette.
---

# Integrate `<NebulaBackground />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `NebulaBackground`
- **Category:** Three.js
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 e4f3bda31a5c`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact indigo Three.js ShaderMaterial nebula with four-octave FBM, pointer drift, breathing light, and vignette.

## Current Configured Usage

```tsx
<NebulaBackground />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/nebula.json](https://threeui.com/source-code/nebula.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/julian-vance-nebula.html`](code/src/shaders/neuform-isolated/sources/julian-vance-nebula.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<NebulaBackground />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
