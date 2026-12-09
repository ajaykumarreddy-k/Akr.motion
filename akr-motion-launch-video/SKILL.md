---
name: akr-motion-launch-video
description: "Turn a screen recording into a polished, deterministic, frame-by-frame launch video in the Akr.motion visual style using only this codebase's custom animations and tokens. Triggers: launch video, product video, screen recording to video, promo, Akr.motion style, animated demo."
---

# `akr-motion-launch-video`

Produce deterministic, 60 FPS launch videos from screen recordings using **only** `akr-motion`'s audited animations, 11 Style Packs, `video-shotcraft` & `lemo-opuscar` shot grammar, easings, WebGL2 shaders, and Playwright + FFmpeg pipeline.

## Hard Rules

1. **Zero invented animations or tokens.** Every animation, easing, color, font, and layout primitive must come from [references/02-animation-catalog.md](references/02-animation-catalog.md) and [references/11-style-packs.md](references/11-style-packs.md).
2. **Deterministic frame-by-frame rendering.** Drive all motion from `window.seek(t)` and `RecordingPlayer` frame sequences. Never use `<video>`, `Date.now()`, unseeded `Math.random()`, CSS `@keyframes`, or `requestAnimationFrame` loops.
3. **Run scripts — never guess.** Inspect the user's recording with `scripts/analyze_recording.py` and `scripts/detect_scenes.py` before storyboarding.
4. **Mix intentionally & unslop.** Follow [references/12-mixing-rules.md](references/12-mixing-rules.md) (1 dominant `60–70%`, 1 secondary `20–30%`, max 1 accent `<10%`, max 3 packs, 1 locked palette, light↔dark only via bridge) and [references/14-unslop.md](references/14-unslop.md).
5. **Hook within 3 seconds & approval before build.** Present 3 Style Directions first, then present the storyboard table (with `Pack` column) for approval before composing code.

---

## 10-Step Enforced Workflow

1. **INTAKE** — Ask only for what is missing: recording path, product name & tagline, target length (`15s`/`30s`/`45s`/`60s`), platform (`16:9`/`9:16`/`1:1`), audience, brand assets (logo, accent hex, font), audio preference (120 BPM synth, custom file, or mute).
2. **ANALYZE** — Run `python3 scripts/analyze_recording.py <video>` and `python3 scripts/detect_scenes.py <video>` (plus `transcribe_audio.py` if audio present). Extract duration, resolution, FPS, scene cuts, UI regions, and zoom-worthy moments.
3. **STYLE DIRECTION** — Propose **3 distinct directions** from all 11 packs in [references/11-style-packs.md](references/11-style-packs.md) & [references/12-mixing-rules.md](references/12-mixing-rules.md) and wait for the user's pick:
   - **Option A (Safe):** e.g., `showreel` (70%) + `apple-panels` (30%) or `dark-keynote` (70%) + `blueprint` (30%)
   - **Option B (Bold):** e.g., `aurora-dark` (65%) + `kinetic-type` (25%) + `ribbon` (10%) or `swiss-motion` (65%) + `cinematic-3d` (35%)
   - **Option C (Mix Your Own):** let the user pick dominant + secondary packs
4. **STORYBOARD** — Draft a beat table (`Beat | Time | Dur | Pack | Recording Segment | On-Screen Text | Catalog Animation | Easing / Spring | Transition / Bridge`) with a `<3.0s` hook. Present for approval.
5. **COMPOSE** — Prep recording via `node scripts/prep_recording.mjs`, then assemble from `assets/templates/`, `assets/tokens/packs/`, and `assets/components/` passing `theme` to `render(t, params, theme)`.
6. **SELF-REVIEW (UNSLOP & LAYOUT)** — Scan the composition against [references/14-unslop.md](references/14-unslop.md) and [references/15-layout-stability.md](references/15-layout-stability.md), and run `node scripts/check_layout_shift.mjs`. Fix all issues before rendering.
7. **RENDER** — Run `node scripts/render.mjs --check-layout` (portable Playwright + FFmpeg `libx264` `yuv420p` `+faststart` with `3× tmix` and `--audio` or 120 BPM synth).
8. **VERIFY** — Run `bash scripts/extract_frames.sh` and `python3 scripts/verify_output.py`. Check all beat frames against [references/08-qa-checklist.md](references/08-qa-checklist.md).
9. **REVISE** — Edit the storyboard table first on any feedback/QA failure, then update code and re-render.
10. **DELIVER** — Hand over final `.mp4`, source folder, approved storyboard, and exact render command.

---

## Reference Routing Table

| Task | Read This Reference |
| :--- | :--- |
| Design tokens, typography scale, contrast | [references/01-style-guide.md](references/01-style-guide.md) |
| All 35 audited animations + 6 wrappers | [references/02-animation-catalog.md](references/02-animation-catalog.md) |
| Springs, easing curves, BPM grid, staggers | [references/03-easing-and-timing.md](references/03-easing-and-timing.md) |
| Aspect ratios, safe areas, panels, transitions | [references/04-layout-and-composition.md](references/04-layout-and-composition.md) |
| Storyboard patterns (`15s` / `30s` / `45s` / `60s`) | [references/05-storyboard-patterns.md](references/05-storyboard-patterns.md) |
| Frame-sequence player, frames, zoom, blur | [references/06-recording-integration.md](references/06-recording-integration.md) |
| Playwright + FFmpeg + Web Audio pipeline | [references/07-render-pipeline.md](references/07-render-pipeline.md) |
| Frame-by-frame, unslop & layout QA gates | [references/08-qa-checklist.md](references/08-qa-checklist.md) |
| Visual & technical Do's and Don'ts | [references/09-do-and-dont.md](references/09-do-and-dont.md) |
| Common render, font, WebGL2 & FFmpeg fixes | [references/10-troubleshooting.md](references/10-troubleshooting.md) |
| 11 Style Packs (`showreel`, `dark-keynote`, etc.) | [references/11-style-packs.md](references/11-style-packs.md) |
| Pack × Pack matrix, 60/30/10 rule, bridges | [references/12-mixing-rules.md](references/12-mixing-rules.md) |
| Shot, camera & style library (`video-shotcraft` + `lemo`) | [references/13-shot-library.md](references/13-shot-library.md) |
| Anti-AI-look ("unslop") & font pairing rules | [references/14-unslop.md](references/14-unslop.md) |
| Layout stability (`fix-layout-shift`) & CLS check | [references/15-layout-stability.md](references/15-layout-stability.md) |
