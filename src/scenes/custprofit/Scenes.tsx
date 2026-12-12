import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Art} from '../../components/Art';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';
import {Bg, BG1, Box, CHAMP, CX, F, GOLD, IVORY, Kicker, MUTED, NEG, Note, POS, SAGE, Svg, T} from '../ham/Scenes';

/**
 * Customer Profitability (CFO Perspective) - cp-* (15 boards). Cartoon cast from the asset library (public/art/lib):
 * owner = box-head in green suit, Customer A = navy suit, Customer B = green apron.
 * Illustrative, annual, NPR lakh (checked): A sales 100, GM 10% -> GP 10; costs 4 + 3 + 4 = 11 -> contribution -1 (-1%).
 * B sales 30, GM 20% -> GP 6; costs 0.25 + 0.75 + 1 = 2 -> +4 (13.33%). Contribution is not company net profit.
 */
const L = (v: number) => `${v < 0 ? '−' : ''}Rs. ${Math.round(Math.abs(v) * 100000).toLocaleString('en-IN')}`;
const Count: React.FC<{to: number; at: number; dur?: number; from?: number; sign?: boolean}> = ({to, at, dur = 24, from = 0, sign}) => {
  const f = useCurrentFrame();
  const v = interpolate(ramp(f, at, at + dur), [0, 1], [from, to]);
  return <>{sign && v > 0.0001 ? '+ ' : ''}{L(v)}</>;
};
const Row: React.FC<{l: React.ReactNode; v: React.ReactNode; c?: string; s?: number; line?: boolean; o?: number}> = ({l, v, c = IVORY, s = 32, line, o = 1}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '7px 0 3px', borderTop: line ? `1.5px solid ${GOLD}` : undefined, opacity: o}}>
    <T s={s * 0.8} c={SAGE} w={600}>
      {l}
    </T>
    <T s={s} c={c}>
      {v}
    </T>
  </div>
);
/** fade between two images by p */
const Swap: React.FC<{a: string; b: string; p: number; h: number}> = ({a, b, p, h}) => (
  <div style={{position: 'relative', height: h}}>
    <div style={{opacity: 1 - p}}>
      <Art name={a} h={h} float={3} />
    </div>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: p}}>
      <Art name={b} h={h} float={3} />
    </div>
  </div>
);

