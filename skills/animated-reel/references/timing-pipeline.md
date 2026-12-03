# Timing Pipeline

The voice track decides the edit. Never guess scene lengths.

## 1. Measure

```powershell
python -c "from mutagen.mp3 import MP3; print(MP3('public/voiceover.mp3').info.length)"
```

## 2. Detect pauses

```powershell
$ff = node -e "console.log(require('ffmpeg-static'))"
& $ff -hide_banner -i public/voiceover.mp3 -af "silencedetect=noise=-35dB:d=0.25" -f null NUL 2>&1 |
  Select-String "silence_(start|end)"
```

Or run the helper:

```powershell
python scripts\detect-timing.py public\voiceover.mp3
```

## 3. Build the scene map

- Silence midpoint = boundary between two spoken chunks.
- Merge chunks that belong to the same sentence (usually 2-3 chunks per script line).
- One script line = one scene. If a scene exceeds ~9s, split it visually while the audio continues.

Frames at 30fps:

```
frames = round(seconds * 30)
```

Example (74s reel):

| Scene | Seconds | Frames |
|---|---|---|
| hook | 0-9.1 | 0-273 |
| intro | 9.1-12.1 | 273-363 |
| router | 12.1-15.6 | 363-468 |
| tier | 15.6-20.3 | 468-609 |
| contract | 20.3-29.0 | 609-870 |
| slice | 29.0-35.1 | 870-1053 |
| audit | 35.1-42.4 | 1053-1272 |
| evidence | 42.4-47.6 | 1272-1428 |
| verdict | 47.6-52.4 | 1428-1571 |
| repair | 52.4-61.0 | 1571-1830 |
| rules | 61.0-66.2 | 1830-1986 |
| CTA | 66.2-74.1 | 1986-2223 |

## 4. Composition duration

```tsx
durationInFrames={Math.round(audioSeconds * 30)}
```

Add 1-3 frames of tail if the audio ends abruptly.

## 5. Verify sync

Extract stills at each boundary + 15 frames and confirm the visual matches what the voice is saying:

```powershell
npx remotion still src/index.ts Reel out/check.png --frame=620 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

If a scene trails by 1-2 seconds, shift its `from` frame — do not re-cut the audio.
