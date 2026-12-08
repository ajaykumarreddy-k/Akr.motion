---
name: threeui-neon-sign
description: Integrate Neon Typography (NeonTypography) from ThreeUI (Text Animation). Hand-shaped neon lettering animated with a slow typographic breath and recurring electrical flicker — tubing geometry, electrodes, and bloom on a neutral field.
---

# Integrate `<NeonTypography />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `NeonTypography`
- **Category:** Text Animation
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 1545c354af8d`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Hand-shaped neon lettering animated with a slow typographic breath and recurring electrical flicker — tubing geometry, electrodes, and bloom on a neutral field.

## Current Configured Usage

```tsx
<NeonTypography />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/neon-sign.json](https://threeui.com/source-code/neon-sign.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/glassblown-neon.html`](code/src/shaders/neuform-isolated/sources/glassblown-neon.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<NeonTypography />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
