# 09 — Visual & Technical Do's and Don'ts (62 Rules)

Every rule below is grounded in this codebase's actual render pipeline, layout-shift checks, style packs, and browser-rendering failures.

---

## A. Determinism & Frame-by-Frame Rendering (1–12)

1. **DO** drive every animation from `window.setTime(t)` (or `render(t, params, theme)`). **DON'T** use `requestAnimationFrame`, `setInterval`, `setTimeout`, or `CSS @keyframes` — Chromium captures frames asynchronously between `setTime(t)` calls and wall-clock timers drift across frames.
2. **DO** use `RecordingPlayer.seek(t, { srcStart, speed, freeze, freezeAt })` backed by a pre-extracted JPEG frame sequence (`frames/frame_%06d.jpg`). **DON'T** embed `<video>` elements — HTML5 `<video>` seeks asynchronously, drops frames under headless capture, and produces non-deterministic decode jitter.
3. **DO** preload every required JPEG frame inside `window.readyPromise` before returning. **DON'T** lazy-load frames during capture — half-decoded frames flash black or stale.
4. **DO** use deterministic hashes (`hash21`, `hash22` in `LyricEffects.js`) or seeded PRNG (`mulberry32`). **DON'T** call `Math.random()` inside `render(t)`.
5. **DO** set `preserveDrawingBuffer: true` on every WebGL2 context (`StompShaderBg.js`, `Shaders.js`). **DON'T** omit it — headless Playwright screenshots read after a microtask return blank transparent canvases when `preserveDrawingBuffer` is `false`.
6. **DO** clamp progress inputs with `clamp(x, 0, 1)` before passing them to easing functions. **DON'T** pass unclamped negative or `> 1` `t` ratios into `easeOutBack` or `lerp` — overshoot formulas explode outside `[0, 1]`.
7. **DO** render at a fixed integer `fps` (`60` default, `30` acceptable for heavy WebGL2) with `t = frameIndex / fps`. **DON'T** sample variable frame deltas.
8. **DO** include `--scale 2` (`deviceScaleFactor`) or `2×` supersampled offscreen canvases for fine vector icons (`GoogleBoardOrbitAndIris.js`). **DON'T** upscale a `720p` DOM stage to `1080p` via CSS `transform: scale(1.5)` — text turns soft.
9. **DO** await `document.fonts.ready` inside `window.readyPromise`. **DON'T** start frame 0 before local `.woff2` fonts finish rasterizing — font swaps mid-render trigger `CLS > 0` and text jumps.
10. **DO** pass `{ ... }` explicit `theme` overrides into `render(t, params, theme)` so `themeHelper.resolveTheme(theme)` resolves tokens consistently. **DON'T** hardcode `#F2381A` or `#F4F1EA` inside reusable components or templates.
11. **DO** pause GSAP timelines (`gsap.timeline({ paused: true })`) and call `tl.seek(t, false)`. **DON'T** let GSAP auto-play on mount.
12. **DO** clean up `output/` and `__pycache__/` scratch artifacts after verification. **DON'T** ship gigabytes of intermediate JPEG frames inside skill bundles.

## B. Layout Stability & Zero-CLS (`fix-layout-shift`, 13–24)

