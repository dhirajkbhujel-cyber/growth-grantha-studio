import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {Mascot} from '../components/Mascot';
import {Pill, PopIn, Sfx, Txt, usePunch} from '../components/ui';
import {useIsTalking, useLayout, useScene, useWordFrame} from '../lib/context';
import {C} from '../theme';

/**
 * HOOK - must work at frame 0 with sound off: big question + mascot visible
 * immediately (no fade-in). data: { pill?, lines: string[], highlight?, mascot? }
 */
export const HookScene: React.FC = () => {
  const s = useScene();
  const L = useLayout();
  const frame = useCurrentFrame();
  const wf = useWordFrame();
  const d = s.data;
  const talking = useIsTalking(s.words);
  const lines: string[] = d.lines ?? [s.narration];
  const second = wf(Math.floor(s.words.length / 2)); // punch-in + bills fly mid-sentence
  const zoom = usePunch([second], 0.07);

  const renderLine = (line: string, i: number) => {
    const hl: string | undefined = d.highlight;
    const parts = hl && line.includes(hl) ? line.split(hl) : [line];
    const size = L.vertical ? (line.length > 14 ? 104 : 120) : 124;
    // line 2+ get a small slam-in on the spoken word, but line 1 is visible at frame 0
    const content = (
      <Txt size={size} stroke={10} style={{textAlign: L.vertical ? 'center' : 'left'}}>
        {parts.length > 1 ? (
          <>
            {parts[0]}
            <span style={{color: C.gold}}>{hl}</span>
            {parts[1]}
          </>
        ) : (
          line
        )}
      </Txt>
    );
    return i === 0 ? <div key={i}>{content}</div> : <PopIn key={i} at={null}>{content}</PopIn>;
  };

  // rupee notes flying away = "salary disappears"
  const bills = new Array(6).fill(0).map((_, i) => {
    const t = frame - second - i * 3;
    if (t < 0) return null;
    const ang = -Math.PI / 2 + (random(`b${i}`) - 0.5) * 1.6;
    const dist = t * (14 + random(`v${i}`) * 8);
    const cx = L.vertical ? L.W / 2 : L.W * 0.78;
    const cy = L.vertical ? 1180 : 600;
    const o = interpolate(t, [0, 6, 30, 42], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: cx + Math.cos(ang) * dist - 60,
          top: cy + Math.sin(ang) * dist - 30,
          width: 120,
          height: 60,
          borderRadius: 8,
          background: 'linear-gradient(135deg,#7FD15A,#3E9A1C)',
          border: '3px solid #DFF5CF',
          transform: `rotate(${t * (random(`r${i}`) * 14 - 7)}deg)`,
          opacity: o,
          fontFamily: 'Mukta',
          fontWeight: 800,
          fontSize: 30,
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

  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`}}>
      {L.vertical ? (
        <>
          <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center'}}>
            {d.pill && <Pill size={50}>{d.pill}</Pill>}
          </div>
          <div style={{position: 'absolute', top: 420, left: L.safe.left, right: L.W - L.safe.right + 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
            {lines.map(renderLine)}
          </div>
          {bills}
          <div style={{position: 'absolute', left: L.W / 2 - 190, top: 960}}>
            <Mascot expression={d.mascot ?? 'worried'} size={450} talking={talking} enterAt={null} />
          </div>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', top: 170, left: 120}}>{d.pill && <Pill size={44}>{d.pill}</Pill>}</div>
          <div style={{position: 'absolute', top: 300, left: 120, width: 1180, display: 'flex', flexDirection: 'column', gap: 4}}>{lines.map(renderLine)}</div>
          {bills}
          <div style={{position: 'absolute', left: 1360, top: 260}}>
            <Mascot expression={d.mascot ?? 'worried'} size={520} talking={talking} enterAt={null} />
          </div>
        </>
      )}
      <Sfx name="whoosh" at={second} volume={0.22} />
    </AbsoluteFill>
  );
};
