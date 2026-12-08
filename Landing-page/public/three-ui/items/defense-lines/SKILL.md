---
name: threeui-defense-lines
description: Integrate Defense Lines (DefenseLines) from ThreeUI (Backgrounds). A crimson defense-line canvas field behind a high-contrast hero stage.
---

# Integrate `<DefenseLines />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `DefenseLines`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 4418b6ba7f1a`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A crimson defense-line canvas field behind a high-contrast hero stage.

## Current Configured Usage

```tsx
<DefenseLines />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/defense-lines.json](https://threeui.com/source-code/defense-lines.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/defense-lines.html`](code/src/shaders/neuform-isolated/sources/defense-lines.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<DefenseLines />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
