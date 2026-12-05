import React from 'react';
import {random, useCurrentFrame} from 'remotion';

/** Original SVG animals for the parable: tiger (side + face), python, mice, bees, hive, honey. */

const rad = (d: number) => (d * Math.PI) / 180;

// ======================================================================= Tiger (side view, facing right)
export const Tiger: React.FC<{
  x: number;
  y: number; // ground line
  s?: number; // 1 = ~420 px long
  facing?: 1 | -1;
  gait?: 'stand' | 'walk' | 'run' | 'crouch';
  ph?: number; // gait phase (radians)
  look?: number; // head pitch (+ = looks down)
  roar?: number; // 0..1 mouth open
  tail?: number; // tail sway phase
  opacity?: number;
  silhouette?: string; // draw as a flat silhouette colour
}> = ({x, y, s = 1, facing = 1, gait = 'stand', ph = 0, look = 0, roar = 0, tail = 0, opacity = 1, silhouette}) => {
  const run = gait === 'run';
  const walk = gait === 'walk';
  const crouch = gait === 'crouch';
  const bob = run ? Math.sin(ph * 2) * 4 : walk ? Math.sin(ph * 2) * 1.5 : 0;
  const flex = run ? Math.sin(ph) * 6 : 0; // spine stretch
  const amp = run ? 42 : walk ? 18 : 0;
  const legA = (o: number) => Math.sin(ph + o) * amp;
  const bodyY = -52 + bob + (crouch ? 10 : 0);
  const O = silhouette ?? '#D8792A';
  const OD = silhouette ?? '#A9531A';
  const WH = silhouette ?? '#F4EBDD';
  const BK = silhouette ?? '#1B1410';
  const leg = (hx: number, hy: number, a: number, len: number, back: boolean, front: boolean) => {
    const k = front ? Math.max(0, -a) * 0.8 + (crouch ? 30 : 6) : Math.max(0, a) * 0.9 + (crouch ? 40 : 14);
    const kx = hx + Math.sin(rad(a)) * len * 0.52;
    const ky = hy + Math.cos(rad(a)) * len * 0.52;
    const a2 = front ? a + k : a - k;
    const fx = kx + Math.sin(rad(a2)) * len * 0.5;
    const fy = ky + Math.cos(rad(a2)) * len * 0.5;
    const c = back ? OD : O;
    return (
      <g>
        <line x1={hx} y1={hy} x2={kx} y2={ky} stroke={c} strokeWidth={front ? 15 : 18} strokeLinecap="round" />
        <line x1={kx} y1={ky} x2={fx} y2={fy} stroke={c} strokeWidth={11} strokeLinecap="round" />
        <ellipse cx={fx + 3} cy={fy + 1} rx="9" ry="5" fill={back ? OD : WH} />
      </g>
    );
  };
  const ty = Math.sin(tail) * 10;
  const headRot = look * 0.6 - (run ? 6 : 0);
  return (
    <div style={{position: 'absolute', left: x - 260 * s, top: y - 220 * s, width: 520 * s, height: 260 * s, transform: `scaleX(${facing})`, opacity}}>
      <svg viewBox="-130 -110 260 130" width="100%" height="100%" style={{overflow: 'visible'}}>
        {!silhouette && <ellipse cx="0" cy="2" rx="80" ry="6" fill="rgba(0,0,0,0.3)" />}
        {/* tail */}
        <path d={`M-58 ${bodyY - 4} C-90 ${bodyY - 10 + ty} -100 ${bodyY - 40 - ty} -112 ${bodyY - 34 - ty * 1.5}`} stroke={O} strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d={`M-104 ${bodyY - 37 - ty * 1.3} L-112 ${bodyY - 34 - ty * 1.5}`} stroke={BK} strokeWidth="8.5" strokeLinecap="round" />
        {/* far legs */}
        {leg(32 + flex, bodyY + 10, legA(Math.PI * 0.85), 52, true, true)}
        {leg(-46 - flex, bodyY + 8, legA(Math.PI * 0.15) * -1, 56, true, false)}
        {/* body */}
        <path
          d={`M${-62 - flex} ${bodyY - 6} C${-60 - flex} ${bodyY - 26} ${-20} ${bodyY - 30} ${20 + flex} ${bodyY - 26} C${44 + flex} ${bodyY - 24} ${54 + flex} ${bodyY - 10} ${50 + flex} ${bodyY + 8} C${44 + flex} ${bodyY + 22} ${10} ${bodyY + 22} ${-20} ${bodyY + 20} C${-50 - flex} ${bodyY + 20} ${-66 - flex} ${bodyY + 12} ${-62 - flex} ${bodyY - 6} Z`}
          fill={O}
        />
        <path d={`M${-40} ${bodyY + 18} C${-10} ${bodyY + 24} ${30} ${bodyY + 22} ${46 + flex} ${bodyY + 8} C${40} ${bodyY + 18} ${0} ${bodyY + 26} ${-40} ${bodyY + 18} Z`} fill={WH} opacity="0.95" />
        {!silhouette &&
          [-52, -38, -24, -10, 4, 18, 32].map((sx, i) => (
            <path key={i} d={`M${sx - flex * (sx < 0 ? 1 : -1) * 0.3} ${bodyY - 26 + Math.abs(sx) * 0.04} q${4 + (i % 2) * 2} 12 ${-2} ${22 + (i % 3) * 4}`} stroke={BK} strokeWidth={4.2 - (i % 2)} fill="none" strokeLinecap="round" />
          ))}
        {/* near legs */}
        {leg(40 + flex, bodyY + 10, legA(0), 52, false, true)}
        {leg(-40 - flex, bodyY + 8, legA(Math.PI) * -1, 56, false, false)}
        {/* head */}
        <g transform={`translate(${52 + flex} ${bodyY - 14}) rotate(${headRot})`}>
          <path d="M-8 -6 C-6 -24 16 -30 30 -22 C40 -16 46 -6 46 2 L40 6 C30 14 6 16 -4 10 Z" fill={O} />
          <path d="M-2 -22 L4 -34 L12 -24 Z" fill={O} />
          <path d="M1 -24 L4 -30 L8 -24 Z" fill={BK} />
          {/* stripes on head */}
          {!silhouette && (
            <>
              <path d="M10 -26 q4 6 2 12" stroke={BK} strokeWidth="2.6" fill="none" />
              <path d="M18 -26 q2 5 0 9" stroke={BK} strokeWidth="2.2" fill="none" />
              <path d="M-4 -8 q8 2 12 8" stroke={BK} strokeWidth="2.6" fill="none" />
            </>
          )}
          {/* muzzle */}
          <path d="M28 -10 C38 -12 46 -6 47 0 L40 4 C34 4 28 0 28 -10 Z" fill={WH} />
          <path d="M44 -6 L48 -4 L46 -1 Z" fill={silhouette ?? '#3A1E18'} />
          {/* eye */}
          {!silhouette && (
            <>
              <path d="M22 -16 q5 -3 9 0 q-4 3 -9 0 Z" fill="#F6C44A" />
              <circle cx="27" cy="-16" r="1.4" fill="#120A06" />
            </>
          )}
          {/* jaw */}
          <g transform={`rotate(${roar * 26} 20 4)`}>
            <path d="M14 4 C24 10 36 10 42 4 L40 8 C30 16 18 14 12 8 Z" fill={WH} />
            {roar > 0.2 && !silhouette && <path d="M36 4 L38 9 L34 6 Z" fill="#FFFFFF" />}
          </g>
          {roar > 0.2 && !silhouette && (
            <>
              <path d={`M18 2 C26 ${4 + roar * 6} 38 ${4 + roar * 6} 42 2 Z`} fill="#5A1414" />
              <path d="M40 -1 L42 5 L38 2 Z" fill="#FFFFFF" />
            </>
          )}
          <path d="M34 0 l10 -1 M34 2 l9 2" stroke={silhouette ?? '#FFFFFF'} strokeWidth="0.6" opacity="0.7" />
        </g>
      </svg>
    </div>
  );
};

