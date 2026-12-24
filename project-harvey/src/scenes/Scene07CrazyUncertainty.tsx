import React from 'react';
import { Sequence } from 'remotion';
import { CinematicClip } from '../components/video/CinematicClip';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene07CrazyUncertainty: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 38;
  const shotBDur = 34;
  const shotCDur = durationInFrames - shotADur - shotBDur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.62,
        contrast: 1.16,
        brightness: 0.84,
        sepia: 0.18,
        oliveWashOpacity: 0.18,
        crimsonWashOpacity: 0.14,
        grainIntensity: 0.28,
        vignetteStrength: 0.76,
        chromaticAberration: 1.5,
        jitterAmount: 1.0,
        vhsDistortion: 0.12,
      }}
    >
      {/* Shot 7A: Symmetrical silhouette framed between twin curtains */}
      <Sequence from={0} durationInFrames={shotADur}>
        <CinematicClip
          src="footage/opt/silhouette_looking_outside.mp4"
          trimBeforeSec={1.0}
          durationFrames={shotADur}
          motion="slow-push"
          baseScale={1.06}
        />
      </Sequence>

      {/* Shot 7B: Stark empty dark concrete corridor */}
      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <CinematicClip
          src="footage/opt/hallway_wall_light.mp4"
          trimBeforeSec={0.5}
          durationFrames={shotBDur}
          motion="pan-right"
          baseScale={1.1}
        />
      </Sequence>

      {/* Shot 7C: Curtains drifting slowly in empty room */}
      <Sequence from={shotADur + shotBDur} durationInFrames={shotCDur}>
        <CinematicClip
          src="footage/opt/curtain_wind_window.mp4"
          trimBeforeSec={1.0}
          durationFrames={shotCDur}
          motion="subtle-drift"
          baseScale={1.06}
        />
      </Sequence>
    </ColorGradeWrapper>
  );
};
