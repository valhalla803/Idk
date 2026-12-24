import React from 'react';
import { AbsoluteFill } from 'remotion';
import { AnimeShot, AnimeRainLayer } from '../components/anime/AnimeMotion';
import { EditorialTitle } from '../components/typography/EditorialTitle';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';
import { PALETTE } from '../config/theme';

export const Scene01Opening: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  return (
    <ColorGradeWrapper
      settings={{
        brightness: 0.72,
        contrast: 1.12,
        saturation: 0.85,
        sepia: 0.1,
        blurAmount: 0.4,
        grainIntensity: 0.24,
        vignetteStrength: 0.82,
        oliveWashOpacity: 0.08,
      }}
    >
      <AbsoluteFill style={{ backgroundColor: PALETTE.shadowBlack }}>
        <AnimeShot
          src="anime/anime_01_rain_window.jpg"
          durationFrames={durationInFrames}
          camera="slow-push"
          baseScale={1.04}
          beatPulse={false}
          entryFlash={false}
          opacity={0.62}
          fadeInFrames={20}
          fadeOutFrames={10}
        />
        <AnimeRainLayer intensity={0.42} />
      </AbsoluteFill>
      <EditorialTitle
        text="HARVEY"
        startFrame={10}
        durationFrames={durationInFrames - 13}
        variant="opening"
      />
    </ColorGradeWrapper>
  );
};
