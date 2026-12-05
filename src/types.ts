export type Word = {text: string; startMs: number; endMs: number};

export type SceneData = Record<string, any>;

export type TimelineScene = {
  id: string;
  type: string;
  transition: string;
  data: SceneData;
  narration: string;
  from: number;
  durationInFrames: number;
  voice: {src: string; fromFrame: number; durationSec: number};
  words: Word[]; // ms relative to scene start
  wordSource: string;
  cues: Record<string, number | null>; // ms relative to scene start
};

export type Timeline = {
  slug: string;
  topic: string;
  title: string;
  fps: number;
  durationInFrames: number;
  transitionFrames: number;
  music: {file: string; volume?: number; duckedVolume?: number} | null;
  brand: {logo?: string | null; handle?: string};
  thumbnail?: Record<string, any>;
  scenes: TimelineScene[];
};

export type VideoProps = {slug: string; timeline?: Timeline; variant?: number};
