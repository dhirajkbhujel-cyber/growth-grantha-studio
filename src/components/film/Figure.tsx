import React from 'react';
import {shadeHex} from '../people/Person';

/**
 * Side-view character rig for cinematic story films (original art).
 * One rig for every person: walk / run / fall / hang / sit / pray / hug / give / cane ...
 * Joint angles in degrees, measured from straight down, positive = forward (facing direction).
 *   sp: spine lean (+ forward)        hd: head pitch (+ looks up)
 *   a1/e1: near shoulder / elbow      a2/e2: far shoulder / elbow   (elbow + = forearm rotates forward/up)
 *   l1/k1: near hip / knee            l2/k2: far hip / knee         (knee + = shin bends backward)
 * Positioned by the hip: (x, y) = hip point on screen; h = standing height in px.
 */

export type Pose = {sp: number; hd: number; a1: number; e1: number; a2: number; e2: number; l1: number; k1: number; l2: number; k2: number};
export type FLook = {
  skin: string;
  hair: string;
  hairStyle: 'short' | 'long' | 'bun' | 'bald' | 'kid' | 'side';
  top: string;
  topStyle: 'kurta' | 'shirt' | 'sari' | 'coat' | 'tshirt' | 'dress';
  bottom: string;
  shoes: string;
  accent?: string; // waistband / shawl / tie / sari border
  topi?: boolean;
  beard?: boolean;
  mustache?: boolean;
  glasses?: boolean;
  belly?: number;
  kid?: boolean;
};
export type Face = {eye?: number; wide?: number; brow?: number; mouth?: number; smile?: number; tear?: boolean; sweat?: number};

export const P = {
  stand: {sp: 2, hd: 0, a1: 6, e1: 10, a2: -4, e2: 10, l1: 3, k1: 2, l2: -3, k2: 2},
  hang: {sp: -2, hd: 6, a1: 172, e1: 4, a2: 178, e2: 2, l1: 8, k1: 14, l2: -6, k2: 22},
  sit: {sp: 4, hd: 0, a1: 22, e1: 60, a2: 18, e2: 64, l1: 88, k1: 86, l2: 84, k2: 90},
  sitFloor: {sp: 6, hd: -2, a1: 28, e1: 70, a2: 24, e2: 74, l1: 88, k1: 160, l2: 80, k2: 165},
  pray: {sp: 4, hd: -4, a1: 34, e1: 112, a2: 30, e2: 116, l1: 3, k1: 2, l2: -3, k2: 2},
  praySit: {sp: 2, hd: -6, a1: 32, e1: 114, a2: 28, e2: 118, l1: 88, k1: 160, l2: 80, k2: 165},
  hug: {sp: 10, hd: -4, a1: 78, e1: 50, a2: 70, e2: 56, l1: 4, k1: 4, l2: -6, k2: 6},
  give: {sp: 10, hd: -8, a1: 70, e1: 14, a2: 62, e2: 20, l1: 6, k1: 4, l2: -6, k2: 6},
  reach: {sp: 6, hd: 4, a1: 96, e1: 4, a2: 10, e2: 20, l1: 4, k1: 2, l2: -4, k2: 2},
  type: {sp: 10, hd: -6, a1: 36, e1: 78, a2: 32, e2: 82, l1: 88, k1: 86, l2: 84, k2: 90},
  cheer: {sp: -2, hd: 10, a1: 160, e1: 20, a2: 150, e2: 26, l1: 3, k1: 2, l2: -3, k2: 2},
  fall: {sp: -14, hd: 18, a1: 150, e1: 30, a2: 120, e2: 40, l1: 30, k1: 40, l2: -10, k2: 60},
  cane: {sp: 18, hd: 4, a1: 30, e1: 20, a2: 4, e2: 30, l1: 6, k1: 8, l2: -6, k2: 10},
  slump: {sp: 16, hd: -14, a1: 20, e1: 50, a2: 16, e2: 54, l1: 88, k1: 86, l2: 84, k2: 90},
  holdHands: {sp: 4, hd: -2, a1: 50, e1: 30, a2: 20, e2: 60, l1: 88, k1: 86, l2: 84, k2: 90},
  wipe: {sp: 8, hd: -4, a1: 110, e1: 40, a2: 24, e2: 40, l1: 4, k1: 4, l2: -6, k2: 6},
  turnBack: {sp: -6, hd: 4, a1: -20, e1: 30, a2: 30, e2: 40, l1: 10, k1: 10, l2: -10, k2: 12},
} satisfies Record<string, Pose>;

