# 15 — Layout Stability (`fix-layout-shift` for Deterministic Video)

Derived from `emilkowalski/fix-layout-shift` (`ui-skills.com/skills/emilkowalski/fix-layout-shift`) and adapted for our Playwright + FFmpeg frame-by-frame pipeline.

---

## 1. Mandatory Rules

1. **Reserve Space for Dynamic Text, Counters & Odometers:**
   - Every odometer digit slot (`#s2-digit-2`, `#s2-digit-3` in `lanch-test-1:L172-L180`) must have explicit fixed `width` and `height` (`152×260px`) with `overflow: hidden`.
   - Dynamic counters (`PricingCounterCards`, `HubAndSpokeWirePulse`) must use `font-variant-numeric: tabular-nums` and reserve `min-width` so surrounding labels/units never shift horizontally as digits change (`99 → 100`, `0 → 250,000`).
2. **Offline Font Loading (`font-display: block` + `document.fonts.ready`):**
   - All `@font-face` rules in `assets/fonts/fonts.css` use `font-display: block` and point to local `.woff2` files.
   - `window.readyPromise` **must** `await document.fonts.ready` before frame 0 is captured (`render.mjs:L218`).
3. **Fixed Dimensions for Media (`RecordingPlayer`):**
   - `RecordingPlayer` `<canvas>`/`<img>` and its parent `.browser-viewport` / `DeviceBrowserFrame` / `MobileFrame` must have explicit `width` and `height` (or `aspect-ratio`) from first paint, preloaded via `await player.preload()` inside `window.readyPromise`.
4. **Animate `transform` and `opacity` Only:**
   - Never animate reflow-causing CSS properties (`width`, `height`, `top`, `left`, `margin`, `padding`, `font-size`) on flow-participating elements.
   - **Permitted Exceptions:** `position: absolute` isolated elements (e.g., cursor `left`/`top`, `BeforeAfterSliderScrub` handle, or `lanch-test-1` `s7-text` centered inside an `align-items: center; justify-content: center` flex scene) where sibling elements cannot reflow.
5. **`contain` & `will-change` Guidance:**
   - Use `contain: layout style;` on isolated scene containers (`.scene`) when appropriate.
   - **Critical `will-change` Caveat:** Never put `will-change: transform` on `#stage` or `.scene` containers that are zoomed/scaled by the camera — Chrome rasterizes them at `1×` and blurs text (`Prompt-Lib/motion/Testwebsite01.md:L30`).
6. **Size-Matched Placeholders:**
   - Never render zero-height loading placeholders that snap open when data arrives; every frame at `t = 0` must already have its final layout geometry reserved.

---

## 2. Automated Verification (`scripts/check_layout_shift.mjs`)

Run:
```bash
node scripts/check_layout_shift.mjs --entry assets/templates/starter-launch/index.html --fps 30 --duration 8.0
```
Or pass `--check-layout` directly to `scripts/render.mjs`. The script steps through `t` in Playwright, monitors `PerformanceObserver` (`layout-shift`) AND compares non-transformed bounding boxes of visible elements across frames, failing on unexpected layout shifts.
