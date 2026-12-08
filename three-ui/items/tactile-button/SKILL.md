---
name: threeui-tactile-button
description: Integrate Tactile Button (TactileButton) from ThreeUI (Buttons). The exact fluidic ambient background and tactile raw-WebGL button, isolated from page content.
---

# Integrate `<TactileButton />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `TactileButton`
- **Category:** Buttons
- **Runtime:** Raw WebGL + Canvas 2D
- **Source revision:** `SHA-256 1811a6408fb0`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact fluidic ambient background and tactile raw-WebGL button, isolated from page content.

## Current Configured Usage

```tsx
<TactileButton />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/tactile-button.json](https://threeui.com/source-code/tactile-button.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/nexus-tactile.html`](code/src/shaders/neuform-isolated/sources/nexus-tactile.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<TactileButton />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
