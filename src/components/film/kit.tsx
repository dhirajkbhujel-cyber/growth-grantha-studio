import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';

/**
 * Cinematic film kit (dark theme story films): keyframes, a world camera with parallax layers,
 * skies, mountains, fog, light rays, particles, vignette and grain. All original SVG/CSS.
 */

export const W = 1080;
export const H = 1920;

// ---------------------------------------------------------------- keyframes
type KF = [number, number] | [number, number, (t: number) => number];
const EIO = Easing.inOut(Easing.cubic);
/** multi-key interpolation: k(f, [[0, 1], [40, 2], [90, 1.5]]) with ease-in-out between keys */
export const k = (f: number, keys: KF[], ease: (t: number) => number = EIO): number => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i];
    const [b, vb, e] = keys[i + 1];
    if (f <= b) {
      const t = b === a ? 1 : (f - a) / (b - a);
      return va + (vb - va) * (e ?? ease)(t);
    }
  }
  return keys[keys.length - 1][1];
};
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/** 0..1 between a and b (eased) */
export const rp = (f: number, a: number, b: number, e: (t: number) => number = EIO) => e(clamp01((f - a) / Math.max(1e-6, b - a)));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixColor = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = p(c1);
  const B = p(c2);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};
/** smooth pseudo noise (sum of sines), -1..1 */
export const wob = (f: number, seed = 0, speed = 1) =>
  (Math.sin(f * 0.031 * speed + seed * 1.7) * 0.5 + Math.sin(f * 0.073 * speed + seed * 3.1) * 0.3 + Math.sin(f * 0.17 * speed + seed * 5.3) * 0.2);

// ---------------------------------------------------------------- camera + world
export type Cam = {x: number; y: number; z: number; r?: number};
const CamCtx = createContext<Cam>({x: W / 2, y: H / 2, z: 1});
export const useCam = () => useContext(CamCtx);

/** A world in its own coordinates; the camera (x, y = point at screen centre, z = zoom) frames it. */
export const World: React.FC<{cam: Cam; shake?: number; children: React.ReactNode}> = ({cam, shake = 0, children}) => {
  const f = useCurrentFrame();
  const sx = shake ? wob(f * 9, 1) * shake : 0;
  const sy = shake ? wob(f * 9, 2) * shake : 0;
  return (
    <CamCtx.Provider value={cam}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translate(${sx}px, ${sy}px)`}}>{children}</div>
      </AbsoluteFill>
    </CamCtx.Provider>
  );
};

/** Parallax layer: depth 1 = world plane, <1 farther (moves less), >1 nearer (moves more). */
export const Layer: React.FC<{depth?: number; blur?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({depth = 1, blur = 0, children, style}) => {
  const c = useCam();
  const z = 1 + (c.z - 1) * depth;
  // a point P of this layer is shown at: centre + (P - cam*depth - centre*(1-depth)) * z
  const ox = c.x * depth + (W / 2) * (1 - depth);
  const oy = c.y * depth + (H / 2) * (1 - depth);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: W,
        height: H,
        transformOrigin: '0 0',
        transform: `translate(${W / 2}px, ${H / 2}px) rotate(${c.r ?? 0}deg) scale(${z}) translate(${-ox}px, ${-oy}px)`,
        filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ---------------------------------------------------------------- sky
export type SkyMood = 'storm' | 'dusk' | 'day' | 'dawn' | 'gold' | 'night' | 'deep';
const SKIES: Record<SkyMood, [string, string, string]> = {
  storm: ['#0B1114', '#1C2A2B', '#3A4A44'],
  dusk: ['#141522', '#4A3341', '#C0714A'],
  day: ['#5E9FC9', '#A9D2E6', '#E8F1E4'],
  dawn: ['#2D3A5C', '#C98466', '#F6C98A'],
  gold: ['#4A2E14', '#C58A3A', '#FFE2A0'],
  night: ['#04060E', '#0E1630', '#1E2B4A'],
  deep: ['#000000', '#07090A', '#121615'],
};
export const Sky: React.FC<{mood: SkyMood; to?: SkyMood; t?: number; h?: number; y?: number}> = ({mood, to, t = 0, h = H, y = 0}) => {
  const a = SKIES[mood];
  const b = SKIES[to ?? mood];
  const c = a.map((x, i) => mixColor(x, b[i], t));
  return <div style={{position: 'absolute', left: -600, top: y, width: W + 1200, height: h, background: `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 55%, ${c[2]} 100%)`}} />;
};

export const Sun: React.FC<{x: number; y: number; r?: number; c?: string; glow?: number}> = ({x, y, r = 90, c = '#FFE6A8', glow = 1}) => (
  <>
    <div style={{position: 'absolute', left: x - r * 6, top: y - r * 6, width: r * 12, height: r * 12, borderRadius: '50%', background: `radial-gradient(circle, ${c}${Math.round(90 * glow).toString(16).padStart(2, '0')} 0%, ${c}00 60%)`}} />
    <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle at 45% 40%, #FFFFFF, ${c} 60%, ${c})`, boxShadow: `0 0 ${r}px ${c}`}} />
  </>
);