// ======================================================================= Tiger face (front, close-up)
export const TigerFace: React.FC<{x: number; y: number; s?: number; roar?: number; glow?: number; opacity?: number}> = ({x, y, s = 1, roar = 0, glow = 0, opacity = 1}) => {
  const f = useCurrentFrame();
  const bl = (f + 30) % 120 < 4 ? 0.1 : 1;
  return (
    <div style={{position: 'absolute', left: x - 300 * s, top: y - 300 * s, width: 600 * s, height: 600 * s, opacity}}>
      <svg viewBox="0 0 600 600" width="100%" height="100%" style={{overflow: 'visible'}}>
        <defs>
          <radialGradient id="tfg" cx="0.5" cy="0.45" r="0.6">
            <stop offset="0" stopColor="#E8963A" />
            <stop offset="1" stopColor="#A9531A" />
          </radialGradient>
        </defs>
        {/* ears */}
        <path d="M120 170 L150 70 L230 130 Z" fill="#B8601F" />
        <path d="M480 170 L450 70 L370 130 Z" fill="#B8601F" />
        <path d="M150 150 L160 100 L205 135 Z" fill="#2A1A12" />
        <path d="M450 150 L440 100 L395 135 Z" fill="#2A1A12" />
        {/* head + ruff */}
        <path d="M80 300 C80 160 180 100 300 100 C420 100 520 160 520 300 C520 390 470 470 400 500 L300 520 L200 500 C130 470 80 390 80 300 Z" fill="url(#tfg)" />
        <path d="M80 300 C60 360 90 440 160 480 L200 500 C150 450 120 380 130 320 Z" fill="#F4EBDD" />
        <path d="M520 300 C540 360 510 440 440 480 L400 500 C450 450 480 380 470 320 Z" fill="#F4EBDD" />
        {/* stripes */}
        <g stroke="#1B1410" strokeLinecap="round" fill="none">
          <path d="M300 110 L300 170" strokeWidth="12" />
          <path d="M260 118 Q270 150 262 180" strokeWidth="9" />
          <path d="M340 118 Q330 150 338 180" strokeWidth="9" />
          <path d="M100 260 Q150 270 180 300" strokeWidth="10" />
          <path d="M92 320 Q140 320 170 340" strokeWidth="9" />
          <path d="M500 260 Q450 270 420 300" strokeWidth="10" />
          <path d="M508 320 Q460 320 430 340" strokeWidth="9" />
          <path d="M190 190 Q210 210 206 236" strokeWidth="8" />
          <path d="M410 190 Q390 210 394 236" strokeWidth="8" />
        </g>
        {/* eye whites area */}
        <path d="M170 270 Q230 230 270 280 Q220 300 170 270 Z" fill="#F4EBDD" />
        <path d="M430 270 Q370 230 330 280 Q380 300 430 270 Z" fill="#F4EBDD" />
        {/* eyes */}
        {[220, 380].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={268} rx={30} ry={20 * bl} fill="#F2B632" />
            {glow > 0 && <ellipse cx={cx} cy={268} rx={60} ry={40} fill="#FFC94A" opacity={0.25 * glow} />}
            <ellipse cx={cx} cy={268} rx={6} ry={17 * bl} fill="#120A06" />
            <circle cx={cx + 8} cy={260} r={4 * bl} fill="#FFFFFF" />
            <path d={`M${cx - 34} 262 Q${cx} ${236} ${cx + 34} 262`} stroke="#1B1410" strokeWidth="7" fill="none" />
          </g>
        ))}
        {/* muzzle */}
        <path d="M230 360 C230 320 270 300 300 300 C330 300 370 320 370 360 C370 410 340 430 300 430 C260 430 230 410 230 360 Z" fill="#F4EBDD" />
        <path d="M262 318 L338 318 L300 352 Z" fill="#B3474A" />
        <path d="M300 352 L300 380" stroke="#3A1E18" strokeWidth="5" />
        {/* mouth */}
        {roar > 0.05 ? (
          <g>
            <path d={`M250 385 Q300 370 350 385 Q340 ${420 + roar * 90} 300 ${430 + roar * 100} Q260 ${420 + roar * 90} 250 385 Z`} fill="#4A1010" />
            <path d={`M262 388 L272 ${420 + roar * 30} L282 390 Z M338 388 L328 ${420 + roar * 30} L318 390 Z`} fill="#FFFFFF" />
            <path d={`M268 ${420 + roar * 80} L276 ${400 + roar * 70} L284 ${424 + roar * 82} Z M332 ${420 + roar * 80} L324 ${400 + roar * 70} L316 ${424 + roar * 82} Z`} fill="#FFFFFF" />
            <ellipse cx="300" cy={410 + roar * 70} rx="26" ry={10 + roar * 10} fill="#B3474A" />
          </g>
        ) : (
          <path d="M300 380 Q280 400 258 392 M300 380 Q320 400 342 392" stroke="#3A1E18" strokeWidth="5" fill="none" strokeLinecap="round" />
        )}
        {/* whiskers */}
        <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.8">
          <path d="M240 375 L120 360 M240 385 L118 392 M242 395 L130 420" />
          <path d="M360 375 L480 360 M360 385 L482 392 M358 395 L470 420" />
        </g>
      </svg>
    </div>
  );
};

