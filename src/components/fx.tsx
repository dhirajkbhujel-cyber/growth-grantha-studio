import React from 'react';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FONT, color, outline} from '../theme';

// ================================================================ Kinetic text
/**
 * Word-by-word kinetic headline: each word springs up from a blur.
 * at = null -> fully visible at frame 0 (hook rule: first frame must read).
 * `highlight` words get a gold colour + a marker sweep behind them.
 */
export const KineticText: React.FC<{
  text: string;
  size: number;
  at: number | null;
  stagger?: number;
  highlight?: string;
  highlightAt?: number;
  align?: 'left' | 'center';
  c?: string;
  stroke?: number;
  style?: React.CSSProperties;
}> = ({text, size, at, stagger = 3, highlight, highlightAt, align = 'center', c = C.white, stroke = 6, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  const hlWords = highlight ? highlight.split(' ') : [];
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', gap: `0 ${size * 0.26}px`, ...style}}>
      {words.map((w, i) => {
        const p = at === null ? 1 : spring({frame: frame - at - i * stagger, fps, config: {damping: 13, stiffness: 150}});
        const isHl = hlWords.some((h) => w.includes(h));
        const sweep = isHl
          ? interpolate(frame, [(highlightAt ?? at ?? 0) + i * stagger, (highlightAt ?? at ?? 0) + i * stagger + 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            })
          : 0;
        return (
          <span
            key={i}
            style={{
              position: 'relative',
              zIndex: 0,
              display: 'inline-block',
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: size,
              lineHeight: 1.22,
              color: isHl ? C.gold : color(c),
              transform: `translateY(${(1 - p) * size * 0.5}px) scale(${0.85 + 0.15 * p})`,
              opacity: Math.min(1, p * 1.5),
              filter: p < 0.98 ? `blur(${(1 - p) * 10}px)` : undefined,
              textShadow: outline(stroke),
            }}
          >
            {isHl && (
              <span
                style={{
                  position: 'absolute',
                  left: -size * 0.08,
                  right: -size * 0.08,
                  bottom: size * 0.12,
                  height: size * 0.32,
                  background: 'linear-gradient(90deg, rgba(232,146,40,0.75), rgba(255,92,80,0.6))',
                  borderRadius: size * 0.1,
                  transform: `scaleX(${sweep})`,
                  transformOrigin: '0% 50%',
                  zIndex: -1,
                }}
              />
            )}
            {w}
          </span>
        );
      })}
    </div>
  );
};

