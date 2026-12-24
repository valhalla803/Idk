import React from 'react';
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { Video } from '@remotion/media';

export type CameraMotion =
  | 'static'
  | 'slow-push'
  | 'slow-pull'
  | 'pan-left'
  | 'pan-right'
  | 'subtle-drift';

export interface CinematicClipProps {
  src: string;                 // relative to public/, e.g. 'footage/phone_rotary_desk.mp4'
  trimBeforeSec?: number;      // start timestamp in seconds
  durationFrames: number;      // how long this shot plays
  playbackRate?: number;
  motion?: CameraMotion;
  objectPosition?: string;     // intelligent 9:16 crop focus, e.g. '50% 50%' or '35% 45%'
  baseScale?: number;          // extra zoom to keep subject framed cleanly
  opacity?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  flipX?: boolean;
}

export const CinematicClip: React.FC<CinematicClipProps> = ({
  src,
  trimBeforeSec = 0,
  durationFrames,
  playbackRate = 1,
  motion = 'slow-push',
  objectPosition = '50% 50%',
  baseScale = 1.04,
  opacity = 1,
  fadeInFrames = 0,
  fadeOutFrames = 0,
  flipX = false,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, Math.max(1, durationFrames - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });

  let scale = baseScale;
  let tx = 0;
  let ty = 0;

  switch (motion) {
    case 'slow-push':
      scale = baseScale + progress * 0.065;
      break;
    case 'slow-pull':
      scale = baseScale + (1 - progress) * 0.065;
      break;
    case 'pan-left':
      scale = Math.max(baseScale, 1.09);
      tx = interpolate(progress, [0, 1], [24, -24]);
      break;
    case 'pan-right':
      scale = Math.max(baseScale, 1.09);
      tx = interpolate(progress, [0, 1], [-24, 24]);
      break;
    case 'subtle-drift':
      scale = baseScale + progress * 0.04;
      tx = Math.sin(progress * Math.PI) * 10;
      ty = Math.cos(progress * Math.PI) * 6;
      break;
    case 'static':
    default:
      scale = baseScale;
      break;
  }

  let fadeAlpha = opacity;
  if (fadeInFrames > 0 && frame < fadeInFrames) {
    fadeAlpha *= interpolate(frame, [0, fadeInFrames], [0, 1], { extrapolateRight: 'clamp' });
  }
  if (fadeOutFrames > 0 && frame > durationFrames - fadeOutFrames) {
    fadeAlpha *= interpolate(frame, [durationFrames - fadeOutFrames, durationFrames], [1, 0], {
      extrapolateLeft: 'clamp',
    });
  }

  const scaleX = flipX ? -scale : scale;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: fadeAlpha }}>
      <Video
        src={staticFile(src)}
        muted
        trimBefore={Math.round(trimBeforeSec * 30)}
        playbackRate={playbackRate}
        loop
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${scaleX.toFixed(4)}, ${scale.toFixed(4)})`,
        }}
      />
    </AbsoluteFill>
  );
};
