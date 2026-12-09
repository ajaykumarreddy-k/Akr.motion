# 10 — Troubleshooting (Codebase-Verified)

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| **Fallback system font (Arial/Times) in rendered MP4** | Render started before fonts finished loading, or offline environment blocked `fonts.googleapis.com`. | Link `assets/fonts/fonts.css` (bundled `.woff2` files) and `await document.fonts.ready` inside `window.readyPromise` (`recration/3d-view-any-site/make-video.mjs:L124`). |
| **Blurry text when zooming in** | `will-change: transform` set on scaled container, or Canvas 2D texture not supersampled. | Remove `will-change` (`Prompt-Lib/motion/Testwebsite01.md:L30`). For WebGL2 text textures, use `2×` or `3×` supersampling (`recration/typography-01/src/renderer.js:L109`). |
| **WebGL2 canvas renders blank/black in screenshot** | `preserveDrawingBuffer` is `false` by default in WebGL2. | Pass `{ preserveDrawingBuffer: true }` to `canvas.getContext('webgl2', ...)` (`recration/typography-01/src/renderer.js:L48`, `3d-view-any-site/render/scene.js:L64`). |
| **`ES module` or `fetch('./frames/meta.json')` fails with CORS error** | Opening `index.html` directly via `file://` URL. | Always serve via HTTP (`127.0.0.1`), which `scripts/render.mjs` does automatically (`scripts/render.mjs:L76-L103`). |
| **Screen recording freezes or stutters** | Used `<video>` tag instead of frame sequence, or `player.preload()` wasn't awaited. | Run `scripts/prep_recording.mjs` to extract `frames/frame_%05d.jpg`, use `RecordingPlayer`, and await `player.preload()` in `window.readyPromise`. |
| **`Playwright not found` or `spawn ffmpeg ENOENT`** | Dependencies not installed in `akr-motion-launch-video/` or `ffmpeg` not on `PATH`. | Run `npm install` inside `akr-motion-launch-video/` (`package.json` includes `playwright` and `ffmpeg-static`), or ensure `ffmpeg` is on `PATH`. |
| **Playwright fails to launch browser** | Bundled Chromium not installed and Chrome not on system. | Run `npx playwright install chromium` or install Google Chrome (`channel: 'chrome'` fallback in `scripts/render.mjs:L186-L193`). |
| **FFmpeg `yuv420p` fails with odd width/height** | H.264 `yuv420p` requires even dimensions. | Mask dimensions with `width & ~1`, `height & ~1` (`Landing-page/public/client-render-shim.js:L72-L73`, `scripts/render.mjs:L29-L30`). |
| **Odometer or counter text jitters left/right** | Proportional font glyph widths differ (`1` vs `8`). | Add `font-variant-numeric: tabular-nums` (`recration/lanch-test-1/render/template.html:L169, L349, L804`). |
| **Hard flash when switching light ↔ dark packs** | Cut directly between `#F4F1EA` and `#091015` without a bridge. | Insert a `0.36s` `DirectionalWipeAndFold` (`rtl`/`ltr`), `0.50s` `Orb Scale Collapse`, or `0.25s` `4-Point Sparkle Iris` (`references/12-mixing-rules.md`). |
| **`python3: command not found` on Windows** | Windows Python launcher is `python` instead of `python3`. | Scripts detect `command -v python3 || command -v python` automatically (`scripts/selftest.sh`). |