const keys: (keyof Pose)[] = ['sp', 'hd', 'a1', 'e1', 'a2', 'e2', 'l1', 'k1', 'l2', 'k2'];
export const blend = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Pose;
  keys.forEach((kk) => (o[kk] = a[kk] + (b[kk] - a[kk]) * t));
  return o;
};
export const addPose = (a: Pose, d: Partial<Pose>): Pose => {
  const o = {...a};
  (Object.keys(d) as (keyof Pose)[]).forEach((kk) => (o[kk] = a[kk] + (d[kk] ?? 0)));
  return o;
};
/** walk cycle at phase ph (radians) */
export const walkPose = (ph: number, amt = 1): Pose => {
  const s = Math.sin(ph);
  const c = Math.cos(ph);
  return {
    sp: 3,
    hd: 0,
    a1: -20 * s * amt,
    e1: 18 + 8 * Math.max(0, -s) * amt,
    a2: 20 * s * amt,
    e2: 18 + 8 * Math.max(0, s) * amt,
    l1: 24 * s * amt,
    k1: Math.max(0, 30 * -c) * amt + 4,
    l2: -24 * s * amt,
    k2: Math.max(0, 30 * c) * amt + 4,
  };
};
/** run cycle */
export const runPose = (ph: number, amt = 1): Pose => {
  const s = Math.sin(ph);
  const c = Math.cos(ph);
  return {
    sp: 16 * amt,
    hd: -4,
    a1: -48 * s * amt,
    e1: 88,
    a2: 48 * s * amt,
    e2: 88,
    l1: 46 * s * amt,
    k1: (40 + 55 * Math.max(0, -c)) * amt,
    l2: -46 * s * amt,
    k2: (40 + 55 * Math.max(0, c)) * amt,
  };
};

const rad = (d: number) => (d * Math.PI) / 180;
const down = (a: number, len: number): [number, number] => [Math.sin(rad(a)) * len, Math.cos(rad(a)) * len];

