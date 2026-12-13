import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Art} from '../../components/Art';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {Sfx, SfxName} from '../../components/ui';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';
import {Bg, BG1, Box, CHAMP, CX, F, GOLD, IVORY, Kicker, MUTED, NEG, Note, POS, SAGE, Svg, T} from '../ham/Scenes';

/**
 * From Financial Survival to Wealth Creation - wc-* (17 boards over 28 sentences). Hypothetical case study (Ramesh,
 * box-head in everyday clothes, art from public/art/lib/ramesh_*). Checked: 30,000 - 32,000 = -2,000/month (-24,000/yr);
 * 30,000 -> 45,000 = +50%; 45,000 - 35,000 = 10,000/month (120,000/yr); 10,000 x 24 = 240,000 (no withdrawals, no old
 * debt repaid); 100,000 + 140,000 = 240,000 (41.7% / 58.3%); +8,000/month net is an illustrative assumption.
 */

const useS = (st: number) => (s: number, name: SfxName, at: number, volume = 0.22) => (st === s && at < 1e8 ? <Sfx name={name} at={at} volume={volume} /> : null);
const rs = (v: number) => `${v < 0 ? '−' : ''}Rs. ${Math.round(Math.abs(v)).toLocaleString('en-US')}`;
const Count: React.FC<{from: number; to: number; at: number; dur?: number; sign?: boolean}> = ({from, to, at, dur = 22, sign}) => {
  const f = useCurrentFrame();
  const v = interpolate(ramp(f, at, at + dur), [0, 1], [from, to]);
  return <>{`${sign && v > 0 ? '+' : ''}${rs(v)}`}</>;
};
const Row: React.FC<{l: React.ReactNode; v: React.ReactNode; c?: string; s?: number; line?: boolean; o?: number}> = ({l, v, c = IVORY, s = 34, line, o = 1}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 0 4px', borderTop: line ? `1.5px solid ${GOLD}` : undefined, opacity: o}}>
    <T s={s * 0.78} c={SAGE} w={600}>
      {l}
    </T>
    <T s={s} c={c}>
      {v}
    </T>
  </div>
);
const Tag: React.FC<{c?: string; s?: number; children: React.ReactNode}> = ({c = GOLD, s = 28, children}) => (
  <div style={{fontFamily: FONT, fontWeight: 700, fontSize: s, color: c, border: `1.5px solid ${c}88`, borderRadius: 8, padding: `${s * 0.25}px ${s * 0.6}px ${s * 0.08}px`, whiteSpace: 'nowrap', background: 'rgba(6,34,27,0.8)'}}>{children}</div>
);

