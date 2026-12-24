import React from 'react';
import { Sequence } from 'remotion';
import {
  AnimeShot,
  FluorescentFlicker,
  ProceduralCrtStatic,
} from '../components/anime/AnimeMotion';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene06SurrealMemory: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 38;
  const staticDur = 9;
  const shotCDur = durationInFrames - shotADur - staticDur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.9,
        contrast: 1.1,
        brightness: 0.92,
        sepia: 0.08,
        oliveWashOpacity: 0.08,
        crimsonWashOpacity: 0.04,
        grainIntensity: 0.24,
        vignetteStrength: 0.72,
        chromaticAberration: 1.2,
      }}
    >
      {/* Shot 6A: Uncanny half-open stairwell door */}
      <Sequence from={0} durationInFrames={shotADur}>
        <AnimeShot
          src="anime/anime_09_dim_hallway_uncanny.jpg"
          durationFrames={shotADur}
          camera="edit-punch-in"
          baseScale={1.06}
          beatPulse
          entryFlash
        />
        <FluorescentFlicker strength={0.2} />
      </Sequence>

      {/* Shot 6B: 9-frame procedural CRT static glitch (zero stock footage) */}
      <Sequence from={shotADur} durationInFrames={staticDur}>
        <ColorGradeWrapper
          settings={{
            saturation: 0.15,
            contrast: 1.25,
            brightness: 0.75,
            vhsDistortion: 0.65,
            grainIntensity: 0.36,
            jitterAmount: 2.0,
          }}
        >
          <ProceduralCrtStatic />
        </ColorGradeWrapper>
      </Sequence>

      {/* Shot 6C: Surreal cracked mirror reflection of protagonist's melancholic eyes */}
      <Sequence from={shotADur + staticDur} durationInFrames={shotCDur}>
        <AnimeShot
          src="anime/anime_10_broken_mirror_eyes.jpg"
          durationFrames={shotCDur}
          camera="edit-punch-out"
          baseScale={1.06}
          beatPulse
          entryFlash
          rgbSplitOnEntry
        />
      </Sequence>
    </ColorGradeWrapper>
  );
};
