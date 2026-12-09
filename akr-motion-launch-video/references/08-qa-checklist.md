# 08 — QA Checklist (Pre-Delivery Verification)

Run `scripts/extract_frames.sh` (or `ffmpeg`) to extract 1 frame per beat midpoint + transition frames, and run `scripts/verify_output.py` on the final MP4. **Every single gate below must pass before delivery.**

---

## 1. Automated Technical Gates (`scripts/verify_output.py`)

Run:
```bash
python scripts/verify_output.py output/launch_final.mp4 --width 1920 --height 1080 --fps 60 --duration 30.0
```
- [ ] **Video Codec:** `h264` (`avc1`), never `vp9` or `hevc` unless explicitly requested.
- [ ] **Pixel Format:** `yuv420p` (required for X, LinkedIn, QuickTime, Safari, iOS).
- [ ] **Resolution:** Exact even dimensions matching target (`1920×1080`, `1080×1920`, `1080×1080`, or `1440×1152`).
- [ ] **Frame Rate:** Constant `60.00` fps (or `30.00` for draft); zero VFR drift.
- [ ] **Duration:** Within `±0.15s` of storyboard total duration.
- [ ] **Faststart Atom:** `-movflags +faststart` present so web players start immediately.
- [ ] **Audio Stream (when audio enabled):** `aac` `48000 Hz` stereo (`192 kbps`), peak `<= -1.0 dBFS`, music ducked `-12 dB` during voiceover.

---

## 2. Visual & Motion Gates (Inspect Extracted Beat PNGs)

Extract beat frames:
```bash
bash scripts/extract_frames.sh output/launch_final.mp4 output/qa_frames 1.0
```
Inspect every extracted PNG against these gates:
- [ ] **3-Second Hook:** Hook text + through-line orb motion clearly visible by `t = 1.5s`, first scene cut by `<= 3.0–4.0s`.
- [ ] **Bundled Font Rendering:** `assets/fonts/fonts.css` loaded cleanly before frame 0 (`document.fonts.ready`). Zero fallback Arial/Times frames.
- [ ] **Safe Areas:** All headlines, callouts, and UI cards sit inside `86%` width (`134px` L/R margin at 1920px) and `180px` top / `220px` bottom on `9:16` Reels/Shorts.
- [ ] **Contrast Ratio:** `>= 4.5:1` for body/captions, `>= 3:1` for large display (`#111111` on `#F4F1EA` = `16.4:1`; `#FFFFFF` on `#141210` = `18.1:1`). Over video/image BGs, `bgDimOpacity >= 0.35`.
- [ ] **Zero Overlapping Text:** Outgoing text reaches `opacity: 0` before incoming text enters.
- [ ] **No Blurry Scaled Text:** `#stage` and `.scene` do NOT have `will-change: transform`. WebGL2 text canvases use `2×` or `3×` supersampling.
- [ ] **Recording Fidelity:** Frame-sequence `RecordingPlayer` shows zero black/blank frames, zero seek stutter, crisp cropped edges inside `DeviceBrowserFrame` / `MobileFrame`, and readable zoomed UI targets.
- [ ] **Sensitive Info Blur:** `SensitiveBlurMask` (`blur(14px)`) completely obscures emails, API keys, and billing numbers in every frame.
- [ ] **No Flicker / Frame Pops:** Wipes (`rtl`, `ltr`, `top-down`), `fold`, `orb collapse`, and `zoom-through` transitions complete without 1-frame unstyled flashes.
- [ ] **120 BPM Sync:** Scene cuts land on `0.5s` beat boundaries (`0.0, 2.5, 4.5, ...`) matching `SCENE_HITS` audio transients.
