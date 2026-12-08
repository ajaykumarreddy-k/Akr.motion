---
name: threeui-landscape
description: Integrate Landscape (LandscapeScene) from ThreeUI (Three.js). A tower-free procedural terrain whose light, sky, fog, stars, rain, lightning, snow, grass, and stones move through seven authored environment states.
---

# Integrate `<LandscapeScene />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `LandscapeScene`
- **Category:** Three.js
- **Runtime:** Three.js r149
- **Source revision:** `e8aab488464bcd44471c390cf309597c6f3adb05`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A tower-free procedural terrain whose light, sky, fog, stars, rain, lightning, snow, grass, and stones move through seven authored environment states.

## Current Configured Usage

```tsx
<LandscapeScene />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/landscape.json](https://threeui.com/source-code/landscape.json)
- Local scraped files:
  - [`src/shaders/landscape/LandscapeScene.tsx`](code/src/shaders/landscape/LandscapeScene.tsx)
  - [`src/shaders/japanese-tower/Towers.html`](code/src/shaders/japanese-tower/Towers.html)
  - [`scripts/generate-landscape.mjs`](code/scripts/generate-landscape.mjs)
  - [`public/landscape.html`](code/public/landscape.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<LandscapeScene />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
