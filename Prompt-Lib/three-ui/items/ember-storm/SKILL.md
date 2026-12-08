---
name: threeui-ember-storm
description: Integrate Ember Storm (EmberStorm) from ThreeUI (Three.js). The exact 12,000-particle Three.js ember vortex with additive heat grading, flicker, and visibility-aware lifecycle.
---

# Integrate `<EmberStorm />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `EmberStorm`
- **Category:** Three.js
- **Runtime:** Three.js r160
- **Source revision:** `SHA-256 e3badd0308b5`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact 12,000-particle Three.js ember vortex with additive heat grading, flicker, and visibility-aware lifecycle.

## Current Configured Usage

```tsx
<EmberStorm />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/ember-storm.json](https://threeui.com/source-code/ember-storm.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/aeonix-ember-storm.html`](code/src/shaders/neuform-isolated/sources/aeonix-ember-storm.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<EmberStorm />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
