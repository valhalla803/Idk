import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Video } from '@remotion/media';
import { CinematicClip } from '../components/video/CinematicClip';
import { EditorialTitle } from '../components/typography/EditorialTitle';
import { ColorGradeWrapper, FilmBurnFlash } from '../components/effects/AnalogEffects';

export const Scene05HarveyInterruption: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.8,
        contrast: 1.24,
        brightness: 0.82,
        sepia: 0.16,
        oliveWashOpacity: 0.08,
        crimsonWashOpacity: 0.32,
        grainIntensity: 0.34,
        vignetteStrength: 0.8,
        scratchesOpacity: 0.35,
        jitterAmount: 1.8,
        vhsDistortion: 0.45,
        chromaticAberration: 2.2,
      }}
    >
      {/* Punched-in return to telephone booth receiver */}
      <CinematicClip
        src="footage/opt/phone_booth_red_light.mp4"
        trimBeforeSec={3.2}
        durationFrames={durationInFrames}
        motion="slow-pull"
        baseScale={1.22}
      />

      {/* Authentic analog film leader burn overlay */}
      <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: 0.42, pointerEvents: 'none' }}>
        <Video
          src={staticFile('footage/opt/overlay_film_leader.mp4')}
          muted
          trimBefore={90}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>

      {/* Sharp crimson film-burn entry flash */}
      <FilmBurnFlash startFrame={0} durationFrames={15} tint="crimson" peakOpacity={0.9} />

      <EditorialTitle
        text="HARVEY"
        startFrame={2}
        durationFrames={durationInFrames - 4}
        variant="interruption"
      />
    </ColorGradeWrapper>
  );
};
