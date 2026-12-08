---
name: threeui-spinning-border-button
description: Integrate Spinning Border Button (SpinningBorderButton) from ThreeUI (Buttons). A compact graphite CTA that replaces its static edge with a rotating white border beam on hover.
---

# Integrate `<SpinningBorderButton />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `SpinningBorderButton`
- **Category:** Buttons
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 560e2dea081c`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A compact graphite CTA that replaces its static edge with a rotating white border beam on hover.

## Current Configured Usage

```tsx
<SpinningBorderButton />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/spinning-border-button.json](https://threeui.com/source-code/spinning-border-button.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/spinning-border-button.html`](code/src/shaders/neuform-isolated/sources/spinning-border-button.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<SpinningBorderButton />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