// ------------------------------------------------------------ 1. hook (s01)
const CpHook: React.FC = () => {
  const {f, at} = useBoard(1);
  const tL = at('घाटामा');
  const swap = ramp(f, tL - 4, tL + 10);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="सबैभन्दा ठूलो ग्राहक नै घाटाको?">CUSTOMER PROFITABILITY</Kicker>
      <F at={4} x={CX} y={520}>
        <Box w={820} gold pad="20px 32px 14px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <T s={28} c={SAGE} w={600}>
            CUSTOMER A SALES
          </T>
          <T s={56} c={GOLD}>
            Rs. 1 CRORE
          </T>
        </Box>
      </F>
      <F at={tL} x={CX} y={660}>
        <Box w={820} pad="20px 32px 14px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `1.5px solid ${NEG}99`}}>
          <T s={28} c={SAGE} w={600}>
            CONTRIBUTION
          </T>
          <T s={56} c={NEG}>
            − Rs. 1 LAKH
          </T>
        </Box>
      </F>
      <F at={0} x={290} y={1010}>
        <Swap a="characters/owner_celebrate" b="characters/owner_shocked" p={swap} h={330} />
      </F>
      <F at={8} x={760} y={990}>
        <Art name="characters/custA_full_briefcase" h={440} float={2} />
      </F>
      <F at={at('पत्याउनुहुन्छ') - 6} x={CX} y={1310}>
        <T s={50}>
          BIGGEST CUSTOMER <span style={{color: GOLD}}>≠</span> BEST CUSTOMER
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. VIP (s02)
const CpVip: React.FC = () => {
  const {at} = useBoard(2);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="सबैभन्दा धेरै किन्ने = सबैभन्दा राम्रो?">THE COMMON ASSUMPTION</Kicker>
      <F at={0} x={330} y={640}>
        <Art name="scenes/delivery_truck_open" w={480} />
      </F>
      <F at={at('किन्ने')} x={740} y={700}>
        <Art name="characters/custA_thumbsup_vip" h={400} float={3} />
      </F>
      <F at={at('राम्रो') - 4} x={880} y={500}>
        <Art name="icons/vip_badge" h={150} />
      </F>
      <F at={at('ग्राहकलाई')} x={260} y={1040}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 10}}>
          <Art name="characters/custB_thumbsup" h={240} />
          <Art name="icons/open_box" h={90} />
        </div>
      </F>
      <F at={at('मानिन्छ') - 6} x={650} y={1080}>
        <Box w={480} gold pad="20px 24px 14px" style={{textAlign: 'center'}}>
          <T s={40}>HIGH SALES =</T>
          <T s={40} c={GOLD}>
            BEST CUSTOMER?
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. challenge (s03)
const CpChallenge: React.FC = () => {
  const {f, at} = useBoard(3);
  const q = ramp(f, at('सधैँ') - 4, at('सधैँ') + 14);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Finance को दृष्टिकोणबाट">THE CFO VIEW</Kicker>
      <F at={0} x={300} y={800}>
        <Art name="characters/owner_thinking" h={380} float={3} />
      </F>
      <F at={6} x={720} y={760}>
        <div style={{position: 'relative', width: 320, height: 300}}>
          <div style={{position: 'absolute', left: 40, top: 20, opacity: 1 - q, transform: `scale(${1 - 0.3 * q})`}}>
            <Art name="icons/vip_badge" h={260} />
          </div>
          <div style={{position: 'absolute', left: 70, top: 10, opacity: q, transform: `scale(${0.7 + 0.3 * q})`}}>
            <Art name="icons/question" h={280} />
          </div>
        </div>
      </F>
      <F at={at('हुँदैन') - 6} x={CX} y={1160}>
        <div style={{textAlign: 'center'}}>
          <T s={54}>SALES VOLUME IS</T>
          <T s={54} c={GOLD}>
            NOT PROFITABILITY.
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4/7. customer intro (A: s04-06, B: s09-10)
const CustIntro: React.FC<{first: number; who: 'A' | 'B'}> = ({first, who}) => {
  const {f, on, st} = useBoard(first);
  const A = who === 'A';
  const s2 = A ? 2 : 1;
  const s3 = A ? 3 : 2;
  const sales = A ? 100 : 30;
  const gm = A ? 10 : 20;
  const gp = (sales * gm) / 100;
  const tS = on(s2, A ? '1' : '30');
  const tG = on(s3, gm === 10 ? '10' : '20');
  const tP = on(s3, String(gp), A ? 2 : 1);
  const vsOut = A ? (st > 1 ? 1 : ramp(f, 999, 1000)) : 1;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title={A ? 'ठूलो ग्राहक' : 'सानो ग्राहक'}>{`CUSTOMER ${who}`}</Kicker>
      {A && st === 1 && (
        <>
          <F at={0} x={300} y={820}>
            <Art name="characters/custA_full_briefcase" h={520} float={2} />
          </F>
          <F at={6} x={CX} y={820}>
            <T s={60} c={GOLD}>
              VS
            </T>
          </F>
          <F at={10} x={740} y={820}>
            <Art name="characters/custB_full_arms_crossed" h={500} float={2} />
          </F>
          <F at={0} x={CX} y={1200}>
            <T s={44}>एउटा उदाहरण</T>
          </F>
        </>
      )}
      {(st >= s2 || !A) && vsOut > 0 && (
        <>
          <F at={on(s2)} x={240} y={640}>
            <Art name={A ? 'characters/custA_full_briefcase' : 'characters/custB_full_arms_crossed'} h={440} float={2} />
          </F>
          <F at={on(s2) + 8} x={700} y={620}>
            <Art name={A ? 'scenes/warehouse' : 'scenes/custB_warehouse'} w={A ? 470 : 330} />
          </F>
          <F at={tS - 4} x={CX} y={980}>
            <Box w={820} gold pad="20px 32px 14px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <T s={26} c={GOLD}>{`CUSTOMER ${who}`}</T>
                <T s={26} c={SAGE} w={600}>
                  Annual Sales
                </T>
              </div>
              <T s={58}>
                <Count to={sales} at={tS} />
              </T>
            </Box>
          </F>
        </>
      )}
      <F at={tG} x={CX} y={1170}>
        <T s={40} c={IVORY}>
          {`Rs. ${A ? '1 Crore' : '30 Lakh'} × `}
          <span style={{color: GOLD}}>{gm}%</span>
          {` = Rs. ${gp} Lakh`}
        </T>
      </F>
      <F at={tP} x={CX} y={1310}>
        <Box w={820} pad="16px 32px 10px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <T s={28} c={SAGE} w={600}>
            GROSS PROFIT
          </T>
          <T s={52} c={GOLD}>
            <Count to={gp} at={tP} />
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};
const CpA: React.FC = () => <CustIntro first={4} who="A" />;
const CpB: React.FC = () => <CustIntro first={9} who="B" />;

// ------------------------------------------------------------ 5. A's hidden costs (s07)
const CpAcost: React.FC = () => {
  const {f, at} = useBoard(7);
  const rows: [string, string, string, number, number][] = [
    ['CREDIT FINANCING COST', 'लामो उधारो', 'scenes/calendar_due', 4, at('4')],
    ['DELIVERY & SERVICE COST', 'पुर्‍याउने र सेवा', 'icons/truck', 3, at('3')],
    ['OTHER RELATED COSTS', 'अन्य सम्बन्धित खर्च', 'icons/folder_docs', 4, at('4', 2)],
  ];
  const rem = 10 - (f >= rows[0][4] ? 4 * ramp(f, rows[0][4], rows[0][4] + 20) : 0) - (f >= rows[1][4] ? 3 * ramp(f, rows[1][4], rows[1][4] + 20) : 0);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="ग्राहक A का लुकेका खर्च">COST TO SERVE</Kicker>
      <F at={0} x={CX} y={480}>
        <div style={{display: 'flex', justifyContent: 'space-between', width: 820}}>
          <T s={30} c={SAGE} w={600}>
            Gross Profit
          </T>
          <T s={40} c={GOLD}>
            Rs. 10,00,000
          </T>
        </div>
      </F>
      {rows.map(([t, sub, img, v, a], i) => (
        <F key={t} at={a - 6} x={CX} y={640 + i * 175}>
          <Box w={820} h={150} pad="14px 28px 10px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <Art name={img} h={110} shadow={false} />
            <div style={{flex: 1}}>
              <T s={28}>{t}</T>
              <T s={22} c={SAGE} w={600}>
                {sub}
              </T>
            </div>
            <T s={44} c={NEG}>
              {`− ${L(v)}`}
            </T>
          </Box>
        </F>
      ))}
      <F at={at('4') + 10} x={CX} y={1180}>
        <div style={{display: 'flex', justifyContent: 'space-between', width: 820, borderTop: `1.5px solid ${GOLD}`, paddingTop: 12}}>
          <T s={28} c={SAGE} w={600}>
            Remaining Contribution
          </T>
          <T s={44}>{f >= at('4', 2) ? '?' : `Rs. ${Math.round(rem)} Lakh`}</T>
        </div>
      </F>
      <F at={at('लामो')} x={820} y={1330}>
        <Art name="characters/owner_shocked" h={210} />
      </F>
      <F at={at('लामो')} x={330} y={1330}>
        <T s={22} c={MUTED} w={600}>
          Payment pending → cash locked in receivables
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 6. A's waterfall (s08)
const CpAwater: React.FC = () => {
  const {f, at} = useBoard(8);
  const K = 46;
  const Z = 1040;
  const t0 = 2;
  const steps: {l: string; from: number; to: number; c: string; t: number; tot?: boolean}[] = [
    {l: 'Gross\nProfit', from: 0, to: 10, c: GOLD, t: t0, tot: true},
    {l: 'Financing\nCost', from: 10, to: 6, c: IVORY, t: t0 + 10},
    {l: 'Delivery &\nService', from: 6, to: 3, c: IVORY, t: t0 + 20},
    {l: 'Other\nRelated', from: 3, to: -1, c: IVORY, t: t0 + 30},
    {l: 'Customer\nContribution', from: 0, to: -1, c: NEG, t: at('1', 2) - 4, tot: true},
  ];
  const fin = ramp(f, at('घाटा') - 6, at('घाटा') + 12);
  return (
    <AbsoluteFill>
      <Bg />
      <F at={0} x={80} y={300} anchor="left">
        <div>
          <T s={25} c={GOLD} style={{letterSpacing: 4}}>
            CUSTOMER A · ACTUAL CONTRIBUTION
          </T>
          <T s={44} style={{marginTop: 8}}>
            Rs. 1 CRORE SALES
          </T>
          <T s={44} c={NEG} style={{opacity: fin}}>
            Rs. 1 LAKH NEGATIVE CONTRIBUTION
          </T>
        </div>
      </F>
      <Svg>
        <line x1={90} y1={Z} x2={950} y2={Z} stroke={IVORY} strokeOpacity={0.5} strokeWidth={2} />
        <text x={84} y={Z + 7} textAnchor="end" fontFamily={FONT} fontSize={20} fill={SAGE}>
          0
        </text>
        {steps.map((s, i) => {
          const x = 115 + i * 168;
          const p = ramp(f, s.t, s.t + 18);
          const b = s.from + (s.to - s.from) * p;
          const y1 = Z - Math.max(s.from, b) * K;
          const y2 = Z - Math.min(s.from, b) * K;
          const v = s.tot ? s.to : s.to - s.from;
          return (
            <g key={i} opacity={p > 0 ? 1 : 0}>
              <rect x={x} y={y1} width={132} height={Math.max(2, y2 - y1)} fill={s.c} opacity={s.tot ? 0.95 : 0.78} rx={3} />
              {i < 4 && p >= 1 && <line x1={x + 132} y1={Z - s.to * K} x2={x + 168} y2={Z - s.to * K} stroke={SAGE} strokeDasharray="4 4" strokeWidth={1.5} />}
              <text x={x + 66} y={v >= 0 ? y1 - 14 : y2 + 34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={s.c} opacity={ramp(f, s.t + 8, s.t + 22)}>
                {v > 0 ? '+' : '−'}
                {Math.abs(v)}L
              </text>
              {!s.tot && (
                <text x={x + 66} y={Z - s.to * K + (s.to >= 0 ? -10 : 0) + (s.to < 0 ? 60 : 0)} textAnchor="middle" fontFamily={FONT} fontSize={19} fill={SAGE} opacity={i === 3 ? 0 : ramp(f, s.t + 14, s.t + 26)}>
                  {''}
                </text>
              )}
              {s.l.split('\n').map((ln, j) => (
                <text key={j} x={x + 66} y={Z + 120 + j * 28} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={22} fill={SAGE}>
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </Svg>
      <F at={t0 + 34} x={CX} y={1260}>
        <T s={26} c={SAGE} w={600}>
          Cumulative: 10 → 6 → 3 → <span style={{color: NEG}}>−1 Lakh</span>
        </T>
      </F>
      <Note at={t0 + 30} y={1350}>
        All figures are hypothetical and illustrative (annual, NPR).
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. B's behaviour + calc (s11-12)
const CpBcalc: React.FC = () => {
  const {f, on, st} = useBoard(11);
  const chips: [string, string, number][] = [
    ['TIMELY PAYMENT', 'scenes/invoice_paid_phone', on(1, 'तिर्छ')],
    ['LOWER COST TO SERVE', 'scenes/delivery_truck', on(1, 'सेवा')],
    ['HEALTHIER CASH FLOW', 'scenes/cash_return', on(1, 'कम')],
  ];
  const up = st >= 2 ? ramp(f, st > 2 ? -60 : -6, st > 2 ? -50 : 16) : 0;
  const t2 = on(2, '2');
  const t4 = on(2, '4');
  const rows: [string, number][] = [
    ['Financing Cost', -0.25],
    ['Delivery & Service', -0.75],
    ['Other Related Costs', -1],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="ग्राहक B को व्यवहार">CUSTOMER B</Kicker>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-110 * up}px) scale(${1 - 0.42 * up})`, transformOrigin: '50% 26%'}}>
        {chips.map(([t, img, a], i) => (
          <F key={t} at={a - 6} x={200 + i * 340} y={640}>
            <div style={{width: 300, textAlign: 'center'}}>
              <div style={{height: 220, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
                <Art name={img} h={i === 1 ? 160 : 210} />
              </div>
              <T s={26} c={GOLD} style={{whiteSpace: 'normal', marginTop: 10}}>
                {t}
              </T>
            </div>
          </F>
        ))}
        <F at={on(1)} x={CX} y={1000}>
          <Art name="characters/custB_clipboard" h={300} float={3} />
        </F>
      </div>
      <F at={on(2)} x={CX} y={1010}>
        <Box w={820} pad="18px 32px 12px">
          <Row l="Gross Profit" v="Rs. 6,00,000" c={GOLD} />
          {rows.map(([l, v], i) => (
            <Row key={l} l={l} v={L(v)} o={ramp(f, i * 6, i * 6 + 14)} />
          ))}
          <Row l="Total Related Costs" v={<span style={{opacity: ramp(f, t2 - 4, t2 + 10)}}>− Rs. 2,00,000</span>} line />
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8, background: 'rgba(95,211,160,0.10)', borderRadius: 8, padding: '10px 14px 4px', opacity: ramp(f, t4 - 4, t4 + 10)}}>
            <T s={28} c={IVORY}>
              Customer Contribution
            </T>
            <T s={50} c={POS}>
              <Count to={4} at={t4} sign />
            </T>
          </div>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. comparison (s13)
const CpCompare: React.FC = () => {
  const {f, at} = useBoard(13);
  const pS = ramp(f, 4, 30);
  const pC = ramp(f, at('कुन') - 10, at('कुन') + 16);
  const W = 640;
  const Z = 1000;
  const K = 36;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title={<>BIGGER SALES. <span style={{color: GOLD}}>SMALLER VALUE?</span></>}>WHICH CUSTOMER IS MORE VALUABLE?</Kicker>
      <F at={0} x={90} y={430} anchor="left">
        <T s={24} c={SAGE} w={600}>
          ANNUAL SALES (Lakh)
        </T>
      </F>
      {[
        ['A', 100],
        ['B', 30],
      ].map(([w, v], i) => (
        <div key={w as string} style={{position: 'absolute', left: 90, top: 470 + i * 90, display: 'flex', alignItems: 'center', gap: 16}}>
          <T s={34} c={GOLD} style={{width: 40}}>
            {w}
          </T>
          <div style={{width: (W * (v as number) * pS) / 100, height: 56, background: i === 0 ? 'rgba(245,243,233,0.85)' : 'rgba(245,243,233,0.55)', borderRadius: 4}} />
          <T s={34}>{v}</T>
        </div>
      ))}
      <F at={at('कुन') - 10} x={90} y={700} anchor="left">
        <T s={24} c={SAGE} w={600}>
          CUSTOMER CONTRIBUTION (Lakh)
        </T>
      </F>
      <Svg>
        <g opacity={pC > 0 ? 1 : 0}>
          <line x1={150} y1={Z} x2={620} y2={Z} stroke={IVORY} strokeOpacity={0.6} strokeWidth={2} />
          <text x={140} y={Z + 7} textAnchor="end" fontFamily={FONT} fontSize={20} fill={SAGE}>
            0
          </text>
          <rect x={210} y={Z} width={130} height={K * 1 * pC} fill={NEG} />
          <rect x={430} y={Z - K * 4 * pC} width={130} height={K * 4 * pC} fill={POS} />
          <text x={275} y={Z + K + 40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill={NEG} opacity={pC}>
            −1
          </text>
          <text x={495} y={Z - K * 4 - 14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill={POS} opacity={pC}>
            +4
          </text>
          <text x={275} y={Z + K + 80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={GOLD} opacity={pC}>
            A
          </text>
          <text x={495} y={Z + K + 80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={GOLD} opacity={pC}>
            B
          </text>
        </g>
      </Svg>
      <F at={at('भन्नुहोस्')} x={800} y={1000}>
        <Art name="characters/owner_two_customers" h={240} float={3} />
      </F>
      <F at={at('मूल्यवान्') - 4} x={CX} y={1300}>
        <T s={44}>
          कुन ग्राहक बढी <span style={{color: GOLD}}>मूल्यवान्</span>?
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. dashboard (s14)
const CpDash: React.FC = () => {
  const {f, at} = useBoard(14);
  const rows: [string, string, string, string?][] = [
    ['Sales', '100.00', '30.00'],
    ['Gross Profit', '10.00', '6.00'],
    ['Financing Cost', '−4.00', '−0.25'],
    ['Cost to Serve*', '−7.00', '−1.75'],
    ['Customer Contribution', '−1.00', '+4.00', 'k'],
    ['Contribution % of Sales', '−1.00%', '13.33%'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Customer-wise Profitability Analysis">THE CFO DASHBOARD</Kicker>
      <F at={10} x={CX} y={1215}>
        <Art name="characters/owner_laptop" h={150} />
      </F>
      <F at={4} x={CX} y={830}>
        <Box w={840} gold pad="20px 30px 14px">
          <div style={{display: 'flex', borderBottom: `1.5px solid ${GOLD}`, paddingBottom: 8}}>
            <T s={24} c={GOLD} style={{flex: 1}}>
              NPR Lakh
            </T>
            <T s={26} c={GOLD} style={{width: 170, textAlign: 'right'}}>
              Customer A
            </T>
            <T s={26} c={GOLD} style={{width: 170, textAlign: 'right'}}>
              Customer B
            </T>
          </div>
          {rows.map(([l, a, b, k], i) => (
            <div key={l} style={{display: 'flex', padding: '10px 0 6px', borderBottom: '1px solid rgba(245,243,233,0.08)', opacity: ramp(f, 8 + i * 7, 22 + i * 7), background: k ? 'rgba(212,175,55,0.08)' : undefined}}>
              <T s={28} c={k ? IVORY : SAGE} w={k ? 700 : 600} style={{flex: 1}}>
                {l}
              </T>
              <T s={30} c={k ? NEG : IVORY} style={{width: 170, textAlign: 'right'}}>
                {a}
              </T>
              <T s={30} c={k ? POS : IVORY} style={{width: 170, textAlign: 'right'}}>
                {b}
              </T>
            </div>
          ))}
          <T s={20} c={MUTED} w={600} style={{marginTop: 10}}>
            * Cost to Serve = Delivery & Service + Other Related Costs
          </T>
        </Box>
      </F>
      <Note at={at('Analysis')} y={1350}>
        Customer Contribution is not company-level Net Profit.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11. four questions (s15)
const CpFour: React.FC = () => {
  const {f, at} = useBoard(15);
  const cards: [string, string, string, number][] = [
    ['01', 'SALES VOLUME', 'icons/bar_chart', at('बिक्री')],
    ['02', 'GROSS MARGIN', 'icons/calculator', at('Margin')],
    ['03', 'PAYMENT BEHAVIOUR', 'icons/calendar_clock', at('रोकियो') - 8],
    ['04', 'COST TO SERVE', 'icons/truck', at('सेवा')],
  ];
  const tEnd = at('हेर्नुपर्छ') - 6;
  const link = ramp(f, tEnd - 6, tEnd + 16);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="बिक्री मात्र होइन">LOOK AT FOUR THINGS</Kicker>
      {cards.map(([n, t, img, a], i) => (
        <F key={n} at={a - 4} x={300 + (i % 2) * 430} y={590 + Math.floor(i / 2) * 270}>
          <Box w={400} h={240} gold={f >= a} pad="18px 22px 12px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
            <Art name={img} h={110} shadow={false} />
            <div style={{display: 'flex', gap: 12, alignItems: 'baseline'}}>
              <T s={26} c={MUTED}>
                {n}
              </T>
              <T s={28}>{t}</T>
            </div>
          </Box>
        </F>
      ))}
      <Svg>
        {[300, 730].map((x) => (
          <path key={x} d={`M ${x} 980 C ${x} 1060, ${CX} 1030, ${CX} ${1040 + 40 * link}`} fill="none" stroke={GOLD} strokeWidth={2.5} opacity={link} />
        ))}
      </Svg>
      <F at={tEnd} x={CX} y={1170}>
        <Box w={620} gold pad="18px 24px 12px" style={{display: 'flex', alignItems: 'center', gap: 18, justifyContent: 'center'}}>
          <Art name="icons/dashboard" h={80} shadow={false} />
          <T s={36} c={GOLD}>
            CUSTOMER CONTRIBUTION
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 12. actions (s16)
const CpActions: React.FC = () => {
  const {at} = useBoard(16);
  const acts: [string, string, string, number][] = [
    ['REVIEW PRICING', 'Better Margin', 'icons/price_tag', at('Pricing')],
    ['OPTIMIZE CREDIT PERIOD', 'Lower Financing Cost', 'icons/calendar', at('Credit')],
    ['REVIEW SERVICE TERMS', 'Lower Cost to Serve', 'icons/headset', at('Service')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="कम नाफा दिने ग्राहकसँग">PRACTICAL ACTIONS</Kicker>
      <F at={0} x={CX} y={560}>
        <Art name="characters/owner_handshake_custA" h={300} float={2} />
      </F>
      {acts.map(([t, e, img, a], i) => (
        <F key={t} at={a - 4} x={CX} y={830 + i * 150}>
          <Box w={840} h={130} pad="12px 26px 8px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Art name={img} h={88} shadow={false} />
            <T s={32} style={{flex: 1}}>
              {t}
            </T>
            <T s={26} c={POS}>
              → {e}
            </T>
          </Box>
        </F>
      ))}
      <Note at={at('पुनरावलोकन')} y={1300}>
        Intended effects; renegotiation does not guarantee better profitability.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13. strategy (s17-18)
const CpStrategy: React.FC = () => {
  const {on, st} = useBoard(17);
  const left: [string, number][] = [
    ['Current Profitability', on(1, 'घाटा')],
    ['Avoidable Costs', on(1, 'ग्राहक')],
  ];
  const right: [string, number][] = [
    ['Future Business Potential', on(2, 'सम्भावना')],
    ['Strategic Importance', on(2, 'रणनीतिक')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="घाटा देखिनेबित्तिकै नछोड्नुहोस्">BALANCED DECISION</Kicker>
      <F at={on(1)} x={CX} y={760}>
        <Art name="icons/scale" h={360} />
      </F>
      {left.map(([t, a], i) => (
        <F key={t} at={a} x={250} y={980 + i * 110}>
          <Box w={360} pad="14px 18px 10px" style={{textAlign: 'center'}}>
            <T s={28}>{t}</T>
          </Box>
        </F>
      ))}
      {right.map(([t, a], i) => (
        <F key={t} at={a} x={790} y={980 + i * 110}>
          <Box w={380} gold pad="14px 18px 10px" style={{textAlign: 'center'}}>
            <T s={28} c={CHAMP}>
              {t}
            </T>
          </Box>
        </F>
      ))}
      <F at={on(2, 'मूल्याङ्कन') - 4} x={CX} y={1290}>
        <T s={48}>
          REVIEW. RENEGOTIATE. <span style={{color: GOLD}}>THEN DECIDE.</span>
        </T>
      </F>
      <F at={on(1, 'नछोड्नुहोस्')} x={850} y={520}>
        <Art name="characters/owner_thinking" h={200} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 14. lesson (s19-20)
const CpLesson: React.FC = () => {
  const {on, st} = useBoard(19);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="याद गर्नुहोस्">THE BIGGER LESSON</Kicker>
      <F at={on(1, 'ठूलो')} x={330} y={640}>
        <Art name="scenes/volume_leak" h={300} />
      </F>
      <F at={on(1, 'आकार')} x={760} y={640}>
        <div style={{textAlign: 'left', width: 330}}>
          <T s={40}>SALES BUILDS</T>
          <T s={56} c={SAGE}>
            SIZE.
          </T>
        </div>
      </F>
      <F at={on(2, 'नाफामूलक')} x={700} y={1020}>
        <Art name="scenes/custB_growth" h={300} />
      </F>
      <F at={on(2, 'शक्ति') - 4} x={260} y={1020}>
        <div style={{width: 340}}>
          <T s={40}>PROFITABILITY</T>
          <T s={40}>BUILDS</T>
          <T s={56} c={GOLD}>
            STRENGTH.
          </T>
        </div>
      </F>
      <F at={on(2, 'बढाउँछ') - 6} x={CX} y={1300}>
        <Art name="characters/owner_laptop_cheer" h={190} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 15. outro (s21)
const CpOutro: React.FC = () => {
  const f = useCurrentFrame();
  const sep = ramp(f, 24, 56);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: BG1}} />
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
          <T s={24} c={SAGE} w={600} style={{letterSpacing: 6, marginTop: 30, opacity: ramp(f, 30, 60)}}>
            THE CFO PERSPECTIVE
          </T>
        </div>
      </F>
      <F at={60} x={CX + 25} y={1160} dur={30}>
        <div style={{textAlign: 'center'}}>
          <T s={36}>MEASURE CUSTOMER VALUE,</T>
          <T s={36} c={GOLD}>
            NOT JUST CUSTOMER SALES.
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

export const CUSTPROFIT_SCENES: Record<string, React.FC> = {
  'cp-hook': CpHook,
  'cp-vip': CpVip,
  'cp-challenge': CpChallenge,
  'cp-a': CpA,
  'cp-acost': CpAcost,
  'cp-awater': CpAwater,
  'cp-b': CpB,
  'cp-bcalc': CpBcalc,
  'cp-compare': CpCompare,
  'cp-dash': CpDash,
  'cp-four': CpFour,
  'cp-actions': CpActions,
  'cp-strategy': CpStrategy,
  'cp-lesson': CpLesson,
  'cp-outro': CpOutro,
};
