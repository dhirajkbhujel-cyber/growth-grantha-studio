import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

/**
 * Reusable illustrated character (flat 2D, front view) for Growth Grantha stories.
 *
 * - Consistent identity via `look` (skin, hair, shirt, pants, shoes) - define a
 *   character once (see characters.ts) and reuse it in every scene/video.
 * - Natural motion: idle breathing + sway, auto blink, walk/run cycles, head tilt.
 * - Pose keys blend smoothly: poses={[{at: 0, pose: 'phone'}, {at: 40, pose: 'celebrate'}]}
 * - Expression keys switch with a blink: exprs={[{at: 0, expr: 'happy'}, {at: 90, expr: 'shocked'}]}
 * - Hand items (phone, bag, ...) are SVG drawn in the hand's coordinate space.
 * Positioned by the FEET: x = horizontal centre, y = ground line (px).
 */

export type Look = {
  skin: string;
  hair: string;
  hairStyle: 'short' | 'side' | 'long' | 'kid';
  shirt: string;
  shirtStyle?: 'formal' | 'kurta' | 'tshirt';
  collar?: string;
  pants: string;
  shoes: string;
  tie?: string;
};

export type Expr = 'neutral' | 'smile' | 'happy' | 'excited' | 'shocked' | 'sad' | 'surprised' | 'confident' | 'peaceful' | 'thinking';
export type Pose =
  | 'idle'
  | 'phone'
  | 'celebrate'
  | 'shocked'
  | 'wave'
  | 'handshake'
  | 'point'
  | 'typing'
  | 'thinking'
  | 'holdBox'
  | 'thumbsUp'
  | 'armsCrossed'
  | 'present'
  | 'handsOnHips';

type ArmSet = {lU: number; lF: number; rU: number; rF: number};
// angles in degrees: upper arm from straight-down (positive = outward),
// forearm relative to upper arm (negative = towards body centre / up in front)
const POSES: Record<Pose, ArmSet> = {
  idle: {lU: 10, lF: -6, rU: 10, rF: -6},
  phone: {lU: 10, lF: -6, rU: 26, rF: -142},
  celebrate: {lU: 150, lF: 18, rU: 150, rF: 18},
  shocked: {lU: 55, lF: 75, rU: 55, rF: 75},
  wave: {lU: 10, lF: -6, rU: 140, rF: 25},
  handshake: {lU: 10, lF: -6, rU: 72, rF: -8},
  point: {lU: 10, lF: -6, rU: 92, rF: -4},
  typing: {lU: 8, lF: -78, rU: 8, rF: -78},
  thinking: {lU: 18, lF: -105, rU: 22, rF: -150},
  holdBox: {lU: 14, lF: -96, rU: 14, rF: -96},
  thumbsUp: {lU: 10, lF: -6, rU: 30, rF: -128},
  armsCrossed: {lU: 22, lF: -122, rU: 22, rF: -122},
  present: {lU: 10, lF: -6, rU: 62, rF: 28},
  handsOnHips: {lU: 38, lF: -88, rU: 38, rF: -88},
};

type Key<T> = {at: number; v: T};
const pick = <T,>(keys: Key<T>[], f: number): {cur: T; prev: T; t: number; at: number} => {
  const sorted = [...keys].sort((a, b) => a.at - b.at);
  let i = 0;
  for (let k = 0; k < sorted.length; k++) if (f >= sorted[k].at) i = k;
  const cur = sorted[i];
  const prev = sorted[Math.max(0, i - 1)];
  return {cur: cur.v, prev: prev.v, t: i === 0 ? 1 : Math.min(1, (f - cur.at) / 9), at: cur.at};
};
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export type PersonProps = {
  look: Look;
  x: number;
  y: number;
  /** total height in px */
  size: number;
  poses?: {at: number; pose: Pose}[];
  exprs?: {at: number; expr: Expr}[];
  walk?: boolean;
  run?: boolean;
  /** 'right' mirrors the character (walks/looks to the right side of the screen) */
  facing?: 'front' | 'left' | 'right';
  legs?: 'stand' | 'sit';
  rightItem?: React.ReactNode; // drawn at right hand (viewer's right), local coords ~ (0,0)
  leftItem?: React.ReactNode;
  /** 0..1 desaturate / age the character slightly (e.g. "years later") */
  dim?: number;
  seed?: number;
  style?: React.CSSProperties;
};

