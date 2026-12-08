---
name: threeui-skeuomorphic-toggle
description: Integrate Skeuomorphic Toggle (SkeuomorphicToggleCollection) from ThreeUI (UI Elements). Four takes on one switch: the preserved tactile skeuomorphic export plus flat modern, Three.js glass, and shader-lit treatments, each matching light and dark appearances automatically.
---

# Integrate `<SkeuomorphicToggleCollection />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `SkeuomorphicToggleCollection`
- **Category:** UI Elements
- **Runtime:** DOM/CSS + Three.js + Raw WebGL
- **Source revision:** `SHA-256 3e19e7fec9ac`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Four takes on one switch: the preserved tactile skeuomorphic export plus flat modern, Three.js glass, and shader-lit treatments, each matching light and dark appearances automatically.

## Current Configured Usage

```tsx
<SkeuomorphicToggleCollection />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/skeuomorphic-toggle.json](https://threeui.com/source-code/skeuomorphic-toggle.json)
- Local scraped files:
  - [`src/shaders/skeuomorphic-toggle/SkeuomorphicToggleCollection.tsx`](code/src/shaders/skeuomorphic-toggle/SkeuomorphicToggleCollection.tsx)
  - [`src/shaders/skeuomorphic-toggle/ModernToggle.tsx`](code/src/shaders/skeuomorphic-toggle/ModernToggle.tsx)
  - [`src/shaders/skeuomorphic-toggle/modern-toggle.css`](code/src/shaders/skeuomorphic-toggle/modern-toggle.css)
  - [`src/shaders/skeuomorphic-toggle/GlassToggle.tsx`](code/src/shaders/skeuomorphic-toggle/GlassToggle.tsx)
  - [`src/shaders/skeuomorphic-toggle/glassToggleScene.ts`](code/src/shaders/skeuomorphic-toggle/glassToggleScene.ts)
  - [`src/shaders/skeuomorphic-toggle/glass-toggle.css`](code/src/shaders/skeuomorphic-toggle/glass-toggle.css)
  - [`src/shaders/skeuomorphic-toggle/ShaderToggle.tsx`](code/src/shaders/skeuomorphic-toggle/ShaderToggle.tsx)
  - [`src/shaders/skeuomorphic-toggle/shaderToggleScene.ts`](code/src/shaders/skeuomorphic-toggle/shaderToggleScene.ts)
  - [`src/shaders/skeuomorphic-toggle/shaderToggleGlsl.ts`](code/src/shaders/skeuomorphic-toggle/shaderToggleGlsl.ts)
  - [`src/shaders/skeuomorphic-toggle/shader-toggle.css`](code/src/shaders/skeuomorphic-toggle/shader-toggle.css)
  - [`src/shaders/skeuomorphic-toggle/toggleMode.ts`](code/src/shaders/skeuomorphic-toggle/toggleMode.ts)
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/skeuomorphic-toggle.html`](code/src/shaders/neuform-isolated/sources/skeuomorphic-toggle.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<SkeuomorphicToggleCollection />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
