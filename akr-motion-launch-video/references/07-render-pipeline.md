# 07 — Deterministic Render Pipeline

`akr-motion` supports two deterministic frame-by-frame pipelines:
1. **Local CLI Pipeline (Recommended for Launch Videos):** Playwright + Headless Chrome → `window.seek(t)` → PNG/MJPEG pipe → FFmpeg `libx264` (`+faststart`) with optional `3×` subframe `tmix` motion blur.
2. **Client-Side Browser Pipeline (`Landing-page/public/client-render-shim.js`):** WebCodecs `VideoEncoder` (`avc1.4d002a` / `42001f` / `640028`, `8 Mbps`) + `mp4-muxer` `ArrayBufferTarget`.

---

## 1. CLI Render Parameters (Audited Defaults)

| Parameter | Draft | Final | Source |
| :--- | :--- | :--- | :--- |
| **FPS** | `30` | `60` | `lanch-test-1/src/render-video.mjs:L141-L142` |
| **Subframes (`tmix`)** | `1` (off) | `3` (`tmix=frames=3:weights='1 1 1',fps=60`) | `lanch-test-1/src/render-video.mjs:L143, L162` |
| **Resolution** | `1280×720` or `1920×1080` | `1920×1080` (16:9), `1080×1920` (9:16), `1440×1152` (3D) | `lanch-test-1:L152`, `3d-view:L121` |
| **Video Codec** | `libx264`, `yuv420p` | `libx264`, `yuv420p`, `-movflags +faststart` | `lanch-test-1:L168-L170` |
| **CRF / Preset** | `20` / `veryfast` | `15–16` / `medium` | `lanch-test-1:L168-L169`, `typography-01/export-cli.mjs:L91` |
| **Audio** | `aac`, `192k`, `48 kHz` stereo | `aac`, `192k`, `48 kHz` stereo | `lanch-test-1:L26, L170`, `3d-view:L142-L143` |

---

## 2. Exact Render Command

```bash
node scripts/render.mjs \
  --entry assets/templates/starter-launch/index.html \
  --config path/to/config.json \
  --out output/launch_final.mp4 \
  --width 1920 \
  --height 1080 \
  --fps 60 \
  --quality final
```

For fast draft preview (`30 fps`, `1×` subframe, `crf 20`):
```bash
node scripts/render.mjs --entry ... --out output/draft.mp4 --quality draft
```

---

## 3. Web Audio 120 BPM Soundtrack Synthesis

`lanch-test-1/src/render-video.mjs:L23-L132` synthesizes a `48 kHz` stereo WAV via `OfflineAudioContext` with:
- DynamicsCompressor (`threshold: -12`, `ratio: 4`) + master gain `0.85`
- Kick drum on every `0.5s` beat (`145 Hz → 42 Hz` exponential ramp)
- High-passed noise hi-hat at `t + 0.25s` (`7500 Hz`)
- Band-passed snare on off-beats (`b % 2 === 1`, `1800 Hz`)
- Sawtooth bass (`110, 87.31, 130.81, 98 Hz`) + triangle pad chords
- Band-pass noise whoosh/hit (`2200 Hz → 300 Hz`) at every timestamp in `SCENE_HITS`

---

## 4. Verification Gate

Always run `python scripts/verify_output.py output/launch_final.mp4 --fps 60 --width 1920 --height 1080 --duration 30.0` after rendering.
