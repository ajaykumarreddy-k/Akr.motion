---
name: threeui-cloud-field
description: Integrate Cloud Field (CloudField) from ThreeUI (Backgrounds). The complete raw-WebGL cloud migration background isolated at its exact source renderer boundary.
---

# Integrate `<CloudField />` from ThreeUI

You are working in an existing application. Implement this component using the exact scraped source in `code/` below. Do not approximate it from the preview image or description alone.

- **Component:** `CloudField`
- **Category:** Backgrounds
- **Runtime:** Raw WebGL
- **Source revision:** `SHA-256 c5a8085b413d`
- **Preview image:** [preview.jpg](preview.jpg)

## Reference Brief

The complete raw-WebGL cloud migration background isolated at its exact source renderer boundary.

## Current Configured Usage

```tsx
<CloudField />
```

## Exact Implementation Source

- Remote bundle: [https://threeui.com/source-code/cloud-field.json](https://threeui.com/source-code/cloud-field.json)
- Local scraped files:
  - [`src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`](code/src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx)
  - [`src/shaders/neuform-isolated/sources/strata-cloud.html`](code/src/shaders/neuform-isolated/sources/strata-cloud.html)
  - [`src/shaders/threeui.css`](code/src/shaders/threeui.css)

## Implementation Requirements

- Preserve the authored structure, styling, shaders, motion, interactions, responsive behavior, dependencies, and asset paths described by the source.
- Use the configured `<CloudField />` usage above, adapting imports and asset paths to fit the destination project.
- If the destination site has existing brand colors, typography, or imagery, adapt text/image slots while keeping the core shader/animation/layout mechanics intact.
- After implementation, verify the rendered result and its interactions in the browser.
