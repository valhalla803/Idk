import React from 'react';
import { Sequence } from 'remotion';
import { CinematicClip } from '../components/video/CinematicClip';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene06SurrealMemory: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 38;
  const staticDur = 10;
  const shotCDur = durationInFrames - shotADur - staticDur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.66,
        contrast: 1.15,
        brightness: 0.86,
        sepia: 0.22,
        oliveWashOpacity: 0.22,
        crimsonWashOpacity: 0.06,
        grainIntensity: 0.26,
        vignetteStrength: 0.74,
        chromaticAberration: 1.4,
      }}
    >
      {/* Shot 6A: Uncanny symmetrical dim hallway */}
      <Sequence from={0} durationInFrames={shotADur}>
        <CinematicClip
          src="footage/opt/hallway_dim.mp4"
          trimBeforeSec={0.8}
          durationFrames={shotADur}
          motion="slow-push"
          baseScale={1.06}
        />
      </Sequence>

      {/* Shot 6B: Brief 10-frame analog television static memory glitch */}
      <Sequence from={shotADur} durationInFrames={staticDur}>
        <ColorGradeWrapper
          settings={{
            saturation: 0.15,
            contrast: 1.3,
            brightness: 0.72,
            vhsDistortion: 0.65,
            grainIntensity: 0.4,
            jitterAmount: 2.0,
          }}
        >
          <CinematicClip
            src="footage/opt/tv_static_closeup.mp4"
            trimBeforeSec={1.0}
            durationFrames={staticDur}
            motion="static"
            baseScale={1.1}
          />
        </ColorGradeWrapper>
      </Sequence>

      {/* Shot 6C: Fragmented broken mirror reflection */}
      <Sequence from={shotADur + staticDur} durationInFrames={shotCDur}>
        <CinematicClip
          src="footage/opt/mirror_broken_reflection.mp4"
          trimBeforeSec={1.2}
          durationFrames={shotCDur}
          motion="slow-pull"
          baseScale={1.06}
        />
      </Sequence>
    </ColorGradeWrapper>
  );
};
