import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { PALETTE, EffectSettings, DEFAULT_GRADE } from '../../config/theme';

// Deterministic pseudo-random helper per frame
const seededRand = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const FilmGrainOverlay: React.FC<{ intensity?: number }> = ({
  intensity = DEFAULT_GRADE.grainIntensity,
}) => {
  const frame = useCurrentFrame();
  if (intensity <= 0) return null;

  // Update grain seed every frame for authentic 16mm/Super 8 organic movement
  const seed = (frame % 120) + 1;
  const shiftX = (seededRand(frame * 3.1) - 0.5) * 40;
  const shiftY = (seededRand(frame * 7.3) - 0.5) * 40;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'overlay',
        opacity: intensity,
        overflow: 'hidden',
      }}
    >
      <svg
        width="120%"
        height="120%"
        style={{
          position: 'absolute',
          left: -40 + shiftX,
          top: -40 + shiftY,
        }}
      >
        <filter id={`harvey-grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves={3}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter={`url(#harvey-grain-${seed})`}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const VignetteOverlay: React.FC<{ strength?: number }> = ({
  strength = DEFAULT_GRADE.vignetteStrength,
}) => {
  if (strength <= 0) return null;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: `radial-gradient(ellipse at 50% 48%, rgba(8,9,9,0) 34%, rgba(8,9,9,${(
          strength * 0.55
        ).toFixed(2)}) 74%, rgba(8,9,9,${Math.min(0.95, strength).toFixed(2)}) 100%)`,
      }}
    />
  );
};

