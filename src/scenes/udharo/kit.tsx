import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {ramp} from '../../components/story/kit';
import {FONT, LC} from '../../theme';

/**
 * Clean "financial explainer" kit (white, navy ink, green = profit, red = risk).
 * No characters: cards, bars, arrows, icons and numbers only. Reusable for any
 * chart-led Growth Grantha video.
 */
export const NAVY = '#14213D';
export const SLATE = '#64748B';
export const COST = '#8A97B0';
export const GREEN = LC.emerald;
export const GREEN_D = LC.emeraldDeep;
export const RED = LC.red;
export const AMBER = '#D97706';

/** Indian digit grouping: 900000 -> 9,00,000 */
export const inr = (n: number) => {
  const s = Math.round(Math.abs(n)).toString();
  const last = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (n < 0 ? '-' : '') + (rest ? `${rest},${last}` : last);
};

/** count-up value between frames [at, at+dur] (ease-out) */
export const useCount = (to: number, at: number, dur = 24, from = 0) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return from + (to - from) * (1 - Math.pow(1 - p, 3));
};

export const T: React.FC<{s?: number; c?: string; w?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 44, c = NAVY, w = 800, style, children}) => (
  <div style={{fontFamily: FONT, fontSize: s, color: c, fontWeight: w, lineHeight: 1.2, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

/** white card with soft shadow and optional coloured left accent */
export const Box: React.FC<{w: number; h?: number; accent?: string; bg?: string; pad?: string; glow?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  w,
  h,
  accent,
  bg = '#FFFFFF',
  pad = '26px 34px 20px',
  glow = 0,
  style,
  children,
}) => (
  <div
    style={{
      width: w,
      height: h,
      boxSizing: 'border-box',
      background: bg,
      borderRadius: 28,
      padding: pad,
      boxShadow: `${LC.shadow}${glow > 0 ? `, 0 0 0 ${6 * glow}px ${accent ?? GREEN}55` : ''}`,
      border: `2px solid ${accent ? `${accent}44` : 'rgba(20,33,61,0.08)'}`,
      borderLeft: accent ? `12px solid ${accent}` : undefined,
      fontFamily: FONT,
      ...style,
    }}
  >
    {children}
  </div>
);

/** section heading at the top of a scene: small kicker + big title */
export const Title: React.FC<{kicker?: string; at?: number; children: React.ReactNode; y?: number; c?: string}> = ({kicker, at = 0, children, y = 230, c = NAVY}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 12);
  return (
    <div style={{position: 'absolute', left: 70, top: y, width: 880, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
      {kicker && (
        <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: GREEN_D, background: LC.emeraldSoft, borderRadius: 20, padding: '8px 22px 2px', marginBottom: 14}}>
          {kicker}
        </div>
      )}
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 72, color: c, lineHeight: 1.15}}>{children}</div>
    </div>
  );
};

/** Arrow from (x1,y1) to (x2,y2) drawn with progress p (0..1). */
export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; w?: number; dash?: boolean}> = ({x1, y1, x2, y2, p, c = NAVY, w = 8, dash}) => {
  if (p <= 0) return null;
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = w * 3.2;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <line x1={x1} y1={y1} x2={ex - Math.cos(a) * h * 0.6} y2={ey - Math.sin(a) * h * 0.6} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 2.2} ${w * 2}` : undefined} />
      {p > 0.15 && (
        <path
          d={`M${ex} ${ey} L${ex - Math.cos(a - 0.45) * h} ${ey - Math.sin(a - 0.45) * h} L${ex - Math.cos(a + 0.45) * h} ${ey - Math.sin(a + 0.45) * h} Z`}
          fill={c}
          strokeLinejoin="round"
          stroke={c}
          strokeWidth={3}
        />
      )}
    </svg>
  );
};

/** connector line (no head) drawn with progress p */
export const Line: React.FC<{d: string; p: number; c?: string; w?: number; len?: number}> = ({d, p, c = NAVY, w = 6, len = 1200}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${p * len} ${len * 2}`} />
  </svg>
);

