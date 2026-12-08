---
name: threeui-gradient-beam-cta
description: Integrate Gradient Beam CTA (GradientBeamCta) from ThreeUI (Buttons). A dark builder CTA with a rotating orange edge beam, drifting dot texture, and responsive glow.
---

# Integrate `<GradientBeamCta />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `GradientBeamCta`
- **Category:** Buttons
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 b546bd6201b9`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A dark builder CTA with a rotating orange edge beam, drifting dot texture, and responsive glow.

## Current Configured Usage

```tsx
<GradientBeamCta />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/gradient-beam-cta.json](https://threeui.com/source-code/gradient-beam-cta.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/gradient-beam-cta.html`](code/src/shaders/neuform-isolated/sources/gradient-beam-cta.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<GradientBeamCta />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