export const FilmScratchesOverlay: React.FC<{ opacity?: number }> = ({
  opacity = DEFAULT_GRADE.scratchesOpacity,
}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0) return null;

  const r1 = seededRand(frame * 1.7);
  const r2 = seededRand(frame * 5.9);
  const r3 = seededRand(frame * 11.3);
  const showLine1 = r1 > 0.62;
  const showLine2 = r2 > 0.8;
  const showDust = r3 > 0.55;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity, mixBlendMode: 'screen' }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none">
        {showLine1 && (
          <line
            x1={Math.floor(seededRand(frame * 2.3) * 1080)}
            y1={0}
            x2={Math.floor(seededRand(frame * 2.3) * 1080) + (r1 - 0.5) * 6}
            y2={1920}
            stroke={PALETTE.dirtyCream}
            strokeWidth={1.2}
            strokeOpacity={0.35 + r1 * 0.3}
          />
        )}
        {showLine2 && (
          <line
            x1={Math.floor(seededRand(frame * 9.1) * 1080)}
            y1={Math.floor(r2 * 500)}
            x2={Math.floor(seededRand(frame * 9.1) * 1080)}
            y2={Math.floor(r2 * 500 + 800)}
            stroke={PALETTE.mutedGray}
            strokeWidth={0.9}
            strokeOpacity={0.45}
          />
        )}
        {showDust && (
          <circle
            cx={Math.floor(seededRand(frame * 13.7) * 1040 + 20)}
            cy={Math.floor(seededRand(frame * 17.9) * 1880 + 20)}
            r={1.5 + seededRand(frame * 19.1) * 2.5}
            fill={PALETTE.dirtyCream}
            fillOpacity={0.4}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const VhsDistortionOverlay: React.FC<{ intensity?: number }> = ({
  intensity = 0,
}) => {
  const frame = useCurrentFrame();
  if (intensity <= 0.01) return null;

  const bandY = ((frame * 47) % 100);
  const band2Y = ((frame * 83 + 35) % 100);
  const jitter = (seededRand(frame * 4.3) - 0.5) * 18 * intensity;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {/* Subtle analog scanlines */}
      <AbsoluteFill
        style={{
          opacity: intensity * 0.22,
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(8,9,9,0.5) 0px, rgba(8,9,9,0.5) 2px, transparent 2px, transparent 6px)',
        }}
      />
      {/* Tracking tear bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: `${bandY}%`,
          height: `${3 + intensity * 4}%`,
          transform: `translateX(${jitter}px)`,
          background: `linear-gradient(90deg, rgba(101,45,50,${intensity * 0.28}), rgba(213,207,188,${intensity * 0.22}), rgba(17,19,18,${intensity * 0.4}))`,
          mixBlendMode: 'screen',
          filter: 'blur(1.5px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: `${band2Y}%`,
          height: '1.2%',
          background: `rgba(213, 207, 188, ${intensity * 0.18})`,
          mixBlendMode: 'overlay',
        }}
      />
    </AbsoluteFill>
  );
};

export const FilmBurnFlash: React.FC<{
  startFrame: number;
  durationFrames?: number;
  tint?: 'crimson' | 'warm';
  peakOpacity?: number;
}> = ({ startFrame, durationFrames = 14, tint = 'crimson', peakOpacity = 0.85 }) => {
  const frame = useCurrentFrame();
  const rel = frame - startFrame;
  if (rel < 0 || rel > durationFrames) return null;

  const mid = durationFrames * 0.35;
  const opacity =
    rel <= mid
      ? interpolate(rel, [0, mid], [0, peakOpacity], { extrapolateRight: 'clamp' })
      : interpolate(rel, [mid, durationFrames], [peakOpacity, 0], { extrapolateLeft: 'clamp' });

  const grad =
    tint === 'crimson'
      ? `radial-gradient(circle at 65% 42%, rgba(213,120,105,${opacity * 0.75}) 0%, rgba(101,45,50,${opacity * 0.92}) 45%, rgba(8,9,9,${opacity * 0.4}) 100%)`
      : `radial-gradient(circle at 30% 60%, rgba(213,207,188,${opacity * 0.7}) 0%, rgba(160,115,75,${opacity * 0.55}) 42%, rgba(101,45,50,${opacity * 0.35}) 75%, rgba(8,9,9,0) 100%)`;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: grad,
        mixBlendMode: 'screen',
      }}
    />
  );
};

export const ColorGradeWrapper: React.FC<{
  settings?: Partial<EffectSettings>;
  children: React.ReactNode;
}> = ({ settings = {}, children }) => {
  const frame = useCurrentFrame();
  const cfg: EffectSettings = { ...DEFAULT_GRADE, ...settings };

  // Subtle organic gate weave jitter
  const jx = (seededRand(frame * 1.9) - 0.5) * 2 * cfg.jitterAmount;
  const jy = (seededRand(frame * 3.7) - 0.5) * 2 * cfg.jitterAmount;
  // Subtle analog exposure flicker (very gentle, +-1.5%)
  const flicker = 1 + (seededRand(frame * 6.1) - 0.5) * 0.03;

  const filterStr = [
    `saturate(${cfg.saturation})`,
    `contrast(${cfg.contrast})`,
    `brightness(${(cfg.brightness * flicker).toFixed(3)})`,
    `sepia(${cfg.sepia})`,
    cfg.blurAmount > 0 ? `blur(${cfg.blurAmount}px)` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.shadowBlack, overflow: 'hidden' }}>
      {/* Main graded layer with micro gate-weave */}
      <AbsoluteFill
        style={{
          transform: `translate(${jx.toFixed(2)}px, ${jy.toFixed(2)}px) scale(1.01)`,
          filter: filterStr,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Subtle chromatic aberration ghost edge when enabled */}
      {cfg.chromaticAberration > 0.2 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            mixBlendMode: 'screen',
            opacity: 0.08,
            transform: `translate(${cfg.chromaticAberration}px, 0px)`,
            background: `linear-gradient(90deg, rgba(101,45,50,0.4) 0%, transparent 18%, transparent 82%, rgba(101,107,83,0.35) 100%)`,
          }}
        />
      )}

      {/* Desaturated Olive shadow/midtone analog wash */}
      {cfg.oliveWashOpacity > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: PALETTE.desaturatedOlive,
            opacity: cfg.oliveWashOpacity,
            mixBlendMode: 'soft-light',
          }}
        />
      )}

      {/* Warm faded dirty cream highlight veil */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 50% 35%, rgba(213,207,188,0.09) 0%, rgba(17,19,18,0.0) 65%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Optional Deep Crimson tension wash */}
      {cfg.crimsonWashOpacity > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: PALETTE.deepCrimson,
            opacity: cfg.crimsonWashOpacity,
            mixBlendMode: 'color',
          }}
        />
      )}

      <VhsDistortionOverlay intensity={cfg.vhsDistortion} />
      <FilmScratchesOverlay opacity={cfg.scratchesOpacity} />
      <FilmGrainOverlay intensity={cfg.grainIntensity} />
      <VignetteOverlay strength={cfg.vignetteStrength} />
    </AbsoluteFill>
  );
};