export const Person: React.FC<PersonProps> = ({
  look,
  x,
  y,
  size,
  poses = [{at: 0, pose: 'idle'}],
  exprs = [{at: 0, expr: 'smile'}],
  walk,
  run,
  facing = 'front',
  legs = 'stand',
  rightItem,
  leftItem,
  dim = 0,
  seed = 0,
  style,
}) => {
  const f = useCurrentFrame();
  const ph = f + seed * 17;

  // ---- arms: blend between pose keys
  const pk = pick(
    poses.map((p) => ({at: p.at, v: p.pose})),
    f,
  );
  const A = POSES[pk.cur];
  const B = POSES[pk.prev];
  const e = ease(pk.t);
  const mix = (k: keyof ArmSet) => B[k] + (A[k] - B[k]) * e;
  let lU = mix('lU');
  let lF = mix('lF');
  let rU = mix('rU');
  let rF = mix('rF');
  // living motion on top of the pose
  const sway = Math.sin(ph / 22) * 2.5;
  lU += sway;
  rU += sway * -1;
  if (pk.cur === 'celebrate') {
    lU += Math.sin(ph / 3.5) * 10;
    rU += Math.sin(ph / 3.5 + 1) * 10;
  }
  if (pk.cur === 'wave') rF += Math.sin(ph / 3) * 28;
  if (pk.cur === 'typing') {
    lF += Math.sin(ph * 1.3) * 6;
    rF += Math.sin(ph * 1.3 + 2) * 6;
  }

  // ---- legs / walk
  const cycle = run ? ph / 3 : ph / 5;
  const swing = walk || run ? Math.sin(cycle) * (run ? 34 : 22) : 0;
  const bob = walk || run ? -Math.abs(Math.cos(cycle)) * (run ? 10 : 5) : Math.sin(ph / 30) * 1.5;
  if (walk || run) {
    lU = (run ? 30 : 12) + swing * (run ? 0.6 : 0.8);
    rU = (run ? 30 : 12) - swing * (run ? 0.6 : 0.8);
    lF = run ? -95 : -12;
    rF = run ? -95 : -12;
  }

  // ---- expression
  const ek = pick(
    exprs.map((p) => ({at: p.at, v: p.expr})),
    f,
  );
  const expr = ek.cur;
  // blink every ~3.3 s, and on every expression change
  const blinkPhase = (ph + 37) % 100;
  const changeBlink = f - ek.at >= 0 && f - ek.at < 3 && ek.at > 0;
  const eyeOpen = blinkPhase < 4 || changeBlink ? 0.12 : 1;

  const headTilt = expr === 'shocked' ? -4 : expr === 'thinking' ? 6 : expr === 'sad' ? 5 : Math.sin(ph / 40) * 1.5;
  const breathe = 1 + Math.sin(ph / 18) * 0.008;

  // ---- geometry (viewBox 0 0 200 420, feet at y=410)
  const SH = {l: [64, 128], r: [136, 128]} as const;
  const UP = 60;
  const FO = 54;
  const armPts = (side: 'l' | 'r', u: number, fr: number) => {
    const sgn = side === 'l' ? -1 : 1;
    const [sx, sy] = SH[side];
    const a = (u * Math.PI) / 180;
    const ex = sx + sgn * Math.sin(a) * UP;
    const ey = sy + Math.cos(a) * UP;
    const b = ((u + fr) * Math.PI) / 180;
    const hx = ex + sgn * Math.sin(b) * FO;
    const hy = ey + Math.cos(b) * FO;
    return {sx, sy, ex, ey, hx, hy};
  };
  const L = armPts('l', lU, lF);
  const R = armPts('r', rU, rF);

  const sitting = legs === 'sit';
  const legPts = (side: 'l' | 'r', ang: number) => {
    const hx = side === 'l' ? 86 : 114;
    const hy = 258;
    if (sitting) {
      const kx = hx + (side === 'l' ? -14 : 14);
      return {hx, hy, kx, ky: hy + 34, fx: kx + (side === 'l' ? -4 : 4), fy: hy + 108};
    }
    const a = (ang * Math.PI) / 180;
    const kx = hx + Math.sin(a) * 74;
    const ky = hy + Math.cos(a) * 74;
    const knee = ang < 0 ? ang * 0.9 : 0; // bend the trailing leg
    const b = ((ang + knee) * Math.PI) / 180;
    return {hx, hy, kx, ky, fx: kx + Math.sin(b) * 74 - (ang < 0 ? Math.sin(b) * 6 : 0), fy: ky + Math.cos(b) * 74};
  };
  const LL = legPts('l', swing);
  const RL = legPts('r', -swing);

  const skinDark = shadeHex(look.skin, -0.18);
  const shirtDark = shadeHex(look.shirt, -0.2);
  const hairC = look.hair;
  const isKurta = look.shirtStyle === 'kurta';
  const isTee = look.shirtStyle === 'tshirt';

  // ---- face parts
  const eyeY = 76;
  const eyes = (() => {
    const wide = expr === 'shocked' || expr === 'surprised';
    const rx = wide ? 7 : 5.6;
    const ry = (wide ? 8.5 : 6.6) * eyeOpen;
    if (expr === 'peaceful' && eyeOpen > 0.5)
      return (
        <>
          <path d="M80 77 q6 -6 12 0" stroke="#24160C" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M108 77 q6 -6 12 0" stroke="#24160C" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    const lid = expr === 'confident' ? 0.75 : 1;
    return (
      <>
        {[86, 114].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={eyeY} rx={rx} ry={ry * lid} fill="#FFFFFF" stroke="#24160C" strokeWidth="1.6" />
            {eyeOpen > 0.5 && (
              <>
                <circle cx={cx + (expr === 'thinking' ? 2 : 0)} cy={eyeY + (expr === 'thinking' ? -2 : 0.5)} r={wide ? 3 : 3.4} fill="#24160C" />
                <circle cx={cx + 1.4} cy={eyeY - 1.4} r="1.1" fill="#FFFFFF" />
              </>
            )}
          </g>
        ))}
      </>
    );
  })();
  const brows = (() => {
    const c = hairC;
    switch (expr) {
      case 'shocked':
      case 'surprised':
      case 'excited':
        return (
          <>
            <path d="M78 62 q8 -7 15 -2" stroke={c} strokeWidth="3.6" fill="none" strokeLinecap="round" />
            <path d="M107 60 q7 -5 15 2" stroke={c} strokeWidth="3.6" fill="none" strokeLinecap="round" />
          </>
        );
      case 'sad':
        return (
          <>
            <path d="M79 66 l14 -5" stroke={c} strokeWidth="3.6" strokeLinecap="round" />
            <path d="M107 61 l14 5" stroke={c} strokeWidth="3.6" strokeLinecap="round" />
          </>
        );
      case 'confident':
        return (
          <>
            <path d="M79 66 q7 -3 14 0" stroke={c} strokeWidth="3.6" fill="none" strokeLinecap="round" />
            <path d="M107 65 q7 -4 14 -1" stroke={c} strokeWidth="3.6" fill="none" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <path d="M79 65 q7 -4 14 -1" stroke={c} strokeWidth="3.4" fill="none" strokeLinecap="round" />
            <path d="M107 64 q7 -3 14 1" stroke={c} strokeWidth="3.4" fill="none" strokeLinecap="round" />
          </>
        );
    }
  })();
  const mouth = (() => {
    const lip = '#7A2E22';
    switch (expr) {
      case 'shocked':
        return <ellipse cx="100" cy="99" rx="6.5" ry="8.5" fill={lip} />;
      case 'surprised':
        return <ellipse cx="100" cy="98" rx="4.5" ry="5.5" fill={lip} />;
      case 'happy':
      case 'excited':
        return (
          <g>
            <path d="M87 93 Q100 110 113 93 Z" fill={lip} />
            <path d="M89 94 L111 94 L109 97 L91 97 Z" fill="#FFFFFF" />
          </g>
        );
      case 'sad':
        return <path d="M90 101 Q100 93 110 101" stroke={lip} strokeWidth="3.4" fill="none" strokeLinecap="round" />;
      case 'neutral':
      case 'thinking':
        return <path d="M92 97 Q100 99 108 96" stroke={lip} strokeWidth="3.2" fill="none" strokeLinecap="round" />;
      case 'confident':
        return <path d="M90 95 Q101 103 111 93" stroke={lip} strokeWidth="3.4" fill="none" strokeLinecap="round" />;
      default:
        return <path d="M89 94 Q100 104 111 94" stroke={lip} strokeWidth="3.4" fill="none" strokeLinecap="round" />;
    }
  })();

  const hair = (() => {
    switch (look.hairStyle) {
      case 'side':
        return (
          <path
            d="M64 76 C60 44 80 30 102 31 C124 31 140 44 137 74 C134 62 128 54 118 50 C104 56 86 54 72 52 C68 58 66 66 64 76 Z"
            fill={hairC}
          />
        );
      case 'long':
        return (
          <>
            <path d="M64 78 C60 42 82 30 100 30 C120 30 141 44 136 78 C128 60 112 50 100 52 C88 52 72 60 64 78 Z" fill={hairC} />
          </>
        );
      case 'kid':
        return <path d="M66 70 C64 42 84 32 100 32 C118 32 138 42 135 70 C128 56 112 50 100 50 C86 50 72 56 66 70 Z" fill={hairC} />;
      default:
        return (
          <path d="M65 74 C62 44 82 30 100 30 C120 30 140 44 136 74 C130 60 118 52 100 52 C84 52 70 60 65 74 Z M70 50 q10 -16 26 -18 q-10 8 -8 14 Z" fill={hairC} />
        );
    }
  })();

  const limb = (x1: number, y1: number, x2: number, y2: number, c: string, w: number) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" />
  );
  const arm = (P: ReturnType<typeof armPts>, item: React.ReactNode, key: string) => (
    <g key={key}>
      {limb(P.sx, P.sy, P.ex, P.ey, look.shirt, 21)}
      {limb(P.ex, P.ey, P.hx, P.hy, isTee ? look.skin : look.shirt, isTee ? 15 : 19)}
      {!isTee && <circle cx={P.hx + (P.ex - P.hx) * 0.18} cy={P.hy + (P.ey - P.hy) * 0.18} r="9.6" fill={shadeHex(look.collar ?? '#FFFFFF', -0.04)} />}
      <circle cx={P.hx} cy={P.hy} r="10" fill={look.skin} stroke={skinDark} strokeWidth="1.5" />
      {item && <g transform={`translate(${P.hx}, ${P.hy})`}>{item}</g>}
    </g>
  );
  const leg = (P: ReturnType<typeof legPts>, key: string) => (
    <g key={key}>
      {limb(P.hx, P.hy, P.kx, P.ky, look.pants, 25)}
      {limb(P.kx, P.ky, P.fx, P.fy, look.pants, 23)}
      <ellipse cx={P.fx + 3} cy={P.fy + 4} rx="17" ry="8" fill={look.shoes} />
    </g>
  );

  const flip = facing === 'right' ? -1 : 1; // character art faces slightly to viewer's left by default
  const w = (size * 200) / 420;
  // draw the arm that is in front last: when facing, the near arm is drawn over the body
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - size,
        width: w,
        height: size,
        transform: `translateY(${(bob * size) / 420}px) scaleX(${flip})`,
        filter: dim > 0 ? `saturate(${1 - dim * 0.6}) brightness(${1 - dim * 0.08})` : undefined,
        ...style,
      }}
    >
      <svg viewBox="0 0 200 420" width="100%" height="100%" style={{overflow: 'visible'}}>
        <ellipse cx="100" cy="414" rx={walk || run ? 46 : 54} ry="9" fill="rgba(19,36,26,0.16)" />
        {leg(LL, 'll')}
        {leg(RL, 'rl')}
        {/* back arm when walking */}
        {(walk || run) && arm(L, leftItem, 'la')}
        <g transform={`scale(1, ${breathe})`} style={{transformOrigin: '100px 260px'}}>
          {/* torso */}
          {isKurta ? (
            <path d="M66 122 Q100 108 134 122 L146 318 Q100 330 54 318 Z" fill={look.shirt} />
          ) : (
            <path d="M64 124 Q100 110 136 124 L140 262 Q100 272 60 262 Z" fill={look.shirt} />
          )}
          {!isKurta && <rect x="60" y="250" width="80" height="16" rx="6" fill={shadeHex(look.pants, -0.15)} />}
          {/* shirt details */}
          {!isTee && !isKurta && (
            <>
              <path d="M84 116 L100 140 L116 116 L108 112 L100 124 L92 112 Z" fill={look.collar ?? '#FFFFFF'} />
              <line x1="100" y1="140" x2="100" y2="248" stroke={shirtDark} strokeWidth="2" />
              {[160, 190, 220].map((yy) => (
                <circle key={yy} cx="100" cy={yy} r="2.2" fill={shirtDark} />
              ))}
              {look.tie && <path d="M96 128 L104 128 L108 200 L100 212 L92 200 Z" fill={look.tie} />}
              <rect x="112" y="150" width="16" height="12" rx="2" fill="none" stroke={shirtDark} strokeWidth="2" />
            </>
          )}
          {isKurta && <path d="M92 112 Q100 138 108 112" stroke={shirtDark} strokeWidth="3" fill="none" />}
          {/* neck + head */}
          <rect x="90" y="96" width="20" height="26" rx="8" fill={skinDark} />
          <g transform={`rotate(${headTilt} 100 110)`}>
            {look.hairStyle === 'long' && <path d="M60 70 C52 116 62 150 70 170 Q100 180 130 170 C138 150 148 116 140 70 Z" fill={hairC} />}
            <ellipse cx="63" cy="80" rx="7" ry="10" fill={look.skin} />
            <ellipse cx="137" cy="80" rx="7" ry="10" fill={look.skin} />
            <ellipse cx="100" cy="76" rx="37" ry="41" fill={look.skin} />
            {hair}
            {eyes}
            {brows}
            <path d="M99 82 q-4 9 1 11" stroke={skinDark} strokeWidth="2.4" fill="none" strokeLinecap="round" />
            {(expr === 'happy' || expr === 'excited' || expr === 'peaceful' || expr === 'smile') && (
              <>
                <ellipse cx="76" cy="92" rx="7" ry="4" fill="#E9876B" opacity="0.35" />
                <ellipse cx="124" cy="92" rx="7" ry="4" fill="#E9876B" opacity="0.35" />
              </>
            )}
            {mouth}
            {expr === 'shocked' && <path d="M132 50 q5 9 0 13 q-5 -4 0 -13 Z" fill="#7CC6F2" opacity={interpolate(Math.sin(ph / 6), [-1, 1], [0.5, 1])} />}
          </g>
        </g>
        {!(walk || run) && arm(L, leftItem, 'la')}
        {arm(R, rightItem, 'ra')}
      </svg>
    </div>
  );
};

export function shadeHex(hex: string, amt: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt))));
  return `#${((ch((n >> 16) & 255) << 16) | (ch((n >> 8) & 255) << 8) | ch(n & 255)).toString(16).padStart(6, '0')}`;
}
