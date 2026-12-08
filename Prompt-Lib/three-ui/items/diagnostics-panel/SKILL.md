---
name: threeui-diagnostics-panel
description: Integrate Diagnostics Panel (DiagnosticsPanel) from ThreeUI (UI Elements). Three diagnostic illustration variants — layered planes, node cubes, and a flowing mesh — each isolated without page chrome or copy.
---

# Integrate `<DiagnosticsPanel />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `DiagnosticsPanel`
- **Category:** UI Elements
- **Runtime:** Canvas 2D
- **Source revision:** `SHA-256 6d05694bf006`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

Three diagnostic illustration variants — layered planes, node cubes, and a flowing mesh — each isolated without page chrome or copy.

## Current Configured Usage

```tsx
<DiagnosticsPanel />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/diagnostics-panel.json](https://threeui.com/source-code/diagnostics-panel.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformBatchEffects.tsx`](code/src/shaders/neuform-isolated/NeuformBatchEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/diagnostics-panel.html`](code/src/shaders/neuform-isolated/sources/diagnostics-panel.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<DiagnosticsPanel />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
