import React from 'react';
import {AbsoluteFill, Easing, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {EndCard} from '../../components/EndCard';
import {Logo} from '../../components/Logo';
import {Grain, Vignette, clamp01, mix, rp} from '../../components/film/kit';
import {Sfx} from '../../components/ui';
import {useTimeline} from '../../lib/context';

/**
 * "The Golden Boat" (projects/golden-boat): one continuous camera over the user's six keyframes
 * (public/art/boat/kf1..6.jpg, cut + cleaned + upscaled by scripts/prep_boat_frames.py).
 * theme "brand" + "film": "boat". Absolute timeline in seconds; every beat is cued on a spoken word.
 * Each keyframe is a "plate": sharp image in the middle, the same image blurred behind it to fill 9:16,
 * moved by a virtual camera (focus point, zoom, screen height). Code adds the extra gold bar, ripples,
 * bubbles, light, the sinking move and the typography. Palette from the brief.
 */

const W = 1080;
const H = 1920;
const C = {white: '#FFFFFF', ivory: '#F8F6F0', navy: '#10243D', gold: '#C49A42', green: '#287A55', red: '#C74640', teal: '#0E3B4A'};
const SANS = "'Mukta', 'Inter', sans-serif";
const EIO = Easing.inOut(Easing.sin);
const EOUT = Easing.out(Easing.cubic);
const kf = (n: number) => staticFile(`art/boat/kf${n}.jpg`);
// keyframe sizes (px) after the x2 upscale
const SIZE: Record<number, [number, number]> = {1: [1010, 700], 2: [1000, 700], 3: [1018, 700], 4: [1010, 714], 5: [1000, 714], 6: [1018, 714]};

const useT = () => useCurrentFrame() / 30;

/** absolute time (s) of the n-th word in scene sid starting with prefix */
const useWord = () => {
  const tl = useTimeline();
  return (sid: string, prefix?: string, n = 1): number => {
    const s = tl.scenes.find((x) => x.id === sid);
    if (!s) return 0;
    const base = s.from / tl.fps;
    if (!prefix) return base + (s.words[0]?.startMs ?? 0) / 1000;
    const hits = s.words.filter((w) => w.text.startsWith(prefix));
    const w = hits[n - 1] ?? s.words[0];
    return base + (w?.startMs ?? 0) / 1000;
  };
};

type Cam = {cx: number; cy: number; z: number; y: number; r?: number};
const lerpCam = (a: Cam, b: Cam, p: number): Cam => ({cx: mix(a.cx, b.cx, p), cy: mix(a.cy, b.cy, p), z: mix(a.z, b.z, p), y: mix(a.y, b.y, p), r: mix(a.r ?? 0, b.r ?? 0, p)});

/** screen position of an image point under a camera */
const toScreen = (n: number, cam: Cam, px: number, py: number) => {
  const [iw] = SIZE[n];
  const s = (W * cam.z) / iw;
  const left = Math.min(0, Math.max(W - iw * s, W / 2 - cam.cx * s));
  return {x: left + px * s, y: cam.y - cam.cy * s + py * s, s};
};

const Plate: React.FC<{n: number; cam: Cam; o?: number; blur?: number; bright?: number}> = ({n, cam, o = 1, blur = 0, bright = 1}) => {
  if (o <= 0.001) return null;
  const [iw, ih] = SIZE[n];
  const s = (W * cam.z) / iw;
  const w = iw * s;
  const h = ih * s;
  const left = Math.min(0, Math.max(W - w, W / 2 - cam.cx * s));
  const top = cam.y - cam.cy * s;
  const mask = 'linear-gradient(180deg, transparent 0%, #000 7%, #000 93%, transparent 100%)';
  return (
    <AbsoluteFill style={{opacity: o, transform: `rotate(${cam.r ?? 0}deg)`, transformOrigin: `540px ${cam.y}px`}}>
      {/* the plate's own top / bottom edge strips, stretched and blurred, continue the world to fill 9:16 */}
      {top > 0 && (
        <div style={{position: 'absolute', left, top: -60, width: w, height: top + h * 0.1 + 60, overflow: 'hidden', filter: `blur(14px) brightness(${bright})`}}>
          <Img src={kf(n)} style={{position: 'absolute', left: 0, top: 0, width: w, height: (top + h * 0.1 + 60) / 0.1}} />
        </div>
      )}
      {top + h < H && (
        <div style={{position: 'absolute', left, top: top + h * 0.9, width: w, height: H - (top + h * 0.9) + 60, overflow: 'hidden', filter: `blur(14px) brightness(${bright})`}}>
          <Img src={kf(n)} style={{position: 'absolute', left: 0, top: -((H - (top + h * 0.9) + 60) / 0.1) * 0.9, width: w, height: (H - (top + h * 0.9) + 60) / 0.1}} />
        </div>
      )}
      <Img src={kf(n)} style={{position: 'absolute', left, top, width: w, height: h, WebkitMaskImage: mask, maskImage: mask, filter: `blur(${blur}px) brightness(${bright})`}} />
    </AbsoluteFill>
  );
};

/** rising bubbles in a box (screen px) */
const Bubbles: React.FC<{t: number; n?: number; box: [number, number, number, number]; o?: number; seed?: string; speed?: number}> = ({t, n = 26, box, o = 1, seed = 'b', speed = 1}) => {
  const [x0, y0, x1, y1] = box;
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {Array.from({length: n}, (_, i) => {
        const r = 3 + random(`${seed}r${i}`) * 9;
        const v = (60 + random(`${seed}v${i}`) * 140) * speed;
        const ph = random(`${seed}p${i}`);
        const span = y1 - y0;
        const y = y1 - (((t * v) / span + ph) % 1) * span;
        const x = x0 + random(`${seed}x${i}`) * (x1 - x0) + Math.sin(t * 2 + i) * 8;
        return <circle key={i} cx={x} cy={y} r={r} fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.55)" strokeWidth={1.4} />;
      })}
    </svg>
  );
};