// ======================================================================= Python (coiled, head raised)
export const Python: React.FC<{x: number; y: number; s?: number; open?: number; sway?: number; tongue?: boolean; rise?: number; opacity?: number; silhouette?: string}> = ({
  x,
  y,
  s = 1,
  open = 0,
  sway = 0,
  tongue = true,
  rise = 1,
  opacity = 1,
  silhouette,
}) => {
  const f = useCurrentFrame();
  const hx = Math.sin(sway) * 18;
  const hy = -150 * rise - Math.cos(sway * 0.7) * 6;
  const body = silhouette ?? '#6B5A2E';
  const dark = silhouette ?? '#2E2614';
  const belly = silhouette ?? '#C9B57A';
  const tFlick = tongue && (f % 50) < 14;
  const neck = `M40 -10 C60 -40 ${30 + hx * 0.3} ${hy * 0.5} ${hx} ${hy + 30}`;
  const coil = 'M-150 10 C-150 -40 150 -40 150 10 C150 50 -120 60 -120 10 C-120 -24 110 -24 110 10 C110 34 -80 40 -80 8 C-80 -10 40 -14 40 -10';
  return (
    <div style={{position: 'absolute', left: x - 300 * s, top: y - 300 * s, width: 600 * s, height: 400 * s, opacity}}>
      <svg viewBox="-300 -300 600 400" width="100%" height="100%" style={{overflow: 'visible'}}>
        {!silhouette && <ellipse cx="0" cy="40" rx="190" ry="34" fill="rgba(0,0,0,0.35)" />}
        <path d={coil} stroke={dark} strokeWidth="58" fill="none" strokeLinecap="round" />
        <path d={coil} stroke={body} strokeWidth="50" fill="none" strokeLinecap="round" />
        {!silhouette && <path d={coil} stroke={dark} strokeWidth="26" fill="none" strokeDasharray="18 30" strokeLinecap="round" opacity="0.8" />}
        {!silhouette && <path d={coil} stroke={belly} strokeWidth="8" fill="none" transform="translate(0 16)" opacity="0.5" />}
        <path d={neck} stroke={dark} strokeWidth="48" fill="none" strokeLinecap="round" />
        <path d={neck} stroke={body} strokeWidth="40" fill="none" strokeLinecap="round" />
        {!silhouette && <path d={neck} stroke={dark} strokeWidth="20" fill="none" strokeDasharray="14 24" strokeLinecap="round" opacity="0.8" />}
        {/* head facing up-right towards camera */}
        <g transform={`translate(${hx} ${hy}) rotate(${-20 + Math.sin(sway) * 6})`}>
          {/* lower jaw */}
          <g transform={`rotate(${open * 42} -20 10)`}>
            <path d="M-26 6 C-10 26 40 28 62 14 L58 6 C30 12 0 12 -26 6 Z" fill={belly} />
            {open > 0.2 && !silhouette && <path d="M-16 8 C10 14 36 14 56 8 L54 12 C30 18 6 18 -16 12 Z" fill="#E7A0A0" />}
          </g>
          {open > 0.2 && !silhouette && (
            <g>
              <path d={`M-20 4 C10 ${10 + open * 30} 40 ${10 + open * 34} 60 ${6 + open * 8} L60 2 C30 0 0 0 -20 4 Z`} fill="#8A2E36" />
              <path d="M44 4 L48 18 L52 4 Z M28 5 L31 15 L34 5 Z" fill="#FFFFFF" />
            </g>
          )}
          {/* upper head */}
          <g transform={`rotate(${-open * 18} -20 4)`}>
            <path d="M-34 0 C-30 -26 20 -34 56 -16 C68 -10 70 0 62 4 C30 6 0 6 -34 0 Z" fill={body} />
            {!silhouette && (
              <>
                <path d="M-20 -14 C0 -24 30 -24 50 -14" stroke={dark} strokeWidth="5" fill="none" opacity="0.7" />
                <ellipse cx="34" cy="-10" rx="7" ry="5" fill="#E2C24A" />
                <ellipse cx="34" cy="-10" rx="1.6" ry="4.6" fill="#120A06" />
                <circle cx="60" cy="-6" r="1.8" fill="#120A06" />
              </>
            )}
            {open > 0.2 && !silhouette && <path d="M42 4 L46 16 L50 4 Z M26 4 L29 14 L32 4 Z" fill="#FFFFFF" />}
          </g>
          {tFlick && !silhouette && <path d={`M62 4 L84 ${4 + Math.sin(f) * 3} M84 ${4 + Math.sin(f) * 3} l8 -5 M84 ${4 + Math.sin(f) * 3} l8 5`} stroke="#B3202A" strokeWidth="2.5" fill="none" strokeLinecap="round" />}
        </g>
      </svg>
    </div>
  );
};

