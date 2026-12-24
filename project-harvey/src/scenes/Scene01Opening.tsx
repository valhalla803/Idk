import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CinematicClip } from '../components/video/CinematicClip';
import { EditorialTitle } from '../components/typography/EditorialTitle';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';
import { PALETTE } from '../config/theme';

export const Scene01Opening: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  return (
    <ColorGradeWrapper
      settings={{
        brightness: 0.55,
        contrast: 1.15,
        saturation: 0.55,
        blurAmount: 1.2,
        grainIntensity: 0.28,
        vignetteStrength: 0.85,
        oliveWashOpacity: 0.14,
      }}
    >
      <AbsoluteFill style={{ backgroundColor: PALETTE.shadowBlack }}>
        <CinematicClip
          src="footage/opt/rainy_night_window_lights.mp4"
          trimBeforeSec={1.0}
          durationFrames={durationInFrames}
          motion="slow-push"
          opacity={0.34}
          fadeInFrames={22}
          fadeOutFrames={12}
          baseScale={1.06}
        />
      </AbsoluteFill>
      <EditorialTitle
        text="HARVEY"
        startFrame={10}
        durationFrames={durationInFrames - 14}
        variant="opening"
      />
    </ColorGradeWrapper>
  );
};
