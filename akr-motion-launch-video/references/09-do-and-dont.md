# 09 — Do's and Don'ts

## DO
- **DO** drive every frame from `window.seek(t)` or `tl.seek(t, false)` with zero state carried between frames (`lanch-test-1/render/template.html:L1059`).
- **DO** pre-extract screen recordings into a constant-FPS JPEG sequence (`scripts/prep_recording.mjs`) and preload them via `RecordingPlayer` (`assets/components/RecordingPlayer.js`) before frame 0.
- **DO** use `font-variant-numeric: tabular-nums` on every counter, price wheel, and odometer (`lanch-test-1:L169, L349, L804`).
- **DO** pre-build DOM/SVG elements once at init and mutate attributes/transforms inside `seek(t)` (avoid `innerHTML` thrashing at 60fps, `lanch-test-1:L886`).
- **DO** keep `70%+` negative space on `#F4F1EA` / `#F9FBFB` studio canvases.
- **DO** bundle `.woff2` fonts locally (`assets/fonts/fonts.css`) so renders are 100% offline and deterministic.
- **DO** verify beat frames visually (`scripts/extract_frames.sh`) before running a full `60fps` `3× tmix` render (`Testwebsite01.md:L26`).
- **DO** use deterministic hashes (`Math.sin(r * 127.1 + c * 311.7) * 43758.5453`) whenever procedural variation is needed (`lanch-test-1:L910`).

## DON'T
- **DON'T** use `<video>` elements or `.play()` during headless Playwright rendering — frame-sequence `RecordingPlayer` is mandatory.
- **DON'T** invent new animations, shaders, or easing curves not in `02-animation-catalog.md` and `03-easing-and-timing.md`.
- **DON'T** use `will-change: transform` on elements scaled by the camera — Chrome rasterizes them at `1×` and blurs them on zoom (`Testwebsite01.md:L30`).
- **DON'T** use CSS `@keyframes`, `transition:`, `setInterval`, `setTimeout`, `Date.now()`, or `Math.random()` inside renderable compositions.
- **DON'T** crossfade two blocks of text on top of each other, or hold a completely static frame for `> 0.5s`.
- **DON'T** hardcode OS-specific paths (`C:\Program Files\...`) in render scripts — resolve `ffmpeg` via `ffmpeg-static`/PATH and Chrome via Playwright's bundled browser or `channel: 'chrome'`.
- **DON'T** use generic purple-neon gradients, lens flares, camera shake, or RGB split (`Testwebsite01.md:L11`).
