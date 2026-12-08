---
name: threeui-newsletter-footer
description: Integrate Newsletter Footer (NewsletterFooterSection) from ThreeUI (Sections). A dark unbranded product footer with an inline newsletter form, oversized closing phrase, and compact legal navigation.
---

# Integrate `<NewsletterFooterSection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `NewsletterFooterSection`
- **Category:** Sections
- **Runtime:** DOM + CSS
- **Source revision:** `SHA-256 df1b4f032d7e`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A dark unbranded product footer with an inline newsletter form, oversized closing phrase, and compact legal navigation.

## Current Configured Usage

```tsx
<NewsletterFooterSection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/newsletter-footer.json](https://threeui.com/source-code/newsletter-footer.json)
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

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<NewsletterFooterSection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
