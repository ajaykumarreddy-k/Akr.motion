---
name: threeui-animated-top-dock
description: Integrate Animated Top Dock (AnimatedTopDock) from ThreeUI (CSS). Sable’s proximity-spring menu in four fits: the authored centred dock, a modern command bar, a fitted pixel-terminal strip, and a vertical refracting Three.js glass rail.
---

# Integrate `<AnimatedTopDock />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `AnimatedTopDock`
- **Category:** CSS
- **Runtime:** DOM + CSS + WebGL + Three.js r128
- **Source revision:** `5a736cd3c1f6f19802f61ebb10e1701b9f7aa26e`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Sable’s proximity-spring menu in four fits: the authored centred dock, a modern command bar, a fitted pixel-terminal strip, and a vertical refracting Three.js glass rail.

## Current Configured Usage

```tsx
<AnimatedTopDock />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/animated-top-dock.json](https://threeui.com/source-code/animated-top-dock.json)
- Local scraped files:
  - [`src/shaders/animated-top-dock/AnimatedTopDock.tsx`](code/src/shaders/animated-top-dock/AnimatedTopDock.tsx)
  - [`src/shaders/animated-top-dock/topDockController.ts`](code/src/shaders/animated-top-dock/topDockController.ts)
  - [`src/shaders/animated-top-dock/retroPixelField.ts`](code/src/shaders/animated-top-dock/retroPixelField.ts)
  - [`src/shaders/animated-top-dock/glassParticleField.ts`](code/src/shaders/animated-top-dock/glassParticleField.ts)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `src/shaders/fonts/fragment-mono.woff2` (fetch from https://threeui.com/src/shaders/fonts/fragment-mono.woff2)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<AnimatedTopDock />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
