---
name: threeui-globe-study
description: Integrate Text Path Studies (TextPathStudies) from ThreeUI (Text Animation). Six interactive Canvas 2D typography studies spanning a globe, flowing outlines, morphing glyphs, cloth physics, ripples, and a particle sphere.
---

# Integrate `<TextPathStudies />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `TextPathStudies`
- **Category:** Text Animation
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 2e21ae3b77c3 + e5d01ff0fc47`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Six interactive Canvas 2D typography studies spanning a globe, flowing outlines, morphing glyphs, cloth physics, ripples, and a particle sphere.

## Current Configured Usage

```tsx
<TextPathStudies />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/globe-study.json](https://threeui.com/source-code/globe-study.json)
- Local scraped files:
  - [`src/shaders/text-path-studies/TextPathStudies.tsx`](code/src/shaders/text-path-studies/TextPathStudies.tsx)
  - [`src/shaders/text-path-studies/sources/text-on-a-path-ii.html`](code/src/shaders/text-path-studies/sources/text-on-a-path-ii.html)
  - [`src/shaders/text-path-studies/sources/text-on-a-path.html`](code/src/shaders/text-path-studies/sources/text-on-a-path.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<TextPathStudies />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
