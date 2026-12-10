import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAt} from '../../components/story/kit';
import {useScene} from '../../lib/context';
import {DEV, EN, useIn} from '../hdl/ink';

/**
 * "VAT" corporate kit (theme "vat": white, navy, muted gold): clean off-white, charcoal text, muted green savings,
 * red deficits, subtle gold accents; full-bleed dark panels for big reveals.
 * Board helper: several scenes share one component, `data.step` says which line is spoken.
 */
export const P = {
  bg: '#FFFFFF',
  card: '#FFFFFF',
  line: '#E2E7EF',
  ink: '#0F2A4A',
  char: '#1E3A5F',
  grey: '#64748B',
  green: '#1F8A5B',
  greenL: '#E2F3EA',
  red: '#C8423B',
  redL: '#FBE7E5',
  gold: '#B08A3E',
  goldL: '#F5ECD9',
  amber: '#D08A12',
  amberL: '#FDF1DC',
  navyL: '#E8EEF6',
  dark: '#0F2A4A',
  darkCard: '#16365E',
};

export const VatBackground: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: P.bg}}>
      <svg width={width} height={height} style={{position: 'absolute'}}>
        <defs>
          <pattern id="vatgrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="rgba(15,42,74,0.035)" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#vatgrid)" />
      </svg>
    </AbsoluteFill>
  );
};

/** full-bleed dark panel for big reveals (fades in over `fade` frames from `at`) */
export const DarkPanel: React.FC<{at?: number; children?: React.ReactNode}> = ({at = 0, children}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const o = Math.max(0, Math.min(1, (f - at) / 8));
  return (
    <AbsoluteFill style={{background: P.dark, opacity: o}}>
      <svg width={width} height={height} style={{position: 'absolute'}}>
        <defs>
          <pattern id="vatdarkgrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#vatdarkgrid)" />
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** board step helper: on(step, word?, n?, off?) -> frame the element appears (past steps: already shown) */
export const useStep = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const scene = useScene();
  const st = Number((scene.data as {step?: number})?.step ?? 1);
  const on = (s: number, word?: string, n = 1, off = 0) => (st > s ? -60 : st < s ? 1e9 : (word ? at(word, n) : 0) + off);
  return {f, at, st, on, dur: scene.durationInFrames};
};

export const T: React.FC<{s?: number; c?: string; w?: number; en?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 40, c = P.ink, w = 700, en, style, children}) => (
  <div style={{fontFamily: en ? EN : DEV, fontSize: s, color: c, fontWeight: w, lineHeight: 1.25, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', ...style}}>{children}</div>
);

export const Num: React.FC<{s?: number; c?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({s = 100, c = P.ink, children, style}) => (
  <T en s={s} c={c} w={800} style={{lineHeight: 1.05, ...style}}>
    {children}
  </T>
);

export const Kick: React.FC<{c?: string; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c = P.gold, s = 24, children, style}) => (
  <T en s={s} c={c} w={800} style={{letterSpacing: 2, textTransform: 'uppercase', ...style}}>
    {children}
  </T>
);

export const Card: React.FC<{accent?: string; dark?: boolean; pad?: string | number; style?: React.CSSProperties; children: React.ReactNode}> = ({accent, dark, pad = '24px 30px', style, children}) => (
  <div
    style={{
      background: dark ? P.darkCard : P.card,
      border: `2px solid ${accent ? accent + '55' : dark ? '#2C3038' : P.line}`,
      borderRadius: 26,
      padding: pad,
      boxShadow: dark ? '0 18px 40px rgba(0,0,0,0.35)' : '0 14px 34px rgba(15,42,74,0.08)',
      ...style,
    }}
  >
    {children}
  </div>
);

/** absolutely positioned block that springs in at `at` */
export const In: React.FC<{at: number; x?: number; y: number; w?: number; dy?: number; center?: boolean; out?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, x = 60, y, w = 890, dy = 26, center, out, style, children}) => {
  const f = useCurrentFrame();
  const p = useIn(at);
  const o = out !== undefined ? Math.max(0, 1 - (f - out) / 8) : 1;
  if (p <= 0.001 || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.3) * o, transform: `translateY(${(1 - p) * dy}px)`, display: 'flex', flexDirection: 'column', alignItems: center ? 'center' : 'stretch', ...style}}>
      {children}
    </div>
  );
};

export const Src: React.FC<{y?: number; dark?: boolean; children: React.ReactNode; at?: number; x?: number; w?: number}> = ({y = 1180, dark, children, at = 0, x = 60, w = 890}) => (
  <In at={at} y={y} x={x} w={w} dy={0}>
    <T en s={22} c={dark ? '#9CA3AF' : P.grey} w={500} style={{whiteSpace: 'normal', lineHeight: 1.4}}>
      {children}
    </T>
  </In>
);

