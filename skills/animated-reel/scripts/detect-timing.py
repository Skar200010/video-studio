import argparse
import re
import subprocess
import sys


def ffmpeg_path():
    try:
        return subprocess.check_output(
            ["node", "-e", "console.log(require('ffmpeg-static'))"],
            text=True,
        ).strip()
    except Exception:
        return "ffmpeg"


def detect(audio, noise, min_silence):
    ff = ffmpeg_path()
    cmd = [
        ff, "-hide_banner", "-i", audio,
        "-af", f"silencedetect=noise={noise}dB:d={min_silence}",
        "-f", "null", "NUL" if sys.platform.startswith("win") else "/dev/null",
    ]
    out = subprocess.run(cmd, capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return list(zip(starts, ends))


def audio_duration(path):
    try:
        from mutagen.mp3 import MP3

        return round(MP3(path).info.length, 3)
    except Exception:
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("--noise", default="-35")
    ap.add_argument("--min-silence", default="0.25")
    ap.add_argument("--fps", type=int, default=30)
    args = ap.parse_args()

    silences = detect(args.audio, args.noise, args.min_silence)
    if not silences:
        print("No silences detected. Lower the threshold or check the file.")
        return

    boundaries = [0.0]
    for s, e in silences:
        boundaries.append(round((s + e) / 2, 3))
    total = audio_duration(args.audio)
    boundaries.append(total if total else round(silences[-1][1], 3))

    print("\nSpeech chunks (seconds):")
    for i in range(len(boundaries) - 1):
        a, b = boundaries[i], boundaries[i + 1]
        print(f"  {i + 1:02d}  {a:6.2f} -> {b:6.2f}   ({b - a:4.2f}s)")

    print("\nPaste into Reel.tsx:")
    print("const SCENES = [")
    for i in range(len(boundaries) - 1):
        a, b = boundaries[i], boundaries[i + 1]
        print(
            f"  {{from: {round(a * args.fps)}, duration: {round((b - a) * args.fps)}}},"
            f" // {a:.1f}s - {b:.1f}s"
        )
    print("];")
    print(f"\nTotal: {boundaries[-1]:.2f}s -> durationInFrames={round(boundaries[-1] * args.fps)}")


if __name__ == "__main__":
    main()
