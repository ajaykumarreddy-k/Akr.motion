#!/usr/bin/env bash
# Extract PNG frames at beat timestamps for visual QA inspection.
# Usage: bash extract_frames.sh <video.mp4> <out_dir> [interval_sec]
set -euo pipefail

VIDEO="${1:?Usage: extract_frames.sh <video.mp4> <out_dir> [interval_sec]}"
OUT_DIR="${2:?Usage: extract_frames.sh <video.mp4> <out_dir> [interval_sec]}"
INTERVAL="${3:-1.0}"

mkdir -p "$OUT_DIR"
ffmpeg -y -i "$VIDEO" -vf "fps=1/${INTERVAL}" "$OUT_DIR/beat_%03d.png" -loglevel error
echo "Extracted beat frames to $OUT_DIR"
