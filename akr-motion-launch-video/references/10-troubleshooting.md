# 10 — Troubleshooting

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| **Fallback system font (Arial/Times) in rendered MP4** | Render started before fonts finished loading, or offline environment blocked `fonts.googleapis.com`. | Link `assets/fonts/fonts.css` (bundled `.woff2` files) and `await document.fonts.ready` inside `window.readyPromise`. |
| **Blurry text when zooming in** | `will-change: transform` set on scaled container, or Canvas 2D texture not supersampled. | Remove `will-change` (`Testwebsite01.md:L30`). For WebGL2 text textures, use `2×` or `3×` supersampling (`typography-01/src/renderer.js:L109`). |
| **WebGL2 canvas renders blank/black in screenshot** | `preserveDrawingBuffer` is `false` by default in WebGL2. | Pass `{ preserveDrawingBuffer: true }` to `canvas.getContext('webgl2', ...)` (`typography-01/src/renderer.js:L48`, `3d-view:L64`). |
| **`ES module` or `fetch('./frames/meta.json')` fails with CORS error** | Opening `index.html` directly via `file://` URL. | Always serve via HTTP (`127.0.0.1`), which `scripts/render.mjs` does automatically. |
| **Screen recording freezes or stutters** | Used `<video>` tag instead of frame sequence, or `player.preload()` wasn't awaited. | Run `scripts/prep_recording.mjs` to extract `frames/frame_%05d.jpg`, use `RecordingPlayer`, and await `player.preload()` in `window.readyPromise`. |
| **`spawn ffmpeg ENOENT` in Node** | `ffmpeg` not on PATH or `ffmpeg-static` not installed. | Run `npm install` in `akr-motion-launch-video/` (`package.json` includes `ffmpeg-static`), or ensure `ffmpeg` is on `PATH`. |
| **Playwright fails to launch Chrome** | Bundled Chromium not installed and Chrome not on system. | Run `npx playwright install chromium` or install Google Chrome (`channel: 'chrome'` fallback). |
| **FFmpeg `yuv420p` fails with odd width/height** | H.264 `yuv420p` requires even dimensions. | Mask dimensions with `width & ~1`, `height & ~1` (`render.mjs:L29-L30`). |
| **Odometer or counter text jitters left/right** | Proportional font glyph widths differ (`1` vs `8`). | Add `font-variant-numeric: tabular-nums` (`lanch-test-1/render/template.html:L169, L349, L804`). |
| **Audio out of sync or missing** | Audio sample rate mismatch or missing `-c:a aac`. | `render.mjs` synthesizes `48 kHz` stereo WAV and muxes with `-c:a aac -b:a 192k -shortest`. |
