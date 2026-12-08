---
name: threeui-structure-flow
description: Integrate Structure Flow (StructureFlowCollection) from ThreeUI (Three.js). Thirteen authored Three.js field studies collected as one family, spanning particle domes, horizons, orbital systems, matrices, topology, fluid fields, embers, and vortexes.
---

# Integrate `<StructureFlowCollection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `StructureFlowCollection`
- **Category:** Three.js
- **Runtime:** Three.js r128–r160
- **Source revision:** `SHA-256 40eb5bac81e3`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Thirteen authored Three.js field studies collected as one family, spanning particle domes, horizons, orbital systems, matrices, topology, fluid fields, embers, and vortexes.

## Current Configured Usage

```tsx
<StructureFlowCollection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/structure-flow.json](https://threeui.com/source-code/structure-flow.json)
- Local scraped files:
  - [`src/shaders/structure-flow/StructureFlowCollection.tsx`](code/src/shaders/structure-flow/StructureFlowCollection.tsx)
  - [`src/shaders/structure-flow/StructureFlowBackground.tsx`](code/src/shaders/structure-flow/StructureFlowBackground.tsx)
  - [`src/shaders/structure-flow/structureFlowRenderer.ts`](code/src/shaders/structure-flow/structureFlowRenderer.ts)
  - [`src/shaders/structure-flow/three128.d.ts`](code/src/shaders/structure-flow/three128.d.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<StructureFlowCollection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
