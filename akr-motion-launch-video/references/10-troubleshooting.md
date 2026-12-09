# 10 — Troubleshooting & Failure Runbook (62 Real Entries)

Every entry below documents a real failure mode encountered while building and running `akr-motion-launch-video`, its root cause, and the exact fix.

---

## A. Browser, Playwright & Screenshot Capture (1–14)

1. **Symptom:** `page.screenshot()` hangs indefinitely in Playwright on Windows.
   - **Cause:** Playwright's default `chromium_headless_shell` deadlocks on GPU/compositor readback on some Windows setups.
   - **Fix:** Launch `chromium.launch({ channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader'] })` first, falling back to bundled Chromium only if Chrome is not installed (`scripts/render.mjs`, `scripts/check_layout_shift.mjs`).
2. **Symptom:** `Error: Cannot find package 'playwright'` when running `node scripts/render.mjs`.
   - **Cause:** `NODE_PATH` does not include the workspace `node_modules` where `playwright` / `ffmpeg-static` live.
   - **Fix:** Run `npm install` in the skill folder (per `package.json`) or export `NODE_PATH` to the installed `node_modules` directory.
3. **Symptom:** `ENOENT: no such file or directory, scandir '...\port%20vid\...'` in Node ESM scripts.
   - **Cause:** `new URL(import.meta.url).pathname` leaves URL-encoded `%20` in Windows paths containing spaces.
   - **Fix:** Always use `import { fileURLToPath } from 'url'; path.dirname(fileURLToPath(import.meta.url))`.
4. **Symptom:** Blank/transparent WebGL2 canvas in exported PNG/JPEG frames while live browser preview looks normal.
   - **Cause:** WebGL2 clears the drawing buffer after compositing unless `preserveDrawingBuffer: true` is set.
   - **Fix:** Pass `{ alpha: true, antialias: false, preserveDrawingBuffer: true }` to `canvas.getContext('webgl2', ...)` (`StompShaderBg.js`).
5. **Symptom:** `window.readyPromise` never resolves during render.
   - **Cause:** A `RecordingPlayer` frame URL 404'd or a missing `.woff2` font rejected `document.fonts.ready`.
   - **Fix:** Verify `frames/meta.json` exists and `assets/fonts/fonts.css` paths resolve relative to the served template root.
6. **Symptom:** `check_layout_shift.mjs` crashes with `Protocol error (Page.navigate): Cannot navigate to invalid URL`.
   - **Cause:** Passing a raw Windows path (`C:\...`) instead of `pathToFileURL(filePath).href` or `http://127.0.0.1:<port>/`.
   - **Fix:** Serve templates over a local HTTP server (for ES module imports) or convert standalone HTML test files via `pathToFileURL(absPath).href`.
7. **Symptom:** `RecordingPlayer` fails with CORS error when loading `frames/meta.json` via `file://`.
   - **Cause:** Chrome blocks `fetch()` and `<script type="module">` across `file://` URLs.
   - **Fix:** `render.mjs` and `check_layout_shift.mjs` always spin up an ephemeral `http.createServer` on `127.0.0.1` for project directories.
8. **Symptom:** `page.screenshot()` captures half-painted CSS transitions.
   - **Cause:** CSS `transition: all 0.3s` interferes with deterministic `window.setTime(t)` scrubbing.
   - **Fix:** Disable CSS `transition` and `animation` globally in template styles; drive all properties in JS from `t`.
9. **Symptom:** Subpixel text shimmer on slow pans (`CatmullRibbonWeave`, `NLineZoomThrough`).
   - **Cause:** Fractional non-composited layout positions without `translate3d`.
   - **Fix:** Use `translate3d(x, y, 0)` and keep `3× tmix` temporal frame blending active in FFmpeg.
10. **Symptom:** Blurry text inside scaled containers.
    - **Cause:** Permanent `will-change: transform` or CSS `scale(1.8)` on a `1×` DOM layer.
    - **Fix:** Render typography at native display size or `2×` offscreen canvas; remove `will-change: transform` when idle.
11. **Symptom:** `EPERM: operation not permitted, mkdir` in Windows sandboxed Node runs.
    - **Cause:** Transient Windows sandbox mkdir lock.
    - **Fix:** Re-run the same Node command once or twice, or pre-create `output/` directory.
