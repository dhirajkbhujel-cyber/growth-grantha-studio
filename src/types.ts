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
  words: Word[]; // ms relative to scene start
  cues: Record<string, number | null>; // ms relative to scene start
};

export type Timeline = {
  slug: string;
  topic: string;
  title: string;
  fps: number;
  durationInFrames: number;
  transitionFrames: number;
  /** your recorded voice-over: one continuous track, or one per scene */
  voiceMode: 'continuous' | 'per-scene' | 'none'; // none = preview, no voice-over imported yet
  wordSource: string;
  voices: {src: string; fromFrame: number; durationSec: number}[];
  music: {file: string; volume?: number; duckedVolume?: number; bpm?: number} | null;
  /** sound-effect levels (multipliers, 1 = default): level = all SFX, transition = whooshes at cuts and wipes */
  sfx?: {level?: number; transition?: number} | null;
  theme?: 'dark' | 'light';
  brand: {logo?: string | null; handle?: string};
  thumbnail?: Record<string, any>;
  scenes: TimelineScene[];
};

export type VideoProps = {slug: string; timeline?: Timeline; variant?: number};
