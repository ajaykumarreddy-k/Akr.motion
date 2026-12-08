---
name: threeui-character-carousel
description: Integrate Character Carousel (CharacterCarousel) from ThreeUI (UI Elements). Two authored editorial character-card carousels collected as a light filmstrip and a dark responsive wave.
---

# Integrate `<CharacterCarousel />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `CharacterCarousel`
- **Category:** UI Elements
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 4c98939e0e2b`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Two authored editorial character-card carousels collected as a light filmstrip and a dark responsive wave.

## Current Configured Usage

```tsx
<CharacterCarousel />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/character-carousel.json](https://threeui.com/source-code/character-carousel.json)
- Local scraped files:
  - [`src/shaders/character-carousel/CharacterCarousel.tsx`](code/src/shaders/character-carousel/CharacterCarousel.tsx)
  - [`src/shaders/character-carousel/sources/character-filmstrip.html`](code/src/shaders/character-carousel/sources/character-filmstrip.html)
  - [`src/shaders/character-carousel/sources/character-wave.html`](code/src/shaders/character-carousel/sources/character-wave.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<CharacterCarousel />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
