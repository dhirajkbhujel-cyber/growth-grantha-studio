import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../theme';

export type Expression = 'happy' | 'worried' | 'wow' | 'wave' | 'think';

type Props = {
  expression?: Expression;
  /** height in px (width = 0.84 * height) */
  size: number;
  talking?: boolean;
  /** frame (relative) at which it pops in; null = visible from frame 0 (hook rule) */
  enterAt?: number | null;
  style?: React.CSSProperties;
  flip?: boolean;
};

/**
 * Original cartoon gold-coin mascot (drawn here in SVG - no third-party art).
 * Blinks every ~3 s, mouth moves while talking, body language per expression:
 *  happy = hops, worried = shakes + frown, wow = arms up + O mouth,
 *  wave = waving arm, think = hand on chin.
 */
export const Mascot: React.FC<Props> = ({expression = 'happy', size, talking = false, enterAt = 0, style, flip}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f = frame;

  // entrance pop
  const pop = enterAt === null ? 1 : spring({frame: f - (enterAt ?? 0), fps, config: {damping: 11, stiffness: 160}});
  if (pop <= 0.001) return null;

  // body language
  let dx = 0;
  let dy = 0;
  let rot = 0;
  // squash & stretch: stretch while the entry spring overshoots, squash as it settles
  let sx = pop - (pop - 1) * 0.5;
  let sy = pop + (pop - 1) * 0.9;
  if (expression === 'happy' || expression === 'wave') {
    const hop = Math.abs(Math.sin(f / 5.5));
    dy = -hop * size * 0.05;
    const contact = Math.max(0, 1 - hop * 4); // 1 at the moment it lands
    sx *= 1 + 0.07 * contact;
    sy *= 1 - 0.07 * contact;
  }
  if (expression === 'worried') {
    dx = Math.sin(f * 1.3) * size * 0.012;
    rot = Math.sin(f / 9) * 3;
  }
  if (expression === 'wow') dy = -Math.abs(Math.sin(f / 4)) * size * 0.03;
  if (expression === 'think') rot = Math.sin(f / 18) * 4;

  // blink: closed for 4 frames every 95 frames (offset so it isn't on frame 0)
  const blinkPhase = (f + 40) % 95;
  const eyeOpen = blinkPhase < 4 ? 0.12 : 1;

  // mouth openness
  const talk = talking ? 0.35 + 0.65 * Math.abs(Math.sin(f * 0.85)) : 0;

  // arms (angles in degrees, 0 = straight down)
  let lArm = 25 + Math.sin(f / 10) * 6;
  let rArm = -25 - Math.sin(f / 10) * 6;
  if (expression === 'wow') {
    lArm = 150 + Math.sin(f / 3) * 10;
    rArm = -150 - Math.sin(f / 3) * 10;
  }
  if (expression === 'wave') rArm = -140 + Math.sin(f / 3.2) * 28;
  if (expression === 'worried') {
    lArm = 60;
    rArm = -60;
  }
  if (expression === 'think') rArm = -155;

  const arm = (x: number, y: number, deg: number, key: string) => {
    const len = 52;
    const rad = (deg * Math.PI) / 180;
    const ex = x + Math.sin(rad) * len * -1;
    const ey = y + Math.cos(rad) * len;
    return (
      <g key={key}>
        <line x1={x} y1={y} x2={ex} y2={ey} stroke="#5A3A00" strokeWidth="7" strokeLinecap="round" />
        <circle cx={ex} cy={ey} r="9" fill={C.white} stroke="#5A3A00" strokeWidth="3" />
      </g>
    );
  };

  const brow =
    expression === 'worried' ? (
      <>
        <path d="M62 66 L84 74" stroke="#5A3A00" strokeWidth="5" strokeLinecap="round" />
        <path d="M138 66 L116 74" stroke="#5A3A00" strokeWidth="5" strokeLinecap="round" />
      </>
    ) : expression === 'wow' ? (
      <>
        <path d="M62 60 Q74 50 86 58" stroke="#5A3A00" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M114 58 Q126 50 138 60" stroke="#5A3A00" strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    ) : null;

  let mouth: React.ReactNode;
  if (expression === 'wow') {
    mouth = <ellipse cx="100" cy="132" rx={12 + talk * 3} ry={15 + talk * 4} fill="#5A1F00" />;
  } else if (expression === 'worried') {
    mouth = talk
      ? <ellipse cx="100" cy="136" rx="14" ry={5 + talk * 9} fill="#5A1F00" />
      : <path d="M80 142 Q100 124 120 142" stroke="#5A1F00" strokeWidth="6" fill="none" strokeLinecap="round" />;
  } else {
    mouth = (
      <path
        d={`M74 124 Q100 ${146 + talk * 14} 126 124 Q100 ${132 + talk * 4} 74 124 Z`}
        fill="#5A1F00"
        stroke="#5A1F00"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    );
  }

  const pupilX = expression === 'think' ? 5 : 0;
  const pupilY = expression === 'think' ? -5 : expression === 'worried' ? 2 : 0;

  return (
    <div
      style={{
        width: size * 0.84,
        height: size,
        transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy}) rotate(${rot}deg) ${flip ? 'scaleX(-1)' : ''}`,
        transformOrigin: '50% 90%',
        ...style,
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 200 240" style={{overflow: 'visible'}}>
        <defs>
          <radialGradient id="coinFace" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFE58A" />
            <stop offset="55%" stopColor={C.gold} />
            <stop offset="100%" stopColor="#D99A00" />
          </radialGradient>
          <linearGradient id="coinRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD54A" />
            <stop offset="100%" stopColor="#B07800" />
          </linearGradient>
        </defs>
        {/* shadow */}
        <ellipse cx="100" cy="232" rx="58" ry="8" fill="rgba(0,0,0,0.3)" />
        {/* legs + green shoes */}
        <line x1="78" y1="172" x2="72" y2="214" stroke="#5A3A00" strokeWidth="7" strokeLinecap="round" />
        <line x1="122" y1="172" x2="128" y2="214" stroke="#5A3A00" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="66" cy="218" rx="17" ry="9" fill={C.green} stroke="#2C6E00" strokeWidth="3" />
        <ellipse cx="134" cy="218" rx="17" ry="9" fill={C.green} stroke="#2C6E00" strokeWidth="3" />
        {/* arms (behind body) */}
        {arm(30, 110, lArm, 'l')}
        {arm(170, 110, rArm, 'r')}
        {/* coin body: rim + face */}
        <circle cx="100" cy="100" r="80" fill="url(#coinRim)" />
        <circle cx="100" cy="100" r="68" fill="url(#coinFace)" stroke="#E0A800" strokeWidth="3" />
        <circle cx="100" cy="100" r="61" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeDasharray="4 6" />
        {/* shine */}
        <path d="M52 70 Q60 44 88 38" stroke="rgba(255,255,255,0.7)" strokeWidth="7" fill="none" strokeLinecap="round" />
        {/* eyes */}
        <g>
          <ellipse cx="78" cy="92" rx="13" ry={16 * eyeOpen} fill={C.white} stroke="#5A3A00" strokeWidth="3" />
          <ellipse cx="122" cy="92" rx="13" ry={16 * eyeOpen} fill={C.white} stroke="#5A3A00" strokeWidth="3" />
          {eyeOpen > 0.5 && (
            <>
              <circle cx={80 + pupilX} cy={95 + pupilY} r="6.5" fill="#2A1A00" />
              <circle cx={124 + pupilX} cy={95 + pupilY} r="6.5" fill="#2A1A00" />
              <circle cx={82 + pupilX} cy={92 + pupilY} r="2" fill={C.white} />
              <circle cx={126 + pupilX} cy={92 + pupilY} r="2" fill={C.white} />
            </>
          )}
        </g>
        {brow}
        {/* cheeks */}
        <ellipse cx="62" cy="120" rx="10" ry="6" fill="#FF8A65" opacity={expression === 'worried' ? 0.25 : 0.55} />
        <ellipse cx="138" cy="120" rx="10" ry="6" fill="#FF8A65" opacity={expression === 'worried' ? 0.25 : 0.55} />
        {mouth}
        {expression === 'worried' && (
          <path d="M150 58 q6 10 0 14 q-6 -4 0 -14 Z" fill="#9BE3FF" opacity={interpolate(Math.sin(f / 6), [-1, 1], [0.5, 1])} />
        )}
      </svg>
    </div>
  );
};
