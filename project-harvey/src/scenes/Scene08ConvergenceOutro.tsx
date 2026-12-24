import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { CinematicClip } from '../components/video/CinematicClip';
import { EditorialTitle } from '../components/typography/EditorialTitle';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';
import { PALETTE } from '../config/theme';

export const Scene08ConvergenceOutro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const shotADur = 41;
  const shotBDur = 38;
  const shotCDur = 52;

  // Final fade to Shadow Black over last 24 frames
  const finalBlackout = interpolate(
    frame,
    [durationInFrames - 24, durationInFrames - 4],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.65,
        contrast: 1.12,
        brightness: 0.82,
        sepia: 0.22,
        oliveWashOpacity: 0.18,
        crimsonWashOpacity: 0.08,
        grainIntensity: 0.26,
        vignetteStrength: 0.8,
      }}
    >
      <AbsoluteFill style={{ backgroundColor: PALETTE.shadowBlack }}>
        {/* Shot 8A: Return to the silent black rotary telephone */}
        <Sequence from={0} durationInFrames={shotADur}>
          <CinematicClip
            src="footage/opt/phone_rotary_desk.mp4"
            trimBeforeSec={1.6}
            durationFrames={shotADur}
            motion="slow-pull"
            baseScale={1.08}
          />
        </Sequence>

        {/* Shot 8B: Return to the solitary window silhouette */}
        <Sequence from={shotADur} durationInFrames={shotBDur}>
          <CinematicClip
            src="footage/opt/silhouette_window_alone.mp4"
            trimBeforeSec={6.0}
            durationFrames={shotBDur}
            motion="slow-pull"
            baseScale={1.06}
          />
        </Sequence>

        {/* Shot 8C: Out-of-focus rainy night streetlights dissolving into darkness */}
        <Sequence from={shotADur + shotBDur} durationInFrames={shotCDur}>
          <CinematicClip
            src="footage/opt/rainy_night_window_lights.mp4"
            trimBeforeSec={4.5}
            durationFrames={shotCDur}
            motion="slow-push"
            opacity={0.75}
            fadeInFrames={10}
            fadeOutFrames={26}
            baseScale={1.08}
          />
        </Sequence>
      </AbsoluteFill>

      {/* Unresolved closing title card */}
      <EditorialTitle
        text="NOBODY KNOWS"
        startFrame={durationInFrames - 66}
        durationFrames={58}
        variant="closing"
      />

      {/* Final blackout into Shadow Black */}
      <AbsoluteFill
        style={{
          backgroundColor: PALETTE.shadowBlack,
          opacity: finalBlackout,
          pointerEvents: 'none',
        }}
      />
    </ColorGradeWrapper>
  );
};
