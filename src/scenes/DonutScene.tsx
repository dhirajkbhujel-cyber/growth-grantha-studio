import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Donut} from '../components/charts';
import {Mascot} from '../components/Mascot';
import {Burst, Glass, KineticText, Ring} from '../components/fx';
import {PopIn, Sfx, Txt, useCountUp, usePunch} from '../components/ui';
import {useCue, useIsTalking, useLayout, useScene} from '../lib/context';
import {rs} from '../lib/format';
import {C, color} from '../theme';

type Seg = {label: string; percent: number; color: string; on?: string};

const Row: React.FC<{seg: Seg; at: number; total?: number; size: number}> = ({seg, at, total, size}) => {
  const amount = useCountUp(total ? (total * seg.percent) / 100 : 0, at, 24);
  return (
    <PopIn at={at} from="left">
      <Glass shineAt={at + 4} accent={seg.color} style={{display: 'flex', alignItems: 'center', gap: size * 0.4, padding: `${size * 0.22}px ${size * 0.5}px`}}>
        <div style={{width: size * 0.55, height: size * 0.55, borderRadius: '50%', background: color(seg.color), flexShrink: 0}} />
        <Txt size={size} weight={700} style={{flex: 1}}>
          {seg.label}
        </Txt>
        {total ? (
          <Txt size={size} weight={800} c={seg.color}>
            {rs(Math.round(amount / 100) * 100)}
          </Txt>
        ) : null}
      </Glass>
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
          <div style={{position: 'absolute', top: 240, left: 60, right: 130}}>
            <KineticText text={d.heading} size={98} at={0} c={C.gold} stroke={7} />
          </div>
          <div style={{position: 'absolute', top: 430, left: L.W / 2 - 330}}>
            <Donut size={660} segments={donutSegs} center={center} enterAt={2} />
          </div>
          <div style={{position: 'absolute', top: 1130, left: 90, right: 150, display: 'flex', flexDirection: 'column', gap: 18}}>
            {segs.map((g, i) => (
              <Row key={i} seg={g} at={ats[i]} total={d.total} size={50} />
            ))}
          </div>
          <div style={{position: 'absolute', left: 50, top: 400}}>
            <Mascot expression={d.mascot ?? 'happy'} size={200} talking={talking} enterAt={ats[ats.length - 1] ?? 8} />
          </div>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', top: 60, left: 120}}>
            <KineticText text={d.heading} size={86} at={0} c={C.gold} stroke={7} align="left" />
          </div>
          <div style={{position: 'absolute', top: 210, left: 150}}>
            <Donut size={620} segments={donutSegs} center={center} enterAt={2} />
          </div>
          <div style={{position: 'absolute', top: 300, left: 900, width: 760, display: 'flex', flexDirection: 'column', gap: 26}}>
            {segs.map((g, i) => (
              <Row key={i} seg={g} at={ats[i]} total={d.total} size={52} />
            ))}
          </div>
          <div style={{position: 'absolute', left: 1520, top: 640}}>
            <Mascot expression={d.mascot ?? 'happy'} size={230} talking={talking} enterAt={ats[ats.length - 1] ?? 8} />
          </div>
        </>
      )}
      {(() => {
        const last = ats[ats.length - 1] ?? 20;
        // burst from the middle of the LAST segment (e.g. savings) on the ring
        const center = L.vertical ? {x: L.W / 2, y: 760} : {x: 460, y: 520};
        const ringR = (L.vertical ? 660 : 620) * 0.38;
        const before = segs.slice(0, -1).reduce((a, g) => a + g.percent, 0);
        const mid = ((before + (segs[segs.length - 1]?.percent ?? 0) / 2) / 100) * Math.PI * 2 - Math.PI / 2;
        const c = {x: center.x + Math.cos(mid) * ringR, y: center.y + Math.sin(mid) * ringR};
        return (
          <>
            <Ring x={center.x} y={center.y} at={last + 6} size={L.vertical ? 820 : 760} />
            <Burst x={c.x} y={c.y} at={last + 6} count={20} seed="donut" />
            <Sfx name="coin" at={last + 6} volume={0.26} />
          </>
        );
      })()}
      {ats.map((a, i) => (
        <Sfx key={i} name="pop" at={a} volume={0.28} />
      ))}
    </AbsoluteFill>
  );
};
