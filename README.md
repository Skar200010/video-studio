# Video Studio

Reusable toolkit for 9:16 animated explainer reels — Remotion + voiceover + SFX.

## What's inside

```
skills/animated-reel/     # self-contained skill
  SKILL.md
  scripts/                # scaffold, timing, SFX, render
  templates/remotion-reel # starter project + kit
  references/             # motion, style, timing, QA
templates/remotion-reel/  # dev copy (same as skill template)
scripts/                  # dev copy (same as skill scripts)
examples/project-rescue/  # the first finished reel
```

## Quick start

```powershell
cd video-studio
.\scripts\new-reel.ps1 -Name my-reel
cd ..\my-reel
# put voiceover.mp3 into public\
python ..\video-studio\scripts\detect-timing.py public\voiceover.mp3
# edit src\Reel.tsx, then:
..\video-studio\scripts\render.ps1
```

## For a new user

**Prerequisites:** Node 22 + npm, Google Chrome. Nothing else.

```powershell
# 1. get the repo (clone or copy)
cd video-studio

# 2. install the skill into every agent dir it finds
.\install.ps1          # macOS/Linux: sh install.sh

# 3. create a reel anywhere
cd $HOME\projects
$skill = "$env:USERPROFILE\.config\opencode\skills\animated-reel"
& "$skill\scripts\new-reel.ps1" -Name my-reel

# 4. add public\voiceover.mp3, then:
cd my-reel
python "$skill\scripts\detect-timing.py" public\voiceover.mp3
& "$skill\scripts\render.ps1" -Stills "60,300,700"
```

Output: `my-reel\out\reel.mp4`.

The skill folder is self-contained: `SKILL.md` + `scripts` + `templates` + `references`. Copying only `SKILL.md` will not work.

## Example

`examples/project-rescue/` — 74s reel about the project-rescue skill: white premium theme, Rescue Bot + Gremlin characters, doodle arrows, phase grid, SFX.

## Rules that keep quality high

- Audio first, animation second.
- Timing comes from real silence detection, not guesses.
- One idea per scene, max 6 words per caption.
- No link in caption if the CTA is "comment LINK".
- QA stills before shipping.
