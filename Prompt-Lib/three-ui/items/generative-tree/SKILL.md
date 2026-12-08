---
name: threeui-generative-tree
description: Integrate Generative Tree (GenerativeTree) from ThreeUI (Backgrounds). A painterly branching tree grows from warm sienna to golden tips, sways with pointer wind, and sheds soft ambient motes.
---

# Integrate `<GenerativeTree />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `GenerativeTree`
- **Category:** Backgrounds
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 8ea51733bddf`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A painterly branching tree grows from warm sienna to golden tips, sways with pointer wind, and sheds soft ambient motes.

## Current Configured Usage

```tsx
<GenerativeTree />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/generative-tree.json](https://threeui.com/source-code/generative-tree.json)
- Local scraped files:
  - [`src/shaders/elements/GenerativeTree.tsx`](code/src/shaders/elements/GenerativeTree.tsx)
  - [`src/shaders/elements/sources/generative-tree.html`](code/src/shaders/elements/sources/generative-tree.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<GenerativeTree />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
