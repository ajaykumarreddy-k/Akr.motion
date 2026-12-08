---
name: threeui-portal-field
description: Integrate Portal Field (PortalFieldCollection) from ThreeUI (Backgrounds). Five ambient field backgrounds collected across Three.js, raw WebGL, and Canvas 2D renderers.
---

# Integrate `<PortalFieldCollection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `PortalFieldCollection`
- **Category:** Backgrounds
- **Runtime:** Three.js r134 + Raw WebGL + Canvas 2D
- **Source revision:** `SHA-256 f90e34f83d51`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Five ambient field backgrounds collected across Three.js, raw WebGL, and Canvas 2D renderers.

## Current Configured Usage

```tsx
<PortalFieldCollection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/portal-field.json](https://threeui.com/source-code/portal-field.json)
- Local scraped files:
  - [`src/shaders/portal-field/PortalFieldCollection.tsx`](code/src/shaders/portal-field/PortalFieldCollection.tsx)
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/portal-field.html`](code/src/shaders/neuform-isolated/sources/portal-field.html)
  - [`src/shaders/neuform-isolated/sources/flow-field.html`](code/src/shaders/neuform-isolated/sources/flow-field.html)
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/strata-cloud.html`](code/src/shaders/neuform-isolated/sources/strata-cloud.html)
  - [`src/shaders/bell-field/BellFieldBackground.tsx`](code/src/shaders/bell-field/BellFieldBackground.tsx)
  - [`src/shaders/bell-field/bellFieldShaders.ts`](code/src/shaders/bell-field/bellFieldShaders.ts)
  - [`src/shaders/stream-convergence/StreamConvergenceBackground.tsx`](code/src/shaders/stream-convergence/StreamConvergenceBackground.tsx)
  - [`src/shaders/stream-convergence/streamConvergenceShaders.ts`](code/src/shaders/stream-convergence/streamConvergenceShaders.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<PortalFieldCollection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
