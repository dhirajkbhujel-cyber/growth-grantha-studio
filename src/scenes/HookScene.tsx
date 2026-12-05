import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {KineticText} from '../components/fx';
import {Mascot} from '../components/Mascot';
import {Pill, Sfx, usePunch} from '../components/ui';
import {useCue, useIsTalking, useLayout, useScene} from '../lib/context';
import {devDigits} from '../lib/format';
import {C, FONT} from '../theme';

/** Calendar page with a day number and a red ring that draws itself at `at`. */
const Calendar: React.FC<{day: string; at: number; size: number}> = ({day, at, size}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - at, fps, config: {damping: 9, stiffness: 180}});
  if (pop <= 0.001) return null;
  const ring = interpolate(frame, [at + 4, at + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shake = frame - at < 14 ? Math.sin((frame - at) * 2.4) * 6 * (1 - (frame - at) / 14) : 0;
  const circ = 2 * Math.PI * 40;
  return (
    <div style={{width: size, height: size * 1.08, transform: `scale(${pop}) rotate(${shake + 6}deg)`, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,0.4))'}}>
      <svg viewBox="0 0 100 108" width="100%" height="100%">
        <rect x="4" y="10" width="92" height="94" rx="14" fill="#FFFFFF" />
        <path d="M4 24 a14 14 0 0 1 14 -14 h64 a14 14 0 0 1 14 14 v12 h-92 z" fill={C.red} />
        <rect x="24" y="2" width="8" height="18" rx="4" fill="#5A3A00" />
        <rect x="68" y="2" width="8" height="18" rx="4" fill="#5A3A00" />
        <text x="50" y="84" textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="44" fill="#1E2A1E">
          {day}
        </text>
        <circle cx="50" cy="70" r="40" fill="none" stroke={C.red} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${circ * ring} ${circ}`} transform="rotate(-100 50 70)" opacity={0.9} />
      </svg>
    </div>
  );
};

/**
 * HOOK - must work at frame 0 with sound off: big question + mascot visible
 * immediately (no fade-in). data: { pill?, lines: string[], highlight?, highlightOn?, day?, mascot? }
 */
export const HookScene: React.FC = () => {
  const s = useScene();
  const L = useLayout();
  const frame = useCurrentFrame();
  const cue = useCue();
  const d = s.data;
  const talking = useIsTalking(s.words);
  const lines: string[] = d.lines ?? [s.narration];
  const hit = cue(d.highlightOn, 0.45); // the painful word lands here
  const zoom = usePunch([hit], 0.06);
  const shake = frame >= hit && frame < hit + 10 ? (random(`sh${frame}`) - 0.5) * 16 * (1 - (frame - hit) / 10) : 0;
  const V = L.vertical;
  const pillPulse = 1 + 0.03 * Math.sin(frame / 6);

  // rupee notes flying away from the mascot = "salary disappears"
  const bills = new Array(7).fill(0).map((_, i) => {
    const t = frame - hit - 4 - i * 3;
    if (t < 0) return null;
    const ang = -Math.PI / 2 + (random(`b${i}`) - 0.5) * 1.8;
    const dist = t * (13 + random(`v${i}`) * 9);
    const cx = V ? L.W / 2 : L.W * 0.76;
    const cy = V ? 1150 : 560;
    const o = interpolate(t, [0, 5, 28, 40], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: cx + Math.cos(ang) * dist - 64,
          top: cy + Math.sin(ang) * dist - 32,
          width: 128,
          height: 64,
          borderRadius: 10,
          background: 'linear-gradient(135deg,#8EDB66,#3E9A1C)',
          border: '3px solid #DFF5CF',
          boxShadow: '0 8px 18px rgba(0,0,0,0.3)',
          transform: `rotate(${t * (random(`r${i}`) * 14 - 7)}deg)`,
          opacity: o,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 32,
          color: '#0B3D06',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        रु
      </div>
    );
  });

  const head = (
    <>
      {lines.map((line, i) => (
        <KineticText
          key={i}
          text={line}
          size={V ? (line.length > 14 ? 106 : 118) : 120}
          at={null}
          highlight={i > 0 ? d.highlight : undefined}
          highlightAt={hit}
          align={V ? 'center' : 'left'}
          stroke={7}
        />
      ))}
    </>
  );
  const day = d.day ?? devDigits(20);

  return (
    <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.6}px) scale(${zoom})`}}>
      {V ? (
        <>
          <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center'}}>
            {d.pill && (
              <Pill size={50} style={{transform: `scale(${pillPulse})`}}>
                {d.pill}
              </Pill>
            )}
          </div>
          <div style={{position: 'absolute', top: 410, left: 60, right: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>{head}</div>
          {bills}
          <div style={{position: 'absolute', left: L.W / 2 - 230, top: 930}}>
            <Mascot expression={d.mascot ?? 'worried'} size={480} talking={talking} enterAt={null} />
          </div>
          <div style={{position: 'absolute', left: 690, top: 900}}>
            <Calendar day={day} at={hit} size={210} />
          </div>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', top: 160, left: 120}}>
            {d.pill && (
              <Pill size={44} style={{transform: `scale(${pillPulse})`, transformOrigin: '0% 50%'}}>
                {d.pill}
              </Pill>
            )}
          </div>
          <div style={{position: 'absolute', top: 280, left: 120, width: 1150, display: 'flex', flexDirection: 'column', gap: 0}}>{head}</div>
          {bills}
          <div style={{position: 'absolute', left: 1330, top: 250}}>
            <Mascot expression={d.mascot ?? 'worried'} size={540} talking={talking} enterAt={null} />
          </div>
          <div style={{position: 'absolute', left: 1150, top: 610}}>
            <Calendar day={day} at={hit} size={190} />
          </div>
        </>
      )}
      <Sfx name="pop" at={hit} volume={0.3} />
      <Sfx name="whoosh" at={hit + 4} volume={0.2} />
    </AbsoluteFill>
  );
};
