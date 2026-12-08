---
name: threeui-glass-ai-button
description: Integrate Glass AI Button (GlassAiButton) from ThreeUI (Buttons). A translucent glass AI button with a deep-blue galaxy orb, luminous GPT 6 Sol lettering, a traced brain icon, and a particle burst on activation.
---

# Integrate `<GlassAiButton />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `GlassAiButton`
- **Category:** Buttons
- **Runtime:** Embedded Three.js r170 + custom GLSL + DOM/CSS
- **Source revision:** `SHA-256 a484571de316`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

A translucent glass AI button with a deep-blue galaxy orb, luminous GPT 6 Sol lettering, a traced brain icon, and a particle burst on activation.

## Current Configured Usage

```tsx
<GlassAiButton />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/glass-ai-button.json](https://threeui.com/source-code/glass-ai-button.json)
- Local scraped files:
  - [`src/shaders/glass-ai-button/GlassAiButton.tsx`](code/src/shaders/glass-ai-button/GlassAiButton.tsx)
  - [`src/shaders/glass-ai-button/sources/glass-ai-button.html`](code/src/shaders/glass-ai-button/sources/glass-ai-button.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<GlassAiButton />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
