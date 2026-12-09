#!/usr/bin/env python3
"""Verify rendered MP4 matches expected codec, pix_fmt, resolution, fps, and duration."""
import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path


def find_ffprobe() -> str:
    found = shutil.which("ffprobe")
    if found:
        return found
    raea = Path(os.environ.get("USERPROFILE", "")) / ".raea" / "bin" / "ffprobe.exe"
    return str(raea) if raea.exists() else "ffprobe"


def verify(mp4_path: str, exp_w: int, exp_h: int, exp_fps: float, exp_dur: float) -> dict:
    p = Path(mp4_path)
    if not p.exists():
        raise FileNotFoundError(f"Output not found: {mp4_path}")

    cmd = [
        find_ffprobe(), "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", str(p),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    data = json.loads(res.stdout)
    v = next((s for s in data.get("streams", []) if s.get("codec_type") == "video"), None)
    if not v:
        raise RuntimeError("No video stream found")

    num, den = v["r_frame_rate"].split("/")
    fps = round(float(num) / max(1.0, float(den)), 3)
    dur = round(float(data["format"]["duration"]), 3)
    w, h = int(v["width"]), int(v["height"])

    checks = {
        "codec_h264": v.get("codec_name") == "h264",
        "pix_fmt_yuv420p": v.get("pix_fmt") == "yuv420p",
        "width_match": w == exp_w,
        "height_match": h == exp_h,
        "fps_match": abs(fps - exp_fps) < 0.05,
        "duration_match": abs(dur - exp_dur) <= 0.15,
    }
    ok = all(checks.values())
    return {
        "passed": ok,
        "actual": {"width": w, "height": h, "fps": fps, "duration_s": dur, "codec": v.get("codec_name"), "pix_fmt": v.get("pix_fmt")},
        "checks": checks,
    }


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("mp4")
    ap.add_argument("--width", type=int, default=1920)
    ap.add_argument("--height", type=int, default=1080)
    ap.add_argument("--fps", type=float, default=60.0)
    ap.add_argument("--duration", type=float, default=8.0)
    args = ap.parse_args()

    result = verify(args.mp4, args.width, args.height, args.fps, args.duration)
    print(json.dumps(result, indent=2))
    sys.exit(0 if result["passed"] else 1)
