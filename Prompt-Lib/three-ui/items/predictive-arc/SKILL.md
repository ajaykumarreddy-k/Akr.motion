---
name: threeui-predictive-arc
description: Integrate Predictive Arc (PredictiveArcCanvas) from ThreeUI (Backgrounds). Eight animated arc, signal, ribbon, void, and halftone scenes collected in one Canvas 2D, raw-WebGL, and Three.js family.
---

# Integrate `<PredictiveArcCanvas />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `PredictiveArcCanvas`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D + Raw WebGL + Three.js r128
- **Source revision:** `SHA-256 fa86582fc870`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Eight animated arc, signal, ribbon, void, and halftone scenes collected in one Canvas 2D, raw-WebGL, and Three.js family.

## Current Configured Usage

```tsx
<PredictiveArcCanvas />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/predictive-arc.json](https://threeui.com/source-code/predictive-arc.json)
- Local scraped files:
  - [`src/shaders/predictive-arc/PredictiveArcCollection.tsx`](code/src/shaders/predictive-arc/PredictiveArcCollection.tsx)
  - [`src/shaders/predictive-arc/PredictiveArcCanvas.tsx`](code/src/shaders/predictive-arc/PredictiveArcCanvas.tsx)
  - [`src/shaders/predictive-arc/predictiveArcRenderer.ts`](code/src/shaders/predictive-arc/predictiveArcRenderer.ts)
  - [`src/shaders/data-pixel-arc/DataPixelArcCanvas.tsx`](code/src/shaders/data-pixel-arc/DataPixelArcCanvas.tsx)
  - [`src/shaders/data-pixel-arc/dataPixelArcRenderer.ts`](code/src/shaders/data-pixel-arc/dataPixelArcRenderer.ts)
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/amber-halftone.html`](code/src/shaders/neuform-isolated/sources/amber-halftone.html)
  - [`src/shaders/neuform-isolated/sources/signal-particles.html`](code/src/shaders/neuform-isolated/sources/signal-particles.html)
  - [`src/shaders/neuform-isolated/sources/override-grid.html`](code/src/shaders/neuform-isolated/sources/override-grid.html)
  - [`src/shaders/ribbon-field/RibbonFieldBackground.tsx`](code/src/shaders/ribbon-field/RibbonFieldBackground.tsx)
  - [`src/shaders/ribbon-field/ribbonFieldShaders.ts`](code/src/shaders/ribbon-field/ribbonFieldShaders.ts)
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/void-protocol.html`](code/src/shaders/neuform-isolated/sources/void-protocol.html)
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/nexus-unified-flow.html`](code/src/shaders/neuform-isolated/sources/nexus-unified-flow.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<PredictiveArcCanvas />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
