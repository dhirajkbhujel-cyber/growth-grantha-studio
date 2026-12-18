import React from 'react';
import {AbsoluteFill, Easing, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EndCard} from '../../components/EndCard';
import {Grain, Particles, Vignette, clamp01, mix, rp} from '../../components/film/kit';
import {Sfx, type SfxName} from '../../components/ui';
import {useTimeline} from '../../lib/context';
import {FONT} from '../../theme';

/**
 * Growth Grantha cinematic brand film (theme "brand", projects/gg-brand-film).
 * One absolute timeline in seconds (the voice-over starts at 0, leadSec 0). Shots come from the
 * user's visual bundle (public/art/brandfilm: kf = keyframes, ca = 3D clip art, cp = character poses),
 * with code-drawn charts, particles, light sweeps and kinetic type on top. Black / gold / emerald.
 * Shot list: projects/gg-brand-film/PLAN.md.
 */

const W = 1080;
const H = 1920;
const GOLD = '#F5C542';
const EMERALD = '#19C37D';
const RED = '#FF4B4B';
const kf = (n: string) => staticFile(`art/brandfilm/kf/${n}.jpg`);
const ca = (n: string) => staticFile(`art/brandfilm/ca/${n}.png`);
const cp = (n: string) => staticFile(`art/brandfilm/cp/${n}.png`);
const EIO = Easing.inOut(Easing.sin);
const EOUT = Easing.out(Easing.cubic);

const useT = () => useCurrentFrame() / 30;

/** absolute time (s) of the n-th word in a scene that starts with prefix */
const useWord = () => {
  const tl = useTimeline();
  return (sid: string, prefix: string, n = 1, fallback = 0) => {
    const s = tl.scenes.find((x) => x.id === sid);
    const hits = s?.words.filter((w) => w.text.startsWith(prefix)) ?? [];
    const w = hits[n - 1];
    return s && w ? s.from / tl.fps + w.startMs / 1000 : fallback;
  };
};

// ------------------------------------------------------------------ shots and stills
/** a shot visible from a to b (seconds); fades in over `fin` frames, stays a few frames past b (under the next shot) */
const Shot: React.FC<{a: number; b: number; fin?: number; children: React.ReactNode}> = ({a, b, fin = 5, children}) => {
  const t = useT();
  if (t < a - 0.01 || t > b + 0.4) return null;
  const o = fin <= 0 ? 1 : clamp01(((t - a) * 30) / fin);
  return <AbsoluteFill style={{opacity: o, overflow: 'hidden'}}>{children}</AbsoluteFill>;
};

type Move = {z: [number, number]; x?: [number, number]; y?: [number, number]; r?: [number, number]; snap?: number};
const moveAt = (t: number, a: number, b: number, m: Move, e = EIO) => {
  const p = rp(t, a, b, e);
  const snap = m.snap ? 1 + m.snap * (1 - rp(t, a, a + 0.3, EOUT)) : 1;
  return {
    z: mix(m.z[0], m.z[1], p) * snap,
    x: m.x ? mix(m.x[0], m.x[1], p) : 0,
    y: m.y ? mix(m.y[0], m.y[1], p) : 0,
    r: m.r ? mix(m.r[0], m.r[1], p) : 0,
  };
};

/** full-screen still with a camera move. `band`: square human frames: a sharp 1080 px band over a blurred copy (no bars) */
const Still: React.FC<{src: string; a: number; b: number; m: Move; pos?: string; band?: number; filter?: string}> = ({src, a, b, m, pos = '50% 50%', band, filter}) => {
  const t = useT();
  const {z, x, y, r} = moveAt(t, a, b, m);
  const tf = `translate(${x}px, ${y}px) scale(${z}) rotate(${r}deg)`;
  if (band === undefined) {
    return <Img src={src} style={{position: 'absolute', width: W, height: H, objectFit: 'cover', objectPosition: pos, transform: tf, filter}} />;
  }
  const S = 1180;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Img src={src} style={{position: 'absolute', width: W, height: H, objectFit: 'cover', objectPosition: pos, transform: `scale(${1.25 + (z - 1) * 0.5})`, filter: 'blur(38px) brightness(0.42) saturate(1.15)'}} />
      <div
        style={{
          position: 'absolute',
          left: (W - S) / 2,
          top: band - S / 2,
          width: S,
          height: S,
          overflow: 'hidden',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 13%, #000 85%, transparent 100%)',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 13%, #000 85%, transparent 100%)',
        }}
      >
        <Img src={src} style={{width: S, height: S, objectFit: 'cover', objectPosition: pos, transform: tf, filter}} />
      </div>
    </AbsoluteFill>
  );
};

