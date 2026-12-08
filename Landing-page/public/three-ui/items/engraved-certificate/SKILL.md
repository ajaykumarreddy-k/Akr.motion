---
name: threeui-engraved-certificate
description: Integrate Engraved Certificate (EngravedCertificate) from ThreeUI (UI Elements). A responsive engraved certificate: plate field, dual guilloche rosettes, and a drifting harmonic pass that auto-cycles through four cam states.
---

# Integrate `<EngravedCertificate />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `EngravedCertificate`
- **Category:** UI Elements
- **Runtime:** Canvas 2D + DOM/CSS
- **Source revision:** `SHA-256 dc48266f23df`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A responsive engraved certificate: plate field, dual guilloche rosettes, and a drifting harmonic pass that auto-cycles through four cam states.

## Current Configured Usage

```tsx
<EngravedCertificate />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/engraved-certificate.json](https://threeui.com/source-code/engraved-certificate.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/kinetic-lathe-certificate.html`](code/src/shaders/neuform-isolated/sources/kinetic-lathe-certificate.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<EngravedCertificate />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
