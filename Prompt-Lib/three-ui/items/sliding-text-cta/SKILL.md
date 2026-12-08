---
name: threeui-sliding-text-cta
description: Integrate Sliding Text CTA (SlidingTextCta) from ThreeUI (Buttons). A dark pill CTA whose label slides, blurs, and resolves into a crisp duplicate on hover.
---

# Integrate `<SlidingTextCta />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `SlidingTextCta`
- **Category:** Buttons
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 c637d46a7ff2`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A dark pill CTA whose label slides, blurs, and resolves into a crisp duplicate on hover.

## Current Configured Usage

```tsx
<SlidingTextCta />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/sliding-text-cta.json](https://threeui.com/source-code/sliding-text-cta.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/sliding-text-cta.html`](code/src/shaders/neuform-isolated/sources/sliding-text-cta.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<SlidingTextCta />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