/** a cut-out (clip art / pose) that pops in at `at` and floats */
const Cut: React.FC<{src: string; at: number; x: number; bottom: number; h: number; from?: 'pop' | 'up' | 'left' | 'right'; float?: number; glow?: number; style?: React.CSSProperties}> = ({
  src,
  at,
  x,
  bottom,
  h,
  from = 'pop',
  float = 6,
  glow = 0,
  style,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / 30;
  if (t < at - 0.01) return null;
  const s = spring({frame: f - at * 30, fps, config: {damping: 13, stiffness: 170}});
  const fl = Math.sin(f / 22 + x) * float;
  const dx = from === 'left' ? (1 - s) * -300 : from === 'right' ? (1 - s) * 300 : 0;
  const dy = from === 'up' ? (1 - s) * 260 : 0;
  const sc = from === 'pop' ? 0.4 + 0.6 * s : 1;
  return (
    <Img
      src={src}
      style={{
        position: 'absolute',
        left: x,
        top: bottom - h,
        height: h,
        transform: `translate(-50%, ${fl + dy}px) translateX(${dx}px) scale(${sc})`,
        transformOrigin: '50% 100%',
        opacity: clamp01(s * 1.6),
        filter: `drop-shadow(0 18px 26px rgba(0,0,0,0.7))${glow ? ` drop-shadow(0 0 ${30 * glow}px rgba(255,210,110,${0.8 * glow}))` : ''}`,
        ...style,
      }}
    />
  );
};

// ------------------------------------------------------------------ light, flashes, grade
const Sweep: React.FC<{at: number; dur?: number; o?: number}> = ({at, dur = 0.9, o = 0.55}) => {
  const t = useT();
  const p = (t - at) / dur;
  if (p < 0 || p > 1) return null;
  const x = mix(-500, W + 500, EIO(p));
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(110deg, rgba(255,230,160,0) ${x - 220}px, rgba(255,232,170,${o}) ${x}px, rgba(255,230,160,0) ${x + 220}px)`,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }}
    />
  );
};

const Flash: React.FC<{at: number; c?: string; o?: number; d?: number}> = ({at, c = '255,236,190', o = 0.75, d = 0.35}) => {
  const t = useT();
  const p = (t - at) / d;
  if (p < 0 || p > 1) return null;
  return <AbsoluteFill style={{background: `rgba(${c},${o * (1 - p) ** 2})`, mixBlendMode: 'screen', pointerEvents: 'none'}} />;
};

/** dark gradient at the bottom so type and subtitles read over bright pictures */
const Floor: React.FC<{o?: number; from?: number}> = ({o = 0.85, from = 980}) => (
  <div style={{position: 'absolute', left: 0, top: from, width: W, height: H - from, background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,${o}) 55%, rgba(0,0,0,${o}) 100%)`}} />
);
const Roof: React.FC<{o?: number; to?: number}> = ({o = 0.8, to = 520}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: to, background: `linear-gradient(180deg, rgba(0,0,0,${o}) 0%, rgba(0,0,0,${o * 0.6}) 50%, rgba(0,0,0,0) 100%)`}} />
);

// ------------------------------------------------------------------ kinetic type
const goldFill: React.CSSProperties = {
  background: 'linear-gradient(180deg, #FFF6D0 0%, #F8D46A 38%, #D9A132 70%, #FFE6A0 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

type Tone = 'gold' | 'white' | 'emerald' | 'red';
const toneStyle = (tone: Tone): React.CSSProperties =>
  tone === 'gold' ? goldFill : {color: tone === 'white' ? '#FFFFFF' : tone === 'emerald' ? EMERALD : RED};

/** one line of type that slams in (zoom + blur) at `at` and leaves at `out` */
const Kin: React.FC<{at: number; out?: number; y: number; size: number; tone?: Tone; latin?: boolean; weight?: number; serif?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({
  at,
  out,
  y,
  size,
  tone = 'gold',
  latin = true,
  weight = 800,
  serif,
  children,
  style,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / 30;
  if (t < at - 0.01 || (out !== undefined && t > out + 0.25)) return null;
  const s = spring({frame: f - at * 30, fps, config: {damping: 15, stiffness: 210}});
  const leave = out !== undefined ? clamp01((t - out) / 0.2) : 0;
  const glowC = tone === 'red' ? '255,75,75' : tone === 'emerald' ? '25,195,125' : '245,197,66';
  return (
    <div style={{position: 'absolute', left: 80, width: 860, top: y, display: 'flex', justifyContent: 'center', opacity: clamp01(s * 1.4) * (1 - leave), transform: `scale(${1.35 - 0.35 * s + leave * 0.08})`, filter: `blur(${(1 - s) * 10 + leave * 6}px)`}}>
      <div
        style={{
          fontFamily: serif ? "'Tiro Devanagari Hindi', 'Mukta', serif" : FONT,
          fontWeight: serif ? 400 : weight,
          fontSize: size,
          lineHeight: 1.15,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          letterSpacing: latin ? '0.06em' : undefined,
          paddingTop: size * 0.12,
          filter: `drop-shadow(0 5px 12px rgba(0,0,0,0.9)) drop-shadow(0 0 22px rgba(${glowC},0.35))`,
          ...toneStyle(tone),
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** SVG arrow (Mukta has no arrow glyphs): down / up / right */
const Arrow: React.FC<{at: number; out?: number; x?: number; y: number; dir?: 'down' | 'up' | 'right'; c?: string; s?: number}> = ({at, out, x = 540, y, dir = 'down', c = GOLD, s = 70}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.2)) return null;
  const p = rp(t, at, at + 0.3, EOUT);
  const rot = dir === 'down' ? 90 : dir === 'up' ? -90 : 0;
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x - s / 2, top: y, opacity: p * (out !== undefined ? 1 - clamp01((t - out) / 0.2) : 1), transform: `rotate(${rot}deg) translateX(${(1 - p) * -30}px)`, filter: `drop-shadow(0 0 12px ${c})`}}>
      <path d="M8 50 H 78" stroke={c} strokeWidth="12" strokeLinecap="round" />
      <path d="M56 24 L 84 50 L 56 76" stroke={c} strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** the "not equal" sign, slammed in */
const Neq: React.FC<{at: number; y: number; s?: number}> = ({at, y, s = 150}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at * 30) return null;
  const k = spring({frame: f - at * 30, fps, config: {damping: 9, stiffness: 260}});
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: 540 - s / 2, top: y, transform: `scale(${2.2 - 1.2 * k})`, opacity: clamp01(k * 2), filter: 'drop-shadow(0 0 18px rgba(255,75,75,0.8))'}}>
      <path d="M14 38 H 86 M14 64 H 86" stroke={RED} strokeWidth="11" strokeLinecap="round" />
      <path d="M66 10 L 34 92" stroke={RED} strokeWidth="11" strokeLinecap="round" />
    </svg>
  );
};

