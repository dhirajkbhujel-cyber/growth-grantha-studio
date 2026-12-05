import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Bees, Hive, HoneyDrop, Mouse, Python, Tiger} from './Animals';
import {Figure, FILM_CAST, P, type Face, type Pose} from './Figure';
import {Fog, Layer, mixColor, Moon, Ridge, Sky, Stars, Sun, type SkyMood} from './kit';

/**
 * The parable set: a giant cliff (world 1080 x 4800). Tiger on top, vine from a crack under the
 * lip, man hanging mid-cliff, wild hive above his face, two mice at the vine root, python in the
 * valley far below. The right side opens onto the abyss (distant ridges, mist) for depth.
 */
export const CLIFF = {
  top: 700,
  root: [548, 880] as const,
  hands: [560, 1520] as const,
  hip: [556, 1782] as const,
  face: [586, 1618] as const,
  mouth: [592, 1628] as const,
  hiveTip: [592, 1452] as const,
  tiger: [640, 700] as const,
  python: [520, 4520] as const,
  worldH: 4800,
  manH: 420,
};

export type CliffProps = {
  mood?: SkyMood;
  moodTo?: SkyMood;
  moodT?: number;
  swing?: number; // degrees, vine + man about the root
  pose?: Pose;
  face?: Face;
  kick?: number; // leg kicking amount
  strength?: number; // vine 0..1 (1 = intact, 0.1 = a few fibres)
  chewW?: number; // white mouse chew phase (0 = still)
  chewB?: number;
  mice?: number; // opacity
  tiger?: number;
  tigerRoar?: number;
  tigerLook?: number;
  python?: number;
  pythonOpen?: number;
  hive?: number;
  hiveGlow?: number;
  drop?: {form: number; y: number; stretch?: number} | null;
  extraDrops?: number; // forming drops at the hive (ending)
  man?: number;
  warm?: number;
  sunY?: number; // for the final sunset
  night?: number;
  manDY?: number; // vertical bounce of the man (vine stretch)
};

const vinePath = (x0: number, y0: number, x1: number, y1: number, sag: number) => `M${x0} ${y0} C${x0 - 20 + sag} ${y0 + (y1 - y0) * 0.3} ${x1 + 18 + sag} ${y0 + (y1 - y0) * 0.7} ${x1} ${y1}`;

