---
name: threeui-editorial-intro
description: Integrate Editorial Intro (EditorialIntroSection) from ThreeUI (Sections). A centered editorial intro built around a dimly lit device illustration, circuit traces, and oversized gradient typography.
---

# Integrate `<EditorialIntroSection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `EditorialIntroSection`
- **Category:** Sections
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 df1b4f032d7e`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A centered editorial intro built around a dimly lit device illustration, circuit traces, and oversized gradient typography.

## Current Configured Usage

```tsx
<EditorialIntroSection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/editorial-intro.json](https://threeui.com/source-code/editorial-intro.json)
- Local scraped files:
  - [`src/shaders/section-elements/SectionElements.tsx`](code/src/shaders/section-elements/SectionElements.tsx)
  - [`src/shaders/section-elements/section-elements.css`](code/src/shaders/section-elements/section-elements.css)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Required Binary Assets

- `src/shaders/section-elements/assets/sf-light.woff2` (fetch from https://threeui.com/src/shaders/section-elements/assets/sf-light.woff2)
- `src/shaders/section-elements/assets/sf-regular.woff2` (fetch from https://threeui.com/src/shaders/section-elements/assets/sf-regular.woff2)
- `src/shaders/section-elements/assets/sf-medium.woff2` (fetch from https://threeui.com/src/shaders/section-elements/assets/sf-medium.woff2)
- `src/shaders/section-elements/assets/sf-semibold.woff2` (fetch from https://threeui.com/src/shaders/section-elements/assets/sf-semibold.woff2)
- `src/shaders/section-elements/assets/sf-bold.woff2` (fetch from https://threeui.com/src/shaders/section-elements/assets/sf-bold.woff2)
- `src/shaders/section-elements/assets/testimonials-illustration.svg` (fetch from https://threeui.com/src/shaders/section-elements/assets/testimonials-illustration.svg)
- `src/shaders/section-elements/assets/testimonials-keyboard.svg` (fetch from https://threeui.com/src/shaders/section-elements/assets/testimonials-keyboard.svg)
- `src/shaders/section-elements/assets/testimonials-dots.svg` (fetch from https://threeui.com/src/shaders/section-elements/assets/testimonials-dots.svg)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<EditorialIntroSection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
