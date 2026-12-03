---
name: animated-reel
description: Build 9:16 animated explainer reels with Remotion, voiceover, characters, doodles and SFX. Use when the user asks for a reel, short video, animated explainer, motion graphics, or wants to turn a script/topic into a vertical video.
metadata:
  origin: local
  version: 1.0.0
---

# Animated Reel

A production pipeline for vertical explainer videos that look designed, not assembled.

**One rule above all: audio first, animation second.** Every scene boundary comes from the real voice track, never from a guess.

## Prerequisites

- Node 22 + npm
- Google Chrome (fast render path)
- Copy the **whole skill folder** (`SKILL.md`, `scripts/`, `templates/`, `references/`) — scripts are not optional.

Set `$skill` once per session:

```powershell
$skill = "$env:USERPROFILE\.config\opencode\skills\animated-reel"
```

## Non-negotiables

1. **Audio first.** Generate/obtain the voiceover before writing scene code.
2. **Timing from silence detection.** Use `scripts/detect-timing.py`; no hand-waved scene lengths.
3. **9:16, 1080x1920, 30fps.** Safe zones: 120px top, 220px bottom.
4. **One idea per scene.** If a scene needs two sentences to explain, split it.
5. **Captions <= 6 words.** Burned in, always readable at phone size.
6. **Full canvas.** Characters, doodles or color blocks should occupy the empty corners; no dead top half.
7. **No link in the caption when the CTA is "comment LINK".** Gating is the point.
8. **QA stills before shipping.** Extract 6 frames and inspect them.
9. **Local assets only.** No hotlinked fonts/images; generate SFX locally.
10. **No "done" without a rendered mp4.** A preview in Studio is not a deliverable.

## Pipeline

### 0. Brief (2 lines)

- Topic + audience
- Goal: explain / sell / announce
- CTA: comment LINK / link in bio / follow

### 1. Script (60-75s)

Structure:

| Beat | Time | Content |
|---|---|---|
| Hook | 0-5s | one surprising number or claim |
| Problem | 5-15s | why it hurts |
| Reveal | 15-20s | name the thing |
| Mechanism | 20-45s | 3-4 concrete steps |
| Proof | 45-55s | a number that builds trust |
| Verdict | 55-65s | the decisive rule |
| CTA | 65-75s | one action only |

Keep Hinglish/Hindi tech nouns in Latin script if the voice is Hindi — TTS pronounces them naturally.

### 2. Voice

Preferred: ElevenLabs (male/female, language match, speed 1.0-1.1).

Fallback: `python -m edge_tts --voice hi-IN-MadhurNeural --rate=+18% --file script.txt --write-media voiceover.mp3`.

Target 60-75s. If long, cut words before raising speed.

### 3. Timing map

```powershell
python "$skill\scripts\detect-timing.py" public\voiceover.mp3
```

It prints speech segments and a ready-to-paste `SCENES` array (seconds + frames).
Map each script line to one segment block. Boundaries = midpoints of silences.

### 4. Scaffold

```powershell
$skill = "$env:USERPROFILE\.config\opencode\skills\animated-reel"
cd $HOME\projects          # wherever you keep projects
& "$skill\scripts\new-reel.ps1" -Name my-reel
cd my-reel
```

This copies `templates/remotion-reel`, installs deps, and creates `public/`.
Put `voiceover.mp3` in `public/`.

### 5. Scenes

Use `src/kit.tsx`:

- `Cam` — slow push-in per scene
- `Tag` — section pill
- `Rail` — chapter dots
- `Bot` / `Gremlin` — characters with idle motion + blink
- `DoodleCircle`, `DoodleUnderline`, `DoodleArrow` — hand-drawn annotations
- `Typed` — terminal typing
- `Sweep` — chapter transition
- `useEnter`, `useFade` — springs and fades

Full animation menu: `references/motion-catalog.md`.

Scene grammar (reuse, don't invent):

1. **Hook** — oversized number + character reaction
2. **Problem** — 3 stat cards, one is red
3. **Reveal** — logo card + stamp
4. **Mechanism** — terminal / grid / chain, typed or staggered
5. **Proof** — counter + evidence card
6. **Verdict** — big rule + disabled option
7. **CTA** — one action + character

### 6. SFX

```powershell
& "$skill\scripts\make-sfx.ps1"
```

Adds whoosh / click / thud / pop to `public/sfx/`.
Place with `<Sequence from={frame}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.3}/></Sequence>`.

### 7. Render

```powershell
& "$skill\scripts\render.ps1"
```

Uses local Chrome when found (no 150MB download). Output: `out/reel.mp4`.

### 8. QA

```powershell
& "$skill\scripts\render.ps1" -Stills "60,300,700,1150,1500,2050"
```

Open the PNGs and check `references/qa-checklist.md`.
Fix overlaps, cut text, broken wrapping. Re-render.

## Commands cheat sheet

```powershell
# duration
python -c "from mutagen.mp4 import MP4; print(MP4('out/reel.mp4').info.length)"

# audio channels (2 = stereo)
python -c "from mutagen.mp4 import MP4; m=MP4('out/reel.mp4'); print(m.info.channels)"

# one still
npx remotion still src/index.ts Reel out/frame.png --frame=300 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

## File map

```
$skill/
├── SKILL.md
├── scripts/        new-reel.ps1, detect-timing.py, make-sfx.ps1, render.ps1
├── templates/      remotion-reel starter (kit.tsx + Reel.tsx)
└── references/     motion, style, timing, QA

<your-reel>/
├── src/index.ts      registerRoot
├── src/Root.tsx      composition (1080x1920, fps 30)
├── src/Reel.tsx      scenes + timings + audio
├── src/kit.tsx       reusable components
├── public/           voiceover.mp3, sfx/
└── out/              rendered mp4 + QA stills
```

## References

| File | When |
|---|---|
| `references/motion-catalog.md` | choosing an animation |
| `references/style-guide.md` | palette, type, spacing |
| `references/timing-pipeline.md` | silence detection details |
| `references/qa-checklist.md` | before shipping |
