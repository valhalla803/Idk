export const PALETTE = {
  charcoalBlack: '#111312',
  desaturatedOlive: '#656B53',
  mutedGray: '#85847C',
  dirtyCream: '#D5CFBC',
  deepCrimson: '#652D32',
  shadowBlack: '#080909',
} as const;

export const VIDEO_CONFIG = {
  fps: 30,
  durationInFrames: 805, // 26.833s matching tiktok_138.mp3
  finalWidth: 1080,
  finalHeight: 1920,
  previewWidth: 540,
  previewHeight: 960,
} as const;

export interface EffectSettings {
  grainIntensity: number;       // 0..1
  vignetteStrength: number;     // 0..1
  saturation: number;           // 0..1.5 (default ~0.72)
  contrast: number;             // 0.5..1.5 (default ~1.08)
  brightness: number;           // 0.5..1.5 (default ~0.92)
  sepia: number;                // 0..1 (default ~0.18)
  oliveWashOpacity: number;     // 0..0.5
  crimsonWashOpacity: number;   // 0..0.6
  blurAmount: number;           // px
  chromaticAberration: number;  // px
  scratchesOpacity: number;     // 0..1
  jitterAmount: number;         // px
  vhsDistortion: number;        // 0..1
}

export const DEFAULT_GRADE: EffectSettings = {
  grainIntensity: 0.22,
  vignetteStrength: 0.68,
  saturation: 0.72,
  contrast: 1.1,
  brightness: 0.9,
  sepia: 0.2,
  oliveWashOpacity: 0.16,
  crimsonWashOpacity: 0.0,
  blurAmount: 0.35,
  chromaticAberration: 0.8,
  scratchesOpacity: 0.16,
  jitterAmount: 0.6,
  vhsDistortion: 0.0,
};