export const Moon: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 70}) => (
  <>
    <div style={{position: 'absolute', left: x - r * 4, top: y - r * 4, width: r * 8, height: r * 8, borderRadius: '50%', background: 'radial-gradient(circle, rgba(190,210,255,0.22), rgba(190,210,255,0) 60%)'}} />
    <svg style={{position: 'absolute', left: x - r, top: y - r}} width={r * 2} height={r * 2} viewBox="-50 -50 100 100">
      <circle r="48" fill="#E9EEF7" />
      <circle cx="-14" cy="-10" r="9" fill="#CBD3E2" />
      <circle cx="12" cy="14" r="12" fill="#D2D9E6" />
      <circle cx="18" cy="-18" r="5" fill="#CBD3E2" />
    </svg>
  </>
);

export const Stars: React.FC<{n?: number; h?: number; o?: number; seed?: string}> = ({n = 90, h = 1100, o = 1, seed = 'st'}) => {
  const f = useCurrentFrame();
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, opacity: o}} width={W} height={h}>
      {Array.from({length: n}).map((_, i) => {
        const tw = 0.55 + 0.45 * Math.sin(f / (8 + random(`${seed}t${i}`) * 14) + i);
        return <circle key={i} cx={random(`${seed}x${i}`) * W} cy={random(`${seed}y${i}`) * h} r={0.8 + random(`${seed}r${i}`) * 1.8} fill="#FFFFFF" opacity={tw * (0.4 + random(`${seed}o${i}`) * 0.6)} />;
      })}
    </svg>
  );
};

/** Mountain range silhouette (procedural ridge). */
export const Ridge: React.FC<{y: number; h: number; c: string; seed?: number; jag?: number; w?: number; x?: number; haze?: string}> = ({y, h, c, seed = 1, jag = 1, w = W + 1200, x = -600, haze}) => {
  const n = 40;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const px = (i / n) * w;
    const v = Math.sin(i * 0.55 + seed) * 0.35 + Math.sin(i * 1.37 + seed * 2.1) * 0.22 * jag + Math.sin(i * 3.1 + seed * 0.7) * 0.08 * jag + random(`r${seed}${i}`) * 0.06 * jag;
    pts.push(`${px.toFixed(1)},${(h * (0.45 - v)).toFixed(1)}`);
  }
  return (
    <svg style={{position: 'absolute', left: x, top: y}} width={w} height={h * 1.6} viewBox={`0 0 ${w} ${h * 1.6}`}>
      <defs>
        <linearGradient id={`rg${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c} />
          <stop offset="1" stopColor={haze ?? c} />
        </linearGradient>
      </defs>
      <polygon points={`0,${h * 1.6} ${pts.join(' ')} ${w},${h * 1.6}`} fill={`url(#rg${seed})`} />
    </svg>
  );
};

/** Soft drifting fog band. */
export const Fog: React.FC<{y: number; h?: number; o?: number; c?: string; speed?: number; seed?: number}> = ({y, h = 500, o = 0.5, c = '200,210,205', speed = 1, seed = 0}) => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((i) => {
        const dx = ((f * (0.4 + i * 0.25) * speed + seed * 300 + i * 500) % 2400) - 1200;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: dx - 200,
              top: y + i * h * 0.18 - h / 2,
              width: 1600,
              height: h,
              borderRadius: '50%',
              background: `radial-gradient(ellipse at center, rgba(${c},${o * (0.7 - i * 0.15)}) 0%, rgba(${c},0) 65%)`,
            }}
          />
        );
      })}
    </>
  );
};