export const Figure: React.FC<{
  look: FLook;
  pose: Pose;
  x: number;
  y: number;
  h: number;
  facing?: 1 | -1;
  face?: Face;
  rot?: number;
  flutter?: number; // cloth flutter (wind / running)
  t?: number; // frame for flutter
  nearItem?: React.ReactNode; // drawn at near hand (local units, ~10 = hand size)
  farItem?: React.ReactNode;
  opacity?: number;
  shadow?: boolean;
  dim?: number;
  style?: React.CSSProperties;
}> = ({look, pose, x, y, h, facing = 1, face = {}, rot = 0, flutter = 0, t = 0, nearItem, farItem, opacity = 1, shadow = false, dim = 0, style}) => {
  const kid = !!look.kid;
  const S = h / 92; // px per unit
  const TL = kid ? 22 : 28; // torso
  const UA = kid ? 12 : 15.5;
  const FA = kid ? 11 : 14;
  const TH = kid ? 17 : 22;
  const SH = kid ? 17 : 22;
  const HS = kid ? 1.25 : 1; // head scale

  const sk = look.skin;
  const skD = shadeHex(sk, -0.22);
  const topD = shadeHex(look.top, -0.28);
  const botD = shadeHex(look.bottom, -0.3);
  const shoeD = shadeHex(look.shoes, -0.2);

  // torso frame
  const sp = pose.sp;
  const sh: [number, number] = [Math.sin(rad(sp)) * (TL - 2) + 1, -Math.cos(rad(sp)) * (TL - 2)];
  const neck: [number, number] = [Math.sin(rad(sp)) * (TL + 2) + 1.5, -Math.cos(rad(sp)) * (TL + 2)];

  const arm = (a: number, e: number) => {
    const el = down(a, UA);
    const ex = sh[0] + el[0];
    const ey = sh[1] + el[1];
    const hd = down(a + e, FA);
    return {ex, ey, hx: ex + hd[0], hy: ey + hd[1], ang: a + e};
  };
  const leg = (l: number, kn: number, side: number) => {
    const hip: [number, number] = [side * 1.2, 0];
    const kp = down(l, TH);
    const kx = hip[0] + kp[0];
    const ky = hip[1] + kp[1];
    const sa = l - kn;
    const fp = down(sa, SH);
    return {hx: hip[0], hy: hip[1], kx, ky, fx: kx + fp[0], fy: ky + fp[1], sa};
  };
  const A1 = arm(pose.a1, pose.e1);
  const A2 = arm(pose.a2, pose.e2);
  const L1 = leg(pose.l1, pose.k1, 1);
  const L2 = leg(pose.l2, pose.k2, -1);

  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const shoe = (L: ReturnType<typeof leg>, c: string) => {
    const fa = L.sa * 0.35; // foot follows the shin a little
    return (
      <g transform={`translate(${L.fx} ${L.fy}) rotate(${-fa})`}>
        <path d="M-2.2 -1.4 Q-2.6 1.6 -0.6 1.8 L6.2 1.8 Q7 0.2 5 -0.8 L1.8 -1.8 Z" fill={c} />
      </g>
    );
  };
  const longSkirt = look.topStyle === 'sari' || look.topStyle === 'dress';
  const sleeve = look.topStyle === 'tshirt' ? 0.45 : 1;
  const armDraw = (A: ReturnType<typeof arm>, c: string, cS: string, item?: React.ReactNode) => {
    const mx = sh[0] + (A.ex - sh[0]);
    const my = sh[1] + (A.ey - sh[1]);
    const fx = A.ex + (A.hx - A.ex) * (sleeve < 1 ? 0 : 0.88);
    const fy = A.ey + (A.hy - A.ey) * (sleeve < 1 ? 0 : 0.88);
    return (
      <g>
        {sleeve < 1 ? (
          <>
            {line(sh[0], sh[1], sh[0] + (A.ex - sh[0]) * 0.5, sh[1] + (A.ey - sh[1]) * 0.5, c, 5.6)}
            {line(sh[0] + (A.ex - sh[0]) * 0.5, sh[1] + (A.ey - sh[1]) * 0.5, A.ex, A.ey, cS, 4.2)}
            {line(A.ex, A.ey, A.hx, A.hy, cS, 3.8)}
          </>
        ) : (
          <>
            {line(sh[0], sh[1], mx, my, c, 5.4)}
            {line(A.ex, A.ey, fx, fy, c, 4.6)}
            {line(fx, fy, A.hx, A.hy, cS, 3.6)}
          </>
        )}
        <ellipse cx={A.hx} cy={A.hy} rx="2.1" ry="2.5" fill={cS} transform={`rotate(${-A.ang} ${A.hx} ${A.hy})`} />
        {item && <g transform={`translate(${A.hx} ${A.hy})`}>{item}</g>}
      </g>
    );
  };
  const legDraw = (L: ReturnType<typeof leg>, c: string, shoeC: string) => (
    <g>
      {line(L.hx, L.hy, L.kx, L.ky, c, 7)}
      {line(L.kx, L.ky, L.fx, L.fy, c, 5.6)}
      {shoe(L, shoeC)}
    </g>
  );

  // kurta / skirt panel following the legs
  const fl = flutter ? Math.sin(t / 3.2) * flutter : 0;
  const knees = [L1, L2];
  const skirtBottomY = longSkirt ? Math.max(L1.fy, L2.fy) - 1 : (L1.ky + L2.ky) / 2 + (look.topStyle === 'kurta' ? 2 : -14);
  const minX = Math.min(...knees.map((q) => (longSkirt ? q.fx : q.kx))) - (longSkirt ? 3 : 4);
  const maxX = Math.max(...knees.map((q) => (longSkirt ? q.fx + 4 : q.kx))) + (longSkirt ? 2 : 4);
  const skirt =
    look.topStyle === 'kurta' || longSkirt || look.topStyle === 'coat' ? (
      <path
        d={`M${-6 + sh[0] * 0.15} -3 L${7 + sh[0] * 0.15} -3 L${maxX + fl * 0.5} ${skirtBottomY + fl * 0.3} Q${(minX + maxX) / 2} ${skirtBottomY + 2} ${minX - fl * 2.5} ${skirtBottomY - fl} Z`}
        fill={look.topStyle === 'coat' ? shadeHex(look.top, -0.05) : look.top}
      />
    ) : null;

  // ---- head (local: origin at neck top, facing +x)
  const f = {eye: 1, wide: 0, brow: 0, mouth: 0, smile: 0, sweat: 0, ...face};
  const hairC = look.hair;
  const eo = Math.max(0, Math.min(1, f.eye));
  const head = (
    <g transform={`translate(${neck[0]} ${neck[1]}) rotate(${sp * 0.35 - pose.hd}) scale(${HS})`}>
      {/* long hair behind */}
      {look.hairStyle === 'long' && <path d="M-5 -14 C-10 -10 -10 2 -7 8 Q-3 9 -1 6 C-2 0 -2 -6 0 -10 Z" fill={hairC} />}
      <rect x="-2.2" y="-2" width="4.6" height="5" rx="1.6" fill={skD} />
      <path
        d="M-5 -2 C-7 -6 -7.2 -12 -3 -14.6 C1 -16.6 5.6 -15 6.5 -11 L6.6 -9.2 L8.2 -6.5 L6.6 -5.9 L6.9 -4.6 L6.4 -3.8 L6.7 -2.8 L5.6 -1.0 C4 0.3 1 0.5 -1 -0.5 Z"
        fill={sk}
      />
      <ellipse cx="-0.9" cy="-7" rx="1.3" ry="2" fill={skD} />
      {/* hair */}
      {look.hairStyle !== 'bald' && (
        <path
          d={
            look.hairStyle === 'side'
              ? 'M-6.2 -5.5 C-7.6 -12 -3 -16.8 2.2 -16.3 C6 -16 7.4 -13.6 6.8 -11.2 C4.5 -13 1 -13.2 -1 -11 C-2.2 -9 -4.2 -6.6 -6.2 -5.5 Z'
              : 'M-6 -6 C-7.5 -12 -3 -16.5 2 -16 C5.5 -15.7 7 -13.5 6.6 -11.4 C4 -12.6 1 -12 -1 -10 C-2 -8 -4 -6.5 -6 -6 Z'
          }
          fill={hairC}
        />
      )}
      {look.hairStyle === 'bald' && <path d="M-6.2 -5 C-7 -8 -6.6 -10 -5.6 -11.4 C-4.6 -9 -4 -7 -3.6 -5.4 Z" fill={hairC} />}
      {look.hairStyle === 'bun' && <circle cx="-6" cy="-12.5" r="3.1" fill={hairC} />}
      {look.hairStyle === 'long' && <path d="M-6 -6 C-7.5 -12 -3 -16.5 2 -16 C5.5 -15.7 7 -13.5 6.6 -11.4 C4 -13 0 -12.6 -2 -10.6 Z" fill={hairC} />}
      {look.topi && (
        <g>
          <path d="M-5.8 -13.2 L6 -14.6 L5.2 -19.2 L-4.6 -18.2 Z" fill={look.accent ?? '#7A2E2A'} />
          <path d="M-5.2 -15.2 L5.6 -16.6 M-4.9 -16.8 L5.4 -18" stroke="rgba(255,230,180,0.55)" strokeWidth="0.7" />
        </g>
      )}
      {look.beard && <path d="M-0.6 -1.6 C1 0.6 4.8 0.4 6 -1.4 L6.6 -3 L5.6 -3.2 C4 -2.4 2 -3 0.6 -4.6 Z" fill={hairC} opacity="0.92" />}
      {look.mustache && <path d="M5.2 -4.7 Q6.6 -5 7 -4.1 Q6 -4.2 5.2 -4.1 Z" fill={hairC} />}
      {/* eye */}
      {eo > 0.15 ? (
        <g>
          <ellipse cx="4.3" cy="-8.3" rx={1.25 + f.wide * 0.25} ry={(0.85 + f.wide * 0.45) * eo} fill="#FFFFFF" />
          <circle cx={4.75 + Math.min(0, pose.hd) * 0} cy={-8.3 - Math.max(-0.4, Math.min(0.4, pose.hd / 40))} r={0.62 * Math.min(1, eo + 0.2)} fill="#1A120C" />
        </g>
      ) : (
        <path d={f.smile > 0.3 ? 'M3.1 -8.4 Q4.3 -7.4 5.5 -8.4' : 'M3.1 -8.1 Q4.3 -8.5 5.5 -8.1'} stroke="#1A120C" strokeWidth="0.55" fill="none" strokeLinecap="round" />
      )}
      {/* brow: + raised inner (fear), - lowered (calm/stern) */}
      <path d={`M3 ${-9.9 - f.brow * 0.9} Q4.4 ${-10.6 - f.brow * 0.4} 5.9 ${-9.9 - f.brow * 0.1}`} stroke={hairC === '#E6E6E6' ? '#9A9A9A' : hairC} strokeWidth="0.75" fill="none" strokeLinecap="round" />
      {/* mouth */}
      {f.mouth > 0.12 ? (
        <ellipse cx="6.1" cy="-3.3" rx={0.7 + f.mouth * 0.25} ry={0.4 + f.mouth * 0.9} fill="#4A1A16" />
      ) : (
        <path d={`M6.6 -3.4 Q5.6 ${-3.3 + f.smile * -0.7} 4.7 ${-3.6 - f.smile * 0.9}`} stroke="#6B2A22" strokeWidth="0.55" fill="none" strokeLinecap="round" />
      )}
      {look.glasses && (
        <g stroke="#1A1A1A" strokeWidth="0.4" fill="rgba(200,220,255,0.18)">
          <circle cx="4.6" cy="-8.3" r="1.7" />
          <path d="M3 -8.6 L-0.6 -8" fill="none" />
        </g>
      )}
      {f.sweat > 0 && <path d="M2 -12.6 q0.8 1.6 0 2.2 q-0.8 -0.6 0 -2.2 Z" fill="#BFE3F2" opacity={f.sweat} />}
      {f.tear && <path d="M4.8 -7 q0.6 1.6 0 2.4 q-0.7 -0.8 0 -2.4 Z" fill="#BFE3F2" />}
    </g>
  );

  const torso = (
    <g transform={`rotate(${sp} 0 0)`}>
      <path
        d={`M-6 1 L7 1 C${9 + (look.belly ?? 0) * 3} ${-8} ${10 + (look.belly ?? 0) * 2} -${TL * 0.7} 8 -${TL - 1} Q2 -${TL + 3} -5 -${TL} C-7 -${TL * 0.7} -8 -${TL * 0.36} -6 1 Z`}
        fill={look.top}
      />
      {look.topStyle === 'kurta' && <path d={`M5 -${TL - 1} L4 -${TL - 8}`} stroke={topD} strokeWidth="0.8" />}
      {look.topStyle === 'shirt' && <path d={`M6.4 -${TL - 2} L5.8 -2`} stroke={topD} strokeWidth="0.7" strokeDasharray="0.5 3" />}
      {look.topStyle === 'coat' && <path d={`M7.6 -${TL - 2} L4 -${TL - 10} L6.6 -2`} stroke={look.accent ?? topD} strokeWidth="1.4" fill="none" />}
      {look.topStyle === 'sari' && <path d={`M-5 -${TL - 1} L8 -4`} stroke={look.accent ?? '#E2B33C'} strokeWidth="2.6" />}
      {look.accent && (look.topStyle === 'kurta' || look.topStyle === 'shirt') && <rect x="-6.6" y="-3.4" width="14.4" height="2.8" rx="1" fill={look.accent} />}
    </g>
  );

  const W = h * 0.9;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - W,
        top: y - W,
        width: W * 2,
        height: W * 2,
        opacity,
        transform: `rotate(${rot}deg) scaleX(${facing})`,
        transformOrigin: '50% 50%',
        filter: dim > 0 ? `saturate(${1 - dim * 0.5}) brightness(${1 - dim * 0.25})` : undefined,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg viewBox={`${-W / S} ${-W / S} ${(2 * W) / S} ${(2 * W) / S}`} width="100%" height="100%" style={{overflow: 'visible'}}>
        {shadow && <ellipse cx="2" cy={Math.max(L1.fy, L2.fy) + 2} rx="16" ry="2.4" fill="rgba(0,0,0,0.35)" />}
        {armDraw(A2, topD, skD, farItem)}
        {legDraw(L2, botD, shoeD)}
        {legDraw(L1, look.bottom, look.shoes)}
        {skirt}
        {torso}
        {head}
        {armDraw(A1, look.top, sk, nearItem)}
      </svg>
    </div>
  );
};