// ======================================================================= Mouse (side view, chewing)
export const Mouse: React.FC<{x: number; y: number; s?: number; c: 'white' | 'black'; chew?: number; facing?: 1 | -1; opacity?: number; glow?: string}> = ({x, y, s = 1, c, chew = 0, facing = 1, opacity = 1, glow}) => {
  const f = useCurrentFrame();
  const body = c === 'white' ? '#F1EEE6' : '#2B2A2E';
  const shade = c === 'white' ? '#CFC9BC' : '#141316';
  const ear = c === 'white' ? '#F2B9B4' : '#5A3E46';
  const bob = chew ? Math.abs(Math.sin(chew)) * 4 : 0;
  const jaw = chew ? Math.max(0, Math.sin(chew * 2)) * 10 : 0;
  const tail = Math.sin(f / 9) * 8;
  return (
    <div style={{position: 'absolute', left: x - 120 * s, top: y - 100 * s, width: 240 * s, height: 120 * s, transform: `scaleX(${facing})`, opacity, filter: glow ? `drop-shadow(0 0 ${14 * s}px ${glow})` : undefined}}>
      <svg viewBox="-120 -100 240 120" width="100%" height="100%" style={{overflow: 'visible'}}>
        <path d={`M-48 -8 C-80 -4 -96 ${-20 + tail} -112 ${-10 + tail * 1.4}`} stroke={c === 'white' ? '#E8B9B0' : '#3A3036'} strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="-6" cy="-26" rx="50" ry="30" fill={body} />
        <ellipse cx="-12" cy="-12" rx="40" ry="14" fill={shade} opacity="0.5" />
        <g transform={`translate(36 ${-30 + bob}) rotate(${10 + bob * 2})`}>
          <path d="M-14 -16 C6 -24 30 -12 42 2 C30 10 6 12 -12 8 Z" fill={body} />
          <path d={`M30 4 L42 ${4 + jaw * 0.3} L28 ${8 + jaw * 0.4} Z`} fill={shade} />
          <circle cx="42" cy="1" r="3.6" fill={c === 'white' ? '#E58A92' : '#3A2026'} />
          <circle cx="16" cy="-8" r="3.4" fill={c === 'white' ? '#B3202A' : '#E8E0D0'} />
          <circle cx="17" cy="-9" r="1" fill="#FFFFFF" />
          <ellipse cx="0" cy="-22" rx="11" ry="13" fill={body} />
          <ellipse cx="0" cy="-22" rx="7" ry="9" fill={ear} />
          <g stroke={c === 'white' ? '#9A948A' : '#8A8A90'} strokeWidth="0.8">
            <path d="M38 0 L58 -6 M38 2 L60 2 M38 4 L56 10" />
          </g>
          {jaw > 3 && <path d="M40 6 L44 10 L38 10 Z" fill="#FFFFFF" />}
        </g>
        <ellipse cx="22" cy="0" rx="8" ry="4" fill={shade} />
        <ellipse cx="-30" cy="0" rx="9" ry="4" fill={shade} />
      </svg>
    </div>
  );
};

