# Motion Catalog

Each entry: when to use, how to build it, and the frame math.

## 1. Push-in camera
Every scene. Scale 1.00 -> 1.035 over the scene.
```tsx
const scale = 1 + 0.035 * Math.min(1, frame / duration);
```
Origin center. Never push more than 4% or text drifts.

## 2. Word stagger
Headlines. Split on spaces, 3-4 frames apart.
```tsx
words.map((w, i) => {
  const p = spring({frame: frame - i * 4, fps, config: {damping: 15, mass: 0.55, stiffness: 130}});
  return <span style={{opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>{w}</span>;
})
```

## 3. Counter
Any number that matters: `Math.round(interpolate(frame, [start, end], [0, value], {extrapolateRight: 'clamp'}))`. Ease with `Easing.out(Easing.cubic)`.

## 4. Typed terminal
```tsx
const n = Math.floor((frame - start) * speed);
const shown = text.slice(0, n);
<span>{shown}{n < text.length ? '|' : ''}</span>
```
One click SFX per line start.

## 5. Card stamp
Approvals, verdicts. Spring in with rotation.
```tsx
transform: `rotate(-9deg) scale(${spring({frame: frame - at, fps})})`
```
Add a thud SFX.

## 6. Doodle circle
Hand-drawn emphasis. Ellipse with dash animation.
```tsx
strokeDasharray="1600" strokeDashoffset={1600 * (1 - p)}
```
Rotate -6deg for organic feel.

## 7. Doodle underline
Under one word or one row. Quad curve + dash animation.
```tsx
d={`M${x} ${y} Q${x + w * 0.35} ${y + 22} ${x + w * 0.65} ${y + 4} T${x + w} ${y + 10}`}
```

## 8. Doodle arrow
Connect two ideas. Same dash technique; add arrowhead as a second path that fades in at the end.

## 9. 3D flip cards
Grids, phases. `perspective(600px) rotateX(${(1 - p) * 70}deg)`.

## 10. Scan line
Audits, security. A 2px gradient bar moving top -> bottom with `opacity 0.35`.

## 11. Chain highlight
Risk order, pipelines. `active = Math.floor((frame - start) / 22) % steps.length`; highlight that row.

## 12. Shake + flash
Critical failure. `dx = Math.sin(frame * 2.7) * 11 * (1 - frame / 26)`, red overlay 0 -> 0.16 -> 0.

## 13. Strike-through
Disabled choice. Animate width 0 -> 100% over 18 frames.

## 14. Bubble pop
CTAs. Spring with `damping: 12, stiffness: 160`; add a pop SFX.

## 15. Chapter rail
Right edge. 5 dots; active dot grows + ring. Labels in 16px caps.

## 16. Sweep transition
Between chapters. 34% wide gradient bar travels -40% -> 140% in 14 frames.

## 17. Parallax blobs
Two blurred color blobs moving at different sin speeds. Keeps white scenes alive.

## 18. Karaoke captions (optional)
Split the line into words, highlight the word whose time window contains `frame`. Needs word timings; approximate from segment length if unavailable.

## Rules

- Max two competing motions per scene.
- Entrances 12-20 frames; exits 8-10.
- Nothing moves during the last 6 frames of a chapter (let the wipe breathe).
- SFX at transitions and impacts only, never on every card.