/** god rays from the surface */
const Rays: React.FC<{o: number; t: number}> = ({o, t}) =>
  o <= 0 ? null : (
    <AbsoluteFill style={{opacity: o, mixBlendMode: 'screen'}}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute', left: 180 + i * 170 + Math.sin(t * 0.4 + i) * 30, top: -200, width: 70 + i * 12, height: 1500,
            background: 'linear-gradient(180deg, rgba(200,240,255,0.35), rgba(200,240,255,0))', transform: `rotate(${12 - i * 5}deg)`, filter: 'blur(18px)',
          }}
        />
      ))}
    </AbsoluteFill>
  );

/** one gold bar (screen px, width w), with a soft highlight */
const GoldBar: React.FC<{x: number; y: number; w: number; rot?: number; o?: number}> = ({x, y, w, rot = 0, o = 1}) => {
  const h = w * 0.42;
  return (
    <svg width={w * 1.2} height={h * 1.4} viewBox="0 0 120 60" style={{position: 'absolute', left: x - w * 0.6, top: y - h * 0.7, transform: `rotate(${rot}deg)`, opacity: o, filter: 'drop-shadow(0 8px 10px rgba(60,40,0,0.45))'}}>
      <defs>
        <linearGradient id="gbTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1B0" />
          <stop offset="0.5" stopColor="#F2C94C" />
          <stop offset="1" stopColor="#C9971C" />
        </linearGradient>
        <linearGradient id="gbSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3B23C" />
          <stop offset="1" stopColor="#9C6F12" />
        </linearGradient>
      </defs>
      <polygon points="20,14 100,14 112,38 8,38" fill="url(#gbTop)" />
      <polygon points="8,38 112,38 108,52 12,52" fill="url(#gbSide)" />
      <polygon points="26,17 94,17 96,22 24,22" fill="rgba(255,255,255,0.55)" />
    </svg>
  );
};

/** expanding ripple rings on the water surface */
const Ripples: React.FC<{t: number; t0: number; x: number; y: number; o?: number}> = ({t, t0, x, y, o = 1}) => {
  if (t < t0) return null;
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {[0, 0.35, 0.7].map((d, i) => {
        const p = clamp01((t - t0 - d) / 1.8);
        if (p <= 0) return null;
        return <ellipse key={i} cx={x} cy={y} rx={60 + p * 420} ry={10 + p * 60} fill="none" stroke={`rgba(255,255,255,${0.55 * (1 - p)})`} strokeWidth={3} />;
      })}
    </svg>
  );
};

