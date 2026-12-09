# 09 — Do's and Don'ts (Codebase-Verified)

## DO
- **DO** drive every frame from `window.seek(t)` or `tl.seek(t, false)` with zero state carried between frames (`recration/lanch-test-1/render/template.html:L1059`).
- **DO** pre-extract screen recordings into a constant-FPS JPEG sequence (`scripts/prep_recording.mjs`) and preload them via `RecordingPlayer` (`assets/components/RecordingPlayer.js`) before frame 0.
- **DO** mix Style Packs intentionally using the `60–70% / 20–30% / <10%` rule (`references/12-mixing-rules.md`) and pass `theme` to `render(t, params, theme)`.
- **DO** bridge every pack switch (and every light ↔ dark switch) with one of the 5 audited bridges (`Orb Collapse`, `Clip-Path Wipe`, `Directional Wipe/Fold`, `Zoom Match-Cut`, `Dark-Mode/Iris Wipe`).
- **DO** use `font-variant-numeric: tabular-nums` on every counter, price wheel, and odometer (`recration/lanch-test-1/render/template.html:L169, L349, L804`).
- **DO** pre-build DOM/SVG elements once at init and mutate attributes/transforms inside `seek(t)` (avoid `innerHTML` thrashing at 60fps, `recration/lanch-test-1/render/template.html:L886`).
- **DO** keep `70%+` negative space on studio canvases (`Prompt-Lib/motion/Testwebsite01.md:L9`).
- **DO** bundle `.woff2` fonts locally (`assets/fonts/fonts.css`) so renders are 100% offline and deterministic.
- **DO** verify beat frames visually (`scripts/extract_frames.sh`) before running a full `60fps` `3× tmix` render (`Prompt-Lib/motion/Testwebsite01.md:L26`).
- **DO** use deterministic hashes (`Math.sin(r * 127.1 + c * 311.7) * 43758.5453`) whenever procedural variation is needed (`recration/lanch-test-1/render/template.html:L910`).

## DON'T
- **DON'T** default every launch video to `showreel` (`#F4F1EA` + `#F2381A`) — propose 3 Style Directions first (`SKILL.md` Step 3).
- **DON'T** use `<video>` elements or `.play()` during headless Playwright rendering — frame-sequence `RecordingPlayer` is mandatory.
- **DON'T** invent new animations, shaders, or easing curves not in `02-animation-catalog.md` and `03-easing-and-timing.md`.
- **DON'T** use `will-change: transform` on elements scaled by the camera — Chrome rasterizes them at `1×` and blurs them on zoom (`Prompt-Lib/motion/Testwebsite01.md:L30`).
- **DON'T** use CSS `@keyframes`, `transition:`, `setInterval`, `setTimeout`, `Date.now()`, or `Math.random()` inside renderable compositions.
- **DON'T** hardcode `#F2381A` or `#F4F1EA` in templates or components — always read `--pack-*` CSS variables or `theme` (`assets/components/themeHelper.js`).
- **DON'T** crossfade two blocks of text on top of each other, or hold a completely static frame for `> 0.5s` (`Prompt-Lib/motion/Testwebsite01.md:L11`).
- **DON'T** hardcode OS-specific paths (`C:\Program Files\...`, `USERPROFILE`, `recration/...`) in scripts.