13. **DO** toggle `visibility: visible` / `visibility: hidden` on scene containers while keeping `display: flex` (or `block`) fixed from frame 0. **DON'T** toggle `display: none` <-> `display: flex` mid-timeline — it triggers layout-shift entries on every scene cut.
14. **DO** pre-render stacked text layers and cross-fade via `opacity` and `transform`. **DON'T** mutate `el.textContent` on flow-positioned elements during `setTime(t)` — changing glyph widths reflows siblings and fails `check_layout_shift.mjs`.
15. **DO** apply `font-variant-numeric: tabular-nums` to every odometer, timer, and price counter (`OdometerYearRollback`, `VerticalPriceWheel`, `PricingCounterCards`). **DON'T** animate proportional digits (`1` vs `8`) without fixed character widths.
16. **DO** set explicit `width` and `height` attributes (or fixed CSS dimensions + `aspect-ratio`) on `<img>`, `<canvas>`, and `RecordingPlayer` containers before frame 0. **DON'T** let un-sized media load asynchronously and push captions down.
17. **DO** animate only compositor-friendly properties (`transform`, `opacity`, `clip-path`, `filter`). **DON'T** animate `width`, `height`, `top`, `left`, `margin`, or `padding` on elements participating in document flow.
18. **DO** position moving cursors (`CursorHighlight`), click ripples (`RecordingWrapper.applyClickRipple`), and callout badges (`RecordingWrapper.applyCalloutBadge`) with `position: absolute` inside a `position: relative; overflow: hidden` stage. **DON'T** place them in normal flow.
19. **DO** reserve fixed height for multi-line headlines using `min-height` or `position: absolute` centered containers. **DON'T** let wrapping lines shift vertically as words reveal (`HeroTitleOverlay`, `LyricEffects`).
20. **DO** run `node scripts/check_layout_shift.mjs` (`--check-layout`) before every full `render.mjs` export. **DON'T** skip layout verification when adding dynamic recording callouts.
21. **DO** keep `will-change: transform` scoped only to elements actively scaling/translating, and avoid scaling rasterized text nodes above `1.0` without re-rasterizing or using vector/canvas when crispness matters. **DON'T** leave `will-change: transform` on static text containers (causes blurry subpixel compositing).
22. **DO** set `overflow: hidden` on masked reveal wrappers (`BraceExpand`, `DirectionalWipeAndFold`). **DON'T** allow clipped children to expand document scrollbars.
23. **DO** use `font-display: block` or `swap` paired with `await document.fonts.ready` in headless capture. **DON'T** rely on fallback system Arial metrics before `Google Sans` loads.
24. **DO** verify both `assets/tests/good-layout.html` (`PASS`) and `assets/tests/bad-layout.html` (`FAIL`) in `selftest.sh` whenever editing `check_layout_shift.mjs`. **DON'T** raise `CLS` thresholds above `0.01` to hide a real reflow bug.

## C. Style Packs, Mixing & Palette Discipline (25–36)

25. **DO** commit to one dominant pack (`60–70%` of beats), at most one secondary pack (`20–30%`), and at most one accent pack (`< 10%`), never exceeding `3` packs per video. **DON'T** cycle through 5+ unrelated aesthetics in 30 seconds.
26. **DO** unify all packs in a video under one shared palette via `theme` overrides (`bg`, `ink`, `accent`, `accentDark`). **DON'T** mix `showreel` orange (`#F2381A`), `apple-panels` blue (`#3E72FF`), and `kinetic-type` lime (`#CFFD00`) in the same film.
27. **DO** insert an explicit bridge component (`ScaleDownPivotOrbCollapse`, `DirectionalWipeAndFold`, `BottomPushStackWipe`, `Shaders` lightMix) between light (`#F4F1EA`) and dark (`#091015`) packs. **DON'T** hard-cut from `#F4F1EA` to `#000000` on adjacent frames.
28. **DO** keep `RecordingPlayer` wrapped in the dominant pack's frame (`DeviceBrowserFrame` for light packs, dark-themed `DeviceBrowserFrame` or `DarkKeynoteStage` for dark packs). **DON'T** switch browser frame chrome styles between consecutive recording beats.
29. **DO** check `FIXED_PALETTE_MODES` (`StompShaderBg` modes `1–6`) and `FIXED_PALETTE_SHADER` (`LyricEffects`) before mixing — use `StompShaderBg` `mode: 0` (solid `theme.bg`) when matching a non-shader pack's exact hex background. **DON'T** assume `fluid1..4` automatically recolor to `theme.accent`.
30. **DO** pair `CountdownArcScatter` with `SwissMotionGrid` and `BeforeAfterSliderScrub` under the `swiss-motion` pack (`#F4F1EA` / `#111111` / `#FF3B30`). **DON'T** overlay `CountdownArcScatter` on busy WebGL fluid shaders.
31. **DO** limit font families to at most `2` display/text families + `1` monospace (`JetBrains Mono`) per video. **DON'T** mix `PlayfairDisplayBlack`, `BebasNeue`, and `SixCaps` in the same composition.
32. **DO** bundle all `.woff2` fonts in `assets/fonts/` and reference them via local `@font-face` (`fonts.css`). **DON'T** load Google Fonts over HTTPS at render time.
33. **DO** maintain `>= 4.5:1` contrast for body/UI labels and `>= 3:1` for `>= 48px` display headlines. **DON'T** place `#8A9A95` muted text over light `#F4F1EA` backgrounds.
34. **DO** keep `ScaleDownPivotOrbCollapse` or a `0.3–0.6s` breathing beat between dense problem scenes and the brand reveal. **DON'T** jump straight from error terminals (`SplitTerminalErrorBridge`) into pricing cards.
35. **DO** match audio tempo (`120 BPM` = `0.50s` grid) with major beat cuts (`0.50s`, `1.00s`, `1.50s`, `2.50s`). **DON'T** place visual slams off-grid by arbitrary `0.17s` offsets unless intentional syncopation.
36. **DO** use `CrashZoomPunch` sparingly (max `2` times in `30s`) to spotlight decisive clicks or metrics. **DON'T** punch-zoom every single beat.