/** elegant figure line: label + amount, slides in on its word */
const Figure: React.FC<{t: number; at: number; out?: number; label: string; value: string; c?: string; y: number; size?: number; light?: boolean}> = ({t, at, out = 1e9, label, value, c = C.navy, y, size = 100, light}) => {
  const p = rp(t, at, at + 0.45, EOUT);
  const q = 1 - rp(t, out, out + 0.35);
  const o = p * q;
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 90, top: y, width: 860, opacity: o, transform: `translateY(${(1 - p) * 26}px)`}}>
      <Sfx name="tick" at={Math.round(at * 30)} volume={0.12} />
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: light ? '#D8E6EC' : '#5B6676', letterSpacing: 0}}>{label}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, color: c, lineHeight: 1.05}}>{value}</div>
      <div style={{width: 90 * p, height: 4, background: C.gold, borderRadius: 2, marginTop: 10}} />
    </div>
  );
};

export const GoldenBoat: React.FC = () => {
  const t = useT();
  const w = useWord();
  const tl = useTimeline();
  const END = tl.durationInFrames / 30;

  // ---- cues (spoken words)
  const sun = w('g02', 'डुङ्गाभरि');
  const hole = w('g03', 'तर');
  const slowly = w('g04');
  const ask = w('g05');
  const askEnd = w('g06') - 1.6; // the 1.8 s pause after the question
  const biz = w('g06');
  const rev = w('g07', 'बीस');
  const exp = w('g07', 'खर्च');
  const prof = w('g07', 'नाफा');
  const cashIn = w('g08', 'आठ');
  const cashDue = w('g08', 'पन्ध्र');
  const paper = w('g09');
  const short = w('g10', 'सात');
  const goldCU = w('g11');
  const goldWord = w('g11', 'नाफा');
  const liq = w('g12');
  const liqWord = w('g12', 'Liquidity');
  const sink = w('g13') - 2.2; // WOW: during the 2.6 s pause
  const remember = w('g13');
  const valueW = w('g14', 'नाफाले');
  const cashW = w('g15', 'Cash');
  const brand = w('g16');

  const bob = Math.sin(t * 1.1) * 4;
  const roll = Math.sin(t * 0.8) * 0.25;

  // ---- camera per plate
  // 1. kf1: calm boat, slow push-in; reveal the gold
  const cam1 = lerpCam({cx: 505, cy: 330, z: 1.12, y: 1000 + bob, r: roll}, {cx: 530, cy: 260, z: 1.55, y: 1020 + bob, r: roll}, rp(t, 0, hole + 0.6, EIO));
  // 2. kf2: below the waterline, the hole; extreme close-up on "बिस्तारै"
  const cam2 = lerpCam({cx: 520, cy: 300, z: 1.35, y: 820}, {cx: 520, cy: 310, z: 2.05, y: 860}, rp(t, hole + 0.6, ask, EIO));
  // 3. kf3: lower in the water, water inside; extra bar; pull back on "व्यवसायमा"
  const dip = 16 * rp(t, askEnd + 0.15, askEnd + 0.7, EOUT);
  const cam3 = lerpCam({cx: 560, cy: 300, z: 1.5, y: 1000 + bob * 0.6 + dip}, {cx: 530, cy: 320, z: 1.15, y: 1180 + bob * 0.6 + dip}, rp(t, biz, biz + 2.5, EIO));
  // 4. kf4: half under; numbers above; rocking on the shortfall; gold close-up; then the camera sinks
  const rock = Math.sin(t * 2.2) * 1.6 * rp(t, short, short + 1.2);
  const cam4a: Cam = {cx: 520, cy: 320, z: 1.15, y: 1250 + bob * 0.5, r: rock};
  const cam4b: Cam = {cx: 560, cy: 230, z: 2.3, y: 1000, r: rock * 0.3};
  const cu = rp(t, goldCU - 0.2, goldCU + 1.2, EIO) * (1 - rp(t, liq, liq + 1.4, EIO));
  const cam4 = lerpCam(cam4a, cam4b, cu);
  const sinkP = rp(t, sink - 0.4, sink + 1.6, Easing.in(Easing.quad));
  cam4.y -= sinkP * 1300;
  // 5/6. underwater: the boat at rest, gold still shining; calm wide
  const cam5 = lerpCam({cx: 510, cy: 380, z: 1.6, y: 1500 - 500 * rp(t, sink + 0.6, sink + 3.2, EOUT)}, {cx: 510, cy: 380, z: 1.3, y: 1050}, rp(t, sink + 3.2, valueW, EIO));
  const cam6 = lerpCam({cx: 430, cy: 480, z: 1.5, y: 1150}, {cx: 430, cy: 470, z: 1.32, y: 1200}, rp(t, valueW, brand, EIO));

  // ---- plate opacities (cross-dissolves = camera moves through one world)
  const o2 = rp(t, hole + 0.35, hole + 1.1) * (1 - rp(t, ask - 0.3, ask + 0.5));
  const o3 = rp(t, ask - 0.3, ask + 0.5) * (1 - rp(t, rev - 0.6, rev + 0.4));
  const o4 = rp(t, rev - 0.6, rev + 0.4) * (1 - rp(t, sink + 0.5, sink + 1.1));
  const o5 = rp(t, sink + 0.7, sink + 1.5) * (1 - rp(t, valueW - 0.8, valueW + 0.8));
  const o6 = rp(t, valueW - 0.8, valueW + 0.8);
  const white = rp(t, brand - 0.5, brand + 0.4);
  const underwater = Math.max(o2, rp(t, sink, sink + 1.2));

  // extra bar falls into the boat (kf3 coordinates of the pile top)
  const pile = toScreen(3, cam3, 640, 190);
  const fall = rp(t, askEnd - 0.25, askEnd + 0.15, Easing.in(Easing.quad));
  const barY = mix(-120, pile.y - 18, fall);

  return (
    <AbsoluteFill style={{background: C.ivory, overflow: 'hidden'}}>
      <Plate n={1} cam={cam1} />
      <Plate n={2} cam={cam2} o={o2} />
      {o2 > 0 && <Bubbles t={t} box={[380, 900, 700, 1500]} n={16} o={o2 * 0.8} seed="leak" speed={0.7} />}
      <Plate n={3} cam={cam3} o={o3} />
      {o3 > 0 && t > askEnd - 0.3 && t < biz + 1 && <GoldBar x={pile.x} y={barY} w={150 * pile.s} rot={-6 + 6 * fall} />}
      {o3 > 0 && <Ripples t={t} t0={askEnd + 0.15} x={540} y={toScreen(3, cam3, 520, 470).y} o={o3} />}
      <Plate n={4} cam={cam4} o={o4} bright={1 - 0.35 * sinkP} blur={sinkP * 6} />
      {o4 > 0 && sinkP > 0 && <Bubbles t={t} box={[150, 300, 930, 1900]} n={40} o={sinkP * o4} seed="sink" speed={2.2} />}
      <AbsoluteFill style={{background: C.teal, opacity: sinkP * 0.85 * (1 - o5)}} />
      <Plate n={5} cam={cam5} o={o5} />
      <Plate n={6} cam={cam6} o={o6} />
      <Rays o={Math.max(o5, o6) * 0.55} t={t} />
      {(o5 > 0 || o6 > 0) && <Bubbles t={t} box={[100, 200, 980, 1700]} n={22} o={0.5 * Math.max(o5, o6) * (1 - white)} seed="calm" speed={0.6} />}

      {/* ---- typography (above water: navy on ivory) ---- */}
      <Figure t={t} at={rev} out={cashIn - 0.5} label="Revenue" value="रु. २०,००,०००" y={210} />
      <Figure t={t} at={exp} out={cashIn - 0.5} label="Expenses" value="रु. १५,००,०००" y={430} />
      <Figure t={t} at={prof} out={cashIn - 0.5} label="Profit" value="रु. ५,००,०००" c={C.green} y={650} />
      <Figure t={t} at={cashIn} out={paper - 0.4} label="Cash Received" value="रु. ८,००,०००" y={300} />
      <Figure t={t} at={cashDue} out={paper - 0.4} label="Cash Payments Due" value="रु. १५,००,०००" c={C.red} y={500} />
      <Figure t={t} at={paper} out={goldCU - 0.4} label="Profit (कागजमा)" value="+ रु. ५,००,०००" c={C.green} y={280} size={112} />
      <Figure t={t} at={short} out={goldCU - 0.4} label="Cash Shortfall (नगदमा)" value="− रु. ७,००,०००" c={C.red} y={530} size={112} />
      <Tag t={t} at={goldWord} out={liq} text="PROFIT" y={360} c={C.gold} />
      <Tag t={t} at={liqWord} out={sink - 0.2} text="LIQUIDITY" y={360} c={C.navy} />

      {/* ---- final message, underwater ---- */}
      <Final t={t} a={valueW} b={cashW} out={brand - 0.4} />

      {/* ---- brand: white, logo, line ---- */}
      <AbsoluteFill style={{background: C.white, opacity: white}} />
      {white > 0 && <BrandLock t={t} at={brand} />}
      <EndCard p={rp(t, END - 2.4, END - 1.9)} />

      <Vignette o={0.35 * (1 - white) + 0.25 * underwater} />
      <Grain o={0.035} />
      <Sfx name="whoosh" at={Math.round((hole + 0.3) * 30)} volume={0.12} />
    </AbsoluteFill>
  );
};