// ================================================================ Glass card
/** Frosted glass card with gradient rim and a one-time light sweep at `shineAt`. */
export const Glass: React.FC<{shineAt?: number; accent?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({
  shineAt,
  accent,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const sweep = shineAt === undefined ? -1 : interpolate(frame, [shineAt, shineAt + 22], [-0.4, 1.4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 30,
        background: 'linear-gradient(145deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))',
        border: '2px solid rgba(255,255,255,0.18)',
        boxShadow: `0 20px 50px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.25)${accent ? `, 0 0 0 2px ${color(accent)}55` : ''}`,
        backdropFilter: 'blur(10px)',
        ...style,
      }}
    >
      {children}
      {sweep > -0.4 && sweep < 1.4 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sweep * 100}%`,
            width: '35%',
            transform: 'translateX(-50%) skewX(-20deg)',
            background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.35), rgba(255,255,255,0))',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};

// ================================================================ Particle burst
/** Coins + sparkles exploding from (x, y) at `at`, with gravity. */
export const Burst: React.FC<{x: number; y: number; at: number; count?: number; spread?: number; seed?: string}> = ({
  x,
  y,
  at,
  count = 18,
  spread = 1,
  seed = 'b',
}) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > 50) return null;
  return (
    <>
      {new Array(count).fill(0).map((_, i) => {
        const ang = random(`${seed}a${i}`) * Math.PI * 2;
        const v = (9 + random(`${seed}v${i}`) * 14) * spread;
        const px = x + Math.cos(ang) * v * t;
        const py = y + Math.sin(ang) * v * t * 0.8 + 0.45 * t * t;
        const o = interpolate(t, [0, 4, 34, 50], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
        const coin = i % 3 === 0;
        const s = coin ? 34 + random(`${seed}s${i}`) * 18 : 10 + random(`${seed}s${i}`) * 12;
        return coin ? (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: px - s / 2,
              top: py - s / 2,
              width: s,
              height: s,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #FFE58A, #FDC00C 55%, #C98E00)',
              border: '3px solid #E0A800',
              opacity: o,
              transform: `scaleX(${Math.abs(Math.cos(t * 0.3 + i))})`,
            }}
          />
        ) : (
          <svg key={i} width={s * 2} height={s * 2} viewBox="-10 -10 20 20" style={{position: 'absolute', left: px - s, top: py - s, opacity: o, transform: `rotate(${t * 8 + i * 40}deg)`}}>
            <path d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z" fill={i % 2 ? C.gold : C.white} />
          </svg>
        );
      })}
    </>
  );
};

/** Expanding ring shockwave at a reveal. */
export const Ring: React.FC<{x: number; y: number; at: number; c?: string; size?: number}> = ({x, y, at, c = 'gold', size = 400}) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > 24) return null;
  const p = Easing.out(Easing.cubic)(t / 24);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - (size * p) / 2,
        top: y - (size * p) / 2,
        width: size * p,
        height: size * p,
        borderRadius: '50%',
        border: `${8 * (1 - p) + 1}px solid ${color(c)}`,
        opacity: 1 - p,
      }}
    />
  );
};

// ================================================================ Camera
/** Slow push-in + drift for the whole scene (keeps every frame alive). */
export const Camera: React.FC<{duration: number; children: React.ReactNode; seed?: string}> = ({duration, children, seed = 'cam'}) => {
  const frame = useCurrentFrame();
  const p = frame / Math.max(1, duration);
  const s = 1 + 0.035 * p;
  const dx = (random(`${seed}x`) - 0.5) * 30 * p;
  const dy = (random(`${seed}y`) - 0.5) * 20 * p;
  return <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${s})`}}>{children}</AbsoluteFill>;
};

// ================================================================ Progress bar
/** Thin gold progress bar at the very top (signals a short video -> better retention). */
export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, width} = useVideoConfig();
  const p = frame / Math.max(1, durationInFrames - 1);
  return (
    <div style={{position: 'absolute', top: 0, left: 0, width, height: 10, background: 'rgba(0,0,0,0.25)'}}>
      <div style={{width: width * p, height: '100%', background: `linear-gradient(90deg, ${C.green}, ${C.gold})`, boxShadow: `0 0 12px ${C.gold}`}} />
    </div>
  );
};

// ================================================================ Whip transition
type WhipProps = {direction?: 'left' | 'up'};
const WhipPresentation: React.FC<TransitionPresentationComponentProps<WhipProps>> = ({children, presentationDirection, presentationProgress, passedProps}) => {
  const {width, height} = useVideoConfig();
  const p = presentationProgress;
  const horiz = (passedProps.direction ?? 'left') === 'left';
  const dist = horiz ? width : height;
  const ease = Easing.inOut(Easing.cubic)(p);
  const offset = presentationDirection === 'exiting' ? -ease * dist * 0.35 : (1 - ease) * dist * 0.6;
  const blur = Math.sin(p * Math.PI) * 18;
  const scale = presentationDirection === 'exiting' ? 1 + ease * 0.08 : 1.08 - ease * 0.08;
  const opacity = presentationDirection === 'exiting' ? 1 - ease : Math.min(1, ease * 1.6);
  return (
    <AbsoluteFill
      style={{
        transform: `${horiz ? `translateX(${offset}px)` : `translateY(${offset}px)`} scale(${scale})`,
        filter: blur > 0.5 ? `blur(${blur}px)` : undefined,
        opacity,
      }}
    >
      {children}
      {presentationDirection === 'entering' && (
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, rgba(253,192,12,${0.35 * Math.sin(p * Math.PI)}), rgba(0,0,0,0) 70%)`}} />
      )}
    </AbsoluteFill>
  );
};

/** Fast directional whip with motion blur + gold flash (custom presentation). */
export const whip = (props: WhipProps = {}): TransitionPresentation<WhipProps> => ({component: WhipPresentation, props});
