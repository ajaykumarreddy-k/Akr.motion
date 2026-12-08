---
name: threeui-kage-landing-page
description: Integrate Kage (KageLandingPage) from ThreeUI (Landing Pages). The complete authored Kage temple experience, preserved as an interactive full-page document with its original navigation, scroll scenes, and local Three.js world.
---

# Integrate `<KageLandingPage />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `KageLandingPage`
- **Category:** Landing Pages
- **Runtime:** Full HTML + DOM/CSS + Three.js
- **Source revision:** `SHA-256 c8e06b90397a`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The complete authored Kage temple experience, preserved as an interactive full-page document with its original navigation, scroll scenes, and local Three.js world.

## Current Configured Usage

```tsx
<KageLandingPage />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/kage-landing-page.json](https://threeui.com/source-code/kage-landing-page.json)
- Local scraped files:
  - [`src/shaders/landing-pages/LandingPages.tsx`](code/src/shaders/landing-pages/LandingPages.tsx)
  - [`src/shaders/landing-pages/pageTypography.ts`](code/src/shaders/landing-pages/pageTypography.ts)
  - [`src/shaders/landing-pages/pageRecipes.ts`](code/src/shaders/landing-pages/pageRecipes.ts)
  - [`src/shaders/landing-pages/LandingPageFrame.tsx`](code/src/shaders/landing-pages/LandingPageFrame.tsx)
  - [`public/landing-pages/kage.html`](code/public/landing-pages/kage.html)
  - [`public/landing-pages/secret-pathways-assets/fonts.css`](code/public/landing-pages/secret-pathways-assets/fonts.css)
  - [`public/landing-pages/secret-pathways-assets/three.min.js`](code/public/landing-pages/secret-pathways-assets/three.min.js)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `public/landing-pages/secret-pathways-assets/generated/kage-sanmon-preview.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/generated/kage-sanmon-preview.webp`)
- `public/landing-pages/secret-pathways-assets/generated/kage-approach.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/generated/kage-approach.webp`)
- `public/landing-pages/secret-pathways-assets/generated/kage-lantern-court.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/generated/kage-lantern-court.webp`)
- `public/landing-pages/secret-pathways-assets/generated/kage-moonwater.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/generated/kage-moonwater.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/temple-wall.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/temple-wall.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/pine-tree.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/pine-tree.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/tall-grass.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/tall-grass.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/sakura-branch.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/sakura-branch.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/maple-leaves.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/maple-leaves.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/stone-lantern.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/stone-lantern.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/garden-bush.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/garden-bush.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/basalt-stones.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/basalt-stones.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/hill.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/hill.webp`)
- `public/landing-pages/secret-pathways-assets/foreground/png/shrine-ruins.webp` (saved at `assets/public/landing-pages/secret-pathways-assets/foreground/png/shrine-ruins.webp`)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<KageLandingPage />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