export const CliffWorld: React.FC<CliffProps> = ({
  mood = 'storm',
  moodTo,
  moodT = 0,
  swing = 0,
  pose,
  face = {},
  kick = 0.4,
  strength = 1,
  chewW = 0,
  chewB = 0,
  mice = 1,
  tiger = 1,
  tigerRoar = 0,
  tigerLook = 30,
  python = 1,
  pythonOpen = 0.6,
  hive = 1,
  hiveGlow = 0,
  drop = null,
  extraDrops = 0,
  man = 1,
  warm = 0,
  sunY = 520,
  night = 0,
  manDY = 0,
}) => {
  const f = useCurrentFrame();
  const [rx, ry] = CLIFF.root;
  const [hx, hy0] = CLIFF.hands;
  const hy = hy0 + manDY;
  const p0 = pose ?? P.hang;
  const kp = {
    ...p0,
    l1: p0.l1 + Math.sin(f / 5) * 10 * kick,
    l2: p0.l2 + Math.sin(f / 5 + 2) * 12 * kick,
    k1: p0.k1 + Math.max(0, Math.sin(f / 5 + 1)) * 12 * kick,
    k2: p0.k2 + Math.max(0, Math.sin(f / 5 + 3)) * 14 * kick,
  };
  const rock = mixColor('#4E443B', '#6A5440', warm);
  const rockD = mixColor('#2E2822', '#3E2E20', warm);
  const rockL = mixColor('#7C6E60', '#A88A62', warm);
  // vine strands in the chewed zone
  const strands = Math.max(1, Math.round(strength * 9));
  const chewY = ry + 14;
  return (
    <>
      {/* ---------- far: sky + abyss */}
      <Layer depth={0.25}>
        <Sky mood={mood} to={moodTo} t={moodT} h={4800} y={-1400} />
        {night > 0 && (
          <div style={{opacity: night}}>
            <Stars n={80} h={1500} />
            <Moon x={860} y={360} r={50} />
          </div>
        )}
        {(mood === 'dusk' || moodTo === 'dusk' || moodTo === 'gold' || mood === 'gold') && <Sun x={820} y={sunY} r={70} c={mood === 'gold' || moodTo === 'gold' ? '#FFE2A0' : '#FFB070'} glow={0.9} />}
      </Layer>
      <Layer depth={0.4}>
        <Ridge y={560} h={420} c={mixColor('#3A4448', '#7A5A3A', warm)} haze={mixColor('#4F5A58', '#C0905A', warm)} seed={3} jag={0.6} />
        <Fog y={1050} h={700} o={0.35} speed={0.6} c={warm > 0.5 ? '255,220,170' : '190,200,200'} />
      </Layer>
      <Layer depth={0.6}>
        <Ridge y={900} h={900} c={mixColor('#232B2C', '#4A3420', warm)} haze={mixColor('#3A4446', '#8A6038', warm)} seed={7} jag={0.8} x={300} w={1500} />
        <Fog y={2400} h={1200} o={0.45} speed={0.8} seed={2} c={warm > 0.5 ? '255,220,170' : '170,185,185'} />
        <Fog y={3800} h={1400} o={0.55} speed={0.5} seed={5} c="160,175,175" />
      </Layer>
      {/* ---------- the cliff wall (left), with an irregular edge towards the abyss */}
      <Layer depth={1}>
        <svg style={{position: 'absolute', left: -300, top: CLIFF.top - 40}} width={1300} height={4100} viewBox="0 0 1300 4100">
          <defs>
            <linearGradient id="wallG" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={rockD} />
              <stop offset="0.6" stopColor={rock} />
              <stop offset="1" stopColor={rockL} />
            </linearGradient>
            <linearGradient id="wallFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#000" stopOpacity="0" />
              <stop offset="0.75" stopColor="#000" stopOpacity="0.25" />
              <stop offset="1" stopColor="#000" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <path
            d="M0 40 L1010 30 C1030 120 990 220 1040 320 C1080 420 1000 520 1050 640 C1090 760 1010 880 1060 1000 C1100 1140 1030 1280 1070 1420 C1110 1560 1040 1700 1080 1860 C1110 2000 1050 2160 1090 2320 C1120 2480 1060 2660 1100 2840 C1130 3000 1080 3200 1110 3400 C1130 3600 1090 3800 1120 4100 L0 4100 Z"
            fill="url(#wallG)"
          />
          {/* strata + slabs */}
          {Array.from({length: 46}).map((_, i) => {
            const yy = 60 + i * 78 + random(`sy${i}`) * 30;
            const xx = random(`sx${i}`) * 700;
            const w = 160 + random(`sw${i}`) * 360;
            return <path key={i} d={`M${xx} ${yy} l${w} ${-8 + random(`sd${i}`) * 16} l${-20} ${22 + random(`sh${i}`) * 26} l${-w + 30} ${6} Z`} fill={i % 3 === 0 ? rockL : rockD} opacity={0.28 + random(`so${i}`) * 0.2} />;
          })}
          {Array.from({length: 22}).map((_, i) => {
            const x0 = 100 + random(`cx${i}`) * 850;
            const y0 = 100 + random(`cy${i}`) * 3400;
            return <path key={i} d={`M${x0} ${y0} l${-10 + random(`c1${i}`) * 20} 40 l${-12 + random(`c2${i}`) * 24} 46 l${-8 + random(`c3${i}`) * 16} 50`} stroke={rockD} strokeWidth="3" fill="none" opacity="0.6" />;
          })}
          {/* moss + ferns */}
          {Array.from({length: 26}).map((_, i) => {
            const x0 = 80 + random(`mx${i}`) * 900;
            const y0 = 60 + random(`my${i}`) * 3300;
            const sway = Math.sin(f / 20 + i) * 4;
            return (
              <g key={i} transform={`translate(${x0} ${y0})`} opacity={0.8}>
                <ellipse cx="0" cy="0" rx={26 + random(`ms${i}`) * 30} ry="9" fill={mixColor('#3D5A2E', '#6A7A2E', warm)} />
                <path d={`M0 0 q${-14 + sway} -26 ${-6 + sway} -40 M0 0 q${10 + sway} -24 ${16 + sway} -34 M0 0 q${sway} -30 ${2 + sway} -46`} stroke={mixColor('#4F7A36', '#8A9A3A', warm)} strokeWidth="4" fill="none" strokeLinecap="round" />
              </g>
            );
          })}
          <rect x="0" y="0" width="1300" height="4100" fill="url(#wallFade)" />
          {/* the crack where the vine is rooted + a small ledge for the mice */}
          <path d={`M${rx + 300 - 70} ${ry - CLIFF.top + 40 + 26} Q${rx + 300} ${ry - CLIFF.top + 40 + 14} ${rx + 300 + 80} ${ry - CLIFF.top + 40 + 26} L${rx + 300 + 66} ${ry - CLIFF.top + 40 + 46} L${rx + 300 - 60} ${ry - CLIFF.top + 40 + 46} Z`} fill={rockL} />
          <path d={`M${rx + 300 - 66} ${ry - CLIFF.top + 40 + 46} L${rx + 300 + 66} ${ry - CLIFF.top + 40 + 46}`} stroke={rockD} strokeWidth="6" />
          {/* overhang for the hive */}
          <path d={`M${CLIFF.hiveTip[0] + 300 - 120} ${CLIFF.hiveTip[1] - CLIFF.top + 40 - 250} Q${CLIFF.hiveTip[0] + 300} ${CLIFF.hiveTip[1] - CLIFF.top + 40 - 300} ${CLIFF.hiveTip[0] + 300 + 140} ${CLIFF.hiveTip[1] - CLIFF.top + 40 - 262} L${CLIFF.hiveTip[0] + 300 + 120} ${CLIFF.hiveTip[1] - CLIFF.top + 40 - 226} L${CLIFF.hiveTip[0] + 300 - 100} ${CLIFF.hiveTip[1] - CLIFF.top + 40 - 220} Z`} fill={rockL} />
        </svg>
      </Layer>
      {/* ---------- valley floor */}
      <Layer depth={1}>
        <div style={{position: 'absolute', left: -1400, top: 3950, width: 3900, height: 500, background: 'linear-gradient(180deg, rgba(120,135,130,0) 0%, rgba(120,135,130,0.55) 70%, rgba(80,90,86,0.9) 100%)'}} />
        <svg style={{position: 'absolute', left: -1400, top: 4300}} width={3900} height={1300} viewBox="-1000 0 3900 1300" preserveAspectRatio="none">
          <path d="M-1000 120 C300 60 600 140 900 100 C1200 60 1500 130 2900 90 L2900 1300 L-1000 1300 Z" fill={mixColor('#2A2620', '#3A2C1C', warm)} />
          <path d="M-1000 160 C400 120 700 190 1000 150 C1300 120 1600 170 2900 140 L2900 1300 L-1000 1300 Z" fill={mixColor('#1F1C18', '#2A2014', warm)} />
          {Array.from({length: 18}).map((_, i) => (
            <ellipse key={i} cx={random(`vr${i}`) * 1900} cy={170 + random(`vy${i}`) * 300} rx={30 + random(`vw${i}`) * 70} ry={14 + random(`vh${i}`) * 26} fill={mixColor('#3A342C', '#4A3A26', warm)} />
          ))}
        </svg>
        {python > 0 && <Python x={CLIFF.python[0]} y={CLIFF.python[1]} s={1.15} open={pythonOpen} sway={f / 18} opacity={python} />}
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <Fog y={4300} h={500} o={0.35} speed={0.7} seed={9} c="150,165,160" />
        </div>
      </Layer>
      {/* ---------- top: cliff edge, grass, forest edge, tiger */}
      <Layer depth={1}>
        <svg style={{position: 'absolute', left: -300, top: CLIFF.top - 420}} width={1700} height={480} viewBox="0 0 1700 480">
          {Array.from({length: 16}).map((_, i) => {
            const tx = i * 90 + random(`tt${i}`) * 50;
            const th = 260 + random(`th${i}`) * 160;
            const sw = Math.sin(f / 30 + i) * 3;
            return (
              <g key={i} transform={`translate(${tx} ${430}) rotate(${sw * 0.3})`}>
                <rect x="-7" y={-th * 0.4} width="14" height={th * 0.4} fill="#1A1410" />
                <path d={`M0 ${-th} C${-60 + sw} ${-th * 0.7} ${-70} ${-th * 0.3} 0 ${-th * 0.25} C${70} ${-th * 0.3} ${60 + sw} ${-th * 0.7} 0 ${-th} Z`} fill={mixColor(i % 2 ? '#14241A' : '#1A2E20', '#3A3A18', warm * 0.6)} />
              </g>
            );
          })}
          <path d="M0 410 C200 396 500 420 800 404 C1000 396 1200 412 1310 400 L1316 480 L0 480 Z" fill={mixColor('#2A3A22', '#4A4A22', warm)} />
          {Array.from({length: 60}).map((_, i) => {
            const gx = i * 22 + random(`gx${i}`) * 10;
            const sw = Math.sin(f / 9 + i * 0.7) * 5;
            return <path key={i} d={`M${gx} 412 q${2 + sw} -18 ${4 + sw * 1.4} -30`} stroke={mixColor('#3F5A2E', '#7A7A2E', warm)} strokeWidth="3" fill="none" />;
          })}
        </svg>
        {tiger > 0 && <Tiger x={CLIFF.tiger[0]} y={CLIFF.tiger[1] + 6} s={0.95} facing={-1} gait="stand" look={tigerLook} roar={tigerRoar} tail={f / 12} opacity={tiger} />}
      </Layer>
      {/* ---------- hive + bees */}
      {hive > 0 && (
        <Layer depth={1}>
          <div style={{opacity: hive}}>
            <Hive x={CLIFF.hiveTip[0]} y={CLIFF.hiveTip[1] - 236 * 0.62} s={0.62} glow={hiveGlow} />
            <Bees x={CLIFF.hiveTip[0]} y={CLIFF.hiveTip[1] - 90} n={9} r={130} s={0.9} />
            {extraDrops > 0 &&
              [0, 1, 2].map((i) => {
                const cyc = ((f + i * 31) % 93) / 93;
                return <HoneyDrop key={i} x={CLIFF.hiveTip[0] - 30 + i * 30} y={CLIFF.hiveTip[1] - 30 + i * 12 + (i === 1 ? 26 : 0)} r={9} form={Math.min(1, cyc * 1.6) * extraDrops} glow={0.8} />;
              })}
          </div>
        </Layer>
      )}
      {/* ---------- mice at the root */}
      {mice > 0 && (
        <Layer depth={1}>
          <Mouse x={rx - 62} y={ry + 36} s={0.62} c="white" chew={chewW} opacity={mice} />
          <Mouse x={rx + 62} y={ry + 36} s={0.62} c="black" chew={chewB} facing={-1} opacity={mice} />
        </Layer>
      )}
      {/* ---------- vine + man (swinging about the root) */}
      <Layer depth={1}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 4800, transformOrigin: `${rx}px ${ry}px`, transform: `rotate(${swing}deg)`}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1080} height={2000}>
            {/* intact vine below the chew zone */}
            <path d={vinePath(rx, chewY + 16, hx, hy + 70, Math.sin(f / 15) * 6)} stroke="#2F4A22" strokeWidth="13" fill="none" strokeLinecap="round" />
            <path d={vinePath(rx, chewY + 16, hx, hy + 70, Math.sin(f / 15) * 6)} stroke="#5E7F3A" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="14 9" />
            {/* the dangling end */}
            <path d={`M${hx} ${hy + 60} q${-8 + Math.sin(f / 9) * 6} 60 ${4 + Math.sin(f / 7) * 8} 120`} stroke="#2F4A22" strokeWidth="9" fill="none" strokeLinecap="round" />
            {/* leaves */}
            {[0.18, 0.34, 0.52, 0.7].map((t, i) => {
              const ly = chewY + 16 + (hy - chewY) * t;
              const lx = rx + (hx - rx) * t + Math.sin(t * 3.14) * -10;
              return <path key={i} d={`M${lx} ${ly} q${i % 2 ? 22 : -22} -10 ${i % 2 ? 30 : -30} 6 q${i % 2 ? -14 : 14} 6 ${i % 2 ? -30 : 30} -6 Z`} fill="#4F7A36" transform={`rotate(${Math.sin(f / 12 + i) * 10} ${lx} ${ly})`} />;
            })}
            {/* root above the chew zone */}
            <path d={`M${rx} ${ry - 6} L${rx} ${chewY - 6}`} stroke="#3A5228" strokeWidth="14" strokeLinecap="round" />
            {/* chewed zone: remaining fibres */}
            {Array.from({length: strands}).map((_, i) => {
              const off = (i - (strands - 1) / 2) * 1.6;
              return <path key={i} d={`M${rx + off * 1.6} ${chewY - 6} Q${rx + off * 0.8 + Math.sin(f / 4 + i) * 0.6} ${chewY + 5} ${rx + off * 1.6} ${chewY + 16}`} stroke={i % 2 ? '#6E8F44' : '#9BB060'} strokeWidth="1.6" fill="none" />;
            })}
            {strength < 0.98 && (
              <>
                <path d={`M${rx - 8} ${chewY - 6} q-4 3 -2 6 M${rx + 8} ${chewY - 6} q4 3 2 6 M${rx - 7} ${chewY + 16} q-4 -3 -2 -6 M${rx + 7} ${chewY + 16} q4 -3 2 -6`} stroke="#C9C08A" strokeWidth="1.4" fill="none" />
              </>
            )}
          </svg>
          {man > 0 && <Figure look={FILM_CAST.pathik} pose={kp} x={CLIFF.hip[0]} y={CLIFF.hip[1] + manDY} h={CLIFF.manH} face={face} t={f} flutter={1.2} opacity={man} />}
          {drop && <HoneyDrop x={CLIFF.hiveTip[0]} y={drop.y} r={10} form={drop.form} stretch={drop.stretch ?? 0} />}
        </div>
      </Layer>
    </>
  );
};