// ------------------------------------------------------------------ code graphics
/** a trend line that draws itself (SALES up in emerald, CASH down in red) with a label and arrow */
const Trend: React.FC<{at: number; up: boolean; label: string; y: number}> = ({at, up, label, y}) => {
  const t = useT();
  if (t < at) return null;
  const p = rp(t, at, at + 0.9, EOUT);
  const c = up ? EMERALD : RED;
  const pts = Array.from({length: 9}, (_, i) => {
    const x = 120 + i * 100;
    const base = up ? 230 - i * 24 : 40 + i * 24;
    return [x, base + (i % 2 ? -18 : 14) * (i > 0 && i < 8 ? 1 : 0)] as const;
  });
  const d = pts.map(([x, yy], i) => `${i ? 'L' : 'M'}${x} ${yy}`).join(' ');
  const len = 1100;
  const [ex, ey] = pts[8];
  return (
    <>
      <svg width={W} height={300} style={{position: 'absolute', left: 0, top: y, overflow: 'visible'}}>
        <defs>
          <linearGradient id={`tg${label}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={c} stopOpacity="0.35" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L ${ex} 300 L 120 300 Z`} fill={`url(#tg${label})`} opacity={p} />
        <path d={d} stroke={c} strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} style={{filter: `drop-shadow(0 0 14px ${c})`}} />
        <circle cx={ex} cy={ey} r={18 * p} fill={c} />
      </svg>
      <div style={{position: 'absolute', left: 90, top: y - 130, display: 'flex', alignItems: 'center', gap: 22, opacity: clamp01(p * 2), transform: `translateY(${(1 - p) * 20}px)`}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 104, letterSpacing: '0.06em', color: c, paddingTop: 12, filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.9))'}}>{label}</div>
        <svg width={96} height={96} viewBox="0 0 100 100" style={{transform: `rotate(${up ? -90 : 90}deg)`, filter: `drop-shadow(0 0 12px ${c})`}}>
          <path d="M8 50 H 78" stroke={c} strokeWidth="14" strokeLinecap="round" />
          <path d="M52 20 L 86 50 L 52 80" stroke={c} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
};

/** rising bars (gold / emerald glass) */
const Bars: React.FC<{at: number; x: number; y: number; w: number; h: number; vals: number[]; gap?: number}> = ({at, x, y, w, h, vals, gap = 18}) => {
  const t = useT();
  if (t < at) return null;
  const bw = (w - gap * (vals.length - 1)) / vals.length;
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <defs>
        <linearGradient id="bg-gold" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFE7A0" />
          <stop offset="0.5" stopColor="#E0A83A" />
          <stop offset="1" stopColor="#7A5310" />
        </linearGradient>
        <linearGradient id="bg-em" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6CF2B5" />
          <stop offset="0.5" stopColor="#139C63" />
          <stop offset="1" stopColor="#06402A" />
        </linearGradient>
      </defs>
      {vals.map((v, i) => {
        const p = rp(t, at + i * 0.1, at + i * 0.1 + 0.6, EOUT);
        const bh = v * h * p;
        return <rect key={i} x={i * (bw + gap)} y={h - bh} width={bw} height={bh} rx={8} fill={i % 2 ? 'url(#bg-em)' : 'url(#bg-gold)'} style={{filter: 'drop-shadow(0 0 10px rgba(245,197,66,0.35))'}} />;
      })}
      <path d={`M0 ${h} H ${w}`} stroke="rgba(255,230,160,0.6)" strokeWidth="4" />
    </svg>
  );
};

/** dark stage background: emerald glow over black */
const DarkStage: React.FC<{glowY?: number}> = ({glowY = 45}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% ${glowY}%, #0E3B2A 0%, #061a12 45%, #000 100%)`}} />
);

/** shot 9a: a mini business world on a black-gold platform */
const MiniWorld: React.FC<{a: number; b: number}> = ({a, b}) => {
  const t = useT();
  const p = rp(t, a, b);
  return (
    <AbsoluteFill>
      <DarkStage glowY={50} />
      <Particles kind="gold" n={40} seed="mw" o={0.8} />
      <AbsoluteFill style={{transform: `translateX(${mix(50, -50, p)}px) scale(${mix(1.0, 1.1, p)})`, transformOrigin: '50% 60%'}}>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <radialGradient id="plat" cx="50%" cy="40%" r="60%">
              <stop offset="0" stopColor="#1a2b22" />
              <stop offset="1" stopColor="#050806" />
            </radialGradient>
            <linearGradient id="rim" x1="0" x2="1">
              <stop offset="0" stopColor="#7A5310" />
              <stop offset="0.5" stopColor="#FFE7A0" />
              <stop offset="1" stopColor="#7A5310" />
            </linearGradient>
          </defs>
          <ellipse cx={560} cy={1010} rx={500} ry={150} fill="url(#plat)" stroke="url(#rim)" strokeWidth={8} style={{filter: 'drop-shadow(0 0 30px rgba(245,197,66,0.45))'}} />
          <ellipse cx={560} cy={1040} rx={500} ry={150} fill="none" stroke="rgba(245,197,66,0.25)" strokeWidth={3} />
        </svg>
        <Cut src={ca('06_office')} at={a + 0.25} x={560} bottom={960} h={400} />
        <Cut src={ca('05_retail_shop')} at={a + 0.5} x={300} bottom={1030} h={270} />
        <Cut src={ca('07_factory')} at={a + 0.75} x={820} bottom={1030} h={260} />
        <Cut src={ca('08_truck')} at={a + 1.0} x={640} bottom={1120} h={180} from="right" float={0} />
      </AbsoluteFill>
      <Cut src={cp('05_explaining')} at={a + 1.3} x={190} bottom={1470} h={600} from="left" float={0} />
    </AbsoluteFill>
  );
};

