import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ramp} from '../../components/story/kit';

/**
 * "Ink" finance-dashboard kit (theme "ink"): charcoal #101216, white text, emerald growth,
 * gold key numbers, grey secondary, muted red risk. Noto Sans Devanagari + Inter.
 * Reusable for any data-led Growth Grantha video on a dark background.
 */
export const INK = {
  bg: '#101216',
  card: '#171A20',
  card2: '#1D2129',
  line: '#2A2F38',
  white: '#FFFFFF',
  green: '#22C55E',
  gold: '#F4C95D',
  grey: '#9CA3AF',
  red: '#E0716C',
};
export const DEV = "'Noto Sans Devanagari', 'Inter', sans-serif";
export const EN = "'Inter', 'Noto Sans Devanagari', sans-serif";

/** Indian digit grouping: 2655 -> 2,655 ; 2599000 -> 25,99,000 */
export const inr = (n: number, dec = 0) => {
  const neg = n < 0;
  const [i, d] = Math.abs(n).toFixed(dec).split('.');
  const last = i.slice(-3);
  const rest = i.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (neg ? '-' : '') + (rest ? `${rest},${last}` : last) + (d ? `.${d}` : '');
};

export const InkBackground: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: INK.bg}}>
      <svg width={width} height={height} style={{position: 'absolute'}}>
        <defs>
          <pattern id="inkgrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1.5" />
          </pattern>
          <radialGradient id="inkvig" cx="50%" cy="40%" r="75%">
            <stop offset="60%" stopColor="#101216" stopOpacity="0" />
            <stop offset="100%" stopColor="#08090B" stopOpacity="0.85" />
          </radialGradient>
        </defs>
        <rect width={width} height={height} fill="url(#inkgrid)" />
        <rect width={width} height={height} fill="url(#inkvig)" />
      </svg>
    </AbsoluteFill>
  );
};

/** entrance: 0..1 spring from frame `at` */
export const useIn = (at: number, damping = 16, stiffness = 150) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return at > 1e8 ? 0 : spring({frame: f - at, fps, config: {damping, stiffness}});
};

/** count-up (ease-out cubic) */
export const useCount = (to: number, at: number, dur = 30, from = 0) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return from + (to - from) * (1 - Math.pow(1 - p, 3));
};

