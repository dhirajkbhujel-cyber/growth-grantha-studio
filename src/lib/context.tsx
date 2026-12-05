import React, {createContext, useContext} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {Timeline, TimelineScene, Word} from '../types';

// ---------------------------------------------------------------- layout
export type Layout = {
  W: number;
  H: number;
  vertical: boolean;
  /** default subtitle centre line (px from top) */
  subtitleY: number;
  /** content safe box (keeps clear of TikTok/Reels right rail + bottom UI) */
  safe: {left: number; right: number; top: number; bottom: number};
};

export const useLayout = (): Layout => {
  const {width: W, height: H} = useVideoConfig();
  const vertical = H > W;
  return vertical
    ? {W, H, vertical, subtitleY: 1590, safe: {left: 70, right: W - 130, top: 200, bottom: 1500}}
    : {W, H, vertical, subtitleY: 975, safe: {left: 100, right: W - 100, top: 70, bottom: 900}};
};

/** pick a value per format */
export const useV = <T,>(vertical: T, horizontal: T): T => (useLayout().vertical ? vertical : horizontal);

// ---------------------------------------------------------------- timeline
const TimelineCtx = createContext<Timeline | null>(null);
export const TimelineProvider = TimelineCtx.Provider;
/** timeline or null (safe outside the video, e.g. in stills) */
export const useMaybeTimeline = (): Timeline | null => useContext(TimelineCtx);
export const useTimeline = (): Timeline => {
  const t = useContext(TimelineCtx);
  if (!t) throw new Error('No timeline');
  return t;
};

// ---------------------------------------------------------------- scene
const SceneCtx = createContext<TimelineScene | null>(null);
export const SceneProvider: React.FC<{scene: TimelineScene; children: React.ReactNode}> = ({scene, children}) => (
  <SceneCtx.Provider value={scene}>{children}</SceneCtx.Provider>
);
export const useScene = (): TimelineScene => {
  const s = useContext(SceneCtx);
  if (!s) throw new Error('No scene');
  return s;
};

/**
 * Frame (relative to the scene) at which a cue word is spoken.
 * `fallback` is a fraction (0-1) of the scene used if the word is missing.
 */
export const useCue = () => {
  const scene = useScene();
  const {fps} = useVideoConfig();
  return (word: string | undefined, fallback = 0.3): number => {
    const ms = word ? scene.cues[word] : null;
    if (ms === null || ms === undefined) return Math.round(scene.durationInFrames * fallback);
    return Math.round((ms / 1000) * fps);
  };
};

/** Frame (scene-relative) of the n-th spoken word, for timing without keywords. */
export const useWordFrame = () => {
  const scene = useScene();
  const {fps} = useVideoConfig();
  return (index: number): number => {
    const w = scene.words[Math.min(Math.max(0, index), scene.words.length - 1)];
    return w ? Math.round((w.startMs / 1000) * fps) : 0;
  };
};

/** Is a word being spoken right now (scene-relative)? Drives the mascot's mouth. */
export const useIsTalking = (words?: Word[]): boolean => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  return (words ?? []).some((w) => ms >= w.startMs - 30 && ms <= w.endMs + 30);
};
