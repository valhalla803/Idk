import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import {
  AnimeShot,
  AnimeRainLayer,
  CrimsonAmbientPulse,
} from '../components/anime/AnimeMotion';
import { EditorialTitle } from '../components/typography/EditorialTitle';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';
import { PALETTE } from '../config/theme';

export const Scene08ConvergenceOutro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const shotADur = 38;
  const shotBDur = 38;
  const shotCDur = 54;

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
        saturation: 0.88,
        contrast: 1.08,
        brightness: 0.88,
        sepia: 0.1,
        oliveWashOpacity: 0.08,
        crimsonWashOpacity: 0.06,
        grainIntensity: 0.24,
        vignetteStrength: 0.78,
      }}
    >
      <AbsoluteFill style={{ backgroundColor: PALETTE.shadowBlack }}>
        {/* Shot 8A: Return to the silent rotary phone */}
        <Sequence from={0} durationInFrames={shotADur}>
          <AnimeShot
            src="anime/anime_06_rotary_phone_desk.jpg"
            durationFrames={shotADur}
            camera="edit-punch-out"
            baseScale={1.08}
            beatPulse
            entryFlash
          />
          <CrimsonAmbientPulse peak={0.22} />
        </Sequence>

        {/* Shot 8B: Return to the protagonist sitting alone waiting at night */}
        <Sequence from={shotADur} durationInFrames={shotBDur}>
          <AnimeShot
            src="anime/anime_05_waiting_night.jpg"
            durationFrames={shotBDur}
            camera="slow-pull"
            baseScale={1.06}
            beatPulse
            entryFlash
          />
        </Sequence>

        {/* Shot 8C: Final foggy street / rain window dissolve into darkness */}
        <Sequence from={shotADur + shotBDur} durationInFrames={shotCDur}>
          <AnimeShot
            src="anime/anime_12_night_street_solitude.jpg"
            durationFrames={shotCDur}
            camera="slow-push"
            baseScale={1.06}
            beatPulse={false}
            entryFlash={false}
            opacity={0.85}
            fadeInFrames={10}
            fadeOutFrames={26}
          />
          <AnimeRainLayer intensity={0.4} />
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