export const Tx: React.FC<{s?: number; c?: string; w?: number; en?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 40, c = INK.white, w = 700, en, style, children}) => (
  <div style={{fontFamily: en ? EN : DEV, fontSize: s, color: c, fontWeight: w, lineHeight: 1.25, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', ...style}}>{children}</div>
);

/** positioned element that fades/slides in at `at` */
export const In: React.FC<{at: number; x?: number; y: number; w?: number; dy?: number; center?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({at, x = 60, y, w = 890, dy = 26, center, style, children}) => {
  const p = useIn(at);
  if (p <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * dy}px)`, display: 'flex', flexDirection: 'column', alignItems: center ? 'center' : 'stretch', ...style}}>
      {children}
    </div>
  );
};

export const Card: React.FC<{accent?: string; pad?: string | number; style?: React.CSSProperties; children: React.ReactNode}> = ({accent, pad = '26px 30px', style, children}) => (
  <div
    style={{
      background: INK.card,
      border: `1.5px solid ${accent ? accent + '66' : INK.line}`,
      borderRadius: 26,
      padding: pad,
      boxShadow: accent ? `0 0 0 1px ${accent}22, 0 18px 40px rgba(0,0,0,0.35)` : '0 18px 40px rgba(0,0,0,0.35)',
      ...style,
    }}
  >
    {children}
  </div>
);

/** small uppercase label (English) */
export const Label: React.FC<{c?: string; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c = INK.grey, s = 24, children, style}) => (
  <Tx en s={s} c={c} w={700} style={{letterSpacing: 2, textTransform: 'uppercase', ...style}}>
    {children}
  </Tx>
);

/** scene header: English kicker + Nepali title */
export const Head: React.FC<{k: string; t?: React.ReactNode; y?: number; at?: number}> = ({k, t, y = 200, at = 0}) => (
  <In at={at} y={y}>
    <Label c={INK.green}>{k}</Label>
    {t && (
      <Tx s={50} w={800} style={{marginTop: 6}}>
        {t}
      </Tx>
    )}
  </In>
);

/** label ......... value row */
export const Row: React.FC<{l: React.ReactNode; v: React.ReactNode; c?: string; at: number; s?: number; sub?: boolean}> = ({l, v, c = INK.white, at, s = 44, sub}) => {
  const p = useIn(at);
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0', borderBottom: sub ? 'none' : `1.5px solid ${INK.line}`, opacity: Math.min(1, p * 1.3), transform: `translateX(${(1 - p) * 30}px)`}}>
      <Tx s={30} c={INK.grey} w={600}>
        {l}
      </Tx>
      <Tx en s={s} c={c} w={800}>
        {v}
      </Tx>
    </div>
  );
};

export const Foot: React.FC<{children: React.ReactNode; y?: number; at?: number; x?: number; w?: number}> = ({children, y = 1130, at = 0, x = 60, w = 890}) => (
  <In at={at} y={y} x={x} w={w} dy={0}>
    <Tx en s={22} c={INK.grey} w={500} style={{whiteSpace: 'normal', lineHeight: 1.4, opacity: 0.85}}>
      {children}
    </Tx>
  </In>
);

export const DISCLAIMER = 'Educational content only. Historical performance does not guarantee future returns.';

/** pill/badge */
export const Pill: React.FC<{c: string; children: React.ReactNode; s?: number; fill?: boolean}> = ({c, children, s = 30, fill}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 22px', borderRadius: 999, background: fill ? c : c + '1F', border: `1.5px solid ${c}88`}}>
    <Tx en s={s} c={fill ? INK.bg : c} w={800}>
      {children}
    </Tx>
  </div>
);

/** drawn progress 0..1 between frames */
export const useProg = (a: number, b: number) => ramp(useCurrentFrame(), a, b);

/** simple line icons (stroke = currentColor) */
export const Icon: React.FC<{n: 'bell' | 'chart' | 'coin' | 'calc' | 'growth' | 'profit' | 'scale' | 'cal' | 'lock' | 'user' | 'q' | 'check' | 'cross' | 'bars'; s?: number; c?: string}> = ({n, s = 64, c = INK.white}) => {
  const p: Record<string, React.ReactNode> = {
    bell: <path d="M18 44h28M22 44V28a10 10 0 0 1 20 0v16M28 50a4 4 0 0 0 8 0M32 14v4" />,
    chart: <path d="M12 52h40M18 44V30M28 44V22M38 44V34M48 44V16" />,
    coin: (
      <>
        <ellipse cx="32" cy="22" rx="16" ry="7" />
        <path d="M16 22v18c0 4 7 7 16 7s16-3 16-7V22M16 31c0 4 7 7 16 7s16-3 16-7" />
      </>
    ),
    calc: (
      <>
        <rect x="16" y="10" width="32" height="44" rx="5" />
        <path d="M22 18h20v8H22zM23 34h2M31 34h2M39 34h2M23 42h2M31 42h2M39 42h2" />
      </>
    ),
    growth: <path d="M12 48l14-14 9 9 17-19M40 24h12v12" />,
    profit: (
      <>
        <circle cx="32" cy="32" r="20" />
        <path d="M38 24h-9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8h-9M32 20v4M32 40v4" />
      </>
    ),
    scale: <path d="M32 12v40M20 52h24M14 20h36M14 20l-6 14h12zM50 20l-6 14h12z" />,
    cal: (
      <>
        <rect x="12" y="16" width="40" height="36" rx="5" />
        <path d="M12 26h40M22 10v10M42 10v10" />
      </>
    ),
    lock: (
      <>
        <rect x="16" y="28" width="32" height="24" rx="4" />
        <path d="M22 28v-6a10 10 0 0 1 20 0v6" />
      </>
    ),
    user: (
      <>
        <circle cx="32" cy="22" r="9" />
        <path d="M14 52c2-10 9-15 18-15s16 5 18 15" />
      </>
    ),
    q: <path d="M24 24a8 8 0 1 1 11 7c-2 1-3 3-3 5v3M32 46v1" />,
    check: <path d="M16 33l10 10 22-22" />,
    cross: <path d="M20 20l24 24M44 20L20 44" />,
    bars: <path d="M14 50V36h8v14M28 50V26h8v24M42 50V16h8v34" />,
  };
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
      {p[n]}
    </svg>
  );
};
