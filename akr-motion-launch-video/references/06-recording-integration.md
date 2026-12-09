# 06 — Screen Recording Integration Guide

This guide defines how raw screen recordings (`.mp4`, `.mov`, `.webm`) are deterministically wrapped, cropped, zoomed, annotated, and composited using `akr-motion` tokens and easing functions.

---

## 1. Deterministic Frame-Sequence Method (Mandatory — No `<video>`)

Never use `<video>` or `.play()` during Playwright rendering — `<video>` seeking is asynchronous, frame-inaccurate on VFR recordings, and causes dropped or repeated frames. Instead, use the **frame-sequence pipeline**:
1. Run `node scripts/prep_recording.mjs --input raw_recording.mp4 --out-dir <project>/frames --fps 60` to extract a constant-FPS JPEG sequence (`frame_00001.jpg`, `frame_00002.jpg`, ...) and `frames/meta.json` (`{ fps, count, w, h, duration, pattern }`).
2. Load `assets/components/RecordingPlayer.js` in the composition and await `player.preload()` inside `window.readyPromise` so every frame is decoded in memory before frame 0.
3. Inside `window.seek(t)`:
   ```js
   player.seek(t, { beatStart: 2.5, srcStart: 0.0, speed: 1.0, freeze: false });
   ```
   `RecordingPlayer` maps `(t - beatStart) * speed` to `Math.floor(srcTime * meta.fps)` and draws the exact `Image` onto `<canvas>` (or swaps `<img>.src`) instantaneously with zero seek lag.

---

## 2. Device & Browser Frames (`assets/components/DeviceBrowserFrame.js`)

Use the exact `lanch-test-1` card/terminal chrome tokens (`recration/lanch-test-1/render/template.html:L191-L202, L367-L390`):
- **Desktop Browser Frame:**
  - Outer radius: `28px`, border: `1.5px solid #E3DFD6`, background: `#FFFFFF` (light) or `#141210` (dark)
  - Shadow: `0 28px 80px rgba(0, 0, 0, 0.07), 0 2px 10px rgba(0, 0, 0, 0.04)`
  - Top bar (`48px` height): macOS traffic lights `#FF5F56`, `#FFBD2E`, `#27C93F` (`13px` circles, `10px` gap) + centered `JetBrains Mono` domain pill (`#F7F5F0`, `border-radius: 999px`).
- **Mobile Device Frame (for 9:16 or mobile recordings):**
  - Outer bezel: `#141210`, `14px` bezel, `44px` outer radius, `32px` inner screen radius, `120×28px` Dynamic Island pill at top center.

---

## 3. Cropping, Scaling & Aspect Handling

- **Desktop 16:9 Recording in 16:9 Canvas:** Scale frame to `84–90%` of stage (`1612×907` centered) on `#F4F1EA` radial canvas so shadows and `28px` rounded corners breathe.
- **Desktop 16:9 Recording in 9:16 Vertical Canvas:** Use `ZoomToRegion` (`scale: 1.8–2.6×`) panning horizontally to follow the active UI panel; never letterbox a tiny `16:9` strip in the middle of a `9:16` frame.
- **Mobile 9:16 Recording in 16:9 Landscape Canvas:** Place mobile frame on the right (`x: +340px`) paired with kinetic typography on the left (`x: -360px`), matching the `SplitTerminalErrorBridge` / `LiveExecutionTerminalGrid` 2-column balance.
- **Low-Res (`< 1080p`) or Noisy Recordings:** Cap scale at `1.25×` max, apply subtle `0.5px` sharpening or keep frame at `1280×720` inside a `ModularPanelSystem` inset card (`728×406` logical) so upscaling artifacts never show.

---

## 4. Zoom-to-Region with Easing (`ZoomToRegion`)

Interpolate `scale` and normalized focal point `(fx, fy)` (`0..1` in recording coordinates) using `easeInOutCubic` (`recration/lanch-test-1/render/template.html:L845`):
```js
const p = easeInOutCubic(clamp((t - zoomStart) / zoomDur));
const s = lerp(fromScale, toScale, p);
const x = lerp(fromX, toX, p); // % offset from center
const y = lerp(fromY, toY, p);
innerEl.style.transform = `scale(${s.toFixed(4)}) translate(${(-x).toFixed(2)}%, ${(-y).toFixed(2)}%)`;
```
- Recommended `zoomDur`: `0.55–0.85s`.
- Recommended `toScale`: `1.45×` (overview) to `2.25×` (button/input close-up).

---

## 5. Cursor Highlight, Click Ripples & Callouts

- **Cursor Highlight (`CursorHighlight`):** Vector cursor (`lanch-test-1/render/template.html:L830-L834`) with `#111111` fill, `#FFFFFF` `2px` stroke, `drop-shadow(0 4px 10px rgba(0,0,0,0.25))`, optional `44px` `var(--accent-soft)` halo. Travels via `easeOutExpo`.
- **Click Ripple (`ClickRipple`):** Expanding circle (`border: 2.5px solid var(--accent-glow)`) from `scale(0.2) → scale(1.45)` over `0.55s` using `easeOutExpo`, opacity `1 → 0` via `easeOutCubic` (exact match to `#s1-ring` in `lanch-test-1:L1066-L1069`).
- **Callout Badges (`CalloutBadge`):** Pill (`#141210` dark or `#FFFFFF` light, `border-radius: 999px`, `1.5px solid #E5E1D8`) popping with `spring(dt, 260, 21)` near the zoomed region. Max `4` words per callout.

---

## 6. Sensitive Info Blur, Speed Ramps & Freeze Frames

- **Blur-Out Sensitive Info (`SensitiveBlurMask`):** Positioned `div` over email/API-key/billing regions with `backdrop-filter: blur(14px); background: rgba(244, 241, 234, 0.45); border-radius: 8px;`. Always verify in `scripts/extract_frames.sh` output that blurred text is unreadable.
- **Speed Ramps:** Use `1.5×–3.0×` during typing or loading waits, ramping smoothly to `1.0×` (`easeInOutCubic` over `0.3s`) `0.25s` before a click/reveal.
- **Freeze Frames:** Hold `srcTime` constant while `ZoomToRegion` + `CalloutBadge` highlight a key state for `0.8–1.5s`, while keeping subtle stage camera breath (`1.0 → 1.02`) so the frame never feels dead.

---

## 7. Audio Ducking

If the screen recording has voiceover/audio and you also mix a `120 BPM` synthesized track (`lanch-test-1/src/render-video.mjs:L23-L132`), duck the music bed by `-12 dB` (`volume=0.25`) during speech segments using FFmpeg `sidechaincompress` or `volume=enable='between(t,start,end)':volume=0.25`.
