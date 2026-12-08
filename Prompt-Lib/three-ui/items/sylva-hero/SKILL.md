---
name: threeui-sylva-hero
description: Integrate Sylva (SylvaHero) from ThreeUI (Hero). The complete Sylva page with its living-world Three.js scene, local Lexend type, card imagery, and two native liquid-metal controls — plus three derived variants that re-dress the scene and retone the page chrome around it. Sylva Living World is the scene-only Three.js entry.
---

# Integrate `<SylvaHero />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `SylvaHero`
- **Category:** Hero
- **Runtime:** Full HTML + DOM/CSS + local Three.js
- **Source revision:** `SHA-256 05f359ce157a`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The complete Sylva page with its living-world Three.js scene, local Lexend type, card imagery, and two native liquid-metal controls — plus three derived variants that re-dress the scene and retone the page chrome around it. Sylva Living World is the scene-only Three.js entry.

## Current Configured Usage

```tsx
<SylvaHero />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/sylva-hero.json](https://threeui.com/source-code/sylva-hero.json)
- Local scraped files:
  - [`src/shaders/landing-pages/LandingPages.tsx`](code/src/shaders/landing-pages/LandingPages.tsx)
  - [`src/shaders/landing-pages/pageTypography.ts`](code/src/shaders/landing-pages/pageTypography.ts)
  - [`src/shaders/landing-pages/pageRecipes.ts`](code/src/shaders/landing-pages/pageRecipes.ts)
  - [`src/shaders/landing-pages/LandingPageFrame.tsx`](code/src/shaders/landing-pages/LandingPageFrame.tsx)
  - [`public/landing-pages/inner-green-3d.html`](code/public/landing-pages/inner-green-3d.html)
  - [`public/landing-pages/inner-green-assets/three.min.js`](code/public/landing-pages/inner-green-assets/three.min.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `public/landing-pages/inner-green-assets/card-ecostove.jpg` (saved at `assets/public/landing-pages/inner-green-assets/card-ecostove.jpg`)
- `public/landing-pages/inner-green-assets/card-ethos.jpg` (saved at `assets/public/landing-pages/inner-green-assets/card-ethos.jpg`)
- `public/landing-pages/inner-green-assets/lexend-latin.woff2` (saved at `assets/public/landing-pages/inner-green-assets/lexend-latin.woff2`)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<SylvaHero />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
