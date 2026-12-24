import React from 'react';
import { Sequence } from 'remotion';
import {
  AnimeShot,
  AnimeDustMotes,
  FluorescentFlicker,
} from '../components/anime/AnimeMotion';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene02NobodyKnows: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 49;
  const shotBDur = durationInFrames - shotADur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.92,
        contrast: 1.06,
        brightness: 0.94,
        sepia: 0.08,
        oliveWashOpacity: 0.08,
        grainIntensity: 0.2,
        vignetteStrength: 0.65,
      }}
    >
      <Sequence from={0} durationInFrames={shotADur}>
        <AnimeShot
          src="anime/anime_02_window_silhouette.jpg"
          durationFrames={shotADur}
          camera="edit-punch-in"
          baseScale={1.04}
          beatPulse
          entryFlash
          rgbSplitOnEntry
        />
        <AnimeDustMotes count={22} opacity={0.45} />
      </Sequence>

      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <AnimeShot
          src="anime/anime_03_liminal_corridor.jpg"
          durationFrames={shotBDur}
          camera="slow-push"
          baseScale={1.06}
          beatPulse
          entryFlash
        />
        <FluorescentFlicker strength={0.18} />
      </Sequence>
    </ColorGradeWrapper>
  );
};
