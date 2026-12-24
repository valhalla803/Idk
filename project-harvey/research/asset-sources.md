# Asset Sources & Licensing Documentation

All visual assets used in **PROJECT HARVEY — "NOBODY KNOWS"** were sourced from **Pexels** under the **Pexels License** (free for personal and commercial use, no attribution required, no watermarks). Every candidate clip was downloaded in full, probed with `ffprobe`, and visually inspected via extracted multi-frame contact sheets (`previews/contact_sheet_1.jpg` and `previews/contact_sheet_2.jpg`) before selection.

Original downloaded files are preserved untouched in `public/footage/` and `public/overlays/`. Optimized 1080×1920 30fps proxies for smooth Remotion rendering live in `public/footage/opt/`.

## Selected Assets (15 Used)

| # | Filename | Source URL | License | Original Res / FPS / Dur | Assigned Scene(s) |
|---|---|---|---|---|---|
| 1 | `phone_rotary_desk.mp4` | https://www.pexels.com/video/a-ringing-vintage-telephone-1721320/ | Pexels License | 1920×1080, 25fps, 5.93s | Scene 04, Scene 08 |
| 2 | `phone_booth_red_light.mp4` | https://www.pexels.com/video/a-black-telephone-with-a-red-light-on-it-16657124/ | Pexels License | 2160×3840, 23.98fps, 14.23s | Scene 04, Scene 05 |
| 3 | `phone_closeup_dial.mp4` | https://www.pexels.com/video/close-up-video-of-a-person-dialing-telephone-10397452/ | Pexels License | 4096×2160, 25fps, 25.04s | Scene 04 |
| 4 | `corridor_flickering.mp4` | https://www.pexels.com/video/an-empty-corridor-with-flickering-lights-15365457/ | Pexels License | 1080×1920, 29.97fps, 16.06s | Scene 02 |
| 5 | `hallway_dim.mp4` | https://www.pexels.com/video/an-empty-hallway-6010698/ | Pexels License | 2160×3840, 25fps, 9.32s | Scene 06 |
| 6 | `hallway_wall_light.mp4` | https://www.pexels.com/video/a-dark-hallway-with-a-light-on-the-wall-19217894/ | Pexels License | 3840×2160, 29.97fps, 10.01s | Scene 07 |
| 7 | `curtain_sunlight.mp4` | https://www.pexels.com/video/sunlight-through-curtain-in-cozy-room-31035935/ | Pexels License | 2160×3840, 25fps, 7.32s | Scene 03 |
| 8 | `silhouette_window_alone.mp4` | https://www.pexels.com/video/silhouette-of-a-woman-standing-beside-the-window-8862328/ | Pexels License | 2160×4096, 25fps, 39.92s | Scene 02, Scene 08 |
| 9 | `silhouette_window_night.mp4` | https://www.pexels.com/video/silhouette-of-a-man-looking-at-the-buildings-4018218/ | Pexels License | 1920×1080, 23.98fps, 51.56s | Scene 03 |
| 10 | `silhouette_looking_outside.mp4` | https://www.pexels.com/video/a-silhouette-of-a-man-looking-outside-the-window-8860236/ | Pexels License | 2160×4096, 25fps, 38.84s | Scene 07 |
| 11 | `mirror_broken_reflection.mp4` | https://www.pexels.com/video/woman-face-from-a-broken-mirror-6278885/ | Pexels License | 2160×3840, 25fps, 13.00s | Scene 06 |
| 12 | `curtain_wind_window.mp4` | https://www.pexels.com/video/curtain-flying-on-wind-13554476/ | Pexels License | 2160×3240, 30fps, 10.09s | Scene 07 |
| 13 | `tv_static_closeup.mp4` | https://www.pexels.com/video/television-screen-noise-11999581/ | Pexels License | 1280×720, 24fps, 36.97s | Scene 06 (insert) |
| 14 | `rainy_night_window_lights.mp4` | https://www.pexels.com/video/rainy-night-city-street-through-window-35621441/ | Pexels License | 1080×1920, 59.94fps, 31.40s | Scene 01, Scene 08 |
| 15 | `overlay_film_leader.mp4` | https://www.pexels.com/video/retro-film-leader-with-flicker-effects-31938875/ | Pexels License | 1920×1080, 30fps, 16.63s | Scene 05 (overlay) |

## Rejected Candidates (3 Evaluated & Excluded)
- `phone_rotary_indoors.mp4` (Pexels #34835424) — Bright modern daylight wall and casual framing clashed with the melancholic analog dreamcore tone.
- `bed_corner_darkroom.mp4` (Pexels #3712707) — Oversaturated artificial neon-blue/rainbow lighting clashed with the desaturated olive/charcoal film palette.
- `overlay_light_leaks.mp4` (Pexels #30042779) — Mostly black frames at inspected timestamps; replaced by `overlay_film_leader.mp4` + procedural crimson/warm `FilmBurnFlash`.

## Typography & Audio Sources
- **Font:** `Cormorant Garamond` via `@remotion/google-fonts/CormorantGaramond` — SIL Open Font License (OFL 1.1).
- **Audio:** `public/audio/tiktok_138.mp3` — Original user-supplied audio file copied from `/home/antigravity/valhalla803/Idk/tiktok_138.mp3` (original untouched).