/** God rays from a point. */
export const Rays: React.FC<{x: number; y: number; o?: number; c?: string; n?: number; len?: number; spread?: number; angle?: number}> = ({x, y, o = 0.25, c = '255,236,180', n = 7, len = 2200, spread = 50, angle = 160}) => {
  const f = useCurrentFrame();
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', mixBlendMode: 'screen'}} width={W} height={H}>
      <defs>
        <linearGradient id="rayg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={`rgb(${c})`} stopOpacity="1" />
          <stop offset="1" stopColor={`rgb(${c})`} stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({length: n}).map((_, i) => {
        const a = angle - spread / 2 + (spread * i) / Math.max(1, n - 1) + Math.sin(f / 50 + i) * 1.5;
        const w = 30 + random(`ray${i}`) * 90;
        const op = o * (0.5 + 0.5 * Math.sin(f / 37 + i * 2));
        return <polygon key={i} points={`0,0 ${len},${-w} ${len},${w}`} fill="url(#rayg)" opacity={op} transform={`translate(${x} ${y}) rotate(${a})`} />;
      })}
    </svg>
  );
};

/** Floating particles: dust, leaves, golden motes, embers, rain. */
export const Particles: React.FC<{kind: 'dust' | 'leaf' | 'gold' | 'firefly' | 'petal'; n?: number; seed?: string; o?: number; wind?: number; area?: [number, number, number, number]}> = ({
  kind,
  n = 30,
  seed = 'p',
  o = 1,
  wind = 1,
  area = [0, 0, W, H],
}) => {
  const f = useCurrentFrame();
  const [ax, ay, aw, ah] = area;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={W} height={H}>
      {Array.from({length: n}).map((_, i) => {
        const r1 = random(`${seed}a${i}`);
        const r2 = random(`${seed}b${i}`);
        const r3 = random(`${seed}c${i}`);
        const sp = kind === 'leaf' ? 2.2 + r3 * 2.5 : kind === 'dust' ? 0.3 + r3 * 0.6 : kind === 'petal' ? 1.2 + r3 : 0.25 + r3 * 0.5;
        const fall = kind === 'gold' || kind === 'firefly' ? -sp * 0.6 : sp;
        const px = ax + ((r1 * aw + f * wind * sp * (kind === 'leaf' ? 1.6 : 0.5) + Math.sin(f / 30 + i) * 30) % aw + aw) % aw;
        const py = ay + ((r2 * ah + f * fall) % ah + ah) % ah;
        const rot = f * (2 + r3 * 4) + i * 40;
        if (kind === 'leaf' || kind === 'petal') {
          const c = kind === 'petal' ? ['#F4C46A', '#F09A3E', '#FFD98A'][i % 3] : ['#3E6B2F', '#5B7F2E', '#8A6B2A', '#2F5427'][i % 4];
          const s = 0.7 + r3 * 0.9;
          return (
            <g key={i} transform={`translate(${px} ${py}) rotate(${rot}) scale(${s}, ${s * (0.4 + 0.6 * Math.abs(Math.sin(f / 9 + i)))})`}>
              <path d="M0 -14 C9 -8 9 8 0 14 C-9 8 -9 -8 0 -14 Z" fill={c} />
              <path d="M0 -12 L0 12" stroke="rgba(0,0,0,0.25)" strokeWidth="1" />
            </g>
          );
        }
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / (10 + r3 * 20) + i));
        const rr = kind === 'dust' ? 1.2 + r3 * 2.2 : kind === 'gold' ? 1.5 + r3 * 3.5 : 2 + r3 * 2;
        const col = kind === 'dust' ? '#E8DCC0' : kind === 'gold' ? '#FFD36E' : '#FFF2A6';
        return (
          <g key={i}>
            {kind !== 'dust' && <circle cx={px} cy={py} r={rr * 4} fill={col} opacity={0.12 * tw} />}
            <circle cx={px} cy={py} r={rr} fill={col} opacity={(kind === 'dust' ? 0.35 : 0.9) * tw} />
          </g>
        );
      })}
    </svg>
  );
};

