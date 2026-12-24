import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { TIMELINE } from '../config/timeline';
import { PALETTE } from '../config/theme';
import { HarveyAudio } from '../components/audio/HarveyAudio';
import { FilmBurnFlash } from '../components/effects/AnalogEffects';
import { Scene01Opening } from '../scenes/Scene01Opening';
import { Scene02NobodyKnows } from '../scenes/Scene02NobodyKnows';
import { Scene03Waiting } from '../scenes/Scene03Waiting';
import { Scene04Telephone } from '../scenes/Scene04Telephone';
import { Scene05HarveyInterruption } from '../scenes/Scene05HarveyInterruption';
import { Scene06SurrealMemory } from '../scenes/Scene06SurrealMemory';
import { Scene07CrazyUncertainty } from '../scenes/Scene07CrazyUncertainty';
import { Scene08ConvergenceOutro } from '../scenes/Scene08ConvergenceOutro';

export const HarveyComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.shadowBlack }}>
      {/* Master Music Track */}
      <HarveyAudio />

      {/* 8 Narrative Scenes Synchronized to Lyrics & Beats */}
      <Sequence from={TIMELINE.scene01.from} durationInFrames={TIMELINE.scene01.durationInFrames} name={TIMELINE.scene01.label}>
        <Scene01Opening durationInFrames={TIMELINE.scene01.durationInFrames} />
      </Sequence>

      <Sequence from={TIMELINE.scene02.from} durationInFrames={TIMELINE.scene02.durationInFrames} name={TIMELINE.scene02.label}>
        <Scene02NobodyKnows durationInFrames={TIMELINE.scene02.durationInFrames} />
      </Sequence>

      <Sequence from={TIMELINE.scene03.from} durationInFrames={TIMELINE.scene03.durationInFrames} name={TIMELINE.scene03.label}>
        <Scene03Waiting durationInFrames={TIMELINE.scene03.durationInFrames} />
      </Sequence>

      <Sequence from={TIMELINE.scene04.from} durationInFrames={TIMELINE.scene04.durationInFrames} name={TIMELINE.scene04.label}>
        <Scene04Telephone durationInFrames={TIMELINE.scene04.durationInFrames} />
      </Sequence>

      <Sequence from={TIMELINE.scene05.from} durationInFrames={TIMELINE.scene05.durationInFrames} name={TIMELINE.scene05.label}>
        <Scene05HarveyInterruption durationInFrames={TIMELINE.scene05.durationInFrames} />
      </Sequence>

      <Sequence from={TIMELINE.scene06.from} durationInFrames={TIMELINE.scene06.durationInFrames} name={TIMELINE.scene06.label}>
        <Scene06SurrealMemory durationInFrames={TIMELINE.scene06.durationInFrames} />
      </Sequence>

      <Sequence from={TIMELINE.scene07.from} durationInFrames={TIMELINE.scene07.durationInFrames} name={TIMELINE.scene07.label}>
        <Scene07CrazyUncertainty durationInFrames={TIMELINE.scene07.durationInFrames} />
      </Sequence>

      <Sequence from={TIMELINE.scene08.from} durationInFrames={TIMELINE.scene08.durationInFrames} name={TIMELINE.scene08.label}>
        <Scene08ConvergenceOutro durationInFrames={TIMELINE.scene08.durationInFrames} />
      </Sequence>

      {/* Selective analog film-burn transitions at major musical pivots */}
      <FilmBurnFlash startFrame={TIMELINE.scene04.from - 5} durationFrames={12} tint="warm" peakOpacity={0.45} />
      <FilmBurnFlash startFrame={TIMELINE.scene05.from - 3} durationFrames={14} tint="crimson" peakOpacity={0.78} />
      <FilmBurnFlash startFrame={TIMELINE.scene08.from - 4} durationFrames={12} tint="warm" peakOpacity={0.42} />
    </AbsoluteFill>
  );
};
