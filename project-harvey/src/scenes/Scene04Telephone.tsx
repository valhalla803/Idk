import React from 'react';
import { Sequence } from 'remotion';
import {
  AnimeShot,
  AnimeRainLayer,
  CrimsonAmbientPulse,
} from '../components/anime/AnimeMotion';
import { EditorialTitle } from '../components/typography/EditorialTitle';
import { ColorGradeWrapper } from '../components/effects/AnalogEffects';

export const Scene04Telephone: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const shotADur = 60;
  const shotBDur = 53;
  const shotCDur = durationInFrames - shotADur - shotBDur;

  return (
    <ColorGradeWrapper
      settings={{
        saturation: 0.94,
        contrast: 1.08,
        brightness: 0.92,
        sepia: 0.08,
        oliveWashOpacity: 0.06,
        crimsonWashOpacity: 0.06,
        grainIntensity: 0.22,
        vignetteStrength: 0.7,
      }}
    >
      {/* Shot 4A: Silent anime black rotary telephone on desk */}
      <Sequence from={0} durationInFrames={shotADur}>
        <AnimeShot
          src="anime/anime_06_rotary_phone_desk.jpg"
          durationFrames={shotADur}
          camera="edit-punch-in"
          baseScale={1.05}
          beatPulse
          entryFlash
          rgbSplitOnEntry
        />
        <CrimsonAmbientPulse peak={0.22} />
      </Sequence>

      {/* Shot 4B: Protagonist's hand hovering hesitantly above the silent rotary phone */}
      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <AnimeShot
          src="anime/anime_07_hand_near_phone.jpg"
          durationFrames={shotBDur}
          camera="slow-push"
          baseScale={1.04}
          beatPulse
          entryFlash
        />
        <CrimsonAmbientPulse peak={0.28} />
      </Sequence>

      {/* Shot 4C: Instrumental breath — rainy crimson phone booth with dangling receiver */}
      <Sequence from={shotADur + shotBDur} durationInFrames={shotCDur}>
        <AnimeShot
          src="anime/anime_08_phone_booth_crimson.jpg"
          durationFrames={shotCDur}
          camera="tilt-breathe"
          baseScale={1.06}
          beatPulse={false}
          entryFlash
        />
        <AnimeRainLayer intensity={0.55} />
      </Sequence>

      <EditorialTitle
        text="waiting for you to call"
        startFrame={16}
        durationFrames={82}
        variant="whisper"
      />
    </ColorGradeWrapper>
  );
};