## D. Anti-AI-Slop ("Unslop", 37–48)

37. **DO** pull every headline, metric, button label, and terminal command directly from the user's screen recording (`"PR #418: auth.ts"`, `"pool.go:142"`, `"$0.002 / run"`). **DON'T** use generic filler copy (`"Supercharge your workflow"`, `"Seamless AI experience"`, `"Unlock the future"`).
38. **DO** use deliberate asymmetry and scale contrast (`108px` hero vs `18px` mono badge) from `01-style-guide.md`. **DON'T** center-align every text block in symmetric 3-column rounded cards with soft drop shadows.
39. **DO** vary beat durations (`0.6s` stomp -> `2.5s` orb -> `4.0s` zoomed recording -> `1.2s` freeze) to create pacing rhythm. **DON'T** give every beat an identical `2.0s` duration and identical `0.1s` fade-up stagger.
40. **DO** use sharp vector icons or clean mono pills from the audited components. **DON'T** decorate feature cards with stock emoji (`🚀`, `✨`, `🔥`, `💡`).
41. **DO** use `01-style-guide.md` paper/dark surfaces (`#F4F1EA`, `#091015`, `#0B0D12`) with crisp `1–1.5px` borders (`#DCD6CC`). **DON'T** default to generic purple-to-blue gradients or frosted-white stock glassmorphism on everything.
42. **DO** reveal hooks within the first `3.00s` using concrete tension (`"03 failed"`, `"19 glue scripts"`, `"Deployments stalled"`). **DON'T** spend `5s` fading in a slow logo before showing why the product matters.
43. **DO** drive motion with intent: anticipation, overshoot (`easeOutBack` / `spring(180, 14)`), and crisp settle (`easeOutExpo`). **DON'T** use default CSS `linear` or `ease` for UI entrances.
44. **DO** verify every beat frame looks intentionally art-directed at full `1080p` before delivering. **DON'T** ignore clipped edge text or overlapping callouts.
45. **DO** use real numeric data from the recording in `PricingCounterCards` and `VerticalPriceWheel`. **DON'T** invent fake `10x` / `99.9%` claims not backed by the recording or user brief.
46. **DO** anchor `ClickRipple` and `CursorHighlight` to actual pixel coordinates measured from the extracted recording frames. **DON'T** place cursor clicks over empty whitespace.
47. **DO** mask API keys, emails, customer PII, and internal URLs with `SensitiveBlurMask` (`14px` blur). **DON'T** ship unredacted credentials in demo videos.
48. **DO** keep on-screen captions `<= 6 words` per beat during fast (`< 1.5s`) cuts. **DON'T** force viewers to read full paragraphs over moving UI.

