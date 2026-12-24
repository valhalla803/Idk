# PROJECT HARVEY — "NOBODY KNOWS"

An experimental, cinematic vertical music edit (9:16, 1080×1920, 30 FPS) built with **Remotion**, **React**, **TypeScript**, and **FFmpeg**, synchronized frame-accurately to `public/audio/tiktok_138.mp3`.

## Aesthetic Direction
**Psychological Dreamcore × Liminal Space × Analog Nostalgia**
- **Palette:** Charcoal Black (`#111312`), Desaturated Olive (`#656B53`), Muted Gray (`#85847C`), Dirty Cream (`#D5CFBC`), Deep Crimson (`#652D32`), Shadow Black (`#080909`).
- **Typography:** `Cormorant Garamond` (SIL OFL) via `@remotion/google-fonts`.
- **Motifs:** Vintage rotary telephone (central recurring symbol), anonymous silhouettes by windows, empty liminal hallways, fractured mirror reflection, analog static, and organic 16mm/Super 8 film grain & burns.

## Project Structure
```text
project-harvey/
├── public/
│   ├── audio/            # Original user-supplied audio (tiktok_138.mp3)
│   ├── footage/          # Original untouched Pexels clips + opt/ 1080x1920 30fps proxies
│   ├── overlays/         # Analog film leader overlay
│   └── thumbnails/       # Extracted per-clip inspection frames
├── src/
│   ├── config/           # theme.ts (palette & effect controls) & timeline.ts (scene timings)
│   ├── components/       # Reusable AnalogEffects, EditorialTitle, CinematicClip, HarveyAudio
│   ├── scenes/           # Scene01Opening through Scene08ConvergenceOutro
│   ├── compositions/     # HarveyComposition.tsx
│   ├── Root.tsx          # Registers HarveyFinal (1080x1920) & HarveyPreview (540x960)
│   └── index.ts
├── research/
│   ├── environment-report.md
│   ├── creative-direction.md
│   ├── storyboard.md
│   ├── audio-analysis.json
│   ├── asset-inventory.json
│   └── asset-sources.md
├── previews/             # Visual contact sheets & QA inspection frames
└── output/
    ├── HARVEY_FINAL.mp4
    ├── HARVEY_PREVIEW.mp4
    └── final-frame.png
```

## Editing & Rendering

### 1. Install Dependencies
```bash
npm install
npx remotion browser ensure
```

### 2. Interactive Preview (Remotion Studio)
```bash
npm run dev
```

### 3. Adjust Timings & Visual Effects
- **Scene Timings:** Edit `src/config/timeline.ts` (`from` and `durationInFrames` at 30 FPS).
- **Color Grading & Analog Effects:** Edit `DEFAULT_GRADE` in `src/config/theme.ts` or per-scene `settings` props passed to `<ColorGradeWrapper>` (grain intensity, vignette strength, saturation, contrast, olive/crimson wash, chromatic aberration, scratches, gate-weave jitter, VHS distortion).

### 4. Render Video Outputs
```bash
# Fast 540x960 preview render
npm run render:preview

# Full-resolution 1080x1920 30fps H.264/AAC final master
npm run render:final

# Final frame still
npm run render:still
```
