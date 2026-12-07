import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {useScene} from '../../lib/context';
import {FONT, LC, outline} from '../../theme';

/**
 * Story-scene toolkit for the light "premium white" look: word-cue lookup,
 * easing helpers, headlines, notification toasts, name tags, internal wipes.
 * Reused by every illustrated (character) scene.
 */

const strip = (t: string) => t.replace(/[,।!?:;"'“”]+$/u, '');

/**
 * Scene-relative frame at which `word` (n-th occurrence, prefix match) is spoken.
 * at('बचाउनुहुन्थ्यो')  at('Salary', 2)  at('छैन', 1, {end: true})
 */
export const useAt = () => {
  const scene = useScene();
  const {fps} = useVideoConfig();
  return (word: string, n = 1, opts: {end?: boolean; fallback?: number} = {}): number => {
    let k = 0;
    for (const w of scene.words) {
      const t = strip(w.text);
      if (t === word || t.startsWith(word)) {
        k++;
        if (k === n) return Math.round(((opts.end ? w.endMs : w.startMs) / 1000) * fps);
      }
    }
    return Math.round(scene.durationInFrames * (opts.fallback ?? 0.5));
  };
};

/** eased 0..1 between frames a and b */
export const ramp = (f: number, a: number, b: number, easing: (t: number) => number = Easing.inOut(Easing.cubic)) =>
  b <= a ? (f >= a ? 1 : 0) : interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const useSpring = (at: number, damping = 13, stiffness = 170) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - at, fps, config: {damping, stiffness}});
};

/** opaque scene base so whip transitions never show a gap */
export const Paper: React.FC<{tint?: string; children?: React.ReactNode}> = ({tint, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${LC.bg1} 0%, #F5F6F0 60%, ${LC.bg2} 100%)`}}>
    {tint && <AbsoluteFill style={{background: tint}} />}
    {children}
  </AbsoluteFill>
);

/** highlighted span inside a headline */
export const Hi: React.FC<{c?: string; children: React.ReactNode}> = ({c = LC.emerald, children}) => <span style={{color: c}}>{children}</span>;

/** Headline in dark ink with a soft white halo; springs in at `at` (null = visible at frame 0). */
export const Head: React.FC<{
  at: number | null;
  out?: number;
  size?: number;
  c?: string;
  weight?: number;
  x?: number;
  y: number;
  w?: number;
  align?: 'center' | 'left';
  children: React.ReactNode;
}> = ({at, out, size = 84, c = LC.ink, weight = 800, x = 60, y, w = 960, align = 'center', children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = at === null ? 1 : spring({frame: f - at, fps, config: {damping: 14, stiffness: 180}});
  const o = out !== undefined ? 1 - ramp(f, out, out + 8) : 1;
  if (p <= 0.001 || o <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        textAlign: align,
        fontFamily: FONT,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.18,
        color: c,
        textShadow: outline(size * 0.06, '#FFFFFF', '0 8px 22px rgba(19,36,26,0.12)'),
        transform: `translateY(${(1 - p) * 50}px) scale(${0.9 + 0.1 * p})`,
        opacity: Math.min(1, p * 1.5) * o,
      }}
    >
      {children}
    </div>
  );
};

