---
name: threeui-topology-field
description: Integrate Topology Field (TopologyField) from ThreeUI (Three.js). The exact rotating topology graph, connections, and point pulse system from the selected source.
---

# Integrate `<TopologyField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `TopologyField`
- **Category:** Three.js
- **Runtime:** Three.js r128
- **Source revision:** `SHA-256 2cf632d75ed5`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact rotating topology graph, connections, and point pulse system from the selected source.

## Current Configured Usage

```tsx
<TopologyField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/topology-field.json](https://threeui.com/source-code/topology-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/nexus-topology.html`](code/src/shaders/neuform-isolated/sources/nexus-topology.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<TopologyField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
