---
name: threeui-ignition-button
description: Integrate Ignition Button (IgnitionButton) from ThreeUI (Buttons). The exact raw-WebGL ambient field and tactile ignition button, without the surrounding terminal page.
---

# Integrate `<IgnitionButton />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `IgnitionButton`
- **Category:** Buttons
- **Runtime:** Raw WebGL + CSS
- **Source revision:** `SHA-256 dd2a59a9f93f`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The exact raw-WebGL ambient field and tactile ignition button, without the surrounding terminal page.

## Current Configured Usage

```tsx
<IgnitionButton />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/ignition-button.json](https://threeui.com/source-code/ignition-button.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/ignition-terminal.html`](code/src/shaders/neuform-isolated/sources/ignition-terminal.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<IgnitionButton />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