// ======================================================================= Bees + hive + honey
export const Bee: React.FC<{x: number; y: number; s?: number; dir?: number}> = ({x, y, s = 1, dir = 0}) => {
  const f = useCurrentFrame();
  const wing = Math.abs(Math.sin(f * 2.3));
  return (
    <svg style={{position: 'absolute', left: x - 20 * s, top: y - 20 * s, overflow: 'visible'}} width={40 * s} height={40 * s} viewBox="-20 -20 40 40">
      <g transform={`rotate(${dir})`}>
        <ellipse cx="-2" cy={-7} rx="7" ry={5 * wing + 1} fill="rgba(230,240,255,0.75)" />
        <ellipse cx="3" cy={-7} rx="6" ry={4 * wing + 1} fill="rgba(230,240,255,0.6)" />
        <ellipse cx="0" cy="0" rx="10" ry="6.5" fill="#F2B21E" />
        <path d="M-4 -6 L-4 6 M2 -6 L2 6" stroke="#1B1410" strokeWidth="2.8" />
        <circle cx="10" cy="-1" r="4" fill="#1B1410" />
      </g>
    </svg>
  );
};

/** Swarm of bees orbiting a point */
export const Bees: React.FC<{x: number; y: number; n?: number; r?: number; s?: number; seed?: string}> = ({x, y, n = 8, r = 120, s = 1, seed = 'b'}) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const a = random(`${seed}a${i}`) * 6.28;
        const sp = 0.025 + random(`${seed}s${i}`) * 0.03;
        const rx = r * (0.5 + random(`${seed}r${i}`) * 0.6);
        const ry = rx * (0.35 + random(`${seed}y${i}`) * 0.3);
        const t = f * sp + a;
        const bx = x + Math.cos(t) * rx + Math.sin(f / 7 + i) * 6;
        const by = y + Math.sin(t * 1.3) * ry + Math.cos(f / 5 + i) * 5;
        const dx = -Math.sin(t) * rx;
        const dir = dx > 0 ? 0 : 180;
        return <Bee key={i} x={bx} y={by} s={s * (0.8 + random(`${seed}z${i}`) * 0.4)} dir={dir} />;
      })}
    </>
  );
};