/** small rounded label */
export const Tag: React.FC<{bg?: string; fg?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  bg = LC.emerald,
  fg = '#FFFFFF',
  size = 40,
  style,
  children,
}) => (
  <div
    style={{
      display: 'inline-block',
      background: bg,
      color: fg,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.25,
      padding: `${size * 0.22}px ${size * 0.55}px ${size * 0.12}px`,
      borderRadius: size * 0.6,
      boxShadow: LC.shadow,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);

/** absolutely-positioned pop-in wrapper (centre anchored) */
export const At: React.FC<{
  at: number | null;
  out?: number;
  x: number;
  y: number;
  from?: 'scale' | 'up' | 'down' | 'left' | 'right';
  /** 'center' (default) or 'left' = x is the left edge */
  anchor?: 'center' | 'left';
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({at, out, x, y, from = 'scale', anchor = 'center', style, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = at === null ? 1 : spring({frame: f - at, fps, config: {damping: 12, stiffness: 180}});
  const o = out !== undefined ? 1 - ramp(f, out, out + 8) : 1;
  if (p <= 0.001 || o <= 0.001) return null;
  const d = (1 - p) * 120;
  const t =
    from === 'scale' ? `scale(${p})` : from === 'up' ? `translateY(${d}px)` : from === 'down' ? `translateY(${-d}px)` : from === 'left' ? `translateX(${-d}px)` : `translateX(${d}px)`;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `${anchor === 'left' ? 'translate(0, -50%)' : 'translate(-50%, -50%)'} ${t}`, transformOrigin: anchor === 'left' ? 'left center' : 'center', opacity: Math.min(1, p * 1.6) * o, ...style}}>{children}</div>
  );
};

/** Phone-style notification toast (bank app). */
export const Toast: React.FC<{title: string; body: React.ReactNode; accent?: string; icon?: string; width?: number}> = ({
  title,
  body,
  accent = LC.emerald,
  icon = 'रु',
  width = 760,
}) => (
  <div
    style={{
      width,
      display: 'flex',
      alignItems: 'center',
      gap: 26,
      padding: '24px 30px',
      background: 'rgba(255,255,255,0.96)',
      borderRadius: 34,
      boxShadow: LC.shadow,
      border: `1px solid ${LC.line}`,
      fontFamily: FONT,
    }}
  >
    <div
      style={{
        width: 92,
        height: 92,
        borderRadius: 24,
        flexShrink: 0,
        background: `linear-gradient(135deg, ${accent}, ${LC.emeraldDeep})`,
        color: '#FFF',
        fontWeight: 800,
        fontSize: 46,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {icon}
    </div>
    <div style={{flex: 1}}>
      <div style={{fontSize: 30, fontWeight: 700, color: LC.muted, lineHeight: 1.2}}>{title}</div>
      <div style={{fontSize: 46, fontWeight: 800, color: LC.ink, lineHeight: 1.2}}>{body}</div>
    </div>
  </div>
);

/** Name tag that drops above a character's head. */
export const NameTag: React.FC<{name: string; c: string; at: number; x: number; y: number}> = ({name, c, at, x, y}) => (
  <At at={at} x={x} y={y} from="down">
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Tag bg={c} size={48}>
        {name}
      </Tag>
      <svg width="30" height="16" viewBox="0 0 30 16">
        <path d="M0 0 L30 0 L15 16 Z" fill={c} />
      </svg>
    </div>
  </At>
);

/** Internal wipe: shows `a`, then `b` sweeps in from the right behind a soft diagonal emerald band over [at, at+dur]. */
export const Wipe: React.FC<{at: number; dur?: number; a: React.ReactNode; b: React.ReactNode; color?: string}> = ({at, dur = 16, a, b, color = LC.emerald}) => {
  const f = useCurrentFrame();
  const {width: W} = useVideoConfig();
  const p = ramp(f, at, at + dur);
  const e = W + 300 - p * (W + 600); // diagonal edge position
  return (
    <AbsoluteFill>
      {p < 1 && <AbsoluteFill style={{clipPath: `polygon(0 0, ${e + 150}px 0, ${e - 150}px 100%, 0 100%)`}}>{a}</AbsoluteFill>}
      {p > 0 && <AbsoluteFill style={{clipPath: `polygon(${e + 150}px 0, ${W + 400}px 0, ${W + 400}px 100%, ${e - 150}px 100%)`}}>{b}</AbsoluteFill>}
      {p > 0 && p < 1 && (
        <div style={{position: 'absolute', top: -200, bottom: -200, left: e - 70, width: 140, background: `linear-gradient(90deg, rgba(255,255,255,0), ${color}, rgba(255,255,255,0))`, transform: 'skewX(-9deg)', opacity: 0.85}} />
      )}
    </AbsoluteFill>
  );
};

/** Sparkles that twinkle around a point (celebration / reveal accent). */
export const Sparkles: React.FC<{x: number; y: number; r?: number; at: number; c?: string; n?: number}> = ({x, y, r = 160, at, c = LC.gold, n = 8}) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0) return null;
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + i;
        const rr = r * (0.7 + ((i * 37) % 10) / 25);
        const s = (0.5 + 0.5 * Math.sin(t / 5 + i * 1.7)) * Math.min(1, t / 8) * (14 + (i % 3) * 8);
        return (
          <svg key={i} width={s * 2} height={s * 2} viewBox="-10 -10 20 20" style={{position: 'absolute', left: x + Math.cos(a) * rr - s, top: y + Math.sin(a) * rr - s}}>
            <path d="M0 -10 L2.2 -2.2 L10 0 L2.2 2.2 L0 10 L-2.2 2.2 L-10 0 L-2.2 -2.2 Z" fill={c} />
          </svg>
        );
      })}
    </>
  );
};

/** Zoom/pan the whole scene content toward a point. */
export const Zoom: React.FC<{s: number; cx: number; cy: number; children: React.ReactNode}> = ({s, cx, cy, children}) => (
  <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${cx}px ${cy}px`}}>{children}</AbsoluteFill>
);

/** horizontal shake offset after `at` */
export const useShake = (at: number, amp = 14, dur = 14) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > dur) return 0;
  return Math.sin(t * 2.2) * amp * (1 - t / dur);
};
