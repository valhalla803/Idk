import React from 'react';
import { Composition } from 'remotion';
import { HarveyComposition } from './compositions/HarveyComposition';
import { VIDEO_CONFIG } from './config/theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HarveyFinal"
        component={HarveyComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.finalWidth}
        height={VIDEO_CONFIG.finalHeight}
      />
      <Composition
        id="HarveyPreview"
        component={HarveyComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.previewWidth}
        height={VIDEO_CONFIG.previewHeight}
      />
    </>
  );
};