/** simple line icons (inline SVG, no emoji) */
export const Ico: React.FC<{name: 'box' | 'shop' | 'cart' | 'clock' | 'check' | 'warn' | 'cross' | 'bank' | 'cash' | 'doc' | 'user'; s?: number; c?: string}> = ({name, s = 60, c = NAVY}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={s} height={s} viewBox="0 0 64 64">
      {name === 'box' && (
        <>
          <path d="M8 20 L32 9 L56 20 L56 46 L32 57 L8 46 Z" {...st} />
          <path d="M8 20 L32 31 L56 20 M32 31 L32 57" {...st} />
        </>
      )}
      {name === 'shop' && (
        <>
          <path d="M8 26 L12 10 L52 10 L56 26 Z" {...st} />
          <path d="M12 26 L12 54 L52 54 L52 26 M26 54 L26 38 L38 38 L38 54" {...st} />
        </>
      )}
      {name === 'cart' && (
        <>
          <path d="M6 10 L14 10 L20 40 L50 40 L56 18 L17 18" {...st} />
          <circle cx="23" cy="50" r="4.5" {...st} />
          <circle cx="47" cy="50" r="4.5" {...st} />
        </>
      )}
      {name === 'clock' && (
        <>
          <circle cx="32" cy="32" r="24" {...st} />
          <path d="M32 18 L32 32 L42 38" {...st} />
        </>
      )}
      {name === 'check' && <path d="M14 33 L27 46 L51 20" {...st} strokeWidth={8} />}
      {name === 'cross' && <path d="M18 18 L46 46 M46 18 L18 46" {...st} strokeWidth={8} />}
      {name === 'warn' && (
        <>
          <path d="M32 8 L58 54 L6 54 Z" {...st} />
          <path d="M32 24 L32 38 M32 46 L32 47" {...st} />
        </>
      )}
      {name === 'bank' && (
        <>
          <path d="M8 24 L32 10 L56 24 Z M10 54 L54 54 M16 28 L16 48 M27 28 L27 48 M37 28 L37 48 M48 28 L48 48" {...st} />
        </>
      )}
      {name === 'cash' && (
        <>
          <rect x="6" y="16" width="52" height="32" rx="5" {...st} />
          <circle cx="32" cy="32" r="8" {...st} />
        </>
      )}
      {name === 'doc' && <path d="M16 6 L40 6 L50 16 L50 58 L16 58 Z M24 26 L42 26 M24 36 L42 36 M24 46 L36 46" {...st} />}
      {name === 'user' && (
        <>
          <circle cx="32" cy="22" r="11" {...st} />
          <path d="M12 56 C14 42 50 42 52 56" {...st} />
        </>
      )}
    </svg>
  );
};

/** round icon badge */
export const Badge: React.FC<{name: React.ComponentProps<typeof Ico>['name']; c?: string; s?: number; filled?: boolean}> = ({name, c = NAVY, s = 110, filled}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: filled ? c : '#FFF', border: `4px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: LC.shadow}}>
    <Ico name={name} s={s * 0.58} c={filled ? '#FFF' : c} />
  </div>
);

/** horizontal bar that grows from 0 to `w` px between frames [at, at+dur] */
export const HBar: React.FC<{w: number; h?: number; c: string; at: number; dur?: number; r?: number; style?: React.CSSProperties}> = ({w, h = 64, c, at, dur = 20, r = 14, style}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + dur);
  return <div style={{width: w * p, height: h, background: c, borderRadius: r, ...style}} />;
};

/** highlighted takeaway banner */
export const Banner: React.FC<{c?: string; bg?: string; s?: number; children: React.ReactNode}> = ({c = '#FFF', bg = NAVY, s = 54, children}) => (
  <div style={{background: bg, color: c, fontFamily: FONT, fontWeight: 800, fontSize: s, padding: `${s * 0.3}px ${s * 0.7}px ${s * 0.16}px`, borderRadius: s * 0.5, boxShadow: LC.shadow, whiteSpace: 'nowrap', lineHeight: 1.25}}>{children}</div>
);

/** small footnote line */
export const Foot: React.FC<{y: number; children: React.ReactNode; opacity?: number}> = ({y, children, opacity = 1}) => (
  <div style={{position: 'absolute', left: 70, top: y, width: 880, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 28, color: SLATE, opacity}}>{children}</div>
);
