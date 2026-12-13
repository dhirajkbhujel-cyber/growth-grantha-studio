import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Sequence, Audio, staticFile} from 'remotion';
import {C, FONT, color, outline} from '../theme';
import {useMaybeTimeline} from '../lib/context';

/** Spring value 0->1 starting at `at` (scene-relative). at=null => already 1 (frame-0 visible). */
export const usePop = (at: number | null, damping = 12) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (at === null) return 1;
  return spring({frame: frame - at, fps, config: {damping, stiffness: 170}});
};

/** Pops / slides its children in at `at`. */
export const PopIn: React.FC<{
  at: number | null;
  from?: 'scale' | 'up' | 'left' | 'right';
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({at, from = 'scale', style, children}) => {
  const p = usePop(at);
  if (p <= 0.001) return null;
  const t =
    from === 'scale'
      ? `scale(${p})`
      : from === 'up'
        ? `translateY(${(1 - p) * 80}px)`
        : from === 'left'
          ? `translateX(${(p - 1) * 140}px)`
          : `translateX(${(1 - p) * 140}px)`;
  return <div style={{transform: t, opacity: Math.min(1, p * 1.6), ...style}}>{children}</div>;
};

/** Big Devanagari text with dark-green stroke (paint-order keeps the fill crisp). */
export const Txt: React.FC<{
  size: number;
  weight?: number;
  c?: string;
  stroke?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({size, weight = 800, c = C.white, stroke = 0, style, children}) => (
  <div
    style={{
      fontFamily: FONT,
      fontSize: size,
      fontWeight: weight,
      color: color(c),
      lineHeight: 1.25,
      textShadow: outline(stroke * 0.6),
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{bg?: string; fg?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  bg = 'red',
  fg = 'white',
  size = 48,
  style,
  children,
}) => (
  <div
    style={{
      display: 'inline-block',
      background: color(bg),
      color: color(fg),
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: size,
      padding: `${size * 0.18}px ${size * 0.6}px ${size * 0.1}px`,
      borderRadius: size,
      boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
      lineHeight: 1.3,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Card: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div
    style={{
      background: C.card,
      border: `2px solid ${C.cardBorder}`,
      borderRadius: 32,
      boxShadow: '0 14px 40px rgba(0,0,0,0.3)',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Count-up number between frames [at, at+dur]. */
export const useCountUp = (to: number, at: number, dur = 30, from = 0) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const eased = 1 - Math.pow(1 - p, 3);
  return from + (to - from) * eased;
};

export type SfxName = 'whoosh' | 'whoosh_rev' | 'swoosh' | 'swoosh_lo' | 'pop' | 'ding' | 'tick' | 'coin' | 'rise' | 'notify' | 'impact' | 'engine' | 'cash' | 'pay';

/** One-shot sound effect at a scene-relative frame. Kept well under the voice. */
export const Sfx: React.FC<{name: SfxName; at: number; volume?: number}> = ({name, at, volume = 0.3}) => {
  // per-project levels from project.json "sfx": {"level": 0.8, "transition": 0.4}
  const s = useMaybeTimeline()?.sfx;
  const k = (s?.level ?? 1) * (name === 'whoosh' ? s?.transition ?? 1 : 1);
  if (k <= 0) return null;
  return (
    <Sequence from={Math.max(0, at)} durationInFrames={60} layout="none">
      <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={volume * k} />
    </Sequence>
  );
};

/** Punch-in zoom (5-8%) at the given frames that relaxes back - a cheap pattern interrupt. */
export const usePunch = (frames: number[], amount = 0.06) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  let s = 1;
  for (const at of frames) {
    if (frame < at) continue;
    const up = spring({frame: frame - at, fps, config: {damping: 14, stiffness: 140}});
    s += amount * up * Math.exp(-(frame - at) / (fps * 1.6));
  }
  return s;
};
