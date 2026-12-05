import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CoinFly, LineChart} from '../components/charts';
import {Burst, Ring} from '../components/fx';
import {Mascot} from '../components/Mascot';
import {Pill, PopIn, Sfx, Txt, useCountUp, usePunch} from '../components/ui';
import {useCue, useIsTalking, useLayout, useScene} from '../lib/context';
import {devDigits, lakhLabel, rs, sipFutureValue} from '../lib/format';
import {C} from '../theme';

/**
 * GROWTH - monthly saving compounding into a big number (calculated here, not typed).
 * data: { monthly, years, annualRate, label, resultLabel, coinOn?, revealOn?, note, mascot? }
 */
export const GrowthScene: React.FC = () => {
  const s = useScene();
  const L = useLayout();
  const cue = useCue();
  const d = s.data;
  const talking = useIsTalking(s.words);
  const years: number = d.years ?? 10;
  const values = Array.from({length: years + 1}, (_, y) => sipFutureValue(d.monthly, d.annualRate, y));
  const invested = Array.from({length: years + 1}, (_, y) => d.monthly * 12 * y);
  const fv = values[years];
  const coinAt = cue(d.coinOn, 0.15);
  const revealAt = cue(d.revealOn, 0.6);
  const lineAt = coinAt + 12;
  const lineDur = Math.max(20, revealAt - lineAt);
  const counted = useCountUp(fv, lineAt, lineDur + 6);
  const zoom = usePunch([revealAt], 0.07);
  const xLabels = [devDigits(0), devDigits(Math.round(years / 2)), `${devDigits(years)} वर्ष`];
  const xl = Array.from({length: years + 1}, (_, i) => (i === 0 ? xLabels[0] : i === Math.round(years / 2) ? xLabels[1] : i === years ? xLabels[2] : ''));

  const V = L.vertical;
  const chart = V ? {x: 90, y: 470, w: 840, h: 600} : {x: 110, y: 230, w: 1000, h: 600};
  const num = (
    <PopIn at={lineAt} from="up">
      <Txt size={V ? 50 : 46} weight={700} c="rgba(255,255,255,0.85)" style={{textAlign: V ? 'center' : 'left'}}>
        {d.resultLabel}
      </Txt>
      <Txt size={V ? 128 : 112} stroke={10} c={C.gold} style={{textAlign: V ? 'center' : 'left', transform: `scale(${zoom})`, transformOrigin: V ? '50% 50%' : '0% 50%'}}>
        {rs(Math.round(counted))}
      </Txt>
    </PopIn>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: V ? 270 : 90, left: V ? 0 : chart.x, width: V ? '100%' : undefined, textAlign: V ? 'center' : 'left'}}>
        <PopIn at={0} from="up">
          <Pill bg="gold" fg={C.stroke} size={V ? 56 : 50}>
            {d.label}
          </Pill>
        </PopIn>
      </div>
      <div style={{position: 'absolute', left: chart.x, top: chart.y}}>
        <PopIn at={4} from="up">
          <LineChart width={chart.w} height={chart.h} values={values} compare={invested} at={lineAt} dur={lineDur} xLabels={xl} tag={(v) => (v < 1e5 ? rs(v) : lakhLabel(v))} />
        </PopIn>
      </div>
      {(() => {
        const c = V ? {x: L.W / 2, y: 1240} : {x: 1500, y: 420};
        return (
          <>
            <Ring x={c.x} y={c.y} at={revealAt} size={V ? 900 : 760} />
            <Burst x={c.x} y={c.y} at={revealAt} count={24} spread={1.1} seed="growth" />
          </>
        );
      })()}
      <CoinFly x0={L.W / 2} y0={V ? 320 : 130} x1={chart.x + 20} y1={chart.y + chart.h - 60} at={coinAt} size={V ? 80 : 70} />
      {V ? (
        <div style={{position: 'absolute', top: 1130, width: '100%'}}>{num}</div>
      ) : (
        <div style={{position: 'absolute', top: 300, left: 1180, width: 680}}>{num}</div>
      )}
      <div style={{position: 'absolute', left: V ? 110 : 1230, top: V ? 520 : 620}}>
        <Mascot expression={d.mascot ?? 'wow'} size={V ? 260 : 270} talking={talking} enterAt={revealAt} />
      </div>
      <PopIn at={revealAt + 6} style={{position: 'absolute', top: V ? 1410 : 870, left: V ? 0 : 1180, width: V ? '100%' : 680, textAlign: V ? 'center' : 'left'}}>
        <Txt size={V ? 34 : 30} weight={500} c="rgba(255,255,255,0.75)">
          {d.note}
        </Txt>
      </PopIn>
      <Sfx name="coin" at={coinAt + 22} volume={0.3} />
      <Sfx name="rise" at={lineAt} volume={0.16} />
      <Sfx name="ding" at={revealAt} volume={0.32} />
    </AbsoluteFill>
  );
};
