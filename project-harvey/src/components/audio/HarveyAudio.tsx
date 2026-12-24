import React from 'react';
import { Audio } from '@remotion/media';
import { interpolate, staticFile, useCurrentFrame } from 'remotion';
import { TOTAL_FRAMES } from '../../config/timeline';

export const HarveyAudio: React.FC = () => {
  const frame = useCurrentFrame();

  const volume = interpolate(
    frame,
    [0, 12, TOTAL_FRAMES - 36, TOTAL_FRAMES],
    [0.7, 1, 1, 0.02],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return <Audio src={staticFile('audio/tiktok_138.mp3')} volume={volume} />;
};
