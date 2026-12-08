---
name: threeui-star-portal
description: Integrate Shader Buttons (ShaderButtons) from ThreeUI (Buttons). Interactive shader, canvas, and material buttons with authored hover and press states.
---

# Integrate `<ShaderButtons />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `ShaderButtons`
- **Category:** Buttons
- **Runtime:** Raw WebGL + WebGL2 + Three.js + Canvas 2D + CSS
- **Source revision:** `SHA-256 6f56c4f91814`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Interactive shader, canvas, and material buttons with authored hover and press states.

## Current Configured Usage

```tsx
<ShaderButtons />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/star-portal.json](https://threeui.com/source-code/star-portal.json)
- Local scraped files:
  - [`src/shaders/shader-buttons/ShaderButtons.tsx`](code/src/shaders/shader-buttons/ShaderButtons.tsx)
  - [`src/shaders/shader-buttons/RakingLightPillButton.tsx`](code/src/shaders/shader-buttons/RakingLightPillButton.tsx)
  - [`src/shaders/shader-buttons/SelectedButtonStudies.tsx`](code/src/shaders/shader-buttons/SelectedButtonStudies.tsx)
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/imaginie-starfield.html`](code/src/shaders/neuform-isolated/sources/imaginie-starfield.html)
  - [`src/shaders/neuform-isolated/sources/ignition-terminal.html`](code/src/shaders/neuform-isolated/sources/ignition-terminal.html)
  - [`src/shaders/neuform-isolated/sources/valence-core.html`](code/src/shaders/neuform-isolated/sources/valence-core.html)
  - [`src/shaders/neuform-isolated/sources/aetheris-labs.html`](code/src/shaders/neuform-isolated/sources/aetheris-labs.html)
  - [`src/shaders/neuform-isolated/sources/nexus-tactile.html`](code/src/shaders/neuform-isolated/sources/nexus-tactile.html)
  - [`src/shaders/neuform-isolated/sources/thinking-button.html`](code/src/shaders/neuform-isolated/sources/thinking-button.html)
  - [`src/shaders/shader-buttons/sources/button-index.html`](code/src/shaders/shader-buttons/sources/button-index.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<ShaderButtons />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
