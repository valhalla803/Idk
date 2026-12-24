import React from 'react';
import { Sequence } from 'remotion';
import { CinematicClip } from '../components/video/CinematicClip';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene02NobodyKnows: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 49;
  const shotBDur = durationInFrames - shotADur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.68,
        contrast: 1.12,
        brightness: 0.88,
        sepia: 0.22,
        oliveWashOpacity: 0.2,
        grainIntensity: 0.22,
        vignetteStrength: 0.7,
      }}
    >
      <Sequence from={0} durationInFrames={shotADur}>
        <CinematicClip
          src="footage/opt/silhouette_window_alone.mp4"
          trimBeforeSec={1.5}
          durationFrames={shotADur}
          motion="slow-push"
          fadeInFrames={10}
          baseScale={1.04}
        />
      </Sequence>
      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <CinematicClip
          src="footage/opt/corridor_flickering.mp4"
          trimBeforeSec={1.0}
          durationFrames={shotBDur}
          motion="subtle-drift"
          baseScale={1.05}
        />
      </Sequence>
    </ColorGradeWrapper>
  );
};