12. **Symptom:** `Error: WebGL2 unavailable` in headless Chrome.
    - **Cause:** Missing SwiftShader/ANGLE flags in headless environment without hardware GPU.
    - **Fix:** Include `'--use-gl=angle'`, `'--use-angle=swiftshader'`, `'--enable-webgl'` in `chromium.launch({ args })`.
13. **Symptom:** Audio and video drift out of sync by 1–2 frames at the end of a 60s render.
    - **Cause:** Template duration mismatch vs `totalFrames / fps`.
    - **Fix:** Compute `totalFrames = Math.round(duration * fps)` and step `t = frame / fps` identically for video frames and audio synth.
14. **Symptom:** Chrome opens a visible window instead of headless during CI.
    - **Cause:** Missing `headless: true` in `launch()`.
    - **Fix:** Keep `headless: true` in `render.mjs` and `check_layout_shift.mjs`.

## B. FFmpeg, Recording Prep & Video Verification (15–28)

15. **Symptom:** `prep_recording.mjs --generate-sample` fails with `Unknown input format: 'lavfi'`.
    - **Cause:** `ffmpeg-static` builds on Windows often strip `libavfilter` `testsrc2` / `lavfi` inputs.
    - **Fix:** `prep_recording.mjs` detects `lavfi` failure and pipes synthetic deterministic RGB24 frames via `-f rawvideo -pix_fmt rgb24 -i pipe:0` into `ffmpeg`.
16. **Symptom:** `ffmpeg` or `ffprobe` not found in shell.
    - **Cause:** Neither `ffmpeg-static` nor system `ffmpeg` is on `PATH`.
    - **Fix:** Prepend the `ffmpeg`/`ffprobe` binary folder to `PATH` or install `ffmpeg-static` via `package.json`.
17. **Symptom:** Extracted recording frames have stutter or repeated frames on macOS/OBS `.mov` recordings.
    - **Cause:** Variable Frame Rate (VFR) source video decoded without CFR resampling.
    - **Fix:** `prep_recording.mjs` passes `-vf fps=<fps>` (`vsync cfr`) when generating `frames/frame_%06d.jpg`.
19. **Symptom:** `verify_output.py` fails on Windows with `Python was not found; run without arguments to install from the Microsoft Store`.
    - **Cause:** `python3` resolves to the disabled Windows Store AppExecutionAlias stub while `python` is the real interpreter.
    - **Fix:** `selftest.sh` and `selftest-mix.sh` probe `python3 --version >/dev/null 2>&1` and fall back to `PY=python`.
20. **Symptom:** `verify_output.py` reports duration mismatch (`14.95s` vs `15.00s`).
    - **Cause:** AAC audio encoder priming adds ~21ms padding if `-shortest` or `-t` is omitted.
    - **Fix:** Pass `-t <duration>` and `-shortest` in the FFmpeg mux step (`scripts/render.mjs`).
21. **Symptom:** Output `.mp4` won't play in QuickTime, Slack, or Twitter/X.
    - **Cause:** FFmpeg defaulted to `yuv444p` or omitted `+faststart` moov atom relocation.
    - **Fix:** Always encode with `-c:v libx264 -pix_fmt yuv420p -movflags +faststart`.
22. **Symptom:** `tmix` motion blur ghosts text across hard cuts.
    - **Cause:** `3× tmix` blends adjacent frames (`frames=3:weights='1 2 1'`) across a sharp 1-frame scene cut.
    - **Fix:** Keep hard cuts on exact beat boundaries or disable `tmix` (`--no-tmix`) on single-frame strobe cuts.
23. **Symptom:** `RecordingPlayer.seek()` shows a blank box during the first 10 frames.
    - **Cause:** `srcStart` was negative or exceeded `meta.count / meta.fps`.
    - **Fix:** Clamp frame index inside `RecordingPlayer.seek()` (`Math.max(0, Math.min(count - 1, idx))`).
24. **Symptom:** `verify_output.py` fails with `ffprobe: command not found`.
    - **Cause:** `ffmpeg-static` only bundles `ffmpeg`, not `ffprobe`.
    - **Fix:** Ensure `ffprobe` is on `PATH` (standard FFmpeg install) alongside `ffmpeg`.
25. **Symptom:** `extract_frames.sh` writes 0 PNGs.
    - **Cause:** Requested timestamp exceeds video duration or `output` directory doesn't exist.
    - **Fix:** Clamp beat timestamps `< duration - 0.05` and `mkdir -p` the target directory first.
