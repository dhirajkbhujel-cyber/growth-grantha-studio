import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';
import {Bg, BG1, Box, CHAMP, CX, F, GOLD, Icon, IVORY, Kicker, MUTED, NEG, Note, Pill, POS, SAGE, Svg, T} from '../ham/Scenes';

/**
 * Is Your Business Really Profitable? Accounting vs Economic Profit - ep-* (13 boards), CFO Perspective series.
 * Illustrative, before tax (checked): capital 1 cr; accounting profit 15 L (15%); owner's labour 1 L x 12 = 12 L
 * (not already expensed); capital return 3 L = 3%; alt. return 6% -> opportunity cost 6 L; economic profit -3 L;
 * economic break-even 18 L. Economic loss is not an accounting loss or cash outflow; not a formal EVA.
 */
const rs = (n: number) => `${n < 0 ? '−' : ''}Rs. ${Math.round(Math.abs(n)).toLocaleString('en-IN')}`;
const Count: React.FC<{to: number; at: number; dur?: number; from?: number; sign?: boolean}> = ({to, at, dur = 26, from = 0, sign}) => {
  const f = useCurrentFrame();
  const v = interpolate(ramp(f, at, at + dur), [0, 1], [from, to]);
  return <>{sign && v > 0 ? '+ ' : ''}{rs(v)}</>;
};
const Row: React.FC<{l: React.ReactNode; v: React.ReactNode; c?: string; s?: number; line?: boolean; o?: number}> = ({l, v, c = IVORY, s = 32, line, o = 1}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 0 4px', borderTop: line ? `1.5px solid ${GOLD}` : undefined, opacity: o}}>
    <T s={s * 0.8} c={SAGE} w={600}>
      {l}
    </T>
    <T s={s} c={c}>
      {v}
    </T>
  </div>
);
const Clock: React.FC<{s?: number; h?: number; c?: string}> = ({s = 64, h = 10, c = GOLD}) => {
  const a = ((h % 12) / 12) * 360;
  const m = ((h % 1) * 360) | 0;
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" stroke={c} strokeLinecap="round">
      <circle cx={32} cy={32} r={27} strokeWidth={3} />
      {Array.from({length: 12}).map((_, i) => {
        const r = (i / 12) * Math.PI * 2;
        return <line key={i} x1={32 + Math.sin(r) * 22} y1={32 - Math.cos(r) * 22} x2={32 + Math.sin(r) * 25} y2={32 - Math.cos(r) * 25} strokeWidth={2} />;
      })}
      <line x1={32} y1={32} x2={32 + Math.sin((a * Math.PI) / 180) * 13} y2={32 - Math.cos((a * Math.PI) / 180) * 13} strokeWidth={3.5} />
      <line x1={32} y1={32} x2={32 + Math.sin((m * Math.PI) / 180) * 19} y2={32 - Math.cos((m * Math.PI) / 180) * 19} strokeWidth={2.5} />
    </svg>
  );
};
const Coins: React.FC<{s?: number; c?: string}> = ({s = 64, c = GOLD}) => (
  <svg width={s} height={s} viewBox="0 0 64 64" fill="none" stroke={c} strokeWidth={3}>
    <ellipse cx={26} cy={18} rx={16} ry={6} />
    <path d="M10 18 v8 c0 3 7 6 16 6 s16 -3 16 -6 v-8" />
    <path d="M10 30 v8 c0 3 7 6 16 6" />
    <ellipse cx={42} cy={40} rx={14} ry={5} />
    <path d="M28 40 v8 c0 3 6 5 14 5 s14 -2 14 -5 v-8" />
  </svg>
);
const Bust: React.FC<{c?: string; s?: number}> = ({c = IVORY, s = 100}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx={50} cy={34} r={17} fill="none" stroke={c} strokeWidth={3} />
    <path d="M18 92 C20 66 34 58 50 58 C66 58 80 66 82 92" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

// ------------------------------------------------------------ 1. shock (s01-02)
const EpShock: React.FC = () => {
  const {f, on, st} = useBoard(1);
  const t15 = on(1, '15');
  const t3 = on(2, '3');
  const tH = on(2, 'भन्दा');
  const z = 1 + 0.04 * ramp(f, 0, 200);
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{transform: `scale(${st > 1 ? 1.04 : z})`}}>
        <F at={on(1)} x={CX} y={300}>
          <T s={26} c={GOLD} style={{letterSpacing: 4}}>
            ANNUAL STATEMENT · FY RESULT
          </T>
        </F>
        <F at={t15 - 6} x={CX} y={520}>
          <Box w={820} gold pad="28px 36px 20px">
            <T s={28} c={SAGE} w={600} style={{letterSpacing: 2}}>
              ACCOUNTING PROFIT
            </T>
            <T s={86} c={GOLD}>
              <Count to={1500000} at={t15} dur={30} sign />
            </T>
          </Box>
        </F>
        <F at={t3 - 6} x={CX} y={790}>
          <Box w={820} pad="28px 36px 20px" style={{border: `1.5px solid ${NEG}88`}}>
            <T s={28} c={SAGE} w={600} style={{letterSpacing: 2}}>
              ECONOMIC PROFIT
            </T>
            <T s={86} c={NEG}>
              <Count to={-300000} at={t3} dur={26} />
            </T>
          </Box>
        </F>
        <F at={tH} x={CX} y={1090} dur={20}>
          <div style={{textAlign: 'center'}}>
            <T s={62}>
              <span style={{color: GOLD}}>15 लाख नाफा</span> कि
            </T>
            <T s={62} c={NEG}>
              3 लाख घाटा?
            </T>
          </div>
        </F>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. two hidden costs (s03)
const EpHidden: React.FC = () => {
  const {at} = useBoard(3);
  const lines: [string, string][] = [
    ['Revenue', '✓'],
    ['Cost of Goods Sold', '✓'],
    ['Operating Expenses', '✓'],
    ['Net Profit', '✓'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Profit & Loss Statement मा नदेखिने">BUSINESS OWNERS MISS</Kicker>
      <F at={0} x={CX} y={590}>
        <Box w={820} pad="20px 32px 14px" style={{opacity: 0.75}}>
          {lines.map(([l]) => (
            <div key={l} style={{display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid rgba(245,243,233,0.08)'}}>
              <T s={28} c={SAGE} w={600}>
                {l}
              </T>
              <div style={{width: 160, height: 10, marginTop: 12, background: 'rgba(245,243,233,0.18)', borderRadius: 4}} />
            </div>
          ))}
        </Box>
      </F>
      <F at={at('दुईवटा')} x={CX} y={850}>
        <T s={34} c={GOLD} style={{letterSpacing: 3}}>
          TWO HIDDEN ECONOMIC COSTS
        </T>
      </F>
      <F at={at('समयको')} x={CX} y={1000}>
        <Box w={820} gold pad="20px 30px 14px" style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <T s={44} c={MUTED}>
            01
          </T>
          <Clock s={64} />
          <T s={42} c={GOLD}>
            Cost of Owner's Time
          </T>
        </Box>
      </F>
      <F at={at('पैसाको')} x={CX} y={1160}>
        <Box w={820} gold pad="20px 30px 14px" style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <T s={44} c={MUTED}>
            02
          </T>
          <Coins s={64} />
          <T s={42} c={GOLD}>
            Cost of Owner's Capital
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. capital (s04)
const EpCapital: React.FC = () => {
  const {f, at} = useBoard(4);
  const t = at('1');
  const tFlow = at('लगानी');
  const nodes = ['Inventory', 'Equipment', 'Office', 'Operations'];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="मानौँ, एउटा व्यवसाय">THE BUSINESS</Kicker>
      <F at={t - 4} x={CX} y={560}>
        <Box w={760} gold pad="26px 34px 18px" style={{textAlign: 'center'}}>
          <T s={28} c={SAGE} w={600} style={{letterSpacing: 3}}>
            OWNER'S CAPITAL
          </T>
          <T s={84} c={GOLD}>
            <Count to={10000000} at={t} dur={30} />
          </T>
        </Box>
      </F>
      <Svg>
        {nodes.map((_, i) => {
          const x = 165 + i * 233;
          const p = ramp(f, tFlow + i * 5, tFlow + i * 5 + 22);
          return <path key={i} d={`M ${CX} 680 C ${CX} 780, ${x} 760, ${x} ${680 + 200 * p}`} fill="none" stroke={GOLD} strokeWidth={2.5} strokeDasharray="8 8" opacity={p} />;
        })}
      </Svg>
      {nodes.map((n, i) => (
        <F key={n} at={tFlow + 14 + i * 5} x={165 + i * 233} y={950}>
          <Box w={210} pad="22px 10px 16px" style={{textAlign: 'center'}}>
            <Icon k={i === 0 ? 'pvt' : i === 1 ? 'scale' : i === 2 ? 'bank' : 'shield'} s={56} c={IVORY} />
            <T s={26} style={{marginTop: 8}}>
              {n}
            </T>
          </Box>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4. owner's time (s05)
const EpTime: React.FC = () => {
  const {f, at, dur} = useBoard(5);
  const h = 8 + 10 * ramp(f, 4, dur - 6, (x) => x);
  const tasks = ['Customers', 'Staff', 'Suppliers', 'Inventory', 'Decisions'];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="हरेक दिन">OWNER'S TIME</Kicker>
      <F at={0} x={CX} y={620}>
        <Clock s={300} h={h} c={GOLD} />
      </F>
      <F at={at('8')} x={CX} y={900}>
        <T s={64}>
          <span style={{color: GOLD}}>8–10 Hours</span> Every Day
        </T>
      </F>
      <div style={{position: 'absolute', left: 80, top: 1010, width: 860, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14}}>
        {tasks.map((t, i) => (
          <div key={t} style={{opacity: ramp(f, at('घण्टा') + i * 5, at('घण्टा') + i * 5 + 14)}}>
            <Pill c={IVORY} s={26}>
              {t}
            </Pill>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 5. apparent success (s06)
const EpProfit: React.FC = () => {
  const {f, at} = useBoard(6);
  const t = at('15');
  const up = ramp(f, t + 14, t + 34);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="वर्षको अन्त्यमा">THE APPARENT SUCCESS</Kicker>
      <F at={0} x={CX} y={720}>
        <Box w={820} gold pad="30px 36px 22px">
          <T s={26} c={SAGE} w={600}>
            Annual Accounting Profit
          </T>
          <T s={80} c={GOLD}>
            <Count to={1500000} at={t} />
          </T>
          <div style={{height: 1, background: 'rgba(245,243,233,0.15)', margin: '16px 0'}} />
          <T s={26} c={SAGE} w={600}>
            Apparent Return on Capital
          </T>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <T s={80}>15%</T>
            <svg width={50} height={50} viewBox="0 0 50 50" style={{opacity: up, transform: `translateY(${(1 - up) * 12}px)`}}>
              <polygon points="25,6 46,40 4,40" fill={GOLD} />
            </svg>
          </div>
        </Box>
      </F>
      <Note at={t + 20} y={1050}>
        Before adjusting for owner's unpaid labour.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 6. value of time (s07)
const EpLabour: React.FC = () => {
  const {at} = useBoard(7);
  const tM = at('1');
  const t12 = at('12');
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="तपाईंको समयको मूल्य कति?">WHAT IS YOUR TIME WORTH?</Kicker>
      <F at={0} x={300} y={560}>
        <Box w={380} pad="20px 20px 14px" style={{textAlign: 'center'}}>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10}}>
            <Bust s={80} />
            <Icon k="pvt" s={54} c={SAGE} />
          </div>
          <T s={28}>आफ्नै व्यवसाय</T>
          <T s={22} c={SAGE} w={600}>
            Salary: Rs. 0 recorded
          </T>
        </Box>
      </F>
      <F at={at('अर्को')} x={730} y={560}>
        <Box w={380} gold pad="20px 20px 14px" style={{textAlign: 'center'}}>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10}}>
            <Bust s={80} c={GOLD} />
            <Icon k="bank" s={54} c={GOLD} />
          </div>
          <T s={28}>अर्को कम्पनीमा</T>
          <T s={22} c={SAGE} w={600}>
            Comparable managerial role
          </T>
        </Box>
      </F>
      <F at={tM} x={CX} y={890}>
        <Box w={820} pad="22px 34px 16px">
          <Row l="Monthly Labour Value" v={<Count to={100000} at={tM} />} />
          <Row l="× Months" v="× 12" o={1} />
          <Row l="Annual Labour Value" v={<Count to={1200000} at={t12} />} c={GOLD} s={40} line />
        </Box>
      </F>
      <F at={t12 + 8} x={CX} y={1130}>
        <Pill s={40}>COST OF OWNER'S TIME</Pill>
      </F>
      <Note at={t12 + 16} y={1260}>
        Illustrative assumption; not every owner can obtain this salary.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 7. labour vs capital (s08-09)
const EpSplit: React.FC = () => {
  const {f, on, st} = useBoard(8);
  const W = 820;
  const t15 = on(1, '15');
  const t12 = on(1, '12');
  const pBar = st > 1 ? 1 : ramp(f, t15 - 4, t15 + 20);
  const pDiv = st > 1 ? 1 : ramp(f, t12, t12 + 24);
  const t3 = on(2, '3');
  const sw = st >= 2 ? ramp(f, t3 + 12, t3 + 34) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="15 लाख नाफा भित्र के छ?">SEPARATE LABOUR FROM CAPITAL</Kicker>
      <F at={t15 - 6} x={130} y={520} anchor="left">
        <T s={26} c={SAGE} w={600}>
          Accounting Profit: Rs. 15 Lakh
        </T>
      </F>
      <div style={{position: 'absolute', left: 130, top: 560, width: W * pBar, height: 100, borderRadius: 8, overflow: 'hidden', display: 'flex'}}>
        <div style={{width: W * (1 - 0.2 * pDiv), height: 100, background: pDiv > 0 ? IVORY : GOLD, opacity: 0.92}} />
        <div style={{width: W * 0.2 * pDiv, height: 100, background: `linear-gradient(90deg, ${GOLD}, ${CHAMP})`}} />
      </div>
      <F at={t12 + 10} x={130} y={720} anchor="left">
        <div>
          <T s={24} c={SAGE} w={600}>
            80% · Owner's Labour Value
          </T>
          <T s={36}>Rs. 12 Lakh</T>
        </div>
      </F>
      <F at={t12 + 18} x={950} y={720} style={{transform: 'translate(-100%, -50%)', textAlign: 'right'}}>
        <div>
          <T s={24} c={SAGE} w={600}>
            20% · Return on Capital
          </T>
          <T s={36} c={GOLD}>
            Rs. 3 Lakh
          </T>
        </div>
      </F>
      <F at={on(1, 'मेहनतको')} x={CX} y={850}>
        <T s={34} c={CHAMP}>
          Your Salary Equivalent Is Not Your Capital Return.
        </T>
      </F>
      <F at={on(2)} x={CX} y={1070}>
        <Box w={820} pad="18px 32px 12px">
          <Row l="Accounting Profit" v="Rs. 15 Lakh" s={30} />
          <Row l="Less: Owner's Labour Value" v="− Rs. 12 Lakh" s={30} />
          <Row l="Remaining Return" v="Rs. 3 Lakh" c={GOLD} s={34} line />
          <Row l="Rs. 3 Lakh ÷ Rs. 1 Crore" v="= 3%" c={GOLD} s={34} />
        </Box>
      </F>
      <F at={t3 + 12} x={CX} y={1320}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <T s={30} c={SAGE} w={600}>
            ADJUSTED CAPITAL RETURN:
          </T>
          <div style={{position: 'relative'}}>
            <T s={44} c={SAGE}>
              15%
            </T>
            <div style={{position: 'absolute', left: -4, top: '50%', width: `${108 * sw}%`, height: 3, background: NEG}} />
          </div>
          <T s={64} c={GOLD} style={{opacity: sw}}>
            3%
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. opportunity cost (s10-11)
const EpAlt: React.FC = () => {
  const {f, on, st} = useBoard(10);
  const p = st > 1 ? 1 : ramp(f, 6, 30);
  const up = st >= 2 ? ramp(f, st > 2 ? -60 : -4, st > 2 ? -50 : 20) : 0;
  const t6 = on(2, '6');
  const tOC = on(2, 'Opportunity');
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="तपाईंको पूँजीको विकल्प">OPPORTUNITY COST</Kicker>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-130 * up}px) scale(${1 - 0.2 * up})`, transformOrigin: '50% 30%', opacity: 1 - 0.35 * up}}>
        <Svg>
          <path d={`M ${CX} 640 C ${CX} 720, 280 720, 280 ${640 + 180 * p}`} fill="none" stroke={IVORY} strokeOpacity={0.6} strokeWidth={3} />
          <path d={`M ${CX} 640 C ${CX} 720, 750 720, 750 ${640 + 180 * p}`} fill="none" stroke={GOLD} strokeWidth={3} />
        </Svg>
        <F at={on(1)} x={CX} y={560}>
          <Box w={360} gold pad="18px 24px 12px" style={{textAlign: 'center'}}>
            <T s={50} c={GOLD}>
              Rs. 1 Crore
            </T>
          </Box>
        </F>
        <F at={on(1) + 12} x={280} y={880}>
          <Box w={300} pad="18px 20px 12px" style={{textAlign: 'center'}}>
            <Icon k="pvt" s={50} />
            <T s={30}>Your Business</T>
          </Box>
        </F>
        <F at={on(1) + 18} x={750} y={880}>
          <Box w={340} pad="18px 20px 12px" style={{textAlign: 'center'}}>
            <Icon k="bank" s={50} c={GOLD} />
            <T s={30}>Alternative Investment</T>
          </Box>
        </F>
        <F at={on(1, 'सोच्नुहोस्')} x={CX} y={1050} out={st >= 2 ? -14 : undefined}>
          <T s={44}>YOUR CAPITAL HAS ALTERNATIVES.</T>
        </F>
      </div>
      <F at={on(2, 'अन्यत्र')} x={CX} y={1000}>
        <Box w={820} gold pad="22px 34px 16px">
          <Row l="Owner's Capital" v="Rs. 1,00,00,000" />
          <Row l="Illustrative Alternative Return" v={<span style={{opacity: ramp(f, t6, t6 + 12)}}>6% Per Year</span>} />
          <Row l="Annual Opportunity Cost" v={<Count to={600000} at={tOC} />} c={GOLD} s={42} line />
        </Box>
      </F>
      <F at={tOC + 6} x={CX} y={1220}>
        <div style={{textAlign: 'center'}}>
          <T s={40} c={GOLD}>
            OPPORTUNITY COST OF CAPITAL
          </T>
          <T s={30}>आफ्नै पैसाको पनि आर्थिक लागत हुन्छ।</T>
        </div>
      </F>
      <Note at={tOC + 14} y={1400}>
        Illustrative alternative return; not a current bank rate or guaranteed return.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. waterfall (s12)
const EpWaterfall: React.FC = () => {
  const {f, at} = useBoard(12);
  const K = 36; // px per lakh
  const Z = 1010; // zero line
  const steps: {l: string; v: number; from: number; to: number; c: string; t: number; tot?: boolean}[] = [
    {l: 'Accounting\nProfit', v: 15, from: 0, to: 15, c: GOLD, t: at('15'), tot: true},
    {l: "Owner's\nLabour", v: -12, from: 15, to: 3, c: IVORY, t: at('12')},
    {l: 'Capital\nReturn', v: 3, from: 0, to: 3, c: GOLD, t: at('12') + 22, tot: true},
    {l: 'Opportunity\nCost', v: -6, from: 3, to: -3, c: IVORY, t: at('6')},
    {l: 'Economic\nProfit', v: -3, from: 0, to: -3, c: NEG, t: at('3'), tot: true},
  ];
  const tEnd = at('Economic');
  const fin = ramp(f, tEnd, tEnd + 24);
  return (
    <AbsoluteFill>
      <Bg />
      <F at={0} x={80} y={250} anchor="left">
        <div>
          <T s={25} c={GOLD} style={{letterSpacing: 4}}>
            THE ECONOMIC PROFIT BRIDGE
          </T>
          <div style={{display: 'flex', gap: 36, marginTop: 10, opacity: fin}}>
            <T s={36}>
              ACCOUNTING PROFIT: <span style={{color: GOLD}}>+15 LAKH</span>
            </T>
          </div>
          <T s={36} style={{opacity: fin}}>
            ECONOMIC PROFIT: <span style={{color: NEG}}>−3 LAKH</span>
          </T>
        </div>
      </F>
      <Svg>
        <line x1={90} y1={Z} x2={950} y2={Z} stroke={IVORY} strokeOpacity={0.5} strokeWidth={2} />
        <text x={86} y={Z - 8} textAnchor="end" fontFamily={FONT} fontSize={20} fill={SAGE}>
          0
        </text>
        {steps.map((s, i) => {
          const x = 120 + i * 166;
          const p = ramp(f, s.t, s.t + 20);
          const a = s.from;
          const b = a + (s.to - a) * p;
          const y1 = Z - Math.max(a, b) * K;
          const y2 = Z - Math.min(a, b) * K;
          const next = steps[i + 1];
          return (
            <g key={i} opacity={p > 0 ? 1 : 0}>
              <rect x={x} y={y1} width={130} height={Math.max(2, y2 - y1)} fill={s.c} opacity={s.tot ? 0.95 : 0.8} rx={3} />
              {next && p >= 1 && <line x1={x + 130} y1={Z - s.to * K} x2={x + 166} y2={Z - s.to * K} stroke={SAGE} strokeDasharray="4 4" strokeWidth={1.5} />}
              <text x={x + 65} y={s.v >= 0 && s.to >= 0 ? y1 - 14 : y2 + 34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={s.c === IVORY ? IVORY : s.c} opacity={ramp(f, s.t + 10, s.t + 24)}>
                {s.v > 0 ? '+' : '−'}
                {Math.abs(s.v)}L
              </text>
              {s.l.split('\n').map((ln, j) => (
                <text key={j} x={x + 65} y={Z + 205 + j * 28} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={22} fill={SAGE}>
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </Svg>
      <F at={tEnd + 10} x={CX} y={1320}>
        <div style={{display: 'flex', gap: 20}}>
          <Box w={400} pad="16px 20px 10px">
            <T s={24} c={GOLD}>
              ACCOUNTING PROFIT
            </T>
            <T s={22} c={SAGE} w={600}>
              Revenue − Recorded Expenses
            </T>
          </Box>
          <Box w={400} gold pad="16px 20px 10px">
            <T s={24} c={GOLD}>
              ECONOMIC PROFIT
            </T>
            <T s={22} c={SAGE} w={600} style={{whiteSpace: 'normal'}}>
              Accounting Profit − Unrecognized Opportunity Costs
            </T>
          </Box>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. context (s13-14)
const EpContext: React.FC = () => {
  const {f, on, st} = useBoard(13);
  const items: [string, number][] = [
    ['Future Growth', on(2, 'वृद्धि')],
    ['Business Risk', on(2, 'जोखिम')],
    ['Brand Value', on(2, 'सम्भावना') - 8],
    ['Long-term Potential', on(2, 'सम्भावना')],
  ];
  const g = st >= 2 ? ramp(f, st > 2 ? -60 : 0, st > 2 ? -40 : 60) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="व्यवसाय बन्द गर्ने? होइन।">AVOID THE WRONG CONCLUSION</Kicker>
      <F at={on(1, 'बन्द')} x={CX} y={540}>
        <div style={{textAlign: 'center'}}>
          <T s={40}>ONE YEAR'S ECONOMIC LOSS</T>
          <T s={40} c={GOLD}>
            DOES NOT DEFINE THE ENTIRE BUSINESS.
          </T>
        </div>
      </F>
      <Svg>
        <path d="M 140 1180 L 330 1110 L 520 1130 L 710 1040 L 900 990" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray={`${1000 * g} 1200`} opacity={0.7} />
      </Svg>
      {items.map(([s, t], i) => (
        <F key={s} at={t} x={300 + (i % 2) * 430} y={760 + Math.floor(i / 2) * 150}>
          <Box w={400} pad="20px 24px 14px" style={{textAlign: 'center'}}>
            <T s={34} c={i === 1 ? IVORY : CHAMP}>
              {s}
            </T>
          </Box>
        </F>
      ))}
      <Note at={on(1, 'होइन')} y={1330}>
        Economic Loss ≠ Accounting Loss or Negative Cash Flow
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11. three questions (s15-18)
const EpQuestions: React.FC = () => {
  const {f, on, st} = useBoard(15);
  const qs: {n: string; t: string; q: string; i: number}[] = [
    {n: '01', t: 'RETURN ON LABOUR', q: 'के मेरो मेहनतको उचित प्रतिफल छ?', i: 2},
    {n: '02', t: 'RISK-ADJUSTED RETURN', q: 'के मेरो पूँजीले पर्याप्त प्रतिफल दिइरहेको छ?', i: 3},
    {n: '03', t: 'ECONOMIC VALUE CREATION', q: 'Is Your Business Creating Additional Wealth?', i: 4},
  ];
  const layers = ['Accounting Profit', 'Return on Labour & Capital', 'Additional Economic Value'];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title={<>3 QUESTIONS EVERY<br />BUSINESS OWNER SHOULD ASK</>}>
        THE CFO CHECKLIST
      </Kicker>
      {qs.map((q, k) => {
        const active = st === q.i;
        const done = st > q.i;
        const shown = st >= q.i;
        const y = 560 + k * 250;
        return (
          <F key={q.n} at={on(1, 'तीनवटा') + k * 8} x={CX} y={y + 100}>
            <div style={{width: 840, height: 220, boxSizing: 'border-box', background: 'rgba(6,34,27,0.78)', borderRadius: 12, border: `1.5px solid ${active ? GOLD : 'rgba(245,243,233,0.14)'}`, padding: '22px 30px 14px', display: 'flex', gap: 26, opacity: active ? 1 : done ? 0.75 : st >= 2 ? 0.45 : 0.85, transition: 'none'}}>
              <T s={64} c={active || done ? GOLD : MUTED}>
                {q.n}
              </T>
              <div style={{flex: 1}}>
                <T s={36} c={active ? GOLD : IVORY}>
                  {q.t}
                </T>
                <div style={{opacity: shown ? ramp(f, st > q.i ? -60 : 2, st > q.i ? -50 : 18) : 0}}>
                  <T s={k === 2 ? 28 : 30} style={{whiteSpace: 'normal', marginTop: 8}}>
                    {q.q}
                  </T>
                </div>
                {!shown && (
                  <T s={30} c={MUTED}>
                    ?
                  </T>
                )}
              </div>
              {k === 0 && (
                <div style={{opacity: shown ? 1 : 0.3}}>
                  <Clock s={70} h={10 + (active ? f / 30 : 0)} c={active ? GOLD : SAGE} />
                </div>
              )}
              {k === 1 && (
                <svg width={90} height={90} viewBox="0 0 90 90" style={{opacity: shown ? 1 : 0.3}}>
                  <line x1={10} y1={80} x2={84} y2={80} stroke={SAGE} strokeWidth={2} />
                  <line x1={10} y1={80} x2={10} y2={8} stroke={SAGE} strokeWidth={2} />
                  <path d="M 14 72 L 80 16" stroke={active ? GOLD : SAGE} strokeWidth={3} strokeDasharray={active ? `${100 * ramp(f, 4, 40)} 200` : undefined} />
                  <text x={50} y={90} fontFamily={FONT} fontSize={11} fill={SAGE} textAnchor="middle">
                    RISK
                  </text>
                </svg>
              )}
            </div>
          </F>
        );
      })}
      {/* layers for Q3 */}
      {st >= 4 && (
        <div style={{position: 'absolute', left: 120, top: 1320, width: 820, display: 'flex', flexDirection: 'column', gap: 6}}>
          {layers.map((l, i) => (
            <div key={l} style={{opacity: ramp(f, on(4, i === 0 ? 'र' : i === 1 ? 'कटाएर' : 'अतिरिक्त'), on(4, i === 0 ? 'र' : i === 1 ? 'कटाएर' : 'अतिरिक्त') + 14), height: 34, width: 820 - i * 120, margin: '0 auto', background: i === 2 ? `linear-gradient(90deg, ${GOLD}, ${CHAMP})` : `rgba(245,243,233,${0.1 + i * 0.08})`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <T s={20} c={i === 2 ? BG1 : IVORY}>
                {`Layer ${i + 1}: ${l}`}
              </T>
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 12. lesson + CFO statement (s19)
const EpLesson: React.FC = () => {
  const {f, at} = useBoard(19);
  const tS = at('दीर्घकालीन') - 4;
  const out = ramp(f, tS, tS + 16);
  const u = ramp(f, tS + 40, tS + 70);
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{opacity: 1 - out}}>
        <Kicker title="व्यवसायको उद्देश्य">THE BIGGER LESSON</Kicker>
        <F at={0} x={300} y={720}>
          <Box w={390} h={420} pad="26px 22px 16px" style={{textAlign: 'center'}}>
            <Bust s={120} />
            <T s={24} c={SAGE} w={600} style={{marginTop: 8}}>
              Owner runs every task
            </T>
            <T s={30} style={{whiteSpace: 'normal', marginTop: 16}}>
              OWNER-DEPENDENT INCOME
            </T>
          </Box>
        </F>
        <F at={10} x={730} y={720}>
          <Box w={390} h={420} gold pad="26px 22px 16px" style={{textAlign: 'center'}}>
            <div style={{display: 'flex', justifyContent: 'center', gap: 4}}>
              <Bust s={70} c={GOLD} />
              <Bust s={70} c={CHAMP} />
              <Bust s={70} c={GOLD} />
            </div>
            <T s={22} c={SAGE} w={600} style={{marginTop: 8, whiteSpace: 'normal'}}>
              Team · Systems · Assets · Sustainable Performance
            </T>
            <T s={30} c={GOLD} style={{whiteSpace: 'normal', marginTop: 12}}>
              LONG-TERM VALUE CREATION
            </T>
          </Box>
        </F>
        <F at={at('रोजगारी')} x={CX} y={1060}>
          <div style={{textAlign: 'center'}}>
            <T s={38}>Beyond Self-Employment.</T>
            <T s={38} c={GOLD}>
              Towards Sustainable Value Creation.
            </T>
          </div>
        </F>
      </div>
      <F at={tS + 10} x={CX} y={700} dur={24}>
        <T s={66}>DON'T JUST MEASURE PROFIT.</T>
      </F>
      <F at={tS + 34} x={CX} y={850} dur={24}>
        <div style={{textAlign: 'center'}}>
          <T s={76}>
            MEASURE <span style={{color: GOLD}}>VALUE CREATION.</span>
          </T>
          <div style={{width: 480 * u, height: 2, background: GOLD, margin: '16px auto 0'}} />
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13. outro (s20)
const EpOutro: React.FC = () => {
  const f = useCurrentFrame();
  const sep = ramp(f, 24, 56);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: BG1}} />
      <div style={{position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, border: `1.5px solid rgba(212,175,55,${0.6 * ramp(f, 0, 30)})`}} />
      <F at={6} x={CX + 25} y={830} dur={30}>
        <div style={{textAlign: 'center'}}>
          <Logo size={110} style={{margin: '0 auto 34px'}} />
          <T s={68} c={GOLD} style={{letterSpacing: 8}}>
            GROWTH GRANTHA
          </T>
          <div style={{width: 420 * sep, height: 1.5, background: GOLD, margin: '24px auto'}} />
          <T s={32} c={CHAMP} w={600} style={{letterSpacing: 8}}>
            BEYOND THE NUMBERS
          </T>
          <T s={24} c={SAGE} w={600} style={{letterSpacing: 6, marginTop: 30, opacity: ramp(f, 40, 70)}}>
            THE CFO PERSPECTIVE
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

export const ECONPROFIT_SCENES: Record<string, React.FC> = {
  'ep-shock': EpShock,
  'ep-hidden': EpHidden,
  'ep-capital': EpCapital,
  'ep-time': EpTime,
  'ep-profit': EpProfit,
  'ep-labour': EpLabour,
  'ep-split': EpSplit,
  'ep-alt': EpAlt,
  'ep-waterfall': EpWaterfall,
  'ep-context': EpContext,
  'ep-questions': EpQuestions,
  'ep-lesson': EpLesson,
  'ep-outro': EpOutro,
};
