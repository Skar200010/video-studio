#!/usr/bin/env sh
set -eu

SRC="$(cd "$(dirname "$0")" && pwd)/skills/animated-reel"
[ -d "$SRC" ] || { echo "Skill source not found: $SRC"; exit 1; }

for base in "$HOME/.config/opencode/skills" "$HOME/.claude/skills"; do
  mkdir -p "$base"
  rm -rf "$base/animated-reel"
  cp -R "$SRC" "$base/animated-reel"
  echo "Installed: $base/animated-reel"
done

echo
echo "Next:"
echo '  cd ~/projects'
echo '  ~/.config/opencode/skills/animated-reel/scripts/new-reel.ps1 -Name my-reel   # Windows'
echo '  python3 ~/.config/opencode/skills/animated-reel/scripts/detect-timing.py public/voiceover.mp3'
