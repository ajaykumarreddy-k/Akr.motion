# 08 — QA Checklist (Pre-Delivery Verification)

Run `scripts/extract_frames.sh` to extract 1 frame per beat midpoint + transition frames, and run `scripts/verify_output.py` on the final MP4. **Every single gate below must pass before delivery.**

---

## 1. Automated Technical Gates (`scripts/verify_output.py`)

```bash
python3 scripts/verify_output.py output/launch_final.mp4 --width 1920 --height 1080 --fps 60 --duration 30.0
```
- [ ] **Video Codec:** `h264` (`avc1`), never `vp9` or `hevc` unless explicitly requested (`lanch-test-1/src/render-video.mjs:L168`).
- [ ] **Pixel Format:** `yuv420p` (required for X, LinkedIn, QuickTime, Safari, iOS) (`lanch-test-1/src/render-video.mjs:L169`).
- [ ] **Resolution:** Exact even dimensions matching target (`1920×1080`, `1080×1920`, `1080×1080`, or `1440×1152`) (`client-render-shim.js:L72-L73`).
- [ ] **Frame Rate:** Constant `60.00` fps (or `30.00` for draft); zero VFR drift.
- [ ] **Duration:** Within `±0.15s` of storyboard total duration.
- [ ] **Faststart Atom:** `-movflags +faststart` present so web players start immediately (`3d-view-any-site/make-video.mjs:L145`).
- [ ] **Audio Stream (when audio enabled):** `aac` `48000 Hz` stereo (`192 kbps`), peak `<= -1.0 dBFS`, music ducked `-12 dB` during voiceover (`lanch-test-1/src/render-video.mjs:L26, L170`).

---

## 2. Style Pack & Mixing Gates (`references/11-style-packs.md`, `12-mixing-rules.md`)

- [ ] **Max 3 Packs:** Total packs used `<= 3` (1 dominant `60–70%`, 1 secondary `20–30%`, max 1 accent `<10%`).
- [ ] **Palette Consistency:** One locked palette (`--pack-bg`, `--pack-ink`, `--pack-accent`) across the entire video; secondary/accent packs inherit the video's palette.
- [ ] **Bridge Present Between Packs:** Every pack switch uses one of the 5 audited bridges (`Orb Scale Collapse`, `Clip-Path Wipe`, `Directional Wipe / 3D Fold`, `Zoom-Through Match Cut`, or `Dark-Mode / Iris Wipe`).
- [ ] **No Hard Light ↔ Dark Cut:** Zero instantaneous cuts between light (`#F4F1EA` / `#FFFFFF`) and dark (`#091015` / `#111111`) backgrounds without a `0.16–0.50s` bridge.
- [ ] **Dominant Recording Chrome:** All `DeviceBrowserFrame` / `MobileFrame` wrappers use the dominant pack's border, radius, and surface tokens.

---

## 3. Visual & Motion Gates (Inspect Extracted Beat PNGs)

```bash
bash scripts/extract_frames.sh output/launch_final.mp4 output/qa_frames 1.0
```
- [ ] **3-Second Hook:** Hook text + through-line orb or stomp motion clearly visible by `t = 1.5s`, first scene cut by `<= 3.0–4.0s`.
- [ ] **Offline Bundled Fonts:** `assets/fonts/fonts.css` loaded cleanly before frame 0 (`document.fonts.ready`). Zero fallback Arial/Times frames.
- [ ] **Safe Areas:** All headlines, callouts, and UI cards sit inside `86%` width (`134px` L/R margin at 1920px) and `180px` top / `220px` bottom on `9:16` Reels/Shorts (`typography-01/src/layout.js:L17`).
- [ ] **Contrast Ratio:** `>= 4.5:1` for body/captions, `>= 3:1` for large display (`#111111` on `#F4F1EA` = `16.4:1`; `#FFFFFF` on `#091015` = `18.9:1`).
- [ ] **Zero Overlapping Text:** Outgoing text reaches `opacity: 0` before incoming text enters (`Testwebsite01.md:L30`).
- [ ] **No Blurry Scaled Text:** `#stage` and `.scene` do NOT have `will-change: transform`. WebGL2 text canvases use `2×` or `3×` supersampling (`typography-01/src/renderer.js:L109`).
- [ ] **Recording Fidelity:** `RecordingPlayer` frame sequence shows zero blank frames, zero seek stutter, crisp cropped edges, and readable zoomed UI targets.
- [ ] **Sensitive Info Blur:** `SensitiveBlurMask` (`blur(14px)`) completely obscures emails, API keys, and billing numbers in every frame.
- [ ] **120 BPM Sync:** Scene cuts land on `0.5s` beat boundaries matching `SCENE_HITS` audio transients.

---

## 4. Unslop & Layout Stability Gates (`14-unslop.md`, `15-layout-stability.md`, `check_layout_shift.mjs`)

- [ ] **Zero Layout Shift (`CLS <= 0.01`):** `node scripts/check_layout_shift.mjs` passes with `LAYOUT-SHIFT: PASS`.
- [ ] **No AI-Slop Tells:** Zero emoji icons, zero generic purple-blue gradients, zero filler copy (`"Supercharge"`, `"Seamless"`, `"Unlock"`), zero stock glassmorphism on cards.
- [ ] **Font Pairing & Bundling:** Max 2 display/body families + 1 mono, all loaded from `assets/fonts/fonts.css`, `tabular-nums` on all counters/odometers.
- [ ] **Deliberate Asymmetry & Rhythm:** Varied beat durations (`0.25s` punches vs `1.5–4.0s` holds), not a uniform grid of identical cards.
