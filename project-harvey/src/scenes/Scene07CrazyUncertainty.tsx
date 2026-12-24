import React from 'react';
import { Sequence } from 'remotion';
import {
  AnimeShot,
  FluorescentFlicker,
  AnimeRainLayer,
} from '../components/anime/AnimeMotion';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene07CrazyUncertainty: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 42;
  const shotBDur = 30;
  const shotCDur = durationInFrames - shotADur - shotBDur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.88,
        contrast: 1.12,
        brightness: 0.9,
        sepia: 0.08,
        oliveWashOpacity: 0.08,
        crimsonWashOpacity: 0.1,
        grainIntensity: 0.26,
        vignetteStrength: 0.74,
        chromaticAberration: 1.4,
        jitterAmount: 1.0,
        vhsDistortion: 0.14,
      }}
    >
      {/* Shot 7A: Glowing CRT TV on floor with protagonist silhouette in doorway */}
      <Sequence from={0} durationInFrames={shotADur}>
        <AnimeShot
          src="anime/anime_11_crt_tv_room.jpg"
          durationFrames={shotADur}
          camera="edit-punch-in"
          baseScale={1.06}
          beatPulse
          entryFlash
          rgbSplitOnEntry
        />
        <FluorescentFlicker strength={0.16} />
      </Sequence>

      {/* Shot 7B: Flashback cut to protagonist's cracked mirror eyes */}
      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <AnimeShot
          src="anime/anime_10_broken_mirror_eyes.jpg"
          durationFrames={shotBDur}
          camera="tilt-breathe"
          baseScale={1.14}
          beatPulse
          entryFlash
          rgbSplitOnEntry
        />
      </Sequence>

      {/* Shot 7C: Solitary protagonist on foggy night street under streetlamp */}
      <Sequence from={shotADur + shotBDur} durationInFrames={shotCDur}>
        <AnimeShot
          src="anime/anime_12_night_street_solitude.jpg"
          durationFrames={shotCDur}
          camera="drift-left"
          baseScale={1.06}
          beatPulse
          entryFlash
        />
        <AnimeRainLayer intensity={0.35} />
      </Sequence>
    </ColorGradeWrapper>
  );
};