export const Hive: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: x - 110 * s, top: y - 30 * s, width: 220 * s, height: 280 * s}}>
    <svg viewBox="-110 -30 220 280" width="100%" height="100%" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id="hiveG" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#E7B45A" />
          <stop offset="0.6" stopColor="#B37A2E" />
          <stop offset="1" stopColor="#6B4518" />
        </radialGradient>
        <radialGradient id="hiveGlow">
          <stop offset="0" stopColor="#FFC94A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
        </radialGradient>
        <pattern id="hex" width="14" height="12" patternUnits="userSpaceOnUse">
          <path d="M3.5 0 L10.5 0 L14 6 L10.5 12 L3.5 12 L0 6 Z" fill="none" stroke="rgba(90,50,10,0.5)" strokeWidth="1.2" />
        </pattern>
      </defs>
      {glow > 0 && <ellipse cx="0" cy="110" rx="240" ry="240" fill="url(#hiveGlow)" opacity={glow} />}
      <path d="M-70 0 C-100 60 -80 170 -10 236 Q0 246 10 236 C80 170 100 60 70 0 Z" fill="url(#hiveG)" />
      <path d="M-70 0 C-100 60 -80 170 -10 236 Q0 246 10 236 C80 170 100 60 70 0 Z" fill="url(#hex)" opacity="0.8" />
      {[40, 80, 120, 160, 200].map((yy, i) => (
        <path key={i} d={`M${-78 + i * 9} ${yy} Q0 ${yy + 12} ${78 - i * 9} ${yy}`} stroke="rgba(80,45,10,0.55)" strokeWidth="3" fill="none" />
      ))}
      <path d="M-40 50 C-50 100 -40 150 -10 190" stroke="rgba(255,230,160,0.45)" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M-6 236 Q0 252 6 236 Z" fill="#F2A51A" />
    </svg>
  </div>
);

