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
  /** creator avatar track (see src/components/avatar/Avatar.tsx) */
  avatar?: {src?: string; keys: AvatarKey[]} | null;
  theme?: 'dark' | 'light' | 'cinema' | 'card' | 'brand';
  /** the creator's camera recording (theme card): muted video, in sync with voices[0] */
  presenter?: {src: string; fromFrame: number} | null;
  /** theme card: "contain" shows scene art whole (cut-outs) instead of filling the card */
  cardFit?: string | null;
  cardShape?: string | null;
  captions?: string | null;
  /** theme card: colour palette, "mint" (default) or "navy" (white / navy / gold) */
  palette?: string | null;
  brand: {logo?: string | null; handle?: string};
  thumbnail?: Record<string, any>;
  scenes: TimelineScene[];
};

export type VideoProps = {slug: string; timeline?: Timeline; variant?: number};

export type AvatarMode = 'hidden' | 'small' | 'quarter' | 'half' | 'full';
export type AvatarPos = 'tl' | 'tr' | 'bl' | 'br' | 'left' | 'right' | 'center' | 'bottom';
/** from this scene (optionally from the moment `word` is spoken, or an absolute `frame`) use mode/pos */
export type AvatarKey = {scene?: string; word?: string; frame?: number; mode: AvatarMode; pos?: AvatarPos};
