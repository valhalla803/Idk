export interface SceneTiming {
  id: string;
  label: string;
  from: number;
  durationInFrames: number;
}

/**
 * Frame-accurate timeline synchronized to public/audio/tiktok_138.mp3
 * (26.845s @ 30fps = 805 frames, 143.55 BPM).
 * Every scene boundary is configurable here.
 */
export const TIMELINE = {
  scene01: { id: 'scene01', label: 'HARVEY (Opening)', from: 0, durationInFrames: 63 },
  scene02: { id: 'scene02', label: 'Nobody knows what I see', from: 63, durationInFrames: 87 },
  scene03: { id: 'scene03', label: "Nobody knows I'm waiting", from: 150, durationInFrames: 95 },
  scene04: { id: 'scene04', label: 'Waiting for you to call', from: 245, durationInFrames: 158 },
  scene05: { id: 'scene05', label: 'HARVEY (Interruption)', from: 403, durationInFrames: 41 },
  scene06: { id: 'scene06', label: 'Nobody knows what I see (II)', from: 444, durationInFrames: 92 },
  scene07: { id: 'scene07', label: "Everyone thinks I'm crazy", from: 536, durationInFrames: 99 },
  scene08: { id: 'scene08', label: 'Crazy for you, oh boy / Outro', from: 635, durationInFrames: 170 },
} as const;

export const TOTAL_FRAMES = 805;
