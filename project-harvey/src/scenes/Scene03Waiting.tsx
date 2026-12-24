import React from 'react';
import { Sequence } from 'remotion';
import { CinematicClip } from '../components/video/CinematicClip';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene03Waiting: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 48;
  const shotBDur = durationInFrames - shotADur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.7,
        contrast: 1.08,
        brightness: 0.86,
        sepia: 0.26,
        oliveWashOpacity: 0.16,
        grainIntensity: 0.22,
        vignetteStrength: 0.72,
      }}
    >
      <Sequence from={0} durationInFrames={shotADur}>
        <CinematicClip
          src="footage/opt/curtain_sunlight.mp4"
          trimBeforeSec={0.2}
          durationFrames={shotADur}
          motion="slow-pull"
          baseScale={1.05}
        />
      </Sequence>
      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <CinematicClip
          src="footage/opt/silhouette_window_night.mp4"
          trimBeforeSec={1.5}
          durationFrames={shotBDur}
          motion="subtle-drift"
          baseScale={1.04}
        />
      </Sequence>
    </ColorGradeWrapper>
  );
};
