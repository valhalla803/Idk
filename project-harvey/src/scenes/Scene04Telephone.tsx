import React from 'react';
import { Sequence } from 'remotion';
import { CinematicClip } from '../components/video/CinematicClip';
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
        saturation: 0.74,
        contrast: 1.14,
        brightness: 0.85,
        sepia: 0.2,
        oliveWashOpacity: 0.14,
        crimsonWashOpacity: 0.1,
        grainIntensity: 0.24,
        vignetteStrength: 0.74,
      }}
    >
      {/* Shot 4A: Silent black rotary phone on dark desk */}
      <Sequence from={0} durationInFrames={shotADur}>
        <CinematicClip
          src="footage/opt/phone_rotary_desk.mp4"
          trimBeforeSec={0.0}
          durationFrames={shotADur}
          motion="slow-push"
          baseScale={1.06}
        />
      </Sequence>

      {/* Shot 4B: Extreme close-up of red rotary dial & hesitating hand */}
      <Sequence from={shotADur} durationInFrames={shotBDur}>
        <CinematicClip
          src="footage/opt/phone_closeup_dial.mp4"
          trimBeforeSec={2.0}
          durationFrames={shotBDur}
          motion="slow-push"
          baseScale={1.08}
        />
      </Sequence>

      {/* Shot 4C: Instrumental breath — black receiver hanging in dim wooden booth */}
      <Sequence from={shotADur + shotBDur} durationInFrames={shotCDur}>
        <CinematicClip
          src="footage/opt/phone_booth_red_light.mp4"
          trimBeforeSec={0.5}
          durationFrames={shotCDur}
          motion="static"
          baseScale={1.04}
        />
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
