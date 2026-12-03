# Style Guide

## Palettes

### Light (premium)
| Token | Value |
|---|---|
| bg | `#F6F7FB` + soft blue/green radial gradients |
| ink | `#0B1220` |
| muted | `#64748B` |
| border | `#E2E8F0` |
| blue | `#2563EB` |
| green | `#16A34A` |
| red | `#DC2626` |
| amber | `#D97706` |
| card | `#FFFFFF`, radius 24, shadow `0 18px 50px rgba(15,23,42,0.08)` |

### Dark (technical)
| Token | Value |
|---|---|
| bg | `#060910` |
| ink | `#E5E7EB` |
| card | `#0B1220` |
| accents | same as light, one stop brighter |

Use light by default. Use dark only for terminal/code cards inside a light reel — the contrast is the point.

## Type

| Role | Size | Weight |
|---|---|---|
| Hero number | 180-250 | 900 |
| Headline | 52-90 | 900 |
| Body | 34-42 | 600-700 |
| Label | 24-30 | 700, letter-spacing 2 |
| Code | 26-34 | mono |

Font: `"Segoe UI", "Nirmala UI", sans-serif`. Mono: `"Cascadia Mono", "Consolas", monospace`.
Hindi text on screen: Nirmala UI. Prefer Latin script for tech nouns.

## Layout

- Canvas 1080x1920.
- Padding 60-70px sides.
- Safe zones: 120px top (UI), 220px bottom (captions/buttons).
- Content block max width 960.
- Use corners: character bottom-left, chapter rail right, tag top-left.
- Never center everything; leave an anchor in at least two corners.

## Characters

Keep them geometric and consistent:

- **Bot** — white head, ink outline 6px, blue chest, antenna with red tip. Idle: arm sway + blink every ~130 frames.
- **Gremlin** — lavender blob, two horns, jagged mouth, holds a file. Idle: 4px bob.

Rules: outline 5-6px, two eyes, one prop. No gradients on characters. Scale 0.5-0.9 at edges; never cover text.

## Doodles

- Ink `#0B1220`, stroke 4-7px, round caps.
- Always animated with dash offset, never static.
- One circle + one underline per scene max.

## Motion feel

- Springs: `damping 15, mass 0.55, stiffness 130`.
- Nothing linear except counters and wipes.
- Transitions 14 frames; entrances 12-20.

## Captions

- <= 6 words.
- Sentence case.
- High contrast: ink on white or white on ink.
- One keyword in accent color.
