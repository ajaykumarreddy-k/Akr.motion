#!/usr/bin/env python3
"""Detect scene cuts / visual activity spikes in a screen recording via ffmpeg scdet."""
import json
import re
import subprocess
import sys


def detect_scenes(video_path: str, threshold: float = 12.0) -> list[dict]:
    cmd = [
        "ffmpeg", "-i", video_path,
        "-vf", f"scdet=threshold={threshold}",
        "-f", "null", "-",
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    cuts = []
    for line in res.stderr.splitlines():
        m = re.search(r"lavfi\.scd\.score:\s*([\d.]+),\s*lavfi\.scd\.time:\s*([\d.]+)", line)
        if m:
            cuts.append({"time_s": round(float(m.group(2)), 3), "score": round(float(m.group(1)), 2)})
    return cuts


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python detect_scenes.py <video_path> [threshold]", file=sys.stderr)
        sys.exit(1)
    thresh = float(sys.argv[2]) if len(sys.argv) > 2 else 12.0
    print(json.dumps(detect_scenes(sys.argv[1], thresh), indent=2))
