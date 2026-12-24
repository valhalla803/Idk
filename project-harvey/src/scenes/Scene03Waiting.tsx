import React from 'react';
import { Sequence } from 'remotion';
import { AnimeShot, AnimeDustMotes } from '../components/anime/AnimeMotion';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene03Waiting: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 48;
  const shotBDur = durationInFrames - shotADur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.92,
        contrast: 1.05,
        brightness: 0.94,
        sepia: 0.1,
        oliveWashOpacity: 0.08,
        grainIntensity: 0.2,
        vignetteStrength: 0.66,
      }}
    >
      <Sequence from={0} durationInFrames={shotADur}>
        <AnimeShot
          src="anime/anime_04_curtain_sunlight.jpg"
          durationFrames={shotADur}
          camera="drift-right"
          baseScale={1.05}
          beatPulse
          entryFlash
        />
        <AnimeDustMotes count={30} opacity={0.62} />
      </Sequence>

      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <AnimeShot
          src="anime/anime_05_waiting_night.jpg"
          durationFrames={shotBDur}
          camera="edit-punch-out"
          baseScale={1.04}
          beatPulse
          entryFlash
        />
      </Sequence>
    </ColorGradeWrapper>
  );
};
