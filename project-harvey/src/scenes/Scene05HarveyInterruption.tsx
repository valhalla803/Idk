import React from 'react';
import {
  AnimeShot,
  AnimeRainLayer,
  CrimsonAmbientPulse,
} from '../components/anime/AnimeMotion';
import { EditorialTitle } from '../components/typography/EditorialTitle';
import { ColorGradeWrapper, FilmBurnFlash } from '../components/effects/AnalogEffects';

export const Scene05HarveyInterruption: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.96,
        contrast: 1.18,
        brightness: 0.88,
        sepia: 0.08,
        oliveWashOpacity: 0.04,
        crimsonWashOpacity: 0.28,
        grainIntensity: 0.32,
        vignetteStrength: 0.78,
        scratchesOpacity: 0.32,
        jitterAmount: 1.6,
        vhsDistortion: 0.42,
        chromaticAberration: 2.2,
      }}
    >
      {/* Dramatic punched-in crimson rainy phone booth */}
      <AnimeShot
        src="anime/anime_08_phone_booth_crimson.jpg"
        durationFrames={durationInFrames}
        camera="edit-punch-out"
        baseScale={1.2}
        beatPulse
        entryFlash
        rgbSplitOnEntry
      />
      <AnimeRainLayer intensity={0.65} />
      <CrimsonAmbientPulse peak={0.35} />

      {/* Sharp crimson film-burn entry flash */}
      <FilmBurnFlash startFrame={0} durationFrames={14} tint="crimson" peakOpacity={0.85} />

      <EditorialTitle
        text="HARVEY"
        startFrame={2}
        durationFrames={durationInFrames - 4}
        variant="interruption"
      />
    </ColorGradeWrapper>
  );
};