/** Glossy honey drop. form 0..1 grows from the tip; stretch elongates while falling. */
export const HoneyDrop: React.FC<{x: number; y: number; r?: number; form?: number; stretch?: number; glow?: number}> = ({x, y, r = 14, form = 1, stretch = 0, glow = 1}) => {
  const rr = r * form;
  if (rr <= 0.2) return null;
  const sy = 1 + stretch * 0.5;
  return (
    <svg style={{position: 'absolute', left: x - rr * 6, top: y - rr * 6, overflow: 'visible'}} width={rr * 12} height={rr * 12} viewBox={`${-rr * 6} ${-rr * 6} ${rr * 12} ${rr * 12}`}>
      <defs>
        <radialGradient id={`hd${Math.round(r)}`} cx="0.35" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFF1B8" />
          <stop offset="0.35" stopColor="#FFC93A" />
          <stop offset="0.8" stopColor="#E08A0E" />
          <stop offset="1" stopColor="#9A5206" />
        </radialGradient>
        <radialGradient id="hdGlow">
          <stop offset="0" stopColor="#FFD36E" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow > 0 && <circle r={rr * 5.5} fill="url(#hdGlow)" opacity={glow} />}
      <g transform={`scale(1 ${sy})`}>
        <path d={`M0 ${-rr * 1.9} C${rr * 0.5} ${-rr * 0.9} ${rr} ${-rr * 0.4} ${rr} ${rr * 0.2} C${rr} ${rr * 0.8} ${rr * 0.55} ${rr * 1.1} 0 ${rr * 1.1} C${-rr * 0.55} ${rr * 1.1} ${-rr} ${rr * 0.8} ${-rr} ${rr * 0.2} C${-rr} ${-rr * 0.4} ${-rr * 0.5} ${-rr * 0.9} 0 ${-rr * 1.9} Z`} fill={`url(#hd${Math.round(r)})`} />
        <ellipse cx={-rr * 0.35} cy={-rr * 0.1} rx={rr * 0.22} ry={rr * 0.42} fill="#FFFFFF" opacity="0.85" />
        <circle cx={rr * 0.4} cy={rr * 0.55} r={rr * 0.12} fill="#FFFFFF" opacity="0.5" />
      </g>
    </svg>
  );
};