// ------------------------------------------------------------ 1. the question (s01)
const WcHook: React.FC = () => {
  const {f, at} = useBoard(1);
  const tI = at('30');
  const tE = at('चलाउनै') - 4;
  const bi = ramp(f, tI, tI + 20);
  const be = ramp(f, tE, tE + 24);
  const W = 640;
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="impact" at={2} volume={0.16} />
      <Sfx name="tick" at={tE + 20} volume={0.22} />
      <Kicker title="30 हजारमा सम्पत्ति कसरी?">THE UNCOMFORTABLE QUESTION</Kicker>
      <F at={tI - 4} x={CX} y={520}>
        <div style={{width: 860}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <T s={26} c={SAGE} w={600}>
              MONTHLY INCOME
            </T>
            <T s={40}>Rs. 30,000</T>
          </div>
          <div style={{height: 26, width: W * bi, background: POS, opacity: 0.85, borderRadius: 4, margin: '6px 0 18px'}} />
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', opacity: be > 0 ? 1 : 0}}>
            <T s={26} c={SAGE} w={600}>
              LIVING EXPENSES
            </T>
            <T s={40} c={NEG}>
              Rs. 32,000
            </T>
          </div>
          <div style={{position: 'relative', height: 26, margin: '6px 0'}}>
            <div style={{position: 'absolute', height: 26, width: W * (32 / 30) * be, background: NEG, opacity: 0.85, borderRadius: 4}} />
            <div style={{position: 'absolute', left: W, top: -8, height: 42, borderLeft: `2px dashed ${IVORY}`, opacity: be}} />
          </div>
        </div>
      </F>
      <F at={0} x={CX} y={980}>
        <Art name="characters/ramesh_bills_stress" h={440} float={2} />
      </F>
      <F at={at('कसरी') - 4} x={CX} y={1330}>
        <T s={44} c={CHAMP}>
          खर्च नै नपुग्दा, सम्पत्ति कसरी?
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. case study (s02)
const WcCase: React.FC = () => {
  const {f} = useBoard(2);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={0} volume={0.16} />
      <F at={2} x={CX} y={560}>
        <div style={{textAlign: 'center'}}>
          <T s={30} c={SAGE} w={600} style={{letterSpacing: 6}}>
            CASE STUDY
          </T>
          <T s={110} c={GOLD} style={{letterSpacing: 10}}>
            RAMESH
          </T>
          <div style={{width: 360 * ramp(f, 6, 30), height: 1.5, background: GOLD, margin: '6px auto 16px'}} />
          <T s={34}>A Hypothetical Financial Case Study</T>
        </div>
      </F>
      <F at={8} x={CX} y={1060}>
        <Art name="characters/ramesh_family_worried" w={720} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. negative cash flow (s03-05)
const WcDeficit: React.FC = () => {
  const {f, on, st} = useBoard(3);
  const S = useS(st);
  const t30 = on(1, '30');
  const t32 = on(2, '32');
  const tD = on(3, 'दुई');
  const shrink = st === 3 ? ramp(f, tD, tD + 30) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'tick', t30, 0.26)}
      {S(2, 'tick', t32, 0.26)}
      {S(3, 'impact', tD, 0.14)}
      <Kicker still={st > 1} title="हरेक महिना घाटा">NEGATIVE CASH FLOW</Kicker>
      <F at={st === 1 ? 2 : null} x={CX} y={590}>
        <Box w={840} gold pad="22px 34px 16px">
          <T s={24} c={GOLD} style={{letterSpacing: 3, marginBottom: 6}}>
            {"RAMESH'S MONTHLY STATEMENT"}
          </T>
          <Row l="Income" v={st === 1 ? <Count from={0} to={30000} at={t30} /> : rs(30000)} o={st === 1 ? ramp(f, t30 - 4, t30 + 6) : 1} />
          <Row l="Expenses" v={st === 2 ? <Count from={0} to={32000} at={t32} /> : rs(32000)} c={NEG} o={st < 2 ? 0 : st === 2 ? ramp(f, t32 - 4, t32 + 6) : 1} />
          <Row l="Monthly Deficit" v={rs(-2000)} c={NEG} s={44} line o={st < 3 ? 0 : ramp(f, tD - 4, tD + 8)} />
        </Box>
      </F>
      <F at={on(1, 'मासिक', 1, -4)} x={300} y={1080}>
        <Art name="characters/ramesh_calculator_worried" h={360} float={2} />
      </F>
      <F at={on(2, 'खर्च', 1, -4)} x={760} y={1060}>
        <div style={{position: 'relative', transform: `scale(${1 - 0.28 * shrink})`}}>
          <Art name="icons/wallet_empty" h={240} />
        </div>
      </F>
      {st === 3 && (
        <>
          <F at={tD} x={890} y={900}>
            <svg width={70} height={120} viewBox="0 0 70 120">
              <path d="M35 0 V96 M10 72 L35 112 L60 72" stroke={NEG} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </F>
          <F at={on(3, 'दायित्व', 1, -6)} x={CX} y={1360}>
            <T s={34} c={CHAMP}>
              हरेक महिना Rs. 2,000 दायित्व थपिँदै
            </T>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4. income insufficiency (s06-07)
const WcProblem: React.FC = () => {
  const {on, st} = useBoard(6);
  const S = useS(st);
  const tiles = ['tile_house_rent', 'tile_food', 'tile_education', 'tile_transport', 'tile_health'];
  const tI = on(2, 'Income');
  return (
    <AbsoluteFill>
      <Bg />
      {S(2, 'impact', tI, 0.15)}
      <Kicker still={st > 1} title="पैसा थोरै, जरुरी खर्च धेरै">THE FUNDAMENTAL PROBLEM</Kicker>
      {tiles.map((t, i) => (
        <F key={t} at={st === 1 ? 2 + i * 5 : null} x={150 + i * 195} y={540}>
          <Art name={`icons/${t}`} w={172} />
        </F>
      ))}
      <F at={st === 1 ? 6 : null} x={CX} y={920}>
        <Art name="characters/ramesh_bills_stress" h={380} float={2} />
      </F>
      <F at={on(1, 'मात्र', 1, -6)} x={CX} y={st === 1 ? 1240 : 1380}>
        <T s={st === 1 ? 44 : 32} c={st === 1 ? IVORY : SAGE}>
          Not merely a savings problem.
        </T>
      </F>
      <F at={tI - 4} x={CX} y={1240}>
        <Box w={820} pad="20px 30px 14px" style={{textAlign: 'center', border: `2px solid ${NEG}`, background: 'rgba(120,30,20,0.35)'}}>
          <T s={64} c={NEG}>
            INCOME INSUFFICIENCY
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 5. human capital: training (s08)
const WcSkill: React.FC = () => {
  const {at} = useBoard(8);
  const chain: [string, string, number][] = [
    ['KNOWLEDGE', 'icons/training_certificate', at('निःशुल्क') - 4],
    ['SKILLS', 'icons/tools_laptop', at('प्राविधिक')],
    ['EARNING CAPACITY', 'icons/job_contract', at('तालिम') + 6],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="rise" at={at('तालिम') - 6} volume={0.12} />
      <Kicker title="कामसँगै निःशुल्क तालिम">HUMAN CAPITAL DEVELOPMENT</Kicker>
      <F at={2} x={CX} y={700}>
        <Art name="characters/ramesh_training" h={420} float={2} />
      </F>
      {chain.map(([t, img, a], i) => (
        <React.Fragment key={t}>
          <F at={a} x={200 + i * 315} y={1160}>
            <div style={{width: 270, textAlign: 'center'}}>
              <div style={{height: 150, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
                <Art name={img} h={i === 1 ? 110 : 150} />
              </div>
              <T s={28} c={i === 2 ? GOLD : IVORY} style={{marginTop: 12, whiteSpace: 'normal'}}>
                {t}
              </T>
            </div>
          </F>
          {i < 2 && (
            <F at={chain[i + 1][2] - 4} x={357 + i * 315} y={1120}>
              <T s={44} c={GOLD}>
                →
              </T>
            </F>
          )}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 6. income expansion (s09-10)
const WcIncome: React.FC = () => {
  const {f, on, st} = useBoard(9);
  const S = useS(st);
  const t45 = on(1, '45');
  const tH = on(2, 'Human');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'rise', t45 - 18, 0.13)}
      {S(1, 'ding', t45 + 8, 0.14)}
      {S(2, 'impact', tH, 0.12)}
      <Kicker still={st > 1} title="नयाँ सीप, राम्रो रोजगारी">INCOME EXPANSION</Kicker>
      <F at={on(1, 'रोजगारीको', 1, -8)} x={300} y={800}>
        <Art name="characters/ramesh_job_offer" h={440} float={2} />
      </F>
      <F at={on(1, 'आम्दानी', 1, -6)} x={740} y={640}>
        <Box w={400} gold pad="20px 24px 14px" style={{textAlign: 'center'}}>
          <T s={24} c={SAGE} w={600}>
            MONTHLY INCOME
          </T>
          <T s={30} c={SAGE} style={{textDecoration: f > t45 + 10 || st > 1 ? 'line-through' : undefined}}>
            Rs. 30,000
          </T>
          <T s={58} c={GOLD}>
            {st === 1 ? <Count from={30000} to={45000} at={t45} /> : rs(45000)}
          </T>
        </Box>
      </F>
      <F at={t45 + 14} x={740} y={830}>
        <Tag c={POS} s={32}>
          +50% INCOME GROWTH
        </Tag>
      </F>
      <F at={tH - 4} x={CX} y={1250}>
        <Box w={860} gold pad="20px 26px 14px" style={{textAlign: 'center'}}>
          <T s={24} c={SAGE} w={600}>
            FINANCE TERM
          </T>
          <T s={54} c={GOLD}>
            HUMAN CAPITAL DEVELOPMENT
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 7. before vs after: surplus (s11-12)
const Card: React.FC<{title: string; c: string; rows: [string, string, string, number][]}> = ({title, c, rows}) => (
  <Box w={410} pad="18px 24px 12px" style={{border: `1.5px solid ${c}99`}}>
    <T s={30} c={c} style={{textAlign: 'center', marginBottom: 6}}>
      {title}
    </T>
    {rows.map(([l, v, col, o], i) => (
      <Row key={l} l={l} v={v} c={col} s={i === 2 ? 38 : 32} line={i === 2} o={o} />
    ))}
  </Box>
);
const WcSurplus: React.FC = () => {
  const {f, on, st} = useBoard(11);
  const S = useS(st);
  const t35 = on(1, '35');
  const t10 = on(2, '10');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'whoosh_rev', 0, 0.14)}
      {S(1, 'tick', t35, 0.24)}
      {S(2, 'ding', t10 + 4, 0.18)}
      <Kicker still={st > 1} title="खर्च बढ्यो, तर बचत सुरु भयो">SURPLUS CREATION</Kicker>
      <F at={st === 1 ? 2 : null} x={270} y={680}>
        <Card
          title="BEFORE"
          c={NEG}
          rows={[
            ['Income', '30,000', IVORY, 1],
            ['Expenses', '32,000', IVORY, 1],
            ['Surplus', '−2,000', NEG, 1],
          ]}
        />
      </F>
      <F at={st === 1 ? 8 : null} x={CX} y={680}>
        <T s={50} c={GOLD}>
          →
        </T>
      </F>
      <F at={st === 1 ? 10 : null} x={760} y={680}>
        <Card
          title="AFTER"
          c={POS}
          rows={[
            ['Income', '45,000', IVORY, 1],
            ['Expenses', '35,000', IVORY, st === 1 ? ramp(f, t35 - 4, t35 + 6) : 1],
            ['Surplus', '+10,000', POS, st === 2 ? ramp(f, t10 - 4, t10 + 6) : 0],
          ]}
        />
      </F>
      <F at={on(2, '10', 1, 6)} x={330} y={1150}>
        <Art name="icons/savings_jar" h={250} />
      </F>
      <F at={on(2, 'बचत', 1, -4)} x={700} y={1150}>
        <div style={{textAlign: 'left', width: 420}}>
          <T s={28} c={SAGE} w={600}>
            MONTHLY SAVINGS
          </T>
          <T s={64} c={GOLD}>
            Rs. 10,000
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. annual: deficit -> capital formation (s13-14)
const WcAnnual: React.FC = () => {
  const {f, on, st} = useBoard(13);
  const S = useS(st);
  const t24 = on(1, '24');
  const tA = on(1, 'एक');
  const months = st === 1 ? Math.min(12, Math.max(0, (f - 4) / ((tA - 4) / 12))) : 12;
  const tC = on(2, 'Capital');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'tick', t24, 0.24)}
      {S(1, 'ding', tA + 6, 0.18)}
      {S(2, 'impact', tC, 0.12)}
      <Kicker still={st > 1} title="12 महिनाको हिसाब">ANNUAL TRANSFORMATION</Kicker>
      <F at={st === 1 ? 2 : null} x={CX} y={560}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 128px)', gap: 12}}>
          {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].map((m, i) => {
            const p = Math.max(0, Math.min(1, months - i));
            return (
              <div key={m} style={{height: 62, borderRadius: 8, border: `1.5px solid ${p > 0.5 ? GOLD : 'rgba(245,243,233,0.18)'}`, background: `rgba(212,175,55,${0.22 * p})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 24, color: p > 0.5 ? CHAMP : MUTED}}>
                {m}
              </div>
            );
          })}
        </div>
      </F>
      <F at={t24 - 4} x={CX} y={800}>
        <Box w={840} pad="14px 28px 8px" style={{border: `1.5px solid ${NEG}88`}}>
          <Row l="BEFORE · Annual Deficit" v={<span>−2,000 × 12 = {rs(-24000)}</span>} c={NEG} s={34} />
        </Box>
      </F>
      <F at={tA - 4} x={CX} y={950}>
        <Box w={840} gold pad="14px 28px 8px">
          <Row l="AFTER · Annual Savings" v={<span>10,000 × 12 = {rs(120000)}</span>} c={GOLD} s={34} />
        </Box>
      </F>
      <F at={on(1, 'बचत', 1, -4)} x={300} y={1250}>
        <Art name="characters/ramesh_savings_12months" h={300} float={2} />
      </F>
      <F at={tC - 4} x={740} y={1250}>
        <Box w={400} gold pad="18px 20px 12px" style={{textAlign: 'center'}}>
          <T s={46} c={GOLD}>
            CAPITAL
          </T>
          <T s={46} c={GOLD}>
            FORMATION
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. two years: 10,000 x 24 (s15)
const WcAccum: React.FC = () => {
  const {f, at} = useBoard(15);
  const tEnd = at('चालीस');
  const n = Math.min(24, Math.max(0, ((f - 4) / (tEnd - 4)) * 24));
  const coins = [];
  for (let i = 0; i < Math.ceil(n); i++) {
    const p = Math.min(1, n - i);
    const col = i < 12 ? 0 : 1;
    const k = i % 12;
    const x = col ? 700 : 330;
    const y = 1060 - k * 24 - (1 - p) * 60;
    coins.push(
      <g key={i} opacity={p}>
        <ellipse cx={x} cy={y + 10} rx={92} ry={24} fill="#9C7A1E" />
        <rect x={x - 92} y={y - 4} width={184} height={14} fill="#B8901F" />
        <ellipse cx={x} cy={y - 4} rx={92} ry={24} fill={GOLD} stroke={CHAMP} strokeWidth={2} />
      </g>,
    );
  }
  const sounds = [3, 7, 11, 15, 19, 23].map((i) => 4 + ((tEnd - 4) * i) / 24);
  return (
    <AbsoluteFill>
      <Bg />
      {sounds.map((t, i) => (
        <Sfx key={i} name="coin" at={Math.round(t)} volume={0.08} />
      ))}
      <Sfx name="ding" at={tEnd + 6} volume={0.16} />
      <Kicker title="दुई वर्षको बचत">TWO YEARS OF ACCUMULATION</Kicker>
      <F at={2} x={CX} y={480}>
        <T s={46}>
          Rs. 10,000 × <span style={{color: GOLD}}>{Math.max(1, Math.ceil(n))}</span>
          <span style={{color: SAGE}}> / 24 months</span>
        </T>
      </F>
      <Svg>{coins}</Svg>
      <F at={4} x={330} y={1130}>
        <T s={28} c={SAGE} w={600}>
          YEAR 1 · 120,000
        </T>
      </F>
      <F at={4 + (tEnd - 4) / 2} x={700} y={1130}>
        <T s={28} c={SAGE} w={600}>
          YEAR 2 · 120,000
        </T>
      </F>
      <F at={tEnd - 6} x={CX} y={1260}>
        <Box w={760} gold pad="16px 26px 10px" style={{textAlign: 'center'}}>
          <T s={58} c={GOLD}>
            = Rs. 240,000
          </T>
        </Box>
      </F>
      <Note at={tEnd + 10} y={1390} wrap>
        Assumes Rs. 10,000 saved every month, no withdrawals and no repayment of earlier debt.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. allocation 100,000 / 140,000 (s16)
const WcAlloc: React.FC = () => {
  const {f, at} = useBoard(16);
  const tR = at('एक');
  const tB = at('बाँकी');
  const tU = at('उपकरणमा');
  const W = 840;
  const a = ramp(f, tR + 4, tR + 26);
  const b = ramp(f, tB, tB + 26);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="tick" at={tR + 4} volume={0.22} />
      <Sfx name="coin" at={at('लगानी')} volume={0.16} />
      <Kicker title="बचतको बाँडफाँड">CAPITAL ALLOCATION</Kicker>
      <F at={2} x={CX} y={480}>
        <div style={{width: W}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <T s={26} c={SAGE} w={600}>
              TOTAL CAPITAL
            </T>
            <T s={40} c={GOLD}>
              Rs. 240,000
            </T>
          </div>
          <div style={{position: 'relative', height: 64, marginTop: 10, borderRadius: 8, overflow: 'hidden', background: 'rgba(212,175,55,0.18)', border: `1.5px solid ${GOLD}66`}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W * (100 / 240) * a, background: POS, opacity: 0.85}} />
            <div style={{position: 'absolute', left: W * (100 / 240), top: 0, bottom: 0, width: W * (140 / 240) * b, background: GOLD, opacity: 0.9}} />
            <div style={{position: 'absolute', left: 0, width: W * (100 / 240), top: 16, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 28, color: BG1, opacity: a}}>42%</div>
            <div style={{position: 'absolute', left: W * (100 / 240), width: W * (140 / 240), top: 16, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 28, color: BG1, opacity: b}}>58%</div>
          </div>
        </div>
      </F>
      <F at={at('आकस्मिक') - 6} x={280} y={850}>
        <div style={{textAlign: 'center', width: 400}}>
          <Art name="icons/emergency_shield" h={260} style={{margin: '0 auto'}} />
          <T s={30} style={{marginTop: 14}}>
            EMERGENCY RESERVE
          </T>
          <T s={46} c={POS}>
            Rs. 100,000
          </T>
        </div>
      </F>
      <F at={tU - 6} x={760} y={850}>
        <div style={{textAlign: 'center', width: 420}}>
          <Art name="icons/equipment_tools" h={240} style={{margin: '0 auto'}} />
          <T s={30} style={{marginTop: 30}}>
            PRODUCTIVE EQUIPMENT
          </T>
          <T s={46} c={GOLD}>
            Rs. 140,000
          </T>
        </div>
      </F>
      <F at={at('लगानी') + 4} x={CX} y={1250}>
        <T s={48}>
          <span style={{color: POS}}>Security</span> + <span style={{color: GOLD}}>Productive Investment</span>
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11. additional income (s17)
const WcExtra: React.FC = () => {
  const {at} = useBoard(17);
  const t8 = at('आठ');
  const items = ['EQUIPMENT', 'SKILLS', 'CUSTOMERS'];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="ding" at={t8 + 6} volume={0.2} />
      <Kicker title="उपकरण + सीप + ग्राहक">ADDITIONAL INCOME</Kicker>
      <F at={2} x={CX} y={650}>
        <Art name="characters/ramesh_counter_customer" w={640} />
      </F>
      <F at={6} x={CX} y={930}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          {items.map((t, i) => (
            <React.Fragment key={t}>
              {i > 0 && (
                <T s={40} c={GOLD}>
                  +
                </T>
              )}
              <Tag c={IVORY} s={30}>
                {t}
              </Tag>
            </React.Fragment>
          ))}
        </div>
      </F>
      <F at={t8 - 10} x={CX} y={1020}>
        <T s={44} c={GOLD}>
          ↓
        </T>
      </F>
      <F at={t8 - 4} x={CX} y={1160}>
        <Box w={820} gold pad="18px 28px 12px" style={{textAlign: 'center'}}>
          <T s={26} c={SAGE} w={600}>
            ADDITIONAL MONTHLY NET INCOME
          </T>
          <T s={64} c={GOLD}>
            + Rs. 8,000
          </T>
        </Box>
      </F>
      <F at={t8 + 12} x={CX} y={1310}>
        <Tag c={SAGE} s={24}>
          Illustrative assumption, not guaranteed
        </Tag>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 12. labour income -> productive ownership (s18-19)
const WcOwn: React.FC = () => {
  const {on, st} = useBoard(18);
  const S = useS(st);
  const tP = on(2, 'Productive');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh_lo', 0, 0.15)}
      {S(2, 'impact', tP, 0.14)}
      <Kicker still={st > 1} title="श्रम मात्र होइन, स्वामित्व पनि">THE TRANSFORMATION</Kicker>
      <F at={st === 1 ? 2 : null} x={CX} y={820}>
        <div style={{width: 2, height: 600, background: `${GOLD}55`}} />
      </F>
      <F at={on(1, 'श्रमले', 1, -6)} x={275} y={620}>
        <div style={{textAlign: 'center', width: 400}}>
          <T s={26} c={SAGE} w={600} style={{marginBottom: 10}}>
            BEFORE
          </T>
          <Art name="characters/ramesh_worker_cap" h={300} style={{margin: '0 auto'}} />
        </div>
      </F>
      <F at={on(1, 'श्रमले', 1, 4)} x={275} y={930}>
        <Box w={400} pad="14px 18px 8px" style={{textAlign: 'center'}}>
          <T s={30}>Employment Income</T>
          <T s={22} c={SAGE} w={600}>
            depends on one job
          </T>
        </Box>
      </F>
      <F at={on(1, 'स्वामित्व', 1, -6)} x={760} y={620}>
        <div style={{textAlign: 'center', width: 420}}>
          <T s={26} c={GOLD} style={{marginBottom: 10}}>
            AFTER
          </T>
          <Art name="characters/ramesh_customers_queue" h={250} style={{margin: '25px auto 25px'}} />
        </div>
      </F>
      <F at={on(1, 'सम्पत्तिले', 1, -4)} x={760} y={930}>
        <Box w={420} gold pad="14px 18px 8px" style={{textAlign: 'center'}}>
          <T s={28}>Employment Income</T>
          <T s={28} c={GOLD}>
            + Business Income
          </T>
        </Box>
      </F>
      <F at={on(1, 'कमाउन', 1, -6)} x={CX} y={1120}>
        <T s={38} c={CHAMP}>
          From Labour Income → Productive Ownership
        </T>
      </F>
      <F at={tP - 4} x={CX} y={1260}>
        <Box w={860} gold pad="18px 26px 12px" style={{textAlign: 'center'}}>
          <T s={54} c={GOLD}>
            PRODUCTIVE ASSET OWNERSHIP
          </T>
        </Box>
      </F>
      <Note at={on(2, 'Ownership', 1, 4)} y={1390}>
        Equipment earns only with his skill, his work and real customer demand.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13. reinvestment cycle (s20-21)
const WcCompound: React.FC = () => {
  const {f, on, st} = useBoard(20);
  const S = useS(st);
  const C = {x: CX, y: 810};
  const R = 290;
  const nodes: [string, number, number, number][] = [
    ['ADDITIONAL INCOME', 0, -1, on(1, 'अतिरिक्त')],
    ['REINVESTMENT', 1, 0, on(1, 'पुनः')],
    ['PRODUCTIVE CAPACITY', 0, 1, on(1, 'क्षमता')],
    ['POTENTIAL ADDITIONAL INCOME', -1, 0, on(1, 'विस्तार')],
  ];
  const spin = f * 0.6 + (st - 1) * 92;
  const grow = 1 + 0.06 * (st === 1 ? ramp(f, on(1, 'विस्तार'), on(1, 'विस्तार') + 40) : 1);
  const tC = on(2, 'Compounding');
  return (
    <AbsoluteFill>
      <Bg />
      {S(2, 'ding', tC + 4, 0.18)}
      <Kicker still={st > 1} title="आम्दानीको केही भाग फेरि लगानी">REINVESTMENT</Kicker>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${grow})`, transformOrigin: `${C.x}px ${C.y}px`}}>
        <Svg>
          <circle cx={C.x} cy={C.y} r={R} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="10 14" strokeDashoffset={-spin} />
        </Svg>
        <F at={st === 1 ? 4 : null} x={C.x} y={C.y}>
          <div style={{transform: `rotate(${spin * 0.25}deg)`}}>
            <Art name="icons/reinvest_cycle_arrows" h={230} shadow={false} />
          </div>
        </F>
        {nodes.map(([t, dx, dy, a], i) => (
          <F key={t} at={a - 6} x={C.x + dx * R * (dx ? 0.95 : 1)} y={C.y + dy * R}>
            <Box w={dx ? 270 : 340} gold={i === 3} pad="12px 14px 6px" style={{textAlign: 'center'}}>
              <T s={26} c={i === 3 ? GOLD : IVORY} style={{whiteSpace: 'normal'}}>
                {t}
              </T>
            </Box>
          </F>
        ))}
      </div>
      <F at={tC - 4} x={CX} y={1300}>
        <Box w={860} gold pad="18px 26px 12px" style={{textAlign: 'center'}}>
          <T s={50} c={GOLD}>
            REINVESTMENT & COMPOUNDING
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 14. opportunity matters (s22-23)
const WcOpportunity: React.FC = () => {
  const {on, st} = useBoard(22);
  const S = useS(st);
  const tiles: [string, number, number][] = [
    ['tile_fin_discipline', 0, on(1, 'अनुशासनले', 1, -4)],
    ['tile_edu_training', 1, on(2, 'सीप', 1, -4)],
    ['tile_employment', 2, on(2, 'रोजगारी', 1, -4)],
    ['tile_market_demand', 3, on(2, 'बजारको', 1, -4)],
  ];
  const pos = [
    [250, 560],
    [780, 560],
    [250, 980],
    [780, 980],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh_lo', 0, 0.13)}
      {tiles.map(([t, , a], i) => (i === 0 ? null : <React.Fragment key={t}>{S(2, 'tick', a + 4, 0.2)}</React.Fragment>))}
      <Kicker still={st > 1} title="अनुशासन + अवसर">BEYOND PERSONAL DISCIPLINE</Kicker>
      <F at={st === 1 ? 4 : null} x={CX} y={780}>
        <Art name="characters/ramesh_worker_cap" h={360} float={2} />
      </F>
      {tiles.map(([t, p, a]) => (
        <F key={t} at={a} x={pos[p][0]} y={pos[p][1]}>
          <Art name={`icons/${t}`} w={250} />
        </F>
      ))}
      <F at={on(1, 'मात्र', 1, -4)} x={CX} y={1200}>
        <T s={34} c={SAGE} w={600}>
          Personal effort + Access to opportunity
        </T>
      </F>
      <F at={on(2, 'महत्वपूर्ण', 1, -6)} x={CX} y={1320}>
        <Art name="icons/banner_opportunity" w={560} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 15. the revelation (s24-26)
const WcReveal: React.FC = () => {
  const {f, on, st, dur} = useBoard(24);
  const S = useS(st);
  const dark = st === 1 ? ramp(f, 0, dur) * 0.3 : st === 2 ? 0.3 + 0.25 * ramp(f, 0, dur) : 0.6;
  const tS = on(3, 'Surplus');
  const tNo = on(2, 'हुँदैन', 1, -6);
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{background: `rgba(2,14,11,${dark})`}} />
      {S(1, 'swoosh', 0, 0.13)}
      {S(2, 'tick', tNo + 6, 0.2)}
      {S(2, 'rise', dur - 24, 0.16)}
      {S(3, 'impact', tS, 0.2)}
      {st < 3 && (
        <>
          <F at={on(1, 'गहिरो', 1, -6)} x={CX} y={st === 1 ? 760 : 480}>
            <div style={{textAlign: 'center'}}>
              <T s={st === 1 ? 40 : 28} c={GOLD} style={{letterSpacing: 5}}>
                A DEEP ECONOMIC TRUTH
              </T>
              <T s={st === 1 ? 70 : 44} style={{marginTop: 6}}>
                एउटा गहिरो आर्थिक सत्य
              </T>
            </div>
          </F>
          <F at={on(2, 'गरिबीबाट', 1, -6)} x={CX} y={760}>
            <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
              <Tag c={SAGE} s={34}>
                POVERTY
              </Tag>
              <svg width={220} height={30}>
                <line x1={0} y1={15} x2={200 * ramp(f, on(2, 'गरिबीबाट'), on(2, 'यात्रा') + 10)} y2={15} stroke={GOLD} strokeWidth={4} />
                <path d="M196 4 L216 15 L196 26" fill="none" stroke={GOLD} strokeWidth={4} opacity={ramp(f, on(2, 'यात्रा'), on(2, 'यात्रा') + 10)} />
              </svg>
              <Tag c={GOLD} s={34}>
                PROSPERITY
              </Tag>
            </div>
          </F>
          <F at={on(2, 'Compounding', 1, -4)} x={CX} y={1000}>
            <div style={{position: 'relative', textAlign: 'center'}}>
              <T s={30} c={SAGE} w={600}>
                It does not begin with
              </T>
              <T s={60}>COMPOUNDING</T>
              <div style={{position: 'absolute', left: -20, right: -20, top: 74, height: 6, background: NEG, transformOrigin: 'left', transform: `scaleX(${ramp(f, tNo, tNo + 10)})`}} />
            </div>
          </F>
        </>
      )}
      {st === 3 && (
        <F at={0} x={CX} y={820} dur={12}>
          <div style={{textAlign: 'center'}}>
            <T s={76}>WEALTH CREATION</T>
            <T s={50} c={SAGE} style={{margin: '8px 0'}}>
              BEGINS WITH
            </T>
            <div style={{opacity: ramp(f, tS - 4, tS + 6), transform: `scale(${1.12 - 0.12 * ramp(f, tS - 4, tS + 12)})`}}>
              <T s={92} c={GOLD} style={{textShadow: `0 0 30px rgba(212,175,55,0.45)`}}>
                SURPLUS CREATION
              </T>
            </div>
          </div>
        </F>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 16. the journey (s27)
const WcJourney: React.FC = () => {
  const {f, at} = useBoard(27);
  const rev = ramp(f, 4, at('होइन'));
  const steps = ['Skills', 'Income', 'Capital', 'Assets', 'Wealth'];
  const t0 = at('कमाएको');
  const tE = at('परिवर्तन');
  return (
    <AbsoluteFill>
      <Bg />
      {steps.map((s, i) => (
        <Sfx key={s} name="tick" at={Math.round(t0 + ((tE - t0) * i) / 4)} volume={0.16} />
      ))}
      <Sfx name="ding" at={at('क्षमता', 2)} volume={0.16} />
      <Kicker title="सम्पत्ति निर्माणको यात्रा">THE WEALTH CREATION JOURNEY</Kicker>
      <F at={2} x={CX} y={650}>
        <div style={{clipPath: `inset(${(1 - rev) * 100}% 0 0 0)`}}>
          <Art name="characters/ramesh_staircase" w={540} />
        </div>
      </F>
      <F at={t0 - 6} x={CX} y={1000}>
        <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
          {steps.map((s, i) => {
            const a = t0 + ((tE - t0) * i) / 4;
            const o = ramp(f, a - 4, a + 8);
            return (
              <React.Fragment key={s}>
                {i > 0 && <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: GOLD, opacity: o}}>→</span>}
                <div style={{opacity: o, fontFamily: FONT, fontWeight: 700, fontSize: 28, color: i === 4 ? BG1 : IVORY, background: i === 4 ? GOLD : 'rgba(18,76,59,0.9)', border: `1.5px solid ${GOLD}`, borderRadius: 30, padding: '8px 18px 2px'}}>{s}</div>
              </React.Fragment>
            );
          })}
        </div>
      </F>
      <F at={tE} x={CX} y={1260}>
        <Art name="characters/ramesh_family_shop" h={290} float={2} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 17. outro (s28)
const WcOutro: React.FC = () => {
  const f = useCurrentFrame();
  const sep = ramp(f, 24, 56);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: BG1}} />
      <Sfx name="ding" at={26} volume={0.14} />
      <div style={{position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, border: `1.5px solid rgba(212,175,55,${0.6 * ramp(f, 0, 30)})`}} />
      <F at={6} x={CX + 25} y={780} dur={30}>
        <div style={{textAlign: 'center'}}>
          <Logo size={110} style={{margin: '0 auto 34px'}} />
          <T s={68} c={GOLD} style={{letterSpacing: 8}}>
            GROWTH GRANTHA
          </T>
          <div style={{width: 420 * sep, height: 1.5, background: GOLD, margin: '24px auto'}} />
          <T s={32} c={CHAMP} w={600} style={{letterSpacing: 8}}>
            BEYOND THE NUMBERS
          </T>
        </div>
      </F>
      <F at={50} x={CX + 25} y={1140} dur={30}>
        <T s={24} c={SAGE} w={600}>
          Hypothetical case study for financial education.
        </T>
      </F>
    </AbsoluteFill>
  );
};

export const WEALTH_SCENES: Record<string, React.FC> = {
  'wc-hook': WcHook,
  'wc-case': WcCase,
  'wc-deficit': WcDeficit,
  'wc-problem': WcProblem,
  'wc-skill': WcSkill,
  'wc-income': WcIncome,
  'wc-surplus': WcSurplus,
  'wc-annual': WcAnnual,
  'wc-accum': WcAccum,
  'wc-alloc': WcAlloc,
  'wc-extra': WcExtra,
  'wc-own': WcOwn,
  'wc-compound': WcCompound,
  'wc-opportunity': WcOpportunity,
  'wc-reveal': WcReveal,
  'wc-journey': WcJourney,
  'wc-outro': WcOutro,
};
