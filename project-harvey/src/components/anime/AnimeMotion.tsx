import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
} from 'remotion';
import { PALETTE } from '../../config/theme';

const seeded = (n: number): number => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export type AnimeCameraStyle =
  | 'edit-punch-in'    // Quick smooth anime-edit settle -> slow push
  | 'edit-punch-out'   // Quick smooth pull-back settle -> slow drift
  | 'slow-push'
  | 'slow-pull'
  | 'drift-left'
  | 'drift-right'
  | 'tilt-breathe';

export interface AnimeShotProps {
  src: string;                 // relative to public/, e.g. 'anime/anime_02_window_silhouette.jpg'
  durationFrames: number;
  camera?: AnimeCameraStyle;
  baseScale?: number;
  beatPulse?: boolean;         // subtle 143.55 BPM micro-pulse (~12.5 frames/beat)
  entryFlash?: boolean;        // brief subtle exposure bloom on cut-in
  rgbSplitOnEntry?: boolean;   // subtle chromatic aberration burst on cut-in
  fadeInFrames?: number;
  fadeOutFrames?: number;
  opacity?: number;
}

export const AnimeShot: React.FC<AnimeShotProps> = ({
  src,
  durationFrames,
  camera = 'edit-punch-in',
  baseScale = 1.06,
  beatPulse = true,
  entryFlash = true,
  rgbSplitOnEntry = false,
  fadeInFrames = 0,
  fadeOutFrames = 0,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, Math.max(1, durationFrames - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Smooth exponential entry settle (classic high-craft anime edit motion curve)
  const entryEase = interpolate(frame, [0, 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Subtle 143.55 BPM beat pulse (12.54 frames per beat)
  const beatPhase = (frame % 12.54) / 12.54;
  const pulse = beatPulse ? Math.exp(-beatPhase * 6.5) * 0.014 : 0;

  let scale = baseScale + pulse;
  let tx = 0;
  let ty = 0;
  let rot = 0;

  switch (camera) {
    case 'edit-punch-in':
      scale += entryEase * 0.09 + progress * 0.055;
      ty = interpolate(progress, [0, 1], [8, -10]);
      break;
    case 'edit-punch-out':
      scale += entryEase * 0.11 + (1 - progress) * 0.05;
      ty = interpolate(progress, [0, 1], [-8, 10]);
      break;
    case 'slow-push':
      scale += progress * 0.075;
      break;
    case 'slow-pull':
      scale += (1 - progress) * 0.075;
      break;
    case 'drift-left':
      scale += 0.06 + entryEase * 0.05;
      tx = interpolate(progress, [0, 1], [28, -28]);
      break;
    case 'drift-right':
      scale += 0.06 + entryEase * 0.05;
      tx = interpolate(progress, [0, 1], [-28, 28]);
      break;
    case 'tilt-breathe':
      scale += 0.07 + Math.sin(progress * Math.PI) * 0.03;
      rot = Math.sin(progress * Math.PI * 1.5) * 0.85;
      break;
  }

  let alpha = opacity;
  if (fadeInFrames > 0 && frame < fadeInFrames) {
    alpha *= interpolate(frame, [0, fadeInFrames], [0, 1], { extrapolateRight: 'clamp' });
  }
  if (fadeOutFrames > 0 && frame > durationFrames - fadeOutFrames) {
    alpha *= interpolate(frame, [durationFrames - fadeOutFrames, durationFrames], [1, 0], {
      extrapolateLeft: 'clamp',
    });
  }

  const entryBlur = entryFlash ? entryEase * 2.4 : 0;
  const entryBright = entryFlash ? 1 + entryEase * 0.14 : 1;
  const rgbShift = rgbSplitOnEntry ? entryEase * 9 : 0;

  const imgStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) rotate(${rot.toFixed(3)}deg) scale(${scale.toFixed(4)})`,
    filter: entryBlur > 0.05 ? `blur(${entryBlur.toFixed(2)}px) brightness(${entryBright.toFixed(3)})` : undefined,
  };

  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: alpha }}>
      <Img src={staticFile(src)} style={imgStyle} />

      {/* Subtle RGB chromatic split ghost on hard anime edit cuts */}
      {rgbShift > 0.5 && (
        <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.28 }}>
          <Img
            src={staticFile(src)}
            style={{
              ...imgStyle,
              transform: `translate(${(tx + rgbShift).toFixed(2)}px, ${ty.toFixed(2)}px) scale(${scale.toFixed(4)})`,
              filter: 'hue-rotate(-30deg) saturate(1.4)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** Procedural hand-drawn anime rain streaks */
export const AnimeRainLayer: React.FC<{ intensity?: number }> = ({ intensity = 0.45 }) => {
  const frame = useCurrentFrame();
  const drops = Array.from({ length: 36 }, (_, i) => {
    const xBase = seeded(i * 13.1) * 1160 - 40;
    const speed = 32 + seeded(i * 7.7) * 28;
    const len = 55 + seeded(i * 5.3) * 85;
    const y = ((frame * speed + seeded(i * 19.3) * 1920) % 2100) - 120;
    const op = (0.14 + seeded(i * 3.9) * 0.26) * intensity;
    return { x: xBase, y, len, op, w: 1 + seeded(i * 2.1) * 1.1 };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none">
        {drops.map((d, idx) => (
          <line
            key={idx}
            x1={d.x}
            y1={d.y}
            x2={d.x - d.len * 0.12}
            y2={d.y + d.len}
            stroke={PALETTE.dirtyCream}
            strokeWidth={d.w}
            strokeOpacity={d.op}
            strokeLinecap="round"
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Procedural floating golden-cream dust motes in sunbeams */
export const AnimeDustMotes: React.FC<{ count?: number; opacity?: number }> = ({
  count = 26,
  opacity = 0.55,
}) => {
  const frame = useCurrentFrame();
  const motes = Array.from({ length: count }, (_, i) => {
    const x =
      (seeded(i * 11.7) * 1080 + Math.sin(frame * 0.03 + i) * 26 + 1080) % 1080;
    const y =
      (seeded(i * 23.3) * 1920 - frame * (0.6 + seeded(i * 4.1) * 0.9) + 1920 * 5) % 1920;
    const r = 1.6 + seeded(i * 6.7) * 3.2;
    const twinkle = 0.45 + 0.55 * Math.sin(frame * 0.08 + i * 2.1);
    return { x, y, r, op: opacity * twinkle * (0.4 + seeded(i * 8.9) * 0.6) };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none">
        {motes.map((m, idx) => (
          <circle
            key={idx}
            cx={m.x}
            cy={m.y}
            r={m.r}
            fill={PALETTE.dirtyCream}
            fillOpacity={m.op}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Subtle fluorescent corridor flicker */
export const FluorescentFlicker: React.FC<{ strength?: number }> = ({ strength = 0.16 }) => {
  const frame = useCurrentFrame();
  const r = seeded(frame * 9.7);
  const dip = r > 0.86 ? strength : r > 0.78 ? strength * 0.45 : 0;
  if (dip <= 0) return null;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        backgroundColor: PALETTE.shadowBlack,
        opacity: dip,
      }}
    />
  );
};

/** Breathing crimson / answering-machine LED ambient glow */
export const CrimsonAmbientPulse: React.FC<{ peak?: number }> = ({ peak = 0.22 }) => {
  const frame = useCurrentFrame();
  const wave = 0.5 + 0.5 * Math.sin(frame * 0.14);
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: `radial-gradient(circle at 72% 45%, rgba(155,48,58,${(peak * wave).toFixed(3)}) 0%, rgba(101,45,50,${(peak * 0.45 * wave).toFixed(3)}) 38%, rgba(8,9,9,0) 78%)`,
        mixBlendMode: 'screen',
      }}
    />
  );
};

/** 100% procedural anime CRT static glitch screen (zero stock video!) */
export const ProceduralCrtStatic: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = (frame * 7) % 100 + 1;
  const barY = (frame * 190) % 1920;

  return (
    <AbsoluteFill style={{ backgroundColor: '#161817' }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none">
        <filter id={`crt-snow-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.95"
            numOctaves={2}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.8" intercept="-0.3" />
            <feFuncG type="linear" slope="1.85" intercept="-0.3" />
            <feFuncB type="linear" slope="1.7" intercept="-0.3" />
          </feComponentTransfer>
        </filter>
        <rect width="1080" height="1920" filter={`url(#crt-snow-${seed})`} opacity="0.88" />
        <rect x="0" y={barY} width="1080" height="80" fill="#D5CFBC" opacity="0.28" />
      </svg>
    </AbsoluteFill>
  );
};
