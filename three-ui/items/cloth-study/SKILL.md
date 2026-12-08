---
name: threeui-cloth-study
description: Integrate Cloth (ClothStudy) from ThreeUI (Text Animation). A Verlet sheet of letters hangs from six pegs, shearing every glyph with the live weave while pointer wind and direct grabbing deform the cloth.
---

# Integrate `<ClothStudy />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ClothStudy`
- **Category:** Text Animation
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 2e21ae3b77c3`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A Verlet sheet of letters hangs from six pegs, shearing every glyph with the live weave while pointer wind and direct grabbing deform the cloth.

## Current Configured Usage

```tsx
<ClothStudy />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/cloth-study.json](https://threeui.com/source-code/cloth-study.json)
- Local scraped files:
  - [`src/shaders/text-path-studies/TextPathStudies.tsx`](code/src/shaders/text-path-studies/TextPathStudies.tsx)
  - [`src/shaders/text-path-studies/sources/text-on-a-path-ii.html`](code/src/shaders/text-path-studies/sources/text-on-a-path-ii.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ClothStudy />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
