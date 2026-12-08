---
name: threeui-gradient-cta
description: Integrate Gradient CTA (GradientCta) from ThreeUI (Buttons). A sunlit amber pill CTA with inset highlights, deep elevation, and a rising hover sheen.
---

# Integrate `<GradientCta />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `GradientCta`
- **Category:** Buttons
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 ccd6aec8c419`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A sunlit amber pill CTA with inset highlights, deep elevation, and a rising hover sheen.

## Current Configured Usage

```tsx
<GradientCta />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/gradient-cta.json](https://threeui.com/source-code/gradient-cta.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/gradient-cta.html`](code/src/shaders/neuform-isolated/sources/gradient-cta.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<GradientCta />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
