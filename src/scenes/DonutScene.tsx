import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Donut} from '../components/charts';
import {Mascot} from '../components/Mascot';
import {Card, PopIn, Sfx, Txt, useCountUp, usePunch} from '../components/ui';
import {useCue, useIsTalking, useLayout, useScene} from '../lib/context';
import {rs} from '../lib/format';
import {C, color} from '../theme';

type Seg = {label: string; percent: number; color: string; on?: string};

const Row: React.FC<{seg: Seg; at: number; total?: number; size: number}> = ({seg, at, total, size}) => {
  const amount = useCountUp(total ? (total * seg.percent) / 100 : 0, at, 24);
  return (
    <PopIn at={at} from="left">
      <Card style={{display: 'flex', alignItems: 'center', gap: size * 0.4, padding: `${size * 0.22}px ${size * 0.5}px`}}>
        <div style={{width: size * 0.55, height: size * 0.55, borderRadius: '50%', background: color(seg.color), flexShrink: 0}} />
        <Txt size={size} weight={700} style={{flex: 1}}>
          {seg.label}
        </Txt>
        {total ? (
          <Txt size={size} weight={800} c={seg.color}>
            {rs(Math.round(amount / 100) * 100)}
          </Txt>
        ) : null}
      </Card>
    </PopIn>
  );
};

/** DONUT - split of a total. data: { heading, total?, segments:[{label,percent,color,on}], mascot? } */
export const DonutScene: React.FC = () => {
  const s = useScene();
  const L = useLayout();
  const cue = useCue();
  const d = s.data;
  const segs: Seg[] = d.segments ?? [];
  const ats = segs.map((g, i) => cue(g.on, 0.2 + i * 0.2));
  const zoom = usePunch(ats.slice(1), 0.04);
  const talking = useIsTalking(s.words);
  const center = (
    <div style={{textAlign: 'center'}}>
      <Txt size={L.vertical ? 46 : 40} weight={600} c="rgba(255,255,255,0.85)">
        तलब
      </Txt>
      {d.total ? (
        <Txt size={L.vertical ? 70 : 60} c={C.gold}>
          {rs(d.total)}
        </Txt>
      ) : null}
    </div>
  );
  const donutSegs = segs.map((g, i) => ({percent: g.percent, color: g.color, at: ats[i]}));

  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`}}>
      {L.vertical ? (
        <>
          <PopIn at={0} from="up" style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center'}}>
            <Txt size={96} stroke={8} c={C.gold}>
              {d.heading}
            </Txt>
          </PopIn>
          <div style={{position: 'absolute', top: 430, left: L.W / 2 - 330}}>
            <Donut size={660} segments={donutSegs} center={center} enterAt={2} />
          </div>
          <div style={{position: 'absolute', top: 1130, left: 90, right: 150, display: 'flex', flexDirection: 'column', gap: 18}}>
            {segs.map((g, i) => (
              <Row key={i} seg={g} at={ats[i]} total={d.total} size={50} />
            ))}
          </div>
          <div style={{position: 'absolute', left: 800, top: 300}}>
            <Mascot expression={d.mascot ?? 'happy'} size={190} talking={talking} enterAt={ats[ats.length - 1] ?? 8} />
          </div>
        </>
      ) : (
        <>
          <PopIn at={0} from="up" style={{position: 'absolute', top: 70, left: 120}}>
            <Txt size={84} stroke={8} c={C.gold}>
              {d.heading}
            </Txt>
          </PopIn>
          <div style={{position: 'absolute', top: 210, left: 150}}>
            <Donut size={620} segments={donutSegs} center={center} enterAt={2} />
          </div>
          <div style={{position: 'absolute', top: 300, left: 900, width: 760, display: 'flex', flexDirection: 'column', gap: 26}}>
            {segs.map((g, i) => (
              <Row key={i} seg={g} at={ats[i]} total={d.total} size={52} />
            ))}
          </div>
          <div style={{position: 'absolute', left: 1640, top: 560}}>
            <Mascot expression={d.mascot ?? 'happy'} size={250} talking={talking} enterAt={ats[ats.length - 1] ?? 8} />
          </div>
        </>
      )}
      {ats.map((a, i) => (
        <Sfx key={i} name="pop" at={a} volume={0.28} />
      ))}
    </AbsoluteFill>
  );
};