26. **Symptom:** High memory usage during `RecordingPlayer` preload on a 60s `60fps` recording (`3600` frames).
    - **Cause:** Preloading 3600 full-res `1080p` decoded bitmaps consumes ~30 GB RAM if kept uncompressed.
    - **Fix:** Prep only the trimmed recording range (`30–40s` max) at `30fps` or `1280×720` for inset panels, or preload only used frame indices.
27. **Symptom:** `--audio` mux fails with `Stream map '1:a' matches no streams`.
    - **Cause:** User supplied an `.mp4` with no audio track to `--audio`.
    - **Fix:** Probe audio stream presence first or fall back to the 120 BPM synthesized track.
28. **Symptom:** Git Bash `selftest.sh` fails with `\r: command not found`.
    - **Cause:** CRLF line endings saved in `.sh` scripts.
    - **Fix:** Save `.sh` files with LF (`\n`) line endings.

## C. Layout Shift (`check_layout_shift.mjs`, 29–40)

29. **Symptom:** `check_layout_shift.mjs` reports `CLS: 0.142` on scene transition.
    - **Cause:** Switching a scene container from `display: none` to `display: flex` shifts surrounding flow siblings.
    - **Fix:** Keep all scene layers `display: flex; position: absolute; inset: 0;` and toggle `visibility: visible / hidden` + `opacity`.
30. **Symptom:** `check_layout_shift.mjs` reports `CLS > 0.01` on `OdometerYearRollback` or `PricingCounterCards`.
    - **Cause:** Updating numeric `.textContent` without `font-variant-numeric: tabular-nums` changes character advance width (`1` vs `8`).
    - **Fix:** Add `font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1;` and fixed `min-width` on numeric spans.
31. **Symptom:** Un-sized `<img>` in a recording card causes `CLS: 0.25` when loaded.
    - **Cause:** `<img>` had no `width`/`height` before JPEG decode completed.
    - **Fix:** Set explicit `width` and `height` CSS/HTML attributes on `<img>` and `<canvas>` from `frames/meta.json`.
32. **Symptom:** `check_layout_shift.mjs` flags a shift right after frame 0.
    - **Cause:** `document.fonts.ready` was not awaited inside `window.readyPromise`, so `Google Sans` swapped in at `t = 0.05s`.
    - **Fix:** `await document.fonts.ready` before resolving `window.readyPromise`.
33. **Symptom:** `PerformanceObserver('layout-shift')` returns `0` even though an element visually jumped.
    - **Cause:** `transform` animations do not trigger browser `layout-shift` entries, or the observer was registered after the jump.
    - **Fix:** Register `PerformanceObserver({ type: 'layout-shift', buffered: true })` via `page.addInitScript()` before page load.
34. **Symptom:** `bad-layout.html` unexpectedly passes `check_layout_shift.mjs`.
    - **Cause:** `layout-shift` ignores shifts within `500ms` of user input (`hadRecentInput`), or elements had `position: absolute` so no flow sibling moved.
    - **Fix:** Ensure `bad-layout.html` tests genuine in-flow layout shifts (changing width of an inline/block counter pushing a sibling, plus an un-sized `<img>` inserting after initial layout) driven purely by `setTime(t)` with zero user input.
35. **Symptom:** `good-layout.html` fails with small residual CLS (`0.0002`).
    - **Cause:** `setTime(0)` mutated layout dimensions after initial paint instead of initializing in static HTML/CSS.
    - **Fix:** Set initial dimensions and `visibility: hidden` in CSS before first paint.
36. **Symptom:** Centering a multi-line title with `justify-content: center` shifts line 1 when line 2's text is injected.
    - **Cause:** Dynamic DOM insertion of line 2 changes flex container height.
    - **Fix:** Pre-render all lines in the DOM at `t = 0` with `opacity: 0` and reveal via `opacity`/`transform`.
37. **Symptom:** `CardFlipReveal` causes horizontal scrollbar flash during `rotateY(90deg)`.
    - **Cause:** Rotating 3D card extends outside viewport without `overflow: hidden` on stage.
    - **Fix:** Set `overflow: hidden` on `#stage` / `.scene-root`.
38. **Symptom:** `SensitiveBlurMask` shifts 2px off target during `ZoomToRegion`.
    - **Cause:** Mask placed outside the zoomed recording container instead of inside the same transformed wrapper.
    - **Fix:** Append `SensitiveBlurMask` inside the `innerEl` recording wrapper so it scales identically with the footage.
