#!/usr/bin/env python3
"""Analyze a screen recording using ffprobe: duration, resolution, fps, codec, audio."""
import json
import subprocess
import sys
from pathlib import Path


def analyze(video_path: str) -> dict:
    p = Path(video_path)
    if not p.exists():
        raise FileNotFoundError(f"Recording not found: {video_path}")

    cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", str(p),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    data = json.loads(res.stdout)

    v_stream = next((s for s in data.get("streams", []) if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in data.get("streams", []) if s.get("codec_type") == "audio"), None)
    if not v_stream:
        raise RuntimeError("No video stream found")

    num, den = (v_stream.get("r_frame_rate") or "60/1").split("/")
    fps = round(float(num) / max(1.0, float(den)), 3)
    duration = round(float(data.get("format", {}).get("duration") or v_stream.get("duration") or 0), 3)

    return {
        "file": str(p.resolve()),
        "duration_s": duration,
        "width": int(v_stream["width"]),
        "height": int(v_stream["height"]),
        "fps": fps,
        "v_codec": v_stream.get("codec_name"),
        "pix_fmt": v_stream.get("pix_fmt"),
        "has_audio": a_stream is not None,
        "audio_codec": a_stream.get("codec_name") if a_stream else None,
        "audio_sample_rate": int(a_stream["sample_rate"]) if a_stream and a_stream.get("sample_rate") else None,
    }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python analyze_recording.py <video_path>", file=sys.stderr)
        sys.exit(1)
    print(json.dumps(analyze(sys.argv[1]), indent=2))
