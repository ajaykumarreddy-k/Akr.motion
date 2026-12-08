---
name: threeui-performance-gauges
description: Integrate Performance Gauges (PerformanceGauges) from ThreeUI (CSS). Four layered CSS instruments — tachometer, speedometer, turbo boost, and EV power — each isolated to one full-bleed dial with polar tick geometry, scale bands, and a self-testing needle sweep.
---

# Integrate `<PerformanceGauges />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `PerformanceGauges`
- **Category:** CSS
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 2dc25058fc85`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Four layered CSS instruments — tachometer, speedometer, turbo boost, and EV power — each isolated to one full-bleed dial with polar tick geometry, scale bands, and a self-testing needle sweep.

## Current Configured Usage

```tsx
<PerformanceGauges />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/performance-gauges.json](https://threeui.com/source-code/performance-gauges.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/performance-gauges.html`](code/src/shaders/neuform-isolated/sources/performance-gauges.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<PerformanceGauges />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
