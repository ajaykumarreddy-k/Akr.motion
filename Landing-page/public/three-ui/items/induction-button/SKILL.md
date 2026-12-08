---
name: threeui-induction-button
description: Integrate Induction Button (InductionButton) from ThreeUI (Buttons). The exact kinetic induction background and raw-WebGL button isolated as one interactive effect.
---

# Integrate `<InductionButton />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `InductionButton`
- **Category:** Buttons
- **Runtime:** Raw WebGL + Canvas 2D
- **Source revision:** `SHA-256 26b21d497280`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact kinetic induction background and raw-WebGL button isolated as one interactive effect.

## Current Configured Usage

```tsx
<InductionButton />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/induction-button.json](https://threeui.com/source-code/induction-button.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/valence-core.html`](code/src/shaders/neuform-isolated/sources/valence-core.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<InductionButton />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
