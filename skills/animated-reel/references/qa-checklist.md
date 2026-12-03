# QA Checklist

Run before shipping. Extract stills at: hook, problem, reveal, mechanism, proof, verdict, CTA.

## Visual

- [ ] No text overlaps a character or another card.
- [ ] Nothing important sits under the top 120px or bottom 220px.
- [ ] Every scene has an anchor in at least two corners (tag/rail/character).
- [ ] No dead top half — content spans the canvas.
- [ ] Captions <= 6 words and readable at 25% zoom.
- [ ] Accent colors used for meaning only (red = danger, green = pass).
- [ ] Doodles end in the right place; arrows have heads.
- [ ] No emoji rendering as tofu.

## Timing

- [ ] Scene changes land within 0.5s of the spoken line.
- [ ] No scene shorter than 2s.
- [ ] Final frame is not empty.
- [ ] Transitions do not cover text.

## Audio

- [ ] Voice starts by 0.5s.
- [ ] Music/SFX below voice (SFX volume 0.15-0.3).
- [ ] No clipping; stereo output.
- [ ] Voice ends at least 0.5s before the video ends.

## Output

- [ ] 1080x1920, 30fps, H.264.
- [ ] Duration matches the script target.
- [ ] File size reasonable (< 60MB for 90s).
- [ ] Plays in a phone player.

## CTA

- [ ] One action only.
- [ ] If "comment LINK", no link in the caption/video.
- [ ] Handle/repo present only where intended.

## Common fixes

| Symptom | Fix |
|---|---|
| Text wraps badly | reduce size 4-6px or widen the block |
| Character covers text | move to corner, scale 0.5-0.6 |
| Scene feels static | add push-in + one doodle |
| Too many things moving | remove one motion; keep the focus |
| Audio late | shift scene `from` by +N frames, don't re-time audio |