39. **Symptom:** `CursorHighlight` triggers reflow on every frame.
    - **Cause:** Cursor `<img>`/`<svg>` was in normal flex flow instead of `position: absolute; pointer-events: none;`.
    - **Fix:** `createCursorSvg()` enforces `position: absolute; pointer-events: none; z-index: 20;`.
40. **Symptom:** `check_layout_shift.mjs` hangs on large 60s templates when sampling every frame.
    - **Cause:** Stepping `3600` frames sequentially in Playwright just for CLS check.
    - **Fix:** Sample at `10–15 fps` (`step = 0.1s`) or pass `--fps 10` for CLS verification, which catches every beat transition and state mutation in `< 3s`.

## D. Components, Theming, Shaders & Catalog Consistency (41–54)

41. **Symptom:** Storyboard references an outdated catalog alias and build fails to import it.
    - **Cause:** Catalog headings drifted from the actual `.js` filenames in `assets/components/`.
    - **Fix:** Run `node scripts/check_components.mjs` to enforce 1:1 naming (`StompShaderBg`, `ModularPanelSystem`, `Shaders`, `LyricEffects`, `CatmullRibbonWeave`, `RecordingWrapper`).
42. **Symptom:** `CountdownArcScatter` referenced in `45s-swiss-flythrough.md` and `11-style-packs.md` had no implementation file.
    - **Cause:** Spec existed in `Prompt-Lib/video-shotcraft/source/countdown-arc-scatter.md` without an extracted `.js` component.
    - **Fix:** Extracted `assets/components/CountdownArcScatter.js` and documented entry `#35` in `02-animation-catalog.md`.
43. **Symptom:** Component ignores pack theme colors and renders `#F2381A` orange on a dark aurora video.
    - **Cause:** Component didn't call `themeHelper.resolveTheme(theme)` or hardcoded defaults in CSS.
    - **Fix:** All 41 renderable components now accept `render(t, params, theme)` and call `resolveTheme(theme)`.
44. **Symptom:** `StompShaderBg` stays red/blue (`mode: 1`) despite passing `theme: { bg: "#F4F1EA" }`.
    - **Cause:** `u_mode 1..6` are `FIXED_PALETTE_MODES` with hardcoded GLSL gradients.
    - **Fix:** Pass `mode: 0` (solid) to use `theme.bg` via `u_solid`, or pass an explicit shader mode (`1..6`) intentionally.
45. **Symptom:** `Shaders.js` aurora blobs look invisible against dark background.
    - **Cause:** `theme.accentDark` / `theme.accent` omitted, falling back or mismatched luminance.
    - **Fix:** Provide `darkBase`, `emerald` (`accentDark`), and `lime` (`accent`) in `theme` or use the `aurora-dark` pack defaults (`#091015`, `#0E6B4E`, `#85F758`).
46. **Symptom:** `LyricEffects` (`WATER_DROPLET_FRAG_SRC`) blurs UI text inside a recording beat.
    - **Cause:** Droplet refraction displaces UVs by `0.016 * u_grunge` + 5-tap blur.
    - **Fix:** Never apply `WATER_DROPLET_FRAG_SRC` to screen recordings; use it only for `glass-lyric` title/quote beats.
47. **Symptom:** `ModularPanelSystem` `*word*` accent renders blue (`#3E72FF`) on a red `showreel` video.
    - **Cause:** `.ty-blue` CSS class uses Apple blue gradient unless overridden by `theme.accent`.
    - **Fix:** Override `.ty-blue` background/color with `theme.accent` when mixing `apple-panels` into a non-blue dominant pack.
48. **Symptom:** `FastCascadeOversizedZoom` throws `Cannot read properties of undefined (reading 'seek')`.
    - **Cause:** Called `render(t, params)` without passing `ctrl` from `buildZoomTimeline(gsap, cfg, S)`.
    - **Fix:** Construct `const ctrl = buildZoomTimeline(gsap, cfg, S)` once at init, then call `render(t, { ctrl }, theme)`.
49. **Symptom:** `CatmullRibbonWeave` pinches sharp corners on tight loops.
    - **Cause:** Uniform Catmull-Rom spline instead of centripetal (`alpha = 0.5`).
    - **Fix:** Keep `Math.sqrt(dist(p0, p1))` centripetal knot spacing in `sampleSpline()`.
