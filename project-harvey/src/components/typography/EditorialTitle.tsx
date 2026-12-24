import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { loadFont as loadNormal } from '@remotion/google-fonts/CormorantGaramond';
import { PALETTE } from '../../config/theme';

const { fontFamily } = loadNormal('normal', {
  weights: ['300', '400', '500'],
  subsets: ['latin'],
});

export const SERIF_FONT = fontFamily;

export interface TitleCardProps {
  text: string;
  subtitle?: string;
  startFrame?: number;
  durationFrames: number;
  variant?: 'opening' | 'interruption' | 'whisper' | 'closing';
}

export const EditorialTitle: React.FC<TitleCardProps> = ({
  text,
  subtitle,
  startFrame = 0,
  durationFrames,
  variant = 'opening',
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const s = width / 1080; // proportional scale for 540x960 preview vs 1080x1920 final

  const rel = frame - startFrame;
  if (rel < 0 || rel > durationFrames) return null;

  const fadeInEnd = variant === 'interruption' ? 4 : Math.min(18, durationFrames * 0.3);
  const fadeOutStart =
    variant === 'interruption'
      ? durationFrames - 8
      : durationFrames - Math.min(18, durationFrames * 0.28);

  const opacity = interpolate(
    rel,
    [0, fadeInEnd, fadeOutStart, durationFrames],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    }
  );

  // Subtle organic drift
  const driftY = interpolate(rel, [0, durationFrames], [4 * s, -4 * s], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Slight optical tracking expansion
  const letterSpacing =
    variant === 'opening'
      ? `${interpolate(rel, [0, durationFrames], [0.34, 0.42]).toFixed(3)}em`
      : variant === 'interruption'
        ? `${interpolate(rel, [0, durationFrames], [0.22, 0.3]).toFixed(3)}em`
        : variant === 'closing'
          ? `${interpolate(rel, [0, durationFrames], [0.24, 0.32]).toFixed(3)}em`
          : '0.18em';

  const isWhisper = variant === 'whisper';
  const isInterruption = variant === 'interruption';
  const baseFontSize = isWhisper
    ? 34
    : isInterruption
      ? 86
      : variant === 'closing'
        ? 52
        : 68;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: isWhisper ? 'flex-end' : 'center',
        alignItems: 'center',
        paddingBottom: isWhisper ? Math.round(height * 0.16) : 0,
        paddingLeft: Math.round(72 * s),
        paddingRight: Math.round(72 * s),
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${driftY.toFixed(2)}px)`,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: Math.round(14 * s),
          padding: isWhisper ? `${Math.round(12 * s)}px ${Math.round(28 * s)}px` : 0,
          background: isWhisper
            ? 'radial-gradient(ellipse at center, rgba(8,9,9,0.58) 0%, rgba(8,9,9,0) 75%)'
            : 'none',
        }}
      >
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontWeight: isInterruption ? 500 : 300,
            fontStyle: isWhisper ? 'italic' : 'normal',
            fontSize: Math.round(baseFontSize * s),
            letterSpacing,
            whiteSpace: 'nowrap',
            color: isInterruption ? '#E2D8C8' : PALETTE.dirtyCream,
            textTransform: isWhisper ? 'lowercase' : 'uppercase',
            textShadow: isInterruption
              ? `0 0 ${Math.round(28 * s)}px rgba(101, 45, 50, 0.9), 0 0 ${Math.round(8 * s)}px rgba(213, 207, 188, 0.35)`
              : `0 0 ${Math.round(22 * s)}px rgba(213, 207, 188, 0.22), 0 ${Math.round(2 * s)}px ${Math.round(14 * s)}px rgba(8, 9, 9, 0.92)`,
            filter: `blur(${(0.25 * s).toFixed(2)}px)`,
          }}
        >
          {text}
        </div>
        {subtitle && (
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontWeight: 300,
              fontSize: Math.round(22 * s),
              letterSpacing: '0.32em',
              color: PALETTE.mutedGray,
              textTransform: 'uppercase',
              opacity: 0.78,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