/** shot 9b: a tangled line straightens into a clean rising line, then bars grow */
const Untangle: React.FC<{a: number; t0: number; t1: number}> = ({a, t0, t1}) => {
  const t = useT();
  const p = rp(t, t0, t1, EIO);
  const N = 140;
  const x0 = 110;
  const x1 = 760;
  const y0 = 620;
  const y1 = 1080;
  const pts = Array.from({length: N}, (_, i) => {
    const u = i / (N - 1);
    const lx = x0 + u * (x1 - x0);
    const ly = y1 - 60 - u * (y1 - y0 - 120);
    const tx = lx + Math.sin(u * 31) * 150 + Math.sin(u * 13 + 1) * 90;
    const ty = (y0 + y1) / 2 + Math.cos(u * 27) * 200 + Math.sin(u * 7) * 90;
    return [mix(tx, lx, p), mix(ty, ly, p)];
  });
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const c = p < 0.5 ? '#C9A24A' : GOLD;
  return (
    <AbsoluteFill>
      <DarkStage glowY={42} />
      <Bars at={t1 - 0.1} x={x0 + 20} y={y0 + 180} w={x1 - x0 - 40} h={y1 - y0 - 200} vals={[0.25, 0.4, 0.55, 0.72, 0.95]} gap={26} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: rp(t, a, a + 0.3)}}>
        <path d={d} stroke={c} strokeWidth={p > 0.9 ? 12 : 7} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 ${10 + 10 * p}px rgba(245,197,66,0.7))`}} />
      </svg>
      <Cut src={cp('04_analysis_laptop')} at={a + 0.3} x={860} bottom={1470} h={560} from="right" float={0} />
    </AbsoluteFill>
  );
};

/** shot 10b: two puzzle halves slide in and snap on "समाधान"; the bulb lights */
const PuzzleSnap: React.FC<{a: number; snap: number}> = ({a, snap}) => {
  const t = useT();
  const p = rp(t, a + 0.3, snap, Easing.inOut(Easing.cubic));
  const lit = rp(t, snap, snap + 0.5, EOUT);
  const cx = 650;
  const top = 600;
  const h = 470;
  const w = (650 / 734) * h;
  const half = (side: 'l' | 'r') => (
    <Img
      src={ca('02_puzzle')}
      style={{
        position: 'absolute',
        left: cx - w / 2 + (side === 'l' ? -1 : 1) * (1 - p) * 360,
        top: top + (side === 'l' ? -1 : 1) * (1 - p) * 60,
        height: h,
        clipPath: side === 'l' ? 'inset(0 50% 0 0)' : 'inset(0 0 0 50%)',
        opacity: rp(t, a, a + 0.4),
        transform: `rotate(${(side === 'l' ? -1 : 1) * (1 - p) * 14}deg)`,
        filter: `drop-shadow(0 20px 26px rgba(0,0,0,0.7)) drop-shadow(0 0 ${30 * lit}px rgba(255,214,110,${0.9 * lit}))`,
      }}
    />
  );
  return (
    <AbsoluteFill>
      <Still src={kf('06_advisory_meeting')} a={a} b={a + 5} m={{z: [1.3, 1.4]}} filter="blur(16px) brightness(0.3) saturate(1.1)" />
      <AbsoluteFill style={{background: `radial-gradient(circle at ${cx}px ${top + h / 2}px, rgba(255,214,110,${0.35 * lit}) 0%, rgba(0,0,0,0) 45%)`}} />
      {half('l')}
      {half('r')}
      <div style={{position: 'absolute', left: cx - 130, top: 330, opacity: 0.35 + 0.65 * lit, transform: `scale(${0.85 + 0.15 * lit})`}}>
        <Img src={ca('03_lightbulb')} style={{height: 270, filter: `brightness(${0.55 + 0.6 * lit}) drop-shadow(0 0 ${50 * lit}px rgba(255,226,140,${lit}))`}} />
      </div>
      <Cut src={cp('06_confident_pointing')} at={a + 0.6} x={190} bottom={1470} h={800} from="left" float={0} />
    </AbsoluteFill>
  );
};

/** shot 11: columns of gold numbers fall, then fade into a chart */
const NumberStream: React.FC<{a: number; morph: number}> = ({a, morph}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const m = rp(t, morph, morph + 0.7);
  return (
    <AbsoluteFill>
      <DarkStage glowY={55} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - m * 0.85}}>
        {Array.from({length: 13}).map((_, c) =>
          Array.from({length: 16}).map((__, r) => {
            const sp = 4 + random(`ns${c}`) * 7;
            const y = ((r * 120 + (f - a * 30) * sp + random(`no${c}`) * 1920) % 1920) - 80;
            const x = 70 + c * 72 + (540 - (70 + c * 72)) * m * 0.6;
            const dgt = Math.floor(random(`d${c}-${r}-${Math.floor(f / 6)}`) * 10);
            const lead = r === 0;
            return (
              <text key={`${c}-${r}`} x={x} y={y} fontFamily="Mukta" fontWeight={700} fontSize={46} fill={lead ? '#FFF2C0' : c % 3 === 0 ? EMERALD : GOLD} opacity={0.25 + 0.6 * random(`op${c}-${r}`)}>
                {dgt}
              </text>
            );
          }),
        )}
      </svg>
      <Bars at={morph} x={170} y={640} w={740} h={480} vals={[0.3, 0.45, 0.4, 0.62, 0.78, 1]} />
      <Cut src={ca('10_calculator')} at={a + 0.4} x={170} bottom={1450} h={280} from="up" float={4} />
    </AbsoluteFill>
  );
};

/** Follow button with a tap */
const FollowBtn: React.FC<{at: number; tap: number; y: number}> = ({at, tap, y}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at * 30) return null;
  const s = spring({frame: f - at * 30, fps, config: {damping: 11, stiffness: 200}});
  const press = f >= tap * 30 ? 1 - 0.1 * Math.sin(clamp01((f - tap * 30) / 6) * Math.PI) : 1;
  const done = f >= tap * 30 + 3;
  return (
    <div style={{position: 'absolute', left: 0, width: W, top: y, display: 'flex', justifyContent: 'center', transform: `scale(${s * press})`, opacity: clamp01(s * 2)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 54px 12px 40px', borderRadius: 60, background: done ? 'linear-gradient(180deg,#1BD488,#0C7A4C)' : 'linear-gradient(180deg,#FFE596,#E0A83A)', boxShadow: '0 0 40px rgba(245,197,66,0.55), 0 14px 30px rgba(0,0,0,0.6)'}}>
        <svg width={58} height={58} viewBox="0 0 100 100" style={{marginTop: -6}}>
          {done ? <path d="M20 52 L 42 72 L 82 30" stroke="#FFF" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M50 18 V 82 M18 50 H 82" stroke="#2A1A00" strokeWidth="14" strokeLinecap="round" />}
        </svg>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 70, color: done ? '#FFF' : '#2A1A00', letterSpacing: '0.04em'}}>{done ? 'FOLLOWING' : 'FOLLOW'}</div>
      </div>
    </div>
  );
};

/** the official logo with a gold halo */
const BrandLogo: React.FC<{at: number; cx: number; cy: number; size: number}> = ({at, cx, cy, size}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at * 30) return null;
  const s = spring({frame: f - at * 30, fps, config: {damping: 14, stiffness: 120}});
  const pulse = 1 + 0.015 * Math.sin(f / 9);
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2, width: size, height: size, transform: `scale(${(0.55 + 0.45 * s) * pulse})`, opacity: clamp01(s * 1.5), filter: `blur(${(1 - s) * 8}px)`}}>
      <div style={{position: 'absolute', inset: -size * 0.25, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,214,110,0.55) 0%, rgba(255,214,110,0) 65%)'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', background: '#fff', boxShadow: '0 0 0 6px #E0B04A, 0 0 50px rgba(245,197,66,0.8)'}}>
        <Img src={staticFile('brand/logo.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
    </div>
  );
};

/** gold particles converging on a point (logo reveal) */
const Converge: React.FC<{a: number; b: number; cx: number; cy: number}> = ({a, b, cx, cy}) => {
  const t = useT();
  if (t < a || t > b + 0.4) return null;
  const p = rp(t, a, b, Easing.in(Easing.cubic));
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 70}).map((_, i) => {
        const ang = random(`cv${i}`) * Math.PI * 2;
        const r0 = 400 + random(`cr${i}`) * 700;
        const r = r0 * (1 - p);
        const x = cx + Math.cos(ang + p * 1.5) * r;
        const y = cy + Math.sin(ang + p * 1.5) * r;
        return <circle key={i} cx={x} cy={y} r={2 + random(`cs${i}`) * 4} fill="#FFD36E" opacity={(1 - clamp01((t - b) / 0.4)) * (0.5 + 0.5 * p)} style={{filter: 'drop-shadow(0 0 6px #FFD36E)'}} />;
      })}
    </svg>
  );
};

/** small gold dot separator (no bullet glyph in Mukta) */
const Dot = () => <span style={{display: 'inline-block', width: 10, height: 10, borderRadius: 5, background: GOLD, margin: '0 16px', transform: 'translateY(-8px)'}} />;

// ------------------------------------------------------------------ sound cues (absolute seconds)
const CUES: [number, SfxName, number][] = [
  [0.25, 'pay', 0.22],
  [0.95, 'coin', 0.18],
  [3.85, 'whoosh', 0.18],
  [6.5, 'swoosh', 0.2],
  [7.0, 'tick', 0.12],
  [7.4, 'tick', 0.12],
  [8.25, 'whoosh', 0.16],
  [8.6, 'pop', 0.14],
  [8.85, 'pop', 0.14],
  [9.1, 'pop', 0.14],
  [9.8, 'swoosh_lo', 0.2],
  [11.2, 'tick', 0.12],
  [11.7, 'tick', 0.12],
  [12.2, 'tick', 0.12],
  [12.75, 'whoosh', 0.16],
  [18.9, 'whoosh', 0.18],
  [19.65, 'whoosh_rev', 0.16],
  [20.2, 'whoosh', 0.16],
  [20.6, 'tick', 0.1],
  [20.9, 'tick', 0.1],
  [21.45, 'swoosh', 0.18],
  [24.3, 'whoosh', 0.16],
  [24.6, 'pop', 0.14],
  [24.85, 'pop', 0.14],
  [25.1, 'pop', 0.14],
  [27.2, 'swoosh', 0.18],
  [33.0, 'whoosh', 0.14],
  [37.9, 'whoosh', 0.18],
  [40.45, 'swoosh', 0.18],
  [43.2, 'whoosh', 0.16],
  [52.55, 'whoosh', 0.18],
  [52.8, 'pop', 0.22],
  [53.35, 'notify', 0.2],
];

// ------------------------------------------------------------------ the film
export const BrandFilm: React.FC = () => {
  const t = useT();
  const w = useWord();
  const tl = useTimeline();
  const end = tl.durationInFrames / 30;

  // spoken-word cues (fall back to the plan's measured times)
  const nagad = w('b02', 'नगद', 1, 5.35);
  const nirnaya = w('b05', 'निर्णय', 1, 14.02);
  const growth = w('b06', 'Growth', 1, 17.51);
  const jatil = w('b08', 'जटिल', 1, 26.6);
  const saral = w('b08', 'सरल', 1, 27.6);
  const gyan = w('b09', 'ज्ञान', 1, 30.86);
  const byabaharik = w('b09', 'व्यावहारिक', 1, 35.3);
  const samadhan = w('b09', 'समाधान', 1, 35.95);
  const bislesan = w('b10', 'विश्लेषण', 1, 39.3);
  const rananiti = w('b11', 'रणनीतिक', 1, 41.6);
  const briddhi = w('b12', 'व्यावसायिक', 1, 45.5);
  const nadinu = w('b14', 'नदिनुहोस्', 1, 51.63);
  const e1 = w('b16', 'सही', 1, 54.38);
  const e2 = w('b16', 'सही', 2, 55.33);
  const e3 = w('b16', 'दिगो', 1, 56.6);
  const LOCK = 57.6;
  const ENDC = 60.0;

  // shot 15: storm flicker, then the shield lights on "नदिनुहोस्"
  const storm = t < nadinu ? 0.45 + 0.35 * Math.max(0, Math.sin(t * 23) * Math.sin(t * 7.3) > 0.82 ? 1 : 0) : 0.45 + 0.6 * rp(t, nadinu, nadinu + 0.5, EOUT);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* 1a busy shop: SALES up */}
      <Shot a={0} b={1.6} fin={0}>
        <Still src={kf('01_busy_shop')} a={0} b={1.7} m={{z: [1.0, 1.16], x: [0, 30]}} band={760} pos="35% 50%" />
        <Floor from={1000} />
        <Trend at={0.25} up label="SALES" y={1180} />
      </Shot>
      {/* 1b empty drawer: CASH down */}
      <Shot a={1.6} b={3.85} fin={2}>
        <Still src={kf('02_empty_cash_drawer')} a={1.6} b={3.9} m={{z: [1.0, 1.12], snap: 0.25}} band={760} pos="45% 60%" />
        <Floor from={1000} />
        <Trend at={1.9} up={false} label="CASH" y={1180} />
        <Flash at={2.75} c="255,80,80" o={0.25} />
      </Shot>
      {/* 2 profit vs cash */}
      <Shot a={3.85} b={6.5}>
        <Still src={kf('07_profit_vs_cash')} a={3.85} b={6.6} m={{z: [1.22, 1.12], y: [260, -120]}} />
        <Particles kind="gold" n={30} seed="s2" o={0.7} />
        <Floor from={1000} o={0.9} />
        <Kin at={4.2} y={1110} size={110} tone="emerald">PROFIT</Kin>
        <Neq at={nagad} y={1250} s={120} />
        <Kin at={nagad + 0.12} y={1360} size={110} tone="red">CASH</Kin>
        <Flash at={nagad} c="255,90,90" o={0.3} />
      </Shot>
      {/* 3a tax papers */}
      <Shot a={6.5} b={8.25}>
        <Still src={kf('03_tax_documents')} a={6.5} b={8.3} m={{z: [1.0, 1.14], y: [20, -20]}} band={780} pos="55% 45%" />
        <Cut src={ca('09_invoice')} at={6.7} x={180} bottom={1350} h={230} from="up" float={14} style={{opacity: 0.85}} />
        <Cut src={ca('09_invoice')} at={7.1} x={900} bottom={1250} h={180} from="up" float={18} style={{opacity: 0.75}} />
      </Shot>
      {/* 3b tax compliance */}
      <Shot a={8.25} b={9.8}>
        <Still src={kf('15_tax_compliance')} a={8.25} b={9.9} m={{z: [1.28, 1.15], x: [70, -40], r: [-1.2, 0.6]}} />
        <Floor from={1020} o={0.88} />
        <Kin at={8.5} y={1240} size={64}>
          VAT <Dot /> TDS <Dot /> INCOME TAX
        </Kin>
      </Shot>
      {/* 4a dawn */}
      <Shot a={9.8} b={11.2}>
        <Still src={kf('04_opening_shop_at_dawn')} a={9.8} b={11.3} m={{z: [1.08, 1.0], y: [70, -40]}} band={760} />
        <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 32%, rgba(255,200,110,0.35), rgba(0,0,0,0) 40%)', mixBlendMode: 'screen'}} />
      </Shot>
      {/* 4b late night */}
      <Shot a={11.2} b={12.75}>
        <Still src={kf('05_late_night_family')} a={11.2} b={12.9} m={{z: [1.0, 1.15], x: [0, 60]}} band={740} pos="40% 50%" />
        <Floor from={1060} />
        <Kin at={11.4} y={1250} size={78} tone="white">
          HARD WORK IS
        </Kin>
        <Kin at={11.7} y={1345} size={78}>
          NOT ENOUGH.
        </Kin>
      </Shot>
      {/* 5a chess: right time */}
      <Shot a={12.75} b={nirnaya}>
        <Still src={kf('08_strategic_chess')} a={12.75} b={nirnaya + 0.2} m={{z: [1.15, 1.3], x: [60, -40]}} />
        <Floor from={1020} />
        <Kin at={13.05} y={1260} size={100}>
          RIGHT TIME.
        </Kin>
      </Shot>
      {/* 5b decision path: right decision */}
      <Shot a={nirnaya} b={16.1} fin={2}>
        <Still src={kf('18_strategic_decision_path')} a={nirnaya} b={16.2} m={{z: [1.3, 1.15], y: [-80, 60], snap: 0.12}} />
        <Sweep at={nirnaya + 0.4} dur={1.2} />
        <Floor from={1020} />
        <Kin at={nirnaya} y={1260} size={96}>
          RIGHT DECISION.
        </Kin>
        <Flash at={nirnaya} o={0.35} />
      </Shot>
      {/* 6 brand reveal */}
      <Shot a={16.1} b={18.9} fin={8}>
        <Still src={kf('14_logo_reveal_stage')} a={16.1} b={19} m={{z: [1.12, 1.0]}} />
        <Particles kind="gold" n={40} seed="s6" o={0.8} />
        <Converge a={16.2} b={growth} cx={540} cy={800} />
        <BrandLogo at={growth} cx={540} cy={800} size={440} />
        <Sweep at={growth + 0.2} dur={0.9} o={0.6} />
        <Flash at={growth} o={0.55} />
        <Kin at={growth + 0.25} y={1150} size={80}>
          GROWTH GRANTHA
        </Kin>
      </Shot>
      {/* 7a business */}
      <Shot a={18.9} b={19.65} fin={2}>
        <Still src={kf('10_growth_ecosystem')} a={18.9} b={19.8} m={{z: [1.45, 1.2]}} filter="brightness(0.75)" />
        <Floor from={820} o={0.9} />
        <Cut src={ca('05_retail_shop')} at={19.0} x={170} bottom={1160} h={190} />
        <Cut src={ca('06_office')} at={19.08} x={400} bottom={1160} h={220} />
        <Cut src={ca('07_factory')} at={19.16} x={640} bottom={1160} h={180} />
        <Cut src={ca('08_truck')} at={19.24} x={860} bottom={1160} h={140} />
        <Kin at={19.17} y={1250} size={110}>
          BUSINESS
        </Kin>
      </Shot>
      {/* 7b taxation */}
      <Shot a={19.65} b={20.2} fin={2}>
        <Still src={kf('15_tax_compliance')} a={19.65} b={20.3} m={{z: [1.5, 1.35], x: [-60, 0]}} filter="brightness(0.5)" />
        <Floor from={820} o={0.9} />
        <Cut src={ca('09_invoice')} at={19.68} x={240} bottom={1160} h={230} />
        <Cut src={ca('10_calculator')} at={19.76} x={540} bottom={1160} h={230} />
        <Cut src={ca('13_shield')} at={19.84} x={830} bottom={1160} h={230} />
        <Kin at={19.68} y={1250} size={110}>
          TAXATION
        </Kin>
      </Shot>
      {/* 7c financial management */}
      <Shot a={20.2} b={21.45} fin={2}>
        <Still src={kf('16_financial_management')} a={20.2} b={21.6} m={{z: [1.25, 1.12], y: [40, -40]}} />
        <Floor from={980} o={0.9} />
        <Bars at={20.4} x={210} y={940} w={660} h={220} vals={[0.35, 0.55, 0.5, 0.75, 1]} />
        <Kin at={20.22} y={1215} size={84}>
          FINANCIAL
        </Kin>
        <Kin at={20.5} y={1315} size={84}>
          MANAGEMENT
        </Kin>
      </Shot>
      {/* 8 accounting to financial transformation */}
      <Shot a={21.45} b={24.3}>
        <Still src={kf('09_accounting_to_finance')} a={21.45} b={24.4} m={{z: [1.12, 1.28], x: [40, -30]}} />
        <Particles kind="gold" n={45} seed="s8" o={0.9} />
        <Floor from={940} o={0.9} />
        <Cut src={ca('11_ledger')} at={21.6} x={200} bottom={1080} h={230} from="left" />
        <Kin at={21.48} y={1060} size={84} tone="white">
          ACCOUNTING
        </Kin>
        <Arrow at={22.0} y={1172} s={60} />
        <Kin at={22.25} y={1230} size={70}>
          FINANCIAL
        </Kin>
        <Kin at={22.83} y={1315} size={70}>
          TRANSFORMATION
        </Kin>
      </Shot>
      {/* 9a real stories: mini world */}
      <Shot a={24.3} b={27.2}>
        <MiniWorld a={24.3} b={27.3} />
        <Kin at={24.65} y={190} size={100}>
          REAL STORIES.
        </Kin>
      </Shot>
      {/* 9b complex to simple */}
      <Shot a={27.2} b={30.1}>
        <Untangle a={27.2} t0={Math.max(27.4, jatil)} t1={Math.max(saral + 0.4, 28.4)} />
        <Kin at={27.25} out={30.1} y={170} size={96} latin={false} tone="red">
          जटिल
        </Kin>
        <Arrow at={Math.max(27.6, saral - 0.3)} x={540} y={300} />
        <Kin at={Math.max(27.7, saral)} y={350} size={96} latin={false} tone="emerald">
          सरल
        </Kin>
        <Kin at={28.9} y={480} size={56}>
          PRACTICAL KNOWLEDGE
        </Kin>
      </Shot>
      {/* 10a advisory meeting */}
      <Shot a={30.1} b={33.0}>
        <Still src={kf('06_advisory_meeting')} a={30.1} b={33.1} m={{z: [1.0, 1.14], x: [-20, 30]}} band={760} />
        <Floor from={1080} />
        <Kin at={gyan} y={1270} size={100}>
          KNOWLEDGE
        </Kin>
      </Shot>
      {/* 10b puzzle snaps: practical solutions */}
      <Shot a={33.0} b={37.9}>
        <PuzzleSnap a={33.0} snap={samadhan} />
        <Flash at={samadhan} o={0.35} />
        <Kin at={33.2} y={120} size={72} tone="white">
          KNOWLEDGE +
        </Kin>
        <Kin at={byabaharik} y={205} size={72}>
          PRACTICAL SOLUTIONS
        </Kin>
      </Shot>
      {/* 11 numbers to insights */}
      <Shot a={37.9} b={40.45}>
        <NumberStream a={37.9} morph={Math.max(38.9, bislesan - 0.2)} />
        <Kin at={38.3} y={190} size={96} tone="white">
          NUMBERS
        </Kin>
        <Arrow at={Math.max(38.9, bislesan - 0.3)} y={318} />
        <Kin at={Math.max(39.0, bislesan)} y={380} size={96}>
          INSIGHTS
        </Kin>
      </Shot>
      {/* 12 insights to decisions */}
      <Shot a={40.45} b={43.2}>
        <Still src={kf('18_strategic_decision_path')} a={40.45} b={43.3} m={{z: [1.5, 1.18], x: [-120, 40], y: [120, -40]}} pos="60% 50%" />
        <Sweep at={41.4} dur={1.0} />
        <Floor from={980} o={0.9} />
        <Kin at={40.7} y={1110} size={88} tone="white">
          INSIGHTS
        </Kin>
        <Arrow at={rananiti - 0.2} y={1228} />
        <Kin at={rananiti} y={1300} size={88}>
          DECISIONS
        </Kin>
      </Shot>
      {/* 13 sustainable growth */}
      <Shot a={43.2} b={46.95}>
        <Still src={kf('10_growth_ecosystem')} a={43.2} b={47} m={{z: [1.3, 1.08], y: [-160, 90]}} />
        <AbsoluteFill style={{background: 'radial-gradient(circle at 60% 18%, rgba(255,200,110,0.4), rgba(0,0,0,0) 45%)', mixBlendMode: 'screen'}} />
        <Floor from={960} o={0.9} />
        <Cut src={ca('04_growth_arrow')} at={briddhi - 0.6} x={800} bottom={1060} h={260} from="up" glow={0.6} />
        <Kin at={43.5} y={1110} size={88} tone="white">
          DECISIONS
        </Kin>
        <Arrow at={briddhi - 0.3} y={1228} />
        <Kin at={briddhi} y={1300} size={72}>
          SUSTAINABLE GROWTH
        </Kin>
      </Shot>
      {/* 14 your business, your dream */}
      <Shot a={46.95} b={48.35} fin={10}>
        <Still src={kf('05_late_night_family')} a={46.95} b={48.5} m={{z: [1.55, 1.75], x: [140, 170], y: [-40, -60]}} band={740} pos="20% 60%" />
        <Floor from={1080} />
        <Kin at={47.3} y={1270} size={92}>
          YOUR BUSINESS.
        </Kin>
      </Shot>
      <Shot a={48.35} b={49.7} fin={10}>
        <Still src={kf('01_busy_shop')} a={48.35} b={49.8} m={{z: [1.6, 1.72], x: [170, 180], y: [150, 160]}} band={740} pos="30% 40%" />
        <Floor from={1080} />
        <Kin at={48.5} y={1270} size={92}>
          YOUR DREAM.
        </Kin>
      </Shot>
      {/* 15 protect */}
      <Shot a={49.7} b={52.55}>
        <Still src={kf('17_protect_business')} a={49.7} b={52.6} m={{z: [1.25, 1.1]}} filter={`brightness(${storm}) saturate(${t < nadinu ? 0.8 : 1.15})`} />
        <Flash at={nadinu} o={0.5} />
        <Floor from={1060} o={0.9} />
        <Kin at={nadinu} y={1230} size={84} tone="white">
          PROTECT
        </Kin>
        <Kin at={nadinu + 0.12} y={1325} size={84}>
          YOUR BUSINESS.
        </Kin>
      </Shot>
      {/* 16 follow */}
      <Shot a={52.55} b={54.2}>
        <Still src={kf('14_logo_reveal_stage')} a={52.55} b={54.3} m={{z: [1.0, 1.1]}} />
        <Particles kind="gold" n={35} seed="s16" o={0.8} />
        <BrandLogo at={52.6} cx={540} cy={790} size={400} />
        <Kin at={52.75} y={1080} size={64} tone="white">
          FOLLOW
        </Kin>
        <Kin at={53.0} y={1160} size={74}>
          GROWTH GRANTHA
        </Kin>
        <FollowBtn at={52.85} tap={53.35} y={1290} />
      </Shot>
      {/* 17-19: the three impacts */}
      <Shot a={54.2} b={e2 - 0.08} fin={2}>
        <Still src={kf('11_educate_book')} a={54.2} b={e2} m={{z: [1.05, 1.32], y: [0, 120], snap: 0.2}} />
        <Floor from={1060} o={0.8} />
        <Flash at={e1} o={0.6} />
        <Kin at={e1} y={1240} size={140}>
          EDUCATE.
        </Kin>
      </Shot>
      <Shot a={e2 - 0.08} b={e3 - 0.08} fin={2}>
        <Still src={kf('12_solve_puzzle')} a={e2 - 0.08} b={e3} m={{z: [1.35, 1.1], snap: 0.2}} />
        <Floor from={1060} o={0.8} />
        <Flash at={e2} o={0.6} />
        <Kin at={e2} y={1240} size={140}>
          SOLVE.
        </Kin>
      </Shot>
      <Shot a={e3 - 0.08} b={LOCK} fin={2}>
        <Still src={kf('13_transform_growth')} a={e3 - 0.08} b={LOCK + 0.2} m={{z: [1.1, 1.25], y: [80, -60], snap: 0.2}} />
        <Floor from={1060} o={0.8} />
        <Flash at={e3} o={0.6} />
        <Kin at={e3} y={1240} size={128}>
          TRANSFORM.
        </Kin>
      </Shot>
      {/* 20 lockup */}
      <Shot a={LOCK} b={end} fin={10}>
        <Still src={kf('14_logo_reveal_stage')} a={LOCK} b={ENDC} m={{z: [1.06, 1.0]}} filter="brightness(0.8)" />
        <Particles kind="gold" n={45} seed="s20" o={0.9} />
        <BrandLogo at={LOCK} cx={540} cy={700} size={420} />
        <Sweep at={LOCK + 0.5} dur={1.1} o={0.5} />
        <Kin at={LOCK + 0.25} y={990} size={80}>
          GROWTH GRANTHA
        </Kin>
        <Kin at={LOCK + 0.5} y={1120} size={27} tone="white" weight={700}>
          BUSINESS <Dot /> TAXATION <Dot /> FINANCIAL MANAGEMENT
        </Kin>
        <Kin at={LOCK + 0.7} y={1205} size={46}>
          EDUCATE. SOLVE. TRANSFORM.
        </Kin>
        <Kin at={LOCK + 1.0} y={1300} size={36} tone="white" weight={500} latin={false}>
          From Numbers to Decisions.
        </Kin>
        <Kin at={LOCK + 1.15} y={1352} size={36} tone="white" weight={500} latin={false}>
          From Decisions to Growth.
        </Kin>
      </Shot>
      {/* the official end card after the lockup */}
      <EndCard p={rp(t, ENDC, ENDC + 0.6)} />

      {/* global finish: vignette and film grain (not over the end card) */}
      {t < ENDC + 0.6 && <Vignette o={0.55} />}
      {t < ENDC + 0.6 && <Grain o={0.05} />}
      {CUES.map(([at, name, vol], i) => (
        <Sfx key={i} name={name} at={Math.round(at * 30)} volume={vol} />
      ))}
    </AbsoluteFill>
  );
};

/** project.json scene type for every narration line of a brand film: the picture comes from <BrandFilm/> */
export const BrandLine: React.FC = () => null;
