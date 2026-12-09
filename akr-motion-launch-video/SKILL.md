---
name: akr-motion-launch-video
description: "Turn a screen recording into a polished, deterministic, frame-by-frame launch video in the Akr.motion visual style using only this codebase's custom animations and tokens. Triggers: launch video, product video, screen recording to video, promo, Akr.motion style, animated demo."
---

# `akr-motion-launch-video`

Produce deterministic, 60 FPS launch videos from screen recordings using **only** `akr-motion`'s audited animations, design tokens, easings, WebGL2 shaders, and Playwright + FFmpeg pipeline.

## Hard Rules

1. **Zero invented animations or tokens.** Every animation, easing, color, font, and layout primitive must come from [references/02-animation-catalog.md](references/02-animation-catalog.md) and [references/01-style-guide.md](references/01-style-guide.md). If a requested effect does not exist, state that explicitly and propose the closest catalog match.
2. **Deterministic frame-by-frame rendering.** Drive all motion from `window.seek(t)` or paused `gsap.timeline({ paused: true }).seek(t, false)`. Never use `Date.now()`, `Math.random()` without a deterministic hash/seed, CSS `@keyframes`, or `requestAnimationFrame` loops during render.
3. **Run scripts — never guess.** Always inspect the user's screen recording with `scripts/analyze_recording.py` and `scripts/detect_scenes.py` before storyboarding.
4. **Hook within 3 seconds.** Open with a kinetic hook (`< 3.0s`) before diving into product UI.
5. **Approval before build.** Present the beat-by-beat storyboard table and wait for user approval before composing code.

---

## 8-Step Enforced Workflow

1. **INTAKE** — Ask only for what is missing:
   - Screen recording file path (MP4/MOV/WebM)
   - Product name & 1-line tagline
   - Target length (`15s` teaser, `30s` launch, `60s` full)
   - Target platform (`YouTube 16:9`, `X/LinkedIn 16:9 or 1:1`, `Reels/Shorts 9:16`)
   - Target audience
   - Brand assets (logo SVG/PNG, primary accent hex, custom font if any)
   - Music or voiceover preference (synthesized 120 BPM Web Audio track, custom audio file, or mute)
2. **ANALYZE** — Run `python scripts/analyze_recording.py <video>` and `python scripts/detect_scenes.py <video>` (plus `scripts/transcribe_audio.py` if audio is present). Extract duration, resolution, FPS, audio presence, scene cuts, key frames, UI regions, cursor/activity zones, and zoom-worthy moments.
3. **STORYBOARD** — Draft a beat table (`Beat | Time | Duration | Recording Segment | On-Screen Text | Catalog Animation | Easing / Spring | Transition`) using [references/05-storyboard-patterns.md](references/05-storyboard-patterns.md). Ensure a hook lands within `0.00–3.00s`. Present to the user for approval.
4. **COMPOSE** — Assemble the HTML/JS composition from `assets/templates/`, `assets/tokens/`, and `assets/components/` using **only** catalog animations and exact tokens. Wrap recording segments using [references/06-recording-integration.md](references/06-recording-integration.md).
5. **RENDER** — Execute deterministic frame-by-frame rendering via `node scripts/render.mjs` (Playwright + headless Chrome + FFmpeg `libx264` `yuv420p` `+faststart`, with optional `3×` subframe `tmix` motion blur). See [references/07-render-pipeline.md](references/07-render-pipeline.md).
6. **VERIFY** — Run `bash scripts/extract_frames.sh` (or `ffmpeg`) at beat midpoints and `python scripts/verify_output.py <out.mp4>`. Inspect every beat frame against [references/08-qa-checklist.md](references/08-qa-checklist.md).
7. **REVISE** — On any feedback or QA failure, edit the **storyboard table first**, then update the composition code, re-render, and re-verify.
8. **DELIVER** — Hand over:
   - Final `.mp4` path
   - Source composition folder
   - Approved storyboard markdown
   - Exact reproducible render command

---

## Reference Routing Table

| Task | Read This Reference |
| :--- | :--- |
| Colors, typography, shadows, radii, brand rules | [references/01-style-guide.md](references/01-style-guide.md) |
| All 25 audited animations, props, timings, snippets | [references/02-animation-catalog.md](references/02-animation-catalog.md) |
| Springs, easing curves, BPM grid, staggers | [references/03-easing-and-timing.md](references/03-easing-and-timing.md) |
| Aspect ratios, safe areas, panels, scene transitions | [references/04-layout-and-composition.md](references/04-layout-and-composition.md) |
| 15s / 30s / 60s storyboard structures & hooks | [references/05-storyboard-patterns.md](references/05-storyboard-patterns.md) |
| Device frames, zoom-to-region, cursor, ripples, blur | [references/06-recording-integration.md](references/06-recording-integration.md) |
| Playwright + FFmpeg + Web Audio + WebCodecs pipeline | [references/07-render-pipeline.md](references/07-render-pipeline.md) |
| Frame-by-frame inspection & technical QA gates | [references/08-qa-checklist.md](references/08-qa-checklist.md) |
| Visual & technical Do's and Don'ts | [references/09-do-and-dont.md](references/09-do-and-dont.md) |
| Common render, font, WebGL2 & FFmpeg fixes | [references/10-troubleshooting.md](references/10-troubleshooting.md) |
