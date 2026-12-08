---
name: threeui-thinking-button
description: Integrate Thinking Button (ThinkingButton) from ThreeUI (Buttons). A Canvas 2D thinking state with a luminous blue trace orbiting a softly raised blue button.
---

# Integrate `<ThinkingButton />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ThinkingButton`
- **Category:** Buttons
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 194da3529f2f`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A Canvas 2D thinking state with a luminous blue trace orbiting a softly raised blue button.

## Current Configured Usage

```tsx
<ThinkingButton />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/thinking-button.json](https://threeui.com/source-code/thinking-button.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/thinking-button.html`](code/src/shaders/neuform-isolated/sources/thinking-button.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ThinkingButton />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
