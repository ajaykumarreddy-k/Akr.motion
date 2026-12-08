---
name: threeui-character-wave
description: Integrate Character Wave (CharacterWave) from ThreeUI (UI Elements). A dark dimensional character-card wave with colored tiles, responsive horizontal-to-vertical motion, and orientation toggling.
---

# Integrate `<CharacterWave />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `CharacterWave`
- **Category:** UI Elements
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 6726cf0db527`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A dark dimensional character-card wave with colored tiles, responsive horizontal-to-vertical motion, and orientation toggling.

## Current Configured Usage

```tsx
<CharacterWave />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/character-wave.json](https://threeui.com/source-code/character-wave.json)
- Local scraped files:
  - [`src/shaders/character-carousel/CharacterCarousel.tsx`](code/src/shaders/character-carousel/CharacterCarousel.tsx)
  - [`src/shaders/character-carousel/sources/character-wave.html`](code/src/shaders/character-carousel/sources/character-wave.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<CharacterWave />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
