---
name: threeui-ball-study
description: Integrate Ball (BallStudy) from ThreeUI (Text Animation). A full-frame sphere of 1,900 depth-sorted glyphs with hover acceleration and click-hit letters that break loose, fall, and regrow on synchronized light and dark surfaces.
---

# Integrate `<BallStudy />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `BallStudy`
- **Category:** Text Animation
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 e5d01ff0fc47`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A full-frame sphere of 1,900 depth-sorted glyphs with hover acceleration and click-hit letters that break loose, fall, and regrow on synchronized light and dark surfaces.

## Current Configured Usage

```tsx
<BallStudy />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/ball-study.json](https://threeui.com/source-code/ball-study.json)
- Local scraped files:
  - [`src/shaders/text-path-studies/TextPathStudies.tsx`](code/src/shaders/text-path-studies/TextPathStudies.tsx)
  - [`src/shaders/text-path-studies/sources/text-on-a-path.html`](code/src/shaders/text-path-studies/sources/text-on-a-path.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<BallStudy />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
