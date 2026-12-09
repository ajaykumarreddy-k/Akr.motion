#!/usr/bin/env bash
# End-to-end self-test: prep sample recording -> render 8s 60fps MP4 -> verify_output.py
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
FRAMES_DIR="$SKILL_DIR/assets/templates/starter-launch/frames"
OUT_MP4="$SKILL_DIR/output/selftest_sample.mp4"
if command -v python3 >/dev/null 2>&1 && python3 --version >/dev/null 2>&1; then
  PY=python3
else
  PY=python
fi

echo "=== [0/4] Component & layout-checker proof ==="
node "$SCRIPT_DIR/check_components.mjs"
if node "$SCRIPT_DIR/check_layout_shift.mjs" --entry "$SKILL_DIR/assets/tests/bad-layout.html" --duration 1.0 --fps 10; then
  echo "ERROR: bad-layout.html unexpectedly PASSED"
  exit 1
fi
echo "bad-layout.html failed as expected."
node "$SCRIPT_DIR/check_layout_shift.mjs" --entry "$SKILL_DIR/assets/tests/good-layout.html" --duration 1.0 --fps 10

echo "=== [1/4] Prepping sample recording (testsrc2 -> JPEG frame sequence) ==="
node "$SCRIPT_DIR/prep_recording.mjs" \
  --generate-sample \
  --out-dir "$FRAMES_DIR" \
  --fps 60 \
  --duration 4.0 \
  --width 1280 \
  --height 720

echo "=== [2/4] Checking layout shift (check_layout_shift.mjs) ==="
node "$SCRIPT_DIR/check_layout_shift.mjs" \
  --entry "$SKILL_DIR/assets/templates/starter-launch/index.html" \
  --width 1920 \
  --height 1080 \
  --fps 30 \
  --duration 8.0

echo "=== [3/4] Rendering starter-launch template (1920x1080 @ 60fps, 8.0s, 3x tmix + 120 BPM audio) ==="
node "$SCRIPT_DIR/render.mjs" \
  --entry "$SKILL_DIR/assets/templates/starter-launch/index.html" \
  --out "$OUT_MP4" \
  --width 1920 \
  --height 1080 \
  --fps 60 \
  --duration 8.0 \
  --quality final

echo "=== [4/4] Verifying output MP4 ==="
if "$PY" "$SCRIPT_DIR/verify_output.py" "$OUT_MP4" --width 1920 --height 1080 --fps 60 --duration 8.0; then
  echo "SELFTEST: PASS"
  exit 0
else
  echo "SELFTEST: FAIL"
  exit 1
fi
