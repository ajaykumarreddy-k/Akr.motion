# ThreeUI Integration & Remake Playbook

Use this playbook when adapting any component from `../items/<id>/` into an existing website or web app.

---

## 1. Site Reconnaissance (Do This Before Copying Code)

Before touching any component code, inspect the **target project** so the component feels native:

1. **Framework & Bundler**:
   - Check `package.json` for `react`, `next`, `vite`, `astro`, `svelte`, `vue`, or plain `index.html`.
   - Check TypeScript (`tsconfig.json`) vs JavaScript.
   - Check styling system: Tailwind (`tailwind.config.*`, `@import "tailwindcss"`), CSS Modules, or global CSS (`index.css`, `globals.css`).
2. **Existing Dependencies**:
   - Check if `three` (and `@types/three` for TS), `lucide-react`, `gsap`, `framer-motion`/`motion` are already installed.
   - Only install missing packages that the chosen component's `code/` actually imports.
3. **Site Visual Tokens**:
   - Extract primary background, surface, text, and accent colors from `globals.css` / `index.css` / `tailwind.config.*`.
   - Note font families (`--font-*`, Google Fonts, `@font-face`).
4. **Site Image & Media Inventory ("Pick Image From My Site")**:
   - Search `public/`, `src/assets/`, `assets/`, `images/`, `static/` for existing `.webp`, `.png`, `.jpg`, `.jpeg`, `.svg`, `.mp4`, `.webm`.
   - Search existing components/pages for `<img src=`, `background-image: url(`, `TextureLoader().load(`, or hero media paths.
   - Build a quick mapping:
     - **Hero / Showcase images** -> map to the ThreeUI component's main `<img>`, `<video>`, or Three.js `TextureLoader` slots.
     - **Card / Gallery / Book / Product textures** -> map to array items in the ThreeUI component.
     - **Brand mark / Logo / SVG** -> replace any ThreeUI/demo SVG mark with the target site's own logo or SVG path.
   - **Never leave `threeui.com` or `aura.build` external URLs** in production code unless explicitly requested. Copy or point to the target site's own root-relative paths (`/images/...`).

---

## 2. Runtime-Specific Integration Patterns

### A. Three.js / WebGL / GLSL (`Three.js r128..r181`, `Raw WebGL`, `Raw WebGL2`)
- **Container sizing**: Mount the `<canvas>` inside a `position: relative; width: 100%; height: 100%` (or explicit `min-h-[...]`) wrapper rather than assuming `100vw`/`100vh` unless it's a full-page hero or fixed background.
- **Background usage**: If using a ThreeUI `Backgrounds` item behind existing content, set the canvas/wrapper to `position: absolute; inset: 0; z-index: 0; pointer-events: none;` (unless it needs pointer tracking, in which case listen on `window` or the parent section while keeping `pointer-events: none` on the canvas).
- **Resize & DPR**:
  - Use `ResizeObserver` on the container (fallback to `window.resize`) to update `renderer.setSize(w, h)` and `camera.aspect = w / h; camera.updateProjectionMatrix()`.
  - Cap pixel ratio: `Math.min(window.devicePixelRatio || 1, 2)` to protect mobile/laptop GPU performance.
- **Cleanup on unmount (React `useEffect`)**:
  - Always `cancelAnimationFrame(rafId)`, disconnect `ResizeObserver`, remove event listeners, and call `renderer.dispose()` (plus `geometry.dispose()`, `material.dispose()`, `texture.dispose()` if created in-effect).
- **Version compatibility**:
  - Older ThreeUI components written for `r128`/`r149` may use `THREE.sRGBEncoding` or `Geometry` patterns. If the target project uses modern `three` (`r160+`), update `outputEncoding = THREE.sRGBEncoding` -> `outputColorSpace = THREE.SRGBColorSpace` and `BufferGeometry` equivalents.

### B. Canvas 2D (`Canvas 2D`, `Canvas 2D + DOM/CSS`)
- Size the canvas backing store by `rect.width * dpr` and `rect.height * dpr` while keeping CSS `width: 100%; height: 100%`, and scale the 2D context with `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`.
- Respect `window.matchMedia('(prefers-reduced-motion: reduce)')` by rendering a static frame or slowing time-step.
- Replace hardcoded hex colors in the draw loop with colors read from `getComputedStyle(container)` or passed via component props so the effect matches the target site's theme.

### C. DOM + CSS (`Buttons`, `Text Animation`, `UI Elements`, `CSS`)
- Check `code/src/shaders/threeui.css` if imported: **do not** blindly import a global reset that overrides the host site's `body` or Tailwind base styles. Extract only the utility classes/keyframes needed by that component.
- Scope class names (CSS Modules or unique prefix like `.tui-<id>-...`) so they never collide with existing `.btn`, `.card`, or `.hero` classes.
- Expose clean React props (`children`, `className`, `onClick`, `href`, `disabled`, `variant`) so the host site can drop it in anywhere.

### D. Authored HTML / CSS / JS (`Landing Pages`, `Sections`, `Hero` with `.html`)
- Many ThreeUI sections/landing pages include both a `.tsx` wrapper and an authored `.html` / `.css` file.
- **Do not** embed the whole `<html>` document via `<iframe>` unless isolation is explicitly wanted. Instead:
  1. Extract the specific `<section>` or layout markup from the HTML.
  2. Convert `class=` -> `className=` (if React/TSX) and inline `style="..."` -> style objects.
  3. Scope the component's CSS under a wrapper class (e.g. `.tui-section-<id> { ... }`) and strip `html, body` resets that would break the host page.
  4. Replace all text copy, CTAs, links, and `<img>` sources with the host site's real content and **images picked from the host site**.

---

## 3. Remaking & Iterating on the Existing Site

When the user asks to "remake" or "iterate" a ThreeUI component onto their existing site:
1. **Keep the signature mechanic** (the shader, particle physics, 3D tilt, CRT scanlines, kinetic typography, or button hover travel).
2. **Swap the skin**:
   - Match the host site's color palette (background, primary accent, border opacity).
   - Match the host site's typography (font family, weight, tracking).
   - Swap in images/assets picked from the host site.
3. **Wire real interactivity**:
   - Connect buttons/CTAs to real routes, modals, or handlers in the host site.
   - Make props configurable (speed, intensity, colors, items array) so the user can iterate quickly.

---

## 4. Verification Checklist

Before reporting done:
- [ ] All imported packages (`three`, etc.) exist in `package.json` and install cleanly.
- [ ] No broken local image/asset paths and no leftover `threeui.com` / `aura.build` hotlinks.
- [ ] TypeScript compiles (`tsc --noEmit`) and production build succeeds (`npm run build` / `pnpm build`).
- [ ] Rendered in browser (or dev server) with zero console errors, proper responsive sizing, and clean unmount without WebGL context leaks.
