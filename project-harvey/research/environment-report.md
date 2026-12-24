# Environment Inspection & Setup Report

**Project:** PROJECT HARVEY — "NOBODY KNOWS"  
**Date:** 2026-12-24  
**Workspace:** `/home/antigravity/project-harvey`

## System Specifications
- **Operating System:** Ubuntu 24.04.5 LTS (Noble Numbat), Linux 6.18.65
- **Architecture:** `x86_64`
- **CPU:** 4 × Intel(R) Xeon(R) CPU @ 2.00GHz
- **Memory:** 15 GiB RAM (8 GiB Swap)
- **Disk Space:** 85 GiB available on `/`

## Installed System Tools & Versions
| Tool | Status | Version |
|---|---|---|
| Node.js | Pre-installed | `v22.23.5` |
| npm | Pre-installed | `12.2.2` |
| Python 3 | Pre-installed | `3.12.16` |
| pip | Pre-installed | `26.3` |
| Git | Pre-installed | `2.56.1` |
| Google Chrome | Pre-installed | `158.0.8127.36` |
| FFmpeg | Newly installed (`apt-get`) | `6.1.1-3ubuntu5` |
| FFprobe | Newly installed (`apt-get`) | `6.1.1-3ubuntu5` |
| Remotion Headless Shell | Newly installed (`remotion browser ensure`) | `158.0.8127.2-remotion-v3` |

## Video Encoders
- Software H.264 (`libx264`) and AAC (`aac`) verified and used for deterministic cross-platform SDR MP4 output.
- Hardware encoders listed in FFmpeg build (`h264_nvenc`, `h264_vaapi`, `h264_qsv`) are not backed by a discrete GPU in this VM; `libx264` with `--concurrency=2` is used for optimal stability and speed on 4 vCPUs.

## Project Dependencies
### Node / Remotion (`package.json`)
- `remotion@4.0.551`
- `@remotion/cli@4.0.551`
- `@remotion/media@4.0.551`
- `@remotion/transitions@4.0.551`
- `@remotion/google-fonts@4.0.551`
- `@remotion/effects@4.0.551`
- `react@19.x`, `react-dom@19.x`, `typescript@5.7.x`

### Python Isolated Virtual Environment (`.venv/`)
- `librosa@1.0.1`
- `numpy@2.5.5`
- `scipy`
- `soundfile`
- `Pillow`

## Installed Official Remotion Agent Skills
Cloned from `https://github.com/remotion-dev/skills` and installed into `.agents/skills/`:
- `remotion-best-practices` (v4.0.551)
- `remotion-create`
- `remotion-markup`
- `remotion-studio`
- `remotion-render`
- `remotion-captions`
- `remotion-elements`
- `remotion-docs`
- `remotion-multimedia`

## Verification Results
- `npx remotion versions`: All Remotion packages matched on `4.0.551`.
- `npx remotion render SmokeTest previews/smoke-test.mp4`: Passed (`h264`, `540x960`, `30fps`, `0.5s`, verified by `ffprobe`).
- Audio pipeline (`librosa` + `ffprobe` on `public/audio/tiktok_138.mp3`): Passed (`26.8451s`, `44100 Hz`, stereo MP3, `143.55 BPM`).
- Failed installations: None.
- Remaining permission requirements: None.