const Tag: React.FC<{t: number; at: number; out: number; text: string; y: number; c: string}> = ({t, at, out, text, y, c}) => {
  const o = rp(t, at, at + 0.5) * (1 - rp(t, out, out + 0.4));
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, width: W - 130, top: y, textAlign: 'center', opacity: o}}>
      <div style={{display: 'inline-block', fontFamily: 'Inter', fontWeight: 700, fontSize: 40, letterSpacing: 10, color: c, padding: '8px 26px', borderTop: `2px solid ${C.gold}`, borderBottom: `2px solid ${C.gold}`, background: 'rgba(248,246,240,0.78)'}}>{text}</div>
    </div>
  );
};

const Final: React.FC<{t: number; a: number; b: number; out: number}> = ({t, a, b, out}) => {
  const p1 = rp(t, a, a + 0.8, EOUT);
  const p2 = rp(t, b, b + 0.8, EOUT);
  const q = 1 - rp(t, out, out + 0.4);
  if (p1 <= 0 || q <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, width: W - 120, top: 330, textAlign: 'center', opacity: q}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 112, color: '#FFFFFF', opacity: p1, transform: `translateY(${(1 - p1) * 24}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.45)'}}>
        <span style={{color: C.gold}}>PROFIT</span> <span style={{color: '#E86A60'}}>≠</span> CASH
      </div>
      <div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 46, color: '#F2F4F5', marginTop: 18, opacity: p2, transform: `translateY(${(1 - p2) * 18}px)`, textShadow: '0 4px 20px rgba(0,0,0,0.5)'}}>Cash Flow Keeps Business Alive.</div>
      <div style={{width: 420 * p2, height: 3, background: C.gold, margin: '22px auto 0', borderRadius: 2}} />
    </div>
  );
};

const BrandLock: React.FC<{t: number; at: number}> = ({t, at}) => {
  const p = rp(t, at, at + 0.9, EOUT);
  const p2 = rp(t, at + 1.2, at + 2.0, EOUT);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingRight: 60}}>
      <div style={{opacity: p, transform: `scale(${0.92 + 0.08 * p})`}}>
        <Logo size={300} />
      </div>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 64, color: C.navy, marginTop: 34, letterSpacing: 6, opacity: p}}>GROWTH GRANTHA</div>
      <div style={{width: 260 * p2, height: 3, background: C.gold, marginTop: 18, borderRadius: 2}} />
      <div style={{fontFamily: 'Inter', fontWeight: 500, fontSize: 40, color: C.gold, marginTop: 18, opacity: p2}}>Finance Beyond the Numbers</div>
    </AbsoluteFill>
  );
};