/** Consistent cast for "एक थोपा मह" */
export const FILM_CAST = {
  // the traveler / everyman of the parable (and the main character later)
  pathik: {skin: '#C68B5E', hair: '#1E140E', hairStyle: 'short', top: '#E9DEC8', topStyle: 'kurta', bottom: '#5B4632', shoes: '#3A2A1C', accent: '#8B3A2E', topi: true, mustache: true} as FLook,
  pathikOld: {skin: '#BE8A62', hair: '#E6E6E6', hairStyle: 'bald', top: '#E9DEC8', topStyle: 'kurta', bottom: '#5B4632', shoes: '#3A2A1C', accent: '#8B3A2E', topi: false, mustache: true, glasses: true} as FLook,
  pro: {skin: '#C68B5E', hair: '#1E140E', hairStyle: 'side', top: '#E8EEF4', topStyle: 'shirt', bottom: '#2A3240', shoes: '#1C1C1C', mustache: true} as FLook,
  wife: {skin: '#C99068', hair: '#1A110B', hairStyle: 'bun', top: '#9E2F3A', topStyle: 'sari', bottom: '#9E2F3A', shoes: '#5A2A20', accent: '#E2B33C'} as FLook,
  mother: {skin: '#B9845E', hair: '#BDBDBD', hairStyle: 'bun', top: '#6E4B7A', topStyle: 'sari', bottom: '#6E4B7A', shoes: '#3A2A1C', accent: '#D9A441', glasses: true} as FLook,
  father: {skin: '#B9845E', hair: '#E0E0E0', hairStyle: 'bald', top: '#D9CDB4', topStyle: 'kurta', bottom: '#4A4036', shoes: '#2A2018', accent: '#556B4A', topi: true, mustache: true} as FLook,
  child: {skin: '#CC946A', hair: '#1A110B', hairStyle: 'kid', top: '#E5A23A', topStyle: 'tshirt', bottom: '#2F4F6F', shoes: '#B23A3A', kid: true} as FLook,
  poorChild: {skin: '#B07A52', hair: '#22160E', hairStyle: 'kid', top: '#8C8070', topStyle: 'tshirt', bottom: '#5A4E40', shoes: '#4A3A2A', kid: true} as FLook,
  friend: {skin: '#D19C74', hair: '#2A1C12', hairStyle: 'long', top: '#3E6E7A', topStyle: 'dress', bottom: '#3E6E7A', shoes: '#2A2A2A'} as FLook,
  elder: {skin: '#B07E58', hair: '#E6E6E6', hairStyle: 'bald', top: '#7A6A58', topStyle: 'kurta', bottom: '#4A4036', shoes: '#2A2018', beard: true} as FLook,
  biz: {skin: '#C68B5E', hair: '#1E140E', hairStyle: 'side', top: '#2B3445', topStyle: 'coat', bottom: '#222A36', shoes: '#111111', accent: '#8B1E2E', belly: 0.6, mustache: true} as FLook,
};