export const Vignette: React.FC<{o?: number; c?: string}> = ({o = 0.7, c = '0,0,0'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 60% at 50% 48%, rgba(${c},0) 45%, rgba(${c},${o}) 100%)`, pointerEvents: 'none'}} />
);

/** Colour grade overlay: warm (gold) / cold (teal) wash. */
export const Grade: React.FC<{warm?: number; cold?: number; dark?: number}> = ({warm = 0, cold = 0, dark = 0}) => (
  <>
    {warm > 0 && <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, rgba(255,196,90,${0.32 * warm}), rgba(255,140,40,${0.16 * warm}) 70%)`, mixBlendMode: 'soft-light'}} />}
    {warm > 0 && <AbsoluteFill style={{background: `rgba(255,170,70,${0.12 * warm})`, mixBlendMode: 'multiply'}} />}
    {cold > 0 && <AbsoluteFill style={{background: `rgba(30,70,80,${0.35 * cold})`, mixBlendMode: 'multiply'}} />}
    {dark > 0 && <AbsoluteFill style={{background: `rgba(0,0,0,${dark})`}} />}
  </>
);

/** Film grain + subtle flicker (cheap: two offset noise gradients). */
export const Grain: React.FC<{o?: number}> = ({o = 0.07}) => {
  const f = useCurrentFrame();
  const a = random(`g${f}`) * 100;
  const b = random(`h${f}`) * 100;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity: o,
        mixBlendMode: 'overlay',
        backgroundImage: `repeating-radial-gradient(circle at ${a}% ${b}%, rgba(255,255,255,0.9) 0 1px, rgba(0,0,0,0.9) 1px 2px, transparent 2px 3px)`,
      }}
    />
  );
};

/** Black fade in/out for a scene (frames). */
export const FadeBlack: React.FC<{inF?: number; out?: [number, number]; c?: string}> = ({inF = 0, out, c = '#000'}) => {
  const f = useCurrentFrame();
  const a = inF > 0 ? 1 - clamp01(f / inF) : 0;
  const b = out ? clamp01((f - out[0]) / (out[1] - out[0])) : 0;
  const o = Math.max(a, b);
  if (o <= 0.001) return null;
  return <AbsoluteFill style={{background: c, opacity: o}} />;
};

/** Letterbox bars for "cinema" moments (top/bottom), amount 0..1. */
export const Letterbox: React.FC<{a: number; size?: number}> = ({a, size = 150}) =>
  a <= 0.001 ? null : (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: size * a, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, width: W, height: size * a, background: '#000'}} />
    </>
  );

/** Slow-motion helper: maps scene frame f to "story time" with slow segments [a,b,factor]. */
export const slowmo = (f: number, segs: [number, number, number][]) => {
  let t = 0;
  let last = 0;
  for (const [a, b, s] of segs) {
    if (f <= a) break;
    t += a - last;
    t += (Math.min(f, b) - a) * s;
    last = Math.min(f, b);
    if (f < b) return t;
  }
  return t + Math.max(0, f - last);
};

export const CINE = {
  forest: '#1F3A2A',
  forestDeep: '#0E1F17',
  earth: '#6B4A2E',
  earthDark: '#3A2818',
  rock: '#4B4038',
  rockLight: '#7A6A5A',
  charcoal: '#16181A',
  honey: '#F2A51A',
  honeyLight: '#FFD36E',
  sun: '#FFE2A0',
  cream: '#F3E9D6',
};

/** Camera path from keyframes: [[frame, {x,y,z}], ...] -> cam + motion-blur amount from camera speed. */
export const camPath = (f: number, keys: [number, Cam][], ease: (t: number) => number = EIO): Cam & {blur: number} => {
  const at = (ff: number): Cam => ({
    x: k(ff, keys.map(([fr, c]) => [fr, c.x] as KF), ease),
    y: k(ff, keys.map(([fr, c]) => [fr, c.y] as KF), ease),
    z: k(ff, keys.map(([fr, c]) => [fr, c.z] as KF), ease),
    r: k(ff, keys.map(([fr, c]) => [fr, c.r ?? 0] as KF), ease),
  });
  const a = at(f);
  const b = at(f - 1);
  const sp = Math.hypot((a.x - b.x) * a.z, (a.y - b.y) * a.z) + Math.abs(a.z - b.z) * 900;
  return {...a, blur: Math.min(16, Math.max(0, sp - 6) * 0.12)};
};

/** Applies motion blur to everything inside (for fast camera moves / whip pans). */
export const MotionBlur: React.FC<{amount: number; children: React.ReactNode}> = ({amount, children}) => (
  <AbsoluteFill style={{filter: amount > 0.4 ? `blur(${amount}px)` : undefined}}>{children}</AbsoluteFill>
);
