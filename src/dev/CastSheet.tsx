import React from 'react';
import {AbsoluteFill} from 'remotion';
import {LightBackground} from '../components/LightBackground';
import {CAST} from '../components/people/characters';
import {Person, type Expr, type Pose} from '../components/people/Person';
import {FONT, LC} from '../theme';

/** Reference sheet of the recurring cast, poses and expressions (Still "CastSheet"). */
export const CastSheet: React.FC = () => {
  const rows: {look: keyof typeof CAST; pose: Pose; expr: Expr; walk?: boolean; run?: boolean}[] = [
    {look: 'employee', pose: 'phone', expr: 'happy'},
    {look: 'employee', pose: 'shocked', expr: 'shocked'},
    {look: 'ramesh', pose: 'celebrate', expr: 'excited'},
    {look: 'ramesh', pose: 'handshake', expr: 'smile'},
    {look: 'suresh', pose: 'thinking', expr: 'thinking'},
    {look: 'suresh', pose: 'thumbsUp', expr: 'confident'},
    {look: 'suresh', pose: 'idle', expr: 'peaceful', walk: true},
    {look: 'employee', pose: 'idle', expr: 'sad', run: true},
    {look: 'wife', pose: 'wave', expr: 'happy'},
    {look: 'child', pose: 'celebrate', expr: 'excited'},
    {look: 'ramesh', pose: 'armsCrossed', expr: 'neutral'},
    {look: 'suresh', pose: 'present', expr: 'smile'},
  ];
  return (
    <AbsoluteFill>
      <LightBackground />
      {rows.map((r, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 190 + col * 350;
        const y = 120 + 440 * (row + 1);
        return (
          <React.Fragment key={i}>
            <Person look={CAST[r.look]} x={x} y={y} size={r.look === 'child' ? 260 : 380} poses={[{at: 0, pose: r.pose}]} exprs={[{at: 0, expr: r.expr}]} walk={r.walk} run={r.run} seed={i} />
            <div style={{position: 'absolute', left: x - 150, width: 300, top: y + 14, textAlign: 'center', fontFamily: FONT, fontSize: 26, color: LC.muted, fontWeight: 600}}>
              {r.look} · {r.pose} · {r.expr}
              {r.walk ? ' · walk' : r.run ? ' · run' : ''}
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
