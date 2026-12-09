#!/usr/bin/env bash
# Mixed-pack self-test: renders 12s mixing 2 packs (kinetic-type + DeviceBrowserFrame) + RTL wipe bridge,
# verifies MP4 specs, and extracts 1 frame per beat.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
FRAMES_DIR="$SKILL_DIR/assets/templates/starter-launch/frames"
OUT_MP4="$SKILL_DIR/output/selftest_mix.mp4"
BEAT_DIR="$SKILL_DIR/output/mix_beats"
if command -v python3 >/dev/null 2>&1 && python3 --version >/dev/null 2>&1; then
  PY=python3
else
  PY=python
fi

echo "=== [1/4] Prepping sample recording (testsrc2 -> JPEG frame sequence) ==="
node "$SCRIPT_DIR/prep_recording.mjs" \
  --generate-sample \
  --out-dir "$FRAMES_DIR" \
  --fps 60 \
  --duration 4.0 \
  --width 1280 \
  --height 720

echo "=== [2/5] Checking layout shift (check_layout_shift.mjs) ==="
node "$SCRIPT_DIR/check_layout_shift.mjs" \
  --entry "$SKILL_DIR/assets/templates/kinetic-type-led/index.html" \
  --width 1920 \
  --height 1080 \
  --fps 30 \
  --duration 12.0

echo "=== [3/5] Rendering 12s mixed-pack template (kinetic-type + rtl bridge + recording) ==="
node "$SCRIPT_DIR/render.mjs" \
  --entry "$SKILL_DIR/assets/templates/kinetic-type-led/index.html" \
  --out "$OUT_MP4" \
  --width 1920 \
  --height 1080 \
  --fps 60 \
  --duration 12.0 \
  --quality final

echo "=== [4/5] Extracting 1 frame per beat ==="
bash "$SCRIPT_DIR/extract_frames.sh" "$OUT_MP4" "$BEAT_DIR" 3.0
ls -1 "$BEAT_DIR"

echo "=== [5/5] Verifying output MP4 ==="
if "$PY" "$SCRIPT_DIR/verify_output.py" "$OUT_MP4" --width 1920 --height 1080 --fps 60 --duration 12.0; then
  echo "SELFTEST-MIX: PASS"
  exit 0
else
  echo "SELFTEST-MIX: FAIL"
  exit 1
fi
