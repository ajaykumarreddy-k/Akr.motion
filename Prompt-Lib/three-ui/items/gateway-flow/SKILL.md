---
name: threeui-gateway-flow
description: Integrate Gateway Flow (GatewayFlow) from ThreeUI (Backgrounds). A black-stage flow canvas with streaming gateway trajectories.
---

# Integrate `<GatewayFlow />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `GatewayFlow`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 c5a1de43138f`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A black-stage flow canvas with streaming gateway trajectories.

## Current Configured Usage

```tsx
<GatewayFlow />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/gateway-flow.json](https://threeui.com/source-code/gateway-flow.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/gateway-flow.html`](code/src/shaders/neuform-isolated/sources/gateway-flow.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<GatewayFlow />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