type IcoName =
  | 'home' | 'food' | 'lunch' | 'bus' | 'bolt' | 'wifi' | 'health' | 'gift' | 'bank' | 'down' | 'up' | 'user' | 'send' | 'bike' | 'grad'
  | 'heart' | 'ring' | 'chat' | 'q' | 'bell' | 'cal' | 'check' | 'cross' | 'chart' | 'calc' | 'doc' | 'pin' | 'phone' | 'pill' | 'wallet'
  | 'skill' | 'career' | 'plan' | 'growth' | 'cart' | 'city' | 'hill' | 'bag' | 'eye'
  | 'globe' | 'laptop' | 'crane' | 'scale' | 'swap' | 'percent' | 'shield' | 'alert' | 'gear' | 'clock' | 'invoice' | 'flow' | 'team';

/** line icons (stroke = c) */
export const Ico: React.FC<{n: IcoName; s?: number; c?: string; sw?: number}> = ({n, s = 64, c = P.ink, sw = 4}) => {
  const p: Record<IcoName, React.ReactNode> = {
    home: <path d="M10 30L32 12l22 18M16 26v26h32V26M27 52V38h10v14" />,
    food: (
      <>
        <path d="M10 32h44a22 18 0 0 1-44 0z" />
        <path d="M24 22c0-4 4-4 4-8M34 22c0-4 4-4 4-8" />
      </>
    ),
    lunch: (
      <>
        <rect x="10" y="22" width="44" height="28" rx="6" />
        <path d="M10 32h44M26 22v-6h12v6" />
      </>
    ),
    bus: (
      <>
        <rect x="12" y="10" width="40" height="36" rx="6" />
        <path d="M12 30h40M18 46v6M46 46v6" />
        <circle cx="21" cy="39" r="2" />
        <circle cx="43" cy="39" r="2" />
      </>
    ),
    bolt: <path d="M36 8L16 36h14l-4 20 22-30H34z" />,
    wifi: <path d="M10 26a32 32 0 0 1 44 0M17 34a22 22 0 0 1 30 0M24 42a12 12 0 0 1 16 0M32 50v1" />,
    health: <path d="M32 54S10 40 10 24a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 16-22 30-22 30zM24 30h16M32 22v16" />,
    gift: (
      <>
        <rect x="12" y="26" width="40" height="26" rx="3" />
        <path d="M10 20h44v8H10zM32 20v32M32 20c-4-8-14-8-12-2s12 2 12 2c4-8 14-8 12-2s-12 2-12 2" />
      </>
    ),
    bank: <path d="M8 24L32 10l24 14M12 26h40M16 30v16M26 30v16M38 30v16M48 30v16M10 50h44" />,
    down: <path d="M10 14l14 18 10-8 20 26M54 34v16H38" />,
    up: <path d="M10 50l14-18 10 8 20-26M38 14h16v16" />,
    user: (
      <>
        <circle cx="32" cy="20" r="10" />
        <path d="M12 54c2-12 10-18 20-18s18 6 20 18" />
      </>
    ),
    send: <path d="M8 30l46-18-14 44-10-18zM30 38l24-26" />,
    bike: (
      <>
        <circle cx="16" cy="42" r="9" />
        <circle cx="48" cy="42" r="9" />
        <path d="M16 42l10-16h14l8 16M26 26l-4-6h-6M40 26l-2-6h8" />
      </>
    ),
    grad: <path d="M4 26l28-12 28 12-28 12zM16 32v12c8 6 24 6 32 0V32M58 26v14" />,
    heart: <path d="M32 54S8 40 8 22a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 18-24 32-24 32z" />,
    ring: (
      <>
        <circle cx="32" cy="38" r="16" />
        <path d="M24 14h16l-4 8h-8z" />
      </>
    ),
    chat: <path d="M10 14h44v28H30l-12 10v-10h-8z" />,
    q: <path d="M24 22a8 8 0 1 1 11 7c-2 1-3 3-3 5v3M32 46v1" />,
    bell: <path d="M18 44h28M22 44V28a10 10 0 0 1 20 0v16M28 50a4 4 0 0 0 8 0M32 14v4" />,
    cal: (
      <>
        <rect x="10" y="14" width="44" height="40" rx="5" />
        <path d="M10 26h44M22 8v10M42 8v10" />
      </>
    ),
    check: <path d="M14 33l11 11 25-25" />,
    cross: <path d="M18 18l28 28M46 18L18 46" />,
    chart: <path d="M10 52h44M18 44V30M28 44V20M38 44V34M48 44V14" />,
    calc: (
      <>
        <rect x="16" y="8" width="32" height="48" rx="5" />
        <path d="M22 16h20v8H22zM23 34h2M31 34h2M39 34h2M23 44h2M31 44h2M39 44h2" />
      </>
    ),
    doc: <path d="M16 8h22l10 10v38H16zM38 8v10h10M22 30h20M22 38h20M22 46h12" />,
    pin: (
      <>
        <path d="M32 56S14 36 14 24a18 18 0 0 1 36 0c0 12-18 32-18 32z" />
        <circle cx="32" cy="24" r="6" />
      </>
    ),
    phone: (
      <>
        <rect x="18" y="6" width="28" height="52" rx="5" />
        <path d="M28 50h8" />
      </>
    ),
    pill: <path d="M20 44a10 10 0 0 1 0-14l10-10a10 10 0 0 1 14 14L34 44a10 10 0 0 1-14 0zM25 25l14 14" />,
    wallet: (
      <>
        <rect x="8" y="16" width="48" height="36" rx="6" />
        <path d="M56 28H42a6 6 0 0 0 0 12h14M8 22l34-12 4 6" />
      </>
    ),
    skill: <path d="M32 8l6 14 15 1-12 10 4 15-13-8-13 8 4-15-12-10 15-1z" />,
    career: (
      <>
        <rect x="8" y="20" width="48" height="32" rx="5" />
        <path d="M24 20v-6h16v6M8 34h48" />
      </>
    ),
    plan: <path d="M14 10h36v44H14zM22 22l4 4 8-8M22 38l4 4 8-8M38 22h6M38 40h6" />,
    growth: <path d="M8 50l14-14 10 10 22-24M42 22h12v12" />,
    cart: (
      <>
        <path d="M6 12h8l6 30h30l6-22H17" />
        <circle cx="24" cy="50" r="4" />
        <circle cx="46" cy="50" r="4" />
      </>
    ),
    city: <path d="M6 56h52M10 56V28h12v28M22 56V14h14v42M36 56V32h10v24M46 56V22h8v34M14 34h4M14 42h4M27 22h4M27 30h4M27 38h4" />,
    hill: <path d="M4 52l18-26 10 12 8-10 20 24zM46 14a6 6 0 1 1 0 .1" />,
    bag: (
      <>
        <rect x="10" y="22" width="44" height="32" rx="5" />
        <path d="M24 22v-8h16v8" />
      </>
    ),
    eye: (
      <>
        <path d="M4 32s10-16 28-16 28 16 28 16-10 16-28 16S4 32 4 32z" />
        <circle cx="32" cy="32" r="7" />
      </>
    ),
    globe: (
      <>
        <circle cx="32" cy="32" r="20" />
        <path d="M12 32h40M32 12c-8 8-8 32 0 40M32 12c8 8 8 32 0 40" />
      </>
    ),
    laptop: (
      <>
        <rect x="14" y="16" width="36" height="24" rx="3" />
        <path d="M8 48h48l-4-8H12z" />
      </>
    ),
    crane: <path d="M14 54V14h4v40M10 54h20M18 16h34M18 22l10-6M46 16v10M42 26h8v6h-8z" />,
    scale: <path d="M32 12v40M20 52h24M14 20h36M14 20l-6 14h12zM50 20l-6 14h12z" />,
    swap: <path d="M14 24h34l-8-8M50 40H16l8 8" />,
    percent: (
      <>
        <path d="M46 18L18 46" />
        <circle cx="21" cy="21" r="5" />
        <circle cx="43" cy="43" r="5" />
      </>
    ),
    shield: <path d="M32 10l18 6v14c0 12-8 20-18 24-10-4-18-12-18-24V16zM24 32l6 6 11-12" />,
    alert: <path d="M32 12L8 52h48zM32 28v12M32 46v1" />,
    gear: (
      <>
        <circle cx="32" cy="32" r="8" />
        <path d="M32 10v8M32 46v8M10 32h8M46 32h8M16 16l6 6M42 42l6 6M16 48l6-6M42 22l6-6" />
      </>
    ),
    clock: (
      <>
        <circle cx="32" cy="32" r="20" />
        <path d="M32 20v12l8 6" />
      </>
    ),
    invoice: (
      <>
        <path d="M16 10h32v44l-6-4-5 4-5-4-5 4-5-4-6 4z" />
        <path d="M23 22h18M23 30h18M23 38h10" />
      </>
    ),
    flow: <path d="M10 40c8 0 8-16 16-16s8 16 16 16 8-16 12-16M48 18l6 6-6 6" />,
    team: (
      <>
        <circle cx="22" cy="24" r="7" />
        <circle cx="42" cy="24" r="7" />
        <path d="M8 50c2-9 8-13 14-13s12 4 14 13M28 50c2-9 8-13 14-13s12 4 14 13" />
      </>
    ),
  };
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {p[n]}
    </svg>
  );
};

/** round icon badge */
export const Badge: React.FC<{n: IcoName; c?: string; bg?: string; s?: number}> = ({n, c = P.ink, bg = P.navyL, s = 84}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
    <Ico n={n} s={s * 0.6} c={c} />
  </div>
);