## E. Screen Recording Integration & Pipeline Hygiene (49–62)

49. **DO** run `scripts/prep_recording.mjs` first to normalize VFR screen recordings (QuickTime, OBS, Loom) into constant-fps `frames/frame_%06d.jpg` + `frames/meta.json`. **DON'T** feed raw variable-fps `.mov`/`.mp4` files directly into `render.mjs`.
50. **DO** cap recording playback segments to `3.5–5.5s` max before changing camera zoom (`RecordingWrapper.applyZoomToRegion`), speed (`SpeedRamp`), or panel layout (`ModularPanelSystem`). **DON'T** leave a static `1.0×` full-screen recording running untouched for `12s`.
51. **DO** zoom `1.7–2.2×` onto the active button, modal, or diff hunk with `easeInOutCubic`. **DON'T** zoom past `2.4×` on `1080p` source footage (pixelation becomes obvious).
52. **DO** cap low-res (`720p`) recordings at `1.25×` max scale inside a `ModularPanelSystem` inset card (`728×406`). **DON'T** stretch `720p` footage edge-to-edge on a `1920x1080` canvas.
53. **DO** place `9:16` mobile recordings inside `MobileFrame` on the right (`x: +340px`) paired with kinetic copy on the left in `16:9` landscape videos. **DON'T** blur-pillarbox a vertical phone recording without framing.
54. **DO** pan a `16:9` desktop recording horizontally (`fx: 0.25 -> 0.75`) when rendering a `9:16` vertical cut. **DON'T** shrink a `16:9` desktop UI into an unreadable `1080×608` strip in vertical Reels.
55. **DO** use `FreezeFrame` (breath scale `1.0 -> 1.02`) when holding a decisive UI state (`"Deploy to prod"`, `"pool.go:142"`) for `0.8–1.5s`. **DON'T** let the cursor jitter during a hold.
56. **DO** use `SpeedRamp` (`2.0× -> 1.0×` over `0.3s`) to breeze through typing/loading spinners and land at `1.0×` right before the click. **DON'T** speed up actual button clicks to `3×`.
57. **DO** launch Chrome with `channel: 'chrome'` first in Playwright (`render.mjs`, `check_layout_shift.mjs`), falling back to bundled Chromium only if system Chrome is absent. **DON'T** default to `chromium_headless_shell` on Windows (hangs on `page.screenshot()`).
58. **DO** resolve `ffmpeg` and `ffprobe` portably via `ffmpeg-static` or `PATH` (with `rawvideo` pipe fallback when `lavfi` is missing in `ffmpeg-static`). **DON'T** hardcode user-specific absolute paths in scripts.
59. **DO** decode ES module script paths with `fileURLToPath(import.meta.url)` rather than `new URL(...).pathname`. **DON'T** break when the workspace path contains spaces (e.g., `port vid`).
60. **DO** keep all components listed in `references/02-animation-catalog.md` 1:1 with files in `assets/components/` and verify with `node scripts/check_components.mjs`. **DON'T** invent unverified alias names in storyboards that have no matching `.js` file.
61. **DO** mux `--audio <file>` with `-c:a aac -b:a 192k` (or the 120 BPM synth fallback) and `-movflags +faststart`. **DON'T** deliver silent `mp4` launch videos unless explicitly requested.
62. **DO** run `scripts/verify_output.py`, `scripts/extract_frames.sh`, `scripts/selftest.sh`, and `scripts/selftest-mix.sh` after every pipeline change. **DON'T** declare a render complete without inspecting extracted beat frames.
