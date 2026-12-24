# Asset Sources — PROJECT HARVEY ("NOBODY KNOWS" — Custom 90s Anime Edition)

Per user creative direction, **zero downloaded stock video clips** are used in the final edit. Every single visual frame, character, environment, and animated atmospheric layer was designed from scratch in a unified **1990s retro cel-shaded Japanese anime OVA style** (inspired by *Serial Experiments Lain*, *Perfect Blue*, and *Evangelion* quiet atmospheric scenes) strictly locked to the project color palette (`#111312`, `#656B53`, `#85847C`, `#D5CFBC`, `#652D32`, `#080909`).

## Custom-Designed 9:16 Anime Artworks (`public/anime/`)

| # | Filename | Description | Assigned Scene(s) |
|---|---|---|---|
| 1 | `anime_01_rain_window.jpg` | Rain-streaked dark apartment window at night with blurred city lights | Scene 01 (Opening `HARVEY`) |
| 2 | `anime_02_window_silhouette.jpg` | Protagonist (dark hair, olive sweater) standing motionless between curtains | Scene 02A |
| 3 | `anime_03_liminal_corridor.jpg` | Empty vintage Japanese apartment corridor with fluorescent ceiling lights | Scene 02B |
| 4 | `anime_04_curtain_sunlight.jpg` | Empty sunlit bedroom, billowing curtains, analog clock on nightstand | Scene 03A |
| 5 | `anime_05_waiting_night.jpg` | Same protagonist sitting alone on bed at night gazing out the window | Scene 03B, Scene 08B |
| 6 | `anime_06_rotary_phone_desk.jpg` | Classic black vintage rotary telephone resting silently on wooden table | Scene 04A, Scene 08A |
| 7 | `anime_07_hand_near_phone.jpg` | Protagonist's hand hovering hesitantly above the silent rotary telephone | Scene 04B |
| 8 | `anime_08_phone_booth_crimson.jpg` | Rainy night glass telephone booth bathed in deep crimson with dangling receiver | Scene 04C, Scene 05 (`HARVEY`) |
| 9 | `anime_09_dim_hallway_uncanny.jpg` | Uncanny dim apartment stairwell landing with half-open glowing door | Scene 06A |
| 10 | `anime_10_broken_mirror_eyes.jpg` | Protagonist's melancholic anime eyes reflected in a cracked wall mirror | Scene 06C, Scene 07B |
| 11 | `anime_11_crt_tv_room.jpg` | Glowing static CRT television on floorboards with protagonist silhouette in doorway | Scene 07A |
| 12 | `anime_12_night_street_solitude.jpg` | Protagonist standing alone under a streetlamp on a foggy night street | Scene 07C, Scene 08C |

## Procedural Animated Layers (Built from Scratch in React/SVG)
- `AnimeRainLayer` — Diagonal animated hand-drawn rain streaks
- `AnimeDustMotes` — Drifting golden-cream dust particles in sunbeams
- `FluorescentFlicker` — Liminal corridor ceiling lamp voltage flicker
- `CrimsonAmbientPulse` — Breathing deep-crimson `#652D32` telephone shadow bloom
- `ProceduralCrtStatic` — 100% procedural SVG/CSS television static snow & scanline bar (Scene 06B)
- `ColorGradeWrapper` — 16mm grain, vignette, scratches, gate-weave jitter, chromatic RGB split, VHS tracking, and crimson film burns

## Typography & Audio
- **Font:** `Cormorant Garamond` via `@remotion/google-fonts/CormorantGaramond` (SIL Open Font License 1.1).
- **Audio:** `public/audio/tiktok_138.mp3` — Original user-supplied audio file.