50. **Symptom:** `CardFlipReveal` shows mirrored backwards text on the back face.
    - **Cause:** Missing `backface-visibility: hidden` + `transform: rotateY(180deg)` on `.card-back`.
    - **Fix:** Keep `opacity` swap at `deg >= 90` (`CardFlipReveal.js:L17-18`) and pre-rotate back face `180deg`.
51. **Symptom:** `Node` headless check (`check_components.mjs`) throws `ReferenceError: document is not defined`.
    - **Cause:** Components like `CursorHighlight`, `DeviceBrowserFrame`, `MobileFrame`, `SensitiveBlurMask` call `document.createElement` if invoked directly without `els`.
    - **Fix:** `check_components.mjs` provides a minimal `globalThis.document` shim when running in Node.
52. **Symptom:** `BrandFrameSnap` border snap flickers over 2 frames.
    - **Cause:** CSS `transition: border-color` left on the frame element.
    - **Fix:** Remove CSS transitions; `t >= cfg.snapTime` must snap in 1 frame.
53. **Symptom:** `CountdownArcScatter` non-hero numbers disappear before scattering.
    - **Cause:** Angle exceeds `70°` fade threshold (`op = clamp((70 - |pa|) / 22)`).
    - **Fix:** Keep `stepDeg: 24` and `heroIndex: 6` so neighbors stay within `±70°` until scatter.
54. **Symptom:** `GoogleBoardOrbitAndIris` icons look pixelated at `1080p`.
    - **Cause:** Rendered at `1×` instead of `2×` supersampled `2560×1440` offscreen canvas.
    - **Fix:** Maintain `2×` backing store scale on canvas renderers.

## E. Fonts, Audio & Storyboard Compliance (55–62)

55. **Symptom:** Render falls back to Times New Roman / Arial in offline container.
    - **Cause:** Template used Google Fonts `<link href="https://fonts.googleapis.com/...">` instead of local `assets/fonts/fonts.css`.
    - **Fix:** Always `@import` local `.woff2` files from `assets/fonts/fonts.css` (`Google Sans`, `JetBrains Mono`, `Playfair Display`, `Bebas Neue`).
56. **Symptom:** Hard light-to-dark cut feels jarring at `t = 12.00s`.
    - **Cause:** Switched directly from `showreel` (`#F4F1EA`) to `dark-keynote` (`#0B0D12`) without a bridge.
    - **Fix:** Insert `ScaleDownPivotOrbCollapse`, `DirectionalWipeAndFold`, or `BottomPushStackWipe` across `0.36–0.87s` (`12-mixing-rules.md`).
57. **Symptom:** Viewer cannot read UI callout before beat cuts away.
    - **Cause:** Beat duration `< 1.5s` held `> 8` words of copy.
    - **Fix:** Limit fast beats (`< 1.5s`) to `1–4` punchy words; reserve `3.0–4.5s` for recording segments with callouts.
58. **Symptom:** Synth 120 BPM track sounds clipped on beat 1.
    - **Cause:** Kick + sub + clap summed above `1.0` without soft limiter.
    - **Fix:** Keep master gain at `0.75` and `tanh` soft-clip inside the synth generator (`scripts/render.mjs`).
59. **Symptom:** `selftest.sh` fails on `verify_output.py` because `output/` has stale frames from an earlier run.
    - **Cause:** Previous `render.mjs` run left extra PNGs in `output/frames/`.
    - **Fix:** `render.mjs` cleans/recreates its temp frame directory per run, and `selftest` cleans `output/` after verifying.
60. **Symptom:** Storyboard fails QA on pack count (`4` packs used in `30s`).
    - **Cause:** Mixing `showreel`, `kinetic-type`, `apple-panels`, and `ribbon` in one short film.
    - **Fix:** Enforce max `3` packs (`1` dominant `60–70%`, `1` secondary `20–30%`, max `1` accent `< 10%`).
61. **Symptom:** Recording cursor and click ripple target wrong button on `1440p` recording.
    - **Cause:** Coordinates were hardcoded for `1920×1080` instead of normalized `(fx, fy)` (`0..1`) or scaled by `meta.w / meta.h`.
    - **Fix:** Read `frames/meta.json` (`w`, `h`) and map normalized `(fx, fy)` to canvas pixels.
62. **Symptom:** `SKILL.md` exceeds 200-line limit when adding new rules.
    - **Cause:** Inline details added to `SKILL.md` instead of `references/*.md`.
    - **Fix:** Keep `SKILL.md` strictly `< 200` lines (routing table + workflow) and place all rules/specs in `references/`.
