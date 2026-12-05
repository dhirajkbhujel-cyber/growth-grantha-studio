import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Fog, Layer, mixColor, Rays, Ridge, Sky, useCam} from './kit';

/**
 * Side-scrolling forest (world: very wide, ground line at GROUND). Parallax tree layers, a dirt path,
 * ferns, bushes, light rays. Only the trees in view are drawn. `edgeX`: where the ground ends at a cliff.
 */
export const GROUND = 1500;

const Tree: React.FC<{x: number; h: number; c: string; trunk: string; seed: number; sway: number}> = ({x, h, c, trunk, seed, sway}) => {
  const w = h * (0.32 + random(`tw${seed}`) * 0.14);
  const blobs = 5;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M-${w * 0.06} 0 L-${w * 0.04} ${-h * 0.62} L${w * 0.04} ${-h * 0.62} L${w * 0.07} 0 Z`} fill={trunk} />
      <path d={`M0 ${-h * 0.4} L${-w * 0.25} ${-h * 0.58}`} stroke={trunk} strokeWidth={w * 0.025} />
      <g transform={`rotate(${sway} 0 ${-h * 0.5})`}>
        {Array.from({length: blobs}).map((_, i) => {
          const bx = (random(`bx${seed}${i}`) - 0.5) * w * 0.8;
          const by = -h * (0.6 + random(`by${seed}${i}`) * 0.35);
          const br = w * (0.28 + random(`br${seed}${i}`) * 0.16);
          return <circle key={i} cx={bx} cy={by} r={br} fill={i % 2 ? c : mixColor(c, '#000000', 0.12)} />;
        })}
        <circle cx={-w * 0.1} cy={-h * 0.86} r={w * 0.22} fill={mixColor(c, '#FFFFFF', 0.08)} />
      </g>
    </g>
  );
};

const TreeRow: React.FC<{depth: number; spacing: number; hMin: number; hMax: number; c: string; trunk: string; seed: string; y?: number}> = ({depth, spacing, hMin, hMax, c, trunk, seed, y = GROUND}) => {
  const cam = useCam();
  const f = useCurrentFrame();
  const z = 1 + (cam.z - 1) * depth;
  const ox = cam.x * depth + 540 * (1 - depth);
  const half = 540 / z + hMax;
  const i0 = Math.floor((ox - half) / spacing) - 1;
  const i1 = Math.ceil((ox + half) / spacing) + 1;
  const items = [];
  for (let i = i0; i <= i1; i++) {
    const r = random(`${seed}${i}`);
    const h = hMin + r * (hMax - hMin);
    const x = i * spacing + random(`${seed}x${i}`) * spacing * 0.6;
    items.push(<Tree key={i} x={x} h={h} c={c} trunk={trunk} seed={i * 7 + seed.length} sway={Math.sin(f / 40 + i) * 1.2} />);
  }
  return (
    <svg style={{position: 'absolute', left: 0, top: y, overflow: 'visible'}} width={1} height={1}>
      {items}
    </svg>
  );
};

const Ferns: React.FC<{depth?: number; seed: string; c: string; size?: number; spacing?: number}> = ({depth = 1, seed, c, size = 60, spacing = 70}) => {
  const cam = useCam();
  const f = useCurrentFrame();
  const z = 1 + (cam.z - 1) * depth;
  const ox = cam.x * depth + 540 * (1 - depth);
  const half = 540 / z + 200;
  const i0 = Math.floor((ox - half) / spacing);
  const i1 = Math.ceil((ox + half) / spacing);
  const out = [];
  for (let i = i0; i <= i1; i++) {
    const x = i * spacing + random(`${seed}f${i}`) * spacing;
    const s = size * (0.6 + random(`${seed}s${i}`) * 0.8);
    const sw = Math.sin(f / 14 + i) * 6;
    out.push(
      <g key={i} transform={`translate(${x} 0)`}>
        {[-50, -25, 0, 25, 50].map((a, j) => (
          <path key={j} d={`M0 0 Q${Math.sin(((a + sw) * Math.PI) / 180) * s * 0.6} ${-s * 0.7} ${Math.sin(((a + sw) * Math.PI) / 180) * s} ${-s * Math.cos((a * Math.PI) / 180)}`} stroke={c} strokeWidth={s * 0.08} fill="none" strokeLinecap="round" />
        ))}
      </g>,
    );
  }
  return (
    <svg style={{position: 'absolute', left: 0, top: GROUND + 6, overflow: 'visible'}} width={1} height={1}>
      {out}
    </svg>
  );
};

export const ForestWorld: React.FC<{dark?: number; edgeX?: number; bush?: {x: number; shake: number}; warmRays?: number}> = ({dark = 0, edgeX = 1e9, bush, warmRays = 1}) => {
  const f = useCurrentFrame();
  const cam = useCam();
  const g1 = mixColor('#5B4A32', '#3A2E22', dark);
  return (
    <>
      <Layer depth={0.05}>
        <Sky mood="day" to="storm" t={dark * 0.7} h={2600} y={-300} />
      </Layer>
      <Layer depth={0.12}>
        <Ridge y={820} h={420} c={mixColor('#7FA2A0', '#3A4A48', dark)} haze={mixColor('#A9C4B8', '#4A5A56', dark)} seed={11} jag={0.5} x={-2000} w={5000} />
      </Layer>
      <Layer depth={0.3} blur={3}>
        <TreeRow depth={0.3} spacing={150} hMin={500} hMax={760} c={mixColor('#4E7A62', '#26382E', dark)} trunk={mixColor('#4A5A4A', '#222A24', dark)} seed="far" y={GROUND - 120} />
        <Fog y={GROUND - 260} h={500} o={0.5} c={dark > 0.5 ? '120,140,135' : '210,230,215'} />
      </Layer>
      <Layer depth={0.6} blur={1}>
        <TreeRow depth={0.6} spacing={260} hMin={800} hMax={1150} c={mixColor('#2F5A3A', '#18301F', dark)} trunk={mixColor('#3E3226', '#1E1812', dark)} seed="mid" y={GROUND - 30} />
      </Layer>
      <Layer depth={1}>
        {/* ground */}
        <div style={{position: 'absolute', left: cam.x - 3000, top: GROUND, width: Math.max(0, Math.min(cam.x + 3000, edgeX) - (cam.x - 3000)), height: 1400, background: `linear-gradient(180deg, ${mixColor('#3F5A2A', '#24321A', dark)} 0px, ${g1} 60px, ${mixColor('#2E241A', '#18120C', dark)} 600px)`}} />
        {/* path */}
        <div style={{position: 'absolute', left: cam.x - 3000, top: GROUND + 40, width: Math.max(0, Math.min(cam.x + 3000, edgeX) - (cam.x - 3000)), height: 120, background: mixColor('#8A6E4A', '#4A3A28', dark), opacity: 0.8, borderRadius: 30}} />
        <TreeRow depth={1} spacing={520} hMin={1200} hMax={1500} c={mixColor('#24482C', '#122216', dark)} trunk={mixColor('#3A2A1C', '#1A120C', dark)} seed="near" y={GROUND + 4} />
        <Ferns seed="g" c={mixColor('#4F7A36', '#2A4020', dark)} />
        {bush && (
          <svg style={{position: 'absolute', left: bush.x - 220, top: GROUND - 260, overflow: 'visible'}} width={440} height={300}>
            {[0, 1, 2, 3, 4].map((i) => {
              const sh = Math.sin(f * 1.7 + i) * bush.shake * 10;
              return <circle key={i} cx={80 + i * 70 + sh} cy={200 - (i % 2) * 40 - Math.abs(sh) * 0.3} r={90 - (i % 2) * 15} fill={i % 2 ? mixColor('#2F5A2E', '#1A3018', dark) : mixColor('#3A6A34', '#20381C', dark)} />;
            })}
          </svg>
        )}
        {/* the cliff edge: ground ends, rock face goes down */}
        {edgeX < 1e8 && (
          <svg style={{position: 'absolute', left: edgeX - 60, top: GROUND - 10, overflow: 'visible'}} width={200} height={1400}>
            <path d="M0 10 L60 10 L80 30 L70 120 L90 260 L70 420 L96 620 L80 900 L100 1400 L0 1400 Z" fill={mixColor('#5A4A3C', '#3A3028', dark)} />
            <path d="M60 10 L80 30 L70 120 L90 260 L70 420" stroke="#2A221A" strokeWidth="6" fill="none" />
          </svg>
        )}
      </Layer>
      {warmRays > 0 && (
        <Layer depth={0.2}>
          <Rays x={900} y={-200} o={0.22 * warmRays * (1 - dark)} angle={115} spread={40} n={6} />
        </Layer>
      )}
    </>
  );
};

/** Foreground trunks/leaves passing in front of the camera (depth > 1, blurred). */
export const ForestForeground: React.FC<{dark?: number; o?: number}> = ({dark = 0, o = 1}) => (
  <Layer depth={1.6} blur={10}>
    <div style={{opacity: o}}>
      <TreeRow depth={1.6} spacing={900} hMin={2200} hMax={2600} c={mixColor('#16301C', '#0A160E', dark)} trunk={mixColor('#22180F', '#0E0A06', dark)} seed="fg" y={GROUND + 300} />
    </div>
  </Layer>
);
