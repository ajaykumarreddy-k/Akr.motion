---
name: threeui-constellation-field
description: Integrate Constellation Field (ConstellationField) from ThreeUI (Backgrounds). A family of particle networks, gateways, interface lines, defense traces, and topographic fields gathered into one configurable collection.
---

# Integrate `<ConstellationField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ConstellationField`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D + Raw WebGL
- **Source revision:** `SHA-256 1920ad4fe34f`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A family of particle networks, gateways, interface lines, defense traces, and topographic fields gathered into one configurable collection.

## Current Configured Usage

```tsx
<ConstellationField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/constellation-field.json](https://threeui.com/source-code/constellation-field.json)
- Local scraped files:
  - [`src/shaders/constellation-field/ConstellationField.tsx`](code/src/shaders/constellation-field/ConstellationField.tsx)
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/constellation-field.html`](code/src/shaders/neuform-isolated/sources/constellation-field.html)
  - [`src/shaders/neuform-isolated/sources/particle-drift.html`](code/src/shaders/neuform-isolated/sources/particle-drift.html)
  - [`src/shaders/neuform-isolated/sources/particle-network.html`](code/src/shaders/neuform-isolated/sources/particle-network.html)
  - [`src/shaders/neuform-isolated/sources/gateway-flow.html`](code/src/shaders/neuform-isolated/sources/gateway-flow.html)
  - [`src/shaders/neuform-isolated/sources/connectivity-graph.html`](code/src/shaders/neuform-isolated/sources/connectivity-graph.html)
  - [`src/shaders/neuform-isolated/sources/interface-lines.html`](code/src/shaders/neuform-isolated/sources/interface-lines.html)
  - [`src/shaders/neuform-isolated/sources/defense-lines.html`](code/src/shaders/neuform-isolated/sources/defense-lines.html)
  - [`src/shaders/neuform-isolated/sources/topo-field.html`](code/src/shaders/neuform-isolated/sources/topo-field.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ConstellationField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
