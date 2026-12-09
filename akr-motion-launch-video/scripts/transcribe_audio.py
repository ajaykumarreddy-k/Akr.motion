#!/usr/bin/env python3
"""Optional audio transcription helper if faster-whisper or openai-whisper is installed."""
import json
import sys


def transcribe(audio_or_video_path: str) -> dict:
    try:
        from faster_whisper import WhisperModel
        model = WhisperModel("base", device="cpu", compute_type="int8")
        segments, info = model.transcribe(audio_or_video_path)
        return {
            "language": info.language,
            "segments": [
                {"start": round(s.start, 3), "end": round(s.end, 3), "text": s.text.strip()}
                for s in segments
            ],
        }
    except ImportError:
        return {"error": "faster-whisper not installed; install with `pip install faster-whisper` if voiceover transcription is needed."}


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python transcribe_audio.py <video_or_audio_path>", file=sys.stderr)
        sys.exit(1)
    print(json.dumps(transcribe(sys.argv[1]), indent=2))
