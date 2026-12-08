---
name: threeui-article-headings
description: Integrate Article Headings (TextAnimationCollection) from ThreeUI (Text Animation). Three expressive text treatments collected in one family: a chromatic intro, a particle wordmark, and an audio-reactive identity lockup.
---

# Integrate `<TextAnimationCollection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `TextAnimationCollection`
- **Category:** Text Animation
- **Runtime:** DOM/CSS + Canvas 2D
- **Source revision:** `5a736cd3c1f6f19802f61ebb10e1701b9f7aa26e / SHA-256 e14795f24ea8 / 8d2cfccf1140 / 26f0d8d04494 / 1545c354af8d`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Three expressive text treatments collected in one family: a chromatic intro, a particle wordmark, and an audio-reactive identity lockup.

## Current Configured Usage

```tsx
<TextAnimationCollection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/article-headings.json](https://threeui.com/source-code/article-headings.json)
- Local scraped files:
  - [`src/shaders/article-headings/TextAnimationCollection.tsx`](code/src/shaders/article-headings/TextAnimationCollection.tsx)
  - [`src/shaders/article-headings/ArticleHeadings.tsx`](code/src/shaders/article-headings/ArticleHeadings.tsx)
  - [`src/shaders/article-headings/articleHeadingDecode.ts`](code/src/shaders/article-headings/articleHeadingDecode.ts)
  - [`src/shaders/neuform-isolated/NeuformCraftEffects.tsx`](code/src/shaders/neuform-isolated/NeuformCraftEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/glassblown-neon.html`](code/src/shaders/neuform-isolated/sources/glassblown-neon.html)
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/creator-studio-intro.html`](code/src/shaders/neuform-isolated/sources/creator-studio-intro.html)
  - [`src/shaders/neuform-isolated/sources/epilude-footer.html`](code/src/shaders/neuform-isolated/sources/epilude-footer.html)
  - [`src/shaders/neuform-isolated/sources/audio-wordmark.html`](code/src/shaders/neuform-isolated/sources/audio-wordmark.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `src/shaders/fonts/fragment-mono.woff2` (fetch from https://threeui.com/src/shaders/fonts/fragment-mono.woff2)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<TextAnimationCollection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
