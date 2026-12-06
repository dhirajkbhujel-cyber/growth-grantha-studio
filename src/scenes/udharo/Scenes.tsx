import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {EndCard} from '../../components/EndCard';
import {At, ramp, useAt, useShake} from '../../components/story/kit';
import {Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {FONT, LC} from '../../theme';
import {AMBER, Arrow, Badge, Banner, Box, COST, Foot, GREEN, GREEN_D, HBar, Ico, inr, Line, NAVY, RED, SLATE, T, Title, useCount} from './kit';

/**
 * "ग्राहकलाई उधारो दिऊँ कि नदिऊँ?" - chart-led explainer, 14 scenes (ud-*).
 * White background, navy text, green = profit, red = risk. Every cue = a spoken word (useAt).
 * Safe area for 9:16: x 70..950, y 200..1480 (subtitles sit at ~1590).
 */

const Bg: React.FC = () => <LightBackground tint="neutral" />;
const Rs: React.FC<{v: number; c?: string; s?: number}> = ({v, c = NAVY, s = 64}) => (
  <T s={s} c={c}>
    Rs. {inr(v)}
  </T>
);

// ============================================================ S1 HOOK
export const UdHook: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tLakh = at('लाख');
  const tBut = at('तर');
  const tMonth = at('महिनापछि');
  const tSaid = at('भन्यो');
  return (
    <AbsoluteFill>
      <Bg />
      {/* question visible from frame 0 */}
      <div style={{position: 'absolute', left: 70, top: 220, width: 880, textAlign: 'center'}}>
        <T s={84} style={{whiteSpace: 'normal'}}>
          उधारो <span style={{color: GREEN}}>दिऊँ</span> कि <span style={{color: RED}}>नदिऊँ?</span>
        </T>
      </div>
      <At at={null} x={230} y={720}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
          <Badge name="shop" s={170} c={NAVY} />
          <T s={44}>तपाईं</T>
        </div>
      </At>
      <At at={4} x={790} y={720}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
          <Badge name="cart" s={170} c={NAVY} />
          <T s={44}>ग्राहक</T>
        </div>
      </At>
      {/* goods: today */}
      <Arrow x1={350} y1={660} x2={670} y2={660} p={ramp(f, 6, 22)} c={GREEN} w={10} />
      <At at={8} x={510} y={590}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <Ico name="box" s={56} c={GREEN_D} />
          <T s={42} c={GREEN_D}>
            सामान
          </T>
        </div>
      </At>
      <At at={tLakh - 4} x={510} y={490}>
        <Banner bg={NAVY} s={56}>
          रु. १,००,०००
        </Banner>
      </At>
      {/* payment: later */}
      <Arrow x1={670} y1={860} x2={350} y2={860} p={ramp(f, tBut, tBut + 22)} c={RED} w={8} dash />
      <At at={tMonth - 6} x={510} y={960}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, background: LC.redSoft, borderRadius: 30, padding: '10px 28px 4px'}}>
          <Ico name="clock" s={58} c={RED} />
          <T s={40} c={RED}>
            Payment: After 30 Days
          </T>
        </div>
      </At>
      <At at={Math.min(tSaid, tMonth + 12)} x={540} y={1240} from="up">
        <Box w={900} pad="34px 30px 24px" style={{textAlign: 'center'}}>
          <T s={60}>
            सामान <span style={{color: GREEN}}>आज</span>, पैसा <span style={{color: RED}}>३० दिनपछि!</span>
          </T>
        </Box>
      </At>
      <Sfx name="pop" at={tLakh - 4} volume={0.2} />
      <Sfx name="tick" at={tMonth - 6} volume={0.25} />
      <Sfx name="ding" at={Math.min(tSaid, tMonth + 12)} volume={0.18} />
    </AbsoluteFill>
  );
};

// ============================================================ S2 DECISION TREE
export const UdDecision: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tGive = at('सामान');
  const tReturn = at('फर्काउनुहुन्छ');
  const branch = (x: number, t: number, title: string, risk: string, c: string, icon: 'check' | 'cross') => (
    <>
      <At at={t + 8} x={x} y={820}>
        <Box w={420} accent={NAVY} pad="24px 24px 16px" style={{textAlign: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
            <Ico name={icon} s={50} c={NAVY} />
            <T s={46}>{title}</T>
          </div>
        </Box>
      </At>
      <Line d={`M${x} 890 L${x} 1060`} p={ramp(f, t + 16, t + 28)} len={170} c={c} />
      <At at={t + 26} x={x} y={1150}>
        <Box w={420} bg={c === RED ? LC.redSoft : '#FEF3C7'} pad="26px 20px 18px" style={{textAlign: 'center', border: `3px solid ${c}`}}>
          <Ico name="warn" s={64} c={c} />
          <T s={44} c={c} style={{whiteSpace: 'normal'}}>
            {risk}
          </T>
        </Box>
      </At>
    </>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Title at={0}>तपाईंको निर्णय?</Title>
      <At at={0} x={540} y={520}>
        <Banner bg={NAVY} s={58}>
          रु. १,००,००० उधारो?
        </Banner>
      </At>
      <Line d="M540 570 L540 640 L280 640 L280 760" p={ramp(f, tGive, tGive + 14)} len={480} />
      <Line d="M540 640 L800 640 L800 760" p={ramp(f, tReturn - 6, tReturn + 8)} len={400} />
      {branch(280, tGive, 'उधारो दिने', 'असुलीको जोखिम', RED, 'check')}
      {branch(800, tReturn - 6, 'उधारो नदिने', 'ग्राहक गुम्ने सम्भावना', AMBER, 'cross')}
      <Sfx name="pop" at={tGive + 8} volume={0.18} />
      <Sfx name="pop" at={tReturn + 2} volume={0.18} />
    </AbsoluteFill>
  );
};

// ============================================================ S3 FRAMEWORK
export const UdFramework: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tRel = at('ग्राहकसँगको');
  const tNot = at('होइन');
  const t3 = at('तीनवटा');
  const tFin = at('वित्तीय');
  const tDo = at('गर्नुपर्छ');
  const strike = ramp(f, tNot, tNot + 10);
  const items = [
    {n: 1, l: 'Payment History', t: t3},
    {n: 2, l: 'Credit Limit', t: tFin},
    {n: 3, l: 'Cash Conversion Cycle', t: tDo - 4},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Title at={0}>निर्णयको आधार</Title>
      <At at={tRel} x={540} y={470}>
        <div style={{position: 'relative', opacity: 1 - strike * 0.45}}>
          <Banner bg="#E2E8F0" c={NAVY} s={50}>
            सम्बन्ध मात्रै
          </Banner>
          <div style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 8, background: RED, borderRadius: 4, transform: `scaleX(${strike})`, transformOrigin: 'left'}} />
        </div>
      </At>
      <At at={t3 - 6} x={540} y={600}>
        <T s={50} c={GREEN_D}>
          ३ वित्तीय आधार
        </T>
      </At>
      {items.map((it, i) => (
        <At key={it.n} at={it.t} x={540} y={780 + i * 200} from="left">
          <Box w={860} pad="26px 30px 20px" style={{display: 'flex', alignItems: 'center', gap: 30}}>
            <div style={{width: 100, height: 100, borderRadius: 24, background: GREEN, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 8, boxSizing: 'border-box'}}>
              {it.n}
            </div>
            <T s={54}>{it.l}</T>
          </Box>
        </At>
      ))}
      {items.map((it) => (
        <Sfx key={it.n} name="pop" at={it.t} volume={0.18} />
      ))}
    </AbsoluteFill>
  );
};

// ============================================================ S4 PROFIT
export const UdProfit: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSale = at('लाखको');
  const tProfit = at('नाफा');
  const tCost = at('लागत');
  const tEnd = at('छ', 2, {end: true});
  const W = 880;
  const pS = ramp(f, tSale, tSale + 16);
  const pP = ramp(f, tProfit, tProfit + 18);
  const pC = ramp(f, tCost, tCost + 22);
  const sales = useCount(100000, tSale, 20);
  const prof = useCount(10000, tProfit, 20);
  const cost = useCount(90000, tCost, 22);
  return (
    <AbsoluteFill>
      <Bg />
      <Title kicker="उदाहरण" at={0}>
        नाफा कति?
      </Title>
      <At at={tSale} x={540} y={540}>
        <div style={{textAlign: 'center'}}>
          <T s={38} c={SLATE}>
            Sales
          </T>
          <Rs v={sales} s={84} />
        </div>
      </At>
      {/* stacked bar */}
      <div style={{position: 'absolute', left: 100, top: 660, width: W, height: 120, borderRadius: 22, background: '#EEF1F6', overflow: 'hidden', opacity: pS, display: 'flex'}}>
        <div style={{width: W * 0.9 * pC, height: '100%', background: COST}} />
        <div style={{position: 'absolute', right: 0, top: 0, width: W * 0.1 * pP, height: '100%', background: GREEN}} />
      </div>
      <div style={{position: 'absolute', left: 100, top: 660, width: W * 0.9, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pC}}>
        <T s={48} c="#FFF">
          90%
        </T>
      </div>
      <div style={{position: 'absolute', left: 100 + W * 0.9, top: 790, width: W * 0.1, display: 'flex', justifyContent: 'center', opacity: pP}}>
        <T s={40} c={GREEN_D}>
          10%
        </T>
      </div>
      {/* legend values */}
      <At at={tCost} x={330} y={960} from="up">
        <Box w={420} accent={COST} pad="20px 26px 14px">
          <T s={34} c={SLATE}>
            Cost
          </T>
          <Rs v={cost} s={56} />
        </Box>
      </At>
      <At at={tProfit} x={770} y={960} from="up">
        <Box w={400} accent={GREEN} pad="20px 26px 14px">
          <T s={34} c={SLATE}>
            Gross Profit
          </T>
          <Rs v={prof} s={56} c={GREEN_D} />
        </Box>
      </At>
      <At at={tCost + 26} x={540} y={1150}>
        <T s={58}>
          1,00,000 − 90,000 = <span style={{color: GREEN}}>10,000</span>
        </T>
      </At>
      <At at={Math.min(tEnd, tCost + 40)} x={540} y={1300}>
        <Banner bg={GREEN} s={60}>
          Gross Margin = 10%
        </Banner>
      </At>
      <Sfx name="tick" at={tSale} volume={0.2} />
      <Sfx name="coin" at={tProfit} volume={0.2} />
      <Sfx name="tick" at={tCost} volume={0.2} />
      <Sfx name="ding" at={Math.min(tEnd, tCost + 40)} volume={0.2} />
    </AbsoluteFill>
  );
};

// ============================================================ S5 DEFAULT RISK
export const UdDefault: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tNo = at('तिरेन');
  const tSink = at('डुब्छ');
  const actual = useCount(0, tNo, 26, 100000);
  const shake = useShake(tSink, 16, 16);
  const row = (label: string, v: React.ReactNode, c: string, accent: string) => (
    <Box w={880} accent={accent} pad="24px 34px 16px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <T s={40} c={SLATE}>
        {label}
      </T>
      <T s={62} c={c}>
        {v}
      </T>
    </Box>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Title at={0} c={RED}>
        ग्राहकले तिरेन भने?
      </Title>
      <At at={0} x={540} y={540}>
        {row('Expected Collection', `Rs. ${inr(100000)}`, NAVY, NAVY)}
      </At>
      <At at={6} x={540} y={720}>
        {row('Actual Collection', `Rs. ${inr(actual)}`, f > tNo + 20 ? RED : NAVY, f > tNo + 20 ? RED : NAVY)}
      </At>
      <At at={tSink - 6} x={540 + shake} y={940}>
        <Box w={880} bg={LC.redSoft} accent={RED} pad="30px 34px 20px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <T s={42} c={RED}>
            Unrecovered Cost
          </T>
          <T s={76} c={RED}>
            Rs. 90,000
          </T>
        </Box>
      </At>
      <At at={tSink + 8} x={540} y={1180}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Ico name="warn" s={70} c={RED} />
          <T s={52} c={RED}>
            लागत डुब्यो
          </T>
        </div>
      </At>
      <Ring x={540} y={940} at={tSink} c={RED} size={900} />
      <Sfx name="tick" at={tNo} volume={0.2} />
      <Sfx name="impact" at={tSink} volume={0.22} />
    </AbsoluteFill>
  );
};

// ============================================================ S6 RECOVERY
export const UdRecovery: React.FC = () => {
  const at = useAt();
  const tLoss = at('नोक्सानी');
  const tRaise = at('उठाउन');
  const tNine = at('नौ');
  const tSell = at('बेच्नुपर्छ');
  const tSame = at('उही');
  const lines = [
    {t: tLoss, el: <T s={50}>= Loss ÷ Gross Margin</T>},
    {t: tRaise, el: <T s={50}>= 90,000 ÷ 10%</T>},
    {t: tNine - 2, el: <T s={66} c={GREEN_D}>= Rs. 9,00,000</T>},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <At at={0} x={540} y={300}>
        <T s={50} c={SLATE}>
          Required Additional Sales
        </T>
      </At>
      {lines.map((l, i) => (
        <At key={i} at={l.t} x={540} y={400 + i * 95} from="up">
          {l.el}
        </At>
      ))}
      {/* nine blocks of Rs 1 lakh sales, each +10,000 profit */}
      {new Array(9).fill(0).map((_, i) => {
        const c = i % 3;
        const r = Math.floor(i / 3);
        return (
          <At key={i} at={tSell - 4 + i * 3} x={240 + c * 300} y={760 + r * 150}>
            <div style={{width: 270, height: 128, borderRadius: 20, background: '#FFF', border: `3px solid ${NAVY}22`, boxShadow: LC.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <T s={36}>Rs. 1 लाख</T>
              <T s={32} c={GREEN}>
                +10,000
              </T>
            </div>
          </At>
        );
      })}
      <At at={tSame - 4} x={540} y={1260}>
        <Banner bg={NAVY} s={54}>
          <span style={{color: '#FF9A93'}}>९० हजार नोक्सानी</span> = <span style={{color: '#7CE0B4'}}>९ लाख थप बिक्री</span>
        </Banner>
      </At>
      <Foot y={1400} opacity={1}>
        *Assuming unchanged gross margin and no additional operating expenses.
      </Foot>
      {lines.map((l, i) => (
        <Sfx key={i} name="tick" at={l.t} volume={0.18} />
      ))}
      <Sfx name="rise" at={tSell - 4} volume={0.18} />
      <Sfx name="ding" at={tSame - 4} volume={0.22} />
    </AbsoluteFill>
  );
};

// ============================================================ factor list (S7 + reused labels)
const FACTORS = ['Payment History', 'Credit Limit', 'Cash Conversion Cycle'];
const FactorCard: React.FC<{n: number; label: string; on: number}> = ({n, label, on}) => (
  <Box w={860} accent={on > 0 ? GREEN : '#CBD5E1'} glow={on} pad="30px 34px 22px" style={{display: 'flex', alignItems: 'center', gap: 28, transform: `scale(${1 + 0.04 * on})`}}>
    <div style={{width: 90, height: 90, borderRadius: 45, background: on > 0 ? GREEN : '#E2E8F0', color: on > 0 ? '#FFF' : NAVY, fontFamily: FONT, fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 6, boxSizing: 'border-box'}}>
      {n}
    </div>
    <T s={56}>{label}</T>
  </Box>
);

export const UdFactors: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t3 = at('तीनवटा');
  const ts = [t3, at('कुरा'), at('हेर्नुहोस्')];
  return (
    <AbsoluteFill>
      <Bg />
      <Title kicker="समाधान" at={0}>
        उधारो दिनुअघि हेर्नुहोस्
      </Title>
      {FACTORS.map((l, i) => (
        <At key={l} at={ts[i] - 6} x={540} y={680 + i * 230} from="left">
          <FactorCard n={i + 1} label={l} on={ramp(f, ts[i], ts[i] + 8)} />
        </At>
      ))}
      {ts.map((t, i) => (
        <Sfx key={i} name="pop" at={t} volume={0.18} />
      ))}
    </AbsoluteFill>
  );
};

// ============================================================ S8 PAYMENT HISTORY
const Table: React.FC<{hiB?: number}> = ({hiB = 0}) => {
  const cell = (t: React.ReactNode, c = NAVY, bold = 800) => (
    <div style={{flex: 1, textAlign: 'center', fontFamily: FONT, fontSize: 42, fontWeight: bold, color: c}}>{t}</div>
  );
  return (
    <Box w={900} pad="10px 0 6px">
      <div style={{display: 'flex', padding: '16px 0 8px', borderBottom: `2px solid ${NAVY}14`}}>
        {cell('Particulars', SLATE, 700)}
        {cell('Customer A')}
        <div style={{flex: 1, textAlign: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 800, color: hiB > 0.5 ? GREEN_D : NAVY}}>Customer B</div>
      </div>
      <div style={{display: 'flex', padding: '16px 0 8px', borderBottom: `2px solid ${NAVY}14`}}>
        {cell('Monthly Sales', SLATE, 700)}
        {cell('5 Lakh')}
        {cell('2 Lakh')}
      </div>
      <div style={{display: 'flex', padding: '16px 0 8px'}}>
        {cell('Payment Days', SLATE, 700)}
        {cell('45 Days', RED)}
        <div style={{flex: 1, textAlign: 'center'}}>
          <span style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, color: GREEN_D, background: `rgba(14,159,110,${0.16 * hiB})`, borderRadius: 14, padding: '4px 14px 0'}}>7 Days</span>
        </div>
      </div>
    </Box>
  );
};

const DayBars: React.FC<{tA: number; tB: number; hiB?: number}> = ({tA, tB, hiB = 0}) => {
  const unit = 15; // px per day (45 days = 675 px)
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 34}}>
      {[
        {l: 'A', d: 45, c: RED, t: tA},
        {l: 'B', d: 7, c: GREEN, t: tB},
      ].map((b) => (
        <div key={b.l} style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <T s={44} style={{width: 60}}>
            {b.l}
          </T>
          <HBar w={b.d * unit} c={b.c} at={b.t} h={70} style={b.l === 'B' && hiB > 0 ? {boxShadow: `0 0 0 ${8 * hiB}px ${GREEN}44`} : undefined} />
          <T s={44} c={b.c}>
            {b.d} Days
          </T>
        </div>
      ))}
    </div>
  );
};

export const UdHistory: React.FC = () => {
  const at = useAt();
  const tCust = at('ग्राहकले');
  const tTime = at('समयमा');
  const tPaid = at('तिरेको');
  return (
    <AbsoluteFill>
      <Bg />
      <Title kicker="पहिलो" at={0}>
        1. Payment History
      </Title>
      <At at={tCust - 4} x={540} y={680} from="up">
        <Table />
      </At>
      <At at={Math.min(tTime - 4, tCust + 4)} x={540} y={1100} from="up">
        <div style={{width: 900}}>
          <T s={36} c={SLATE} style={{marginBottom: 20}}>
            Payment Days
          </T>
          <DayBars tA={Math.min(tTime, tCust + 8)} tB={Math.min(tPaid, tCust + 18)} />
        </div>
      </At>
      <Sfx name="pop" at={tCust - 4} volume={0.18} />
      <Sfx name="tick" at={tTime} volume={0.18} />
      <Sfx name="tick" at={tPaid} volume={0.18} />
    </AbsoluteFill>
  );
};

// ============================================================ S9 CUSTOMER QUALITY
export const UdQuality: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tBig = at('ठूलो');
  const tOnTime = at('समयमा');
  const tReliable = at('भरपर्दो');
  const hiB = ramp(f, tOnTime, tOnTime + 10);
  return (
    <AbsoluteFill>
      <Bg />
      <Title kicker="पहिलो" at={-20}>
        1. Payment History
      </Title>
      <At at={null} x={540} y={680}>
        <Table hiB={hiB} />
      </At>
      <At at={tBig} x={540} y={1000}>
        <Banner bg="#FFFFFF" c={NAVY} s={54}>
          High Sales <span style={{color: RED}}>≠</span> Low Credit Risk
        </Banner>
      </At>
      <At at={tReliable - 4} x={540} y={1160}>
        <Banner bg={GREEN} s={56}>
          Payment Discipline Matters
        </Banner>
      </At>
      <Foot y={1290} opacity={ramp(f, tReliable + 6, tReliable + 16)}>
        Payment history एउटा महत्त्वपूर्ण आधार हो, एक मात्र आधार होइन।
      </Foot>
      <Sfx name="pop" at={tBig} volume={0.18} />
      <Sfx name="ding" at={tOnTime} volume={0.18} />
      <Sfx name="ding" at={tReliable - 4} volume={0.2} />
    </AbsoluteFill>
  );
};

// ============================================================ S10 CREDIT LIMIT
export const UdLimit: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tNeed = at('चाहिएको');
  const tCap = at('धान्न');
  const tLimit = at('सीमा');
  const tSet = at('निर्धारण');
  const unit = 160; // px per lakh
  const x0 = 110;
  const pLine = ramp(f, tLimit - 2, tLimit + 12);
  const bar = (label: string, lakh: number, c: string, t: number, y: number, val: string) => (
    <div style={{position: 'absolute', left: x0, top: y, zIndex: 1}}>
      <T s={38} c={SLATE} style={{marginBottom: 10, opacity: ramp(f, t - 4, t + 4), position: 'relative', zIndex: 2, display: 'inline-block', background: 'rgba(250,250,246,0.95)', paddingRight: 12}}>
        {label}
      </T>
      <HBar w={lakh * unit} c={c} at={t} h={84} />
      <T s={52} c={c} style={{marginTop: 10, opacity: ramp(f, t + 10, t + 18)}}>
        {val}
      </T>
    </div>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Title kicker="दोस्रो" at={0}>
        2. Credit Limit
      </Title>
      {bar('Customer Request', 5, '#F59E8F', tNeed - 6, 560, 'Rs. 5,00,000')}
      {bar('Business Risk Capacity', 2, NAVY, tCap - 6, 820, 'Rs. 2,00,000')}
      {/* approved limit line at Rs 2 lakh */}
      <div style={{position: 'absolute', left: x0 + 2 * unit - 3, top: 540, width: 6, height: 480 * pLine, background: GREEN, borderRadius: 3}} />
      <At at={tLimit} x={600} y={1110}>
        <Box w={560} accent={GREEN} pad="20px 26px 14px">
          <T s={34} c={SLATE}>
            Approved Limit (illustrative)
          </T>
          <T s={56} c={GREEN_D}>
            Rs. 2,00,000
          </T>
        </Box>
      </At>
      <At at={tSet} x={540} y={1330}>
        <Banner bg={GREEN} s={50}>
          Credit Limit Based on Risk Capacity
        </Banner>
      </At>
      <Sfx name="tick" at={tNeed - 6} volume={0.18} />
      <Sfx name="tick" at={tCap - 6} volume={0.18} />
      <Sfx name="pop" at={tLimit} volume={0.2} />
      <Sfx name="ding" at={tSet} volume={0.2} />
    </AbsoluteFill>
  );
};

// ============================================================ S11 CASH CONVERSION CYCLE
export const UdCcc: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t7 = at('सात');
  const t30 = at('तीस');
  const t23 = at('तेइस');
  const tWhere = at('कहाँबाट');
  const X0 = 130;
  const X1 = 930;
  const dx = (d: number) => X0 + ((X1 - X0) * d) / 30;
  const Y = 800;
  const gap = ramp(f, t23 - 4, t23 + 14);
  const mark = (d: number, t: number, top: string, c: string, above: boolean) => (
    <>
      <At at={t} x={dx(d)} y={Y}>
        <div style={{width: 46, height: 46, borderRadius: 23, background: c, border: '6px solid #FFF', boxShadow: LC.shadow}} />
      </At>
      <At at={t + 4} x={Math.min(Math.max(dx(d), 210), 870)} y={above ? Y - 120 : Y + 130}>
        <div style={{textAlign: 'center'}}>
          <T s={44} c={c}>
            Day {d}
          </T>
          <T s={32} c={SLATE} w={700}>
            {top}
          </T>
        </div>
      </At>
    </>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Title kicker="तेस्रो" at={0}>
        3. Cash Conversion Cycle
      </Title>
      {/* axis */}
      <div style={{position: 'absolute', left: X0, top: Y - 5, width: (X1 - X0) * ramp(f, 0, 18), height: 10, background: '#CBD5E1', borderRadius: 5}} />
      {/* funding gap */}
      <div style={{position: 'absolute', left: dx(7), top: Y - 22, width: (dx(30) - dx(7)) * gap, height: 44, background: `${RED}CC`, borderRadius: 10}} />
      {mark(0, 4, 'Purchase & Sale', NAVY, false)}
      {mark(7, t7 - 4, 'Supplier Payment', RED, true)}
      {mark(30, t30 - 4, 'Customer Collection', GREEN, true)}
      <At at={t23} x={540} y={1100}>
        <T s={66}>
          30 − 7 = <span style={{color: RED}}>23 Days</span>
        </T>
      </At>
      <At at={tWhere - 4} x={540} y={1260}>
        <Banner bg={RED} s={60}>
          23 Days Funding Gap
        </Banner>
      </At>
      <Foot y={1390}>*Goods purchased and sold on the same day (Day 0).</Foot>
      <Sfx name="tick" at={t7 - 4} volume={0.18} />
      <Sfx name="tick" at={t30 - 4} volume={0.18} />
      <Sfx name="pop" at={t23} volume={0.2} />
      <Sfx name="impact" at={tWhere - 4} volume={0.16} />
    </AbsoluteFill>
  );
};

// ============================================================ S12 FINANCING COST
export const UdInterest: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tBank = at('बैंकबाट');
  const tInt = at('ब्याज');
  const tReal = at('वास्तविक');
  const tCut = at('घटाउनुपर्छ');
  const interest = (90000 * 0.1 * 23) / 365; // 567.12
  const I = Math.round(interest);
  const iv = useCount(I, tInt + 10, 20);
  // waterfall (vertical), 10,000 = 360 px
  const k = 360 / 10000;
  const base = 1350;
  const colX = [170, 440, 710];
  const pG = ramp(f, tReal - 4, tReal + 12);
  const pF = ramp(f, tReal + 10, tReal + 22);
  const pR = ramp(f, tCut - 2, tCut + 14);
  const col = (x: number, top: number, h: number, c: string, p: number, label: string, val: string, vc: string) => (
    <>
      <div style={{position: 'absolute', left: x, top: top + h * (1 - p), width: 200, height: Math.max(0, h * p), background: c, borderRadius: 10}} />
      <div style={{position: 'absolute', left: x - 30, top: top - 62, width: 260, textAlign: 'center', opacity: p}}>
        <T s={38} c={vc}>
          {val}
        </T>
      </div>
      <div style={{position: 'absolute', left: x - 30, top: base + 14, width: 260, textAlign: 'center', opacity: p}}>
        <T s={30} c={SLATE} w={700}>
          {label}
        </T>
      </div>
    </>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <At at={tBank - 4} x={540} y={310} from="up">
        <Box w={900} pad="20px 32px 12px" style={{display: 'flex', justifyContent: 'space-between'}}>
          {[
            ['Funding', 'Rs. 90,000'],
            ['Interest*', '10% p.a.'],
            ['Period', '23 Days'],
          ].map(([a, b]) => (
            <div key={a} style={{textAlign: 'center'}}>
              <T s={30} c={SLATE} w={700}>
                {a}
              </T>
              <T s={46}>{b}</T>
            </div>
          ))}
        </Box>
      </At>
      <At at={tInt - 2} x={540} y={500}>
        <T s={46}>Interest = 90,000 × 10% × 23 ÷ 365</T>
      </At>
      <At at={tInt + 10} x={540} y={600}>
        <T s={60} c={RED}>
          ≈ Rs. {inr(iv)}
        </T>
      </At>
      {/* waterfall */}
      <div style={{position: 'absolute', left: 120, top: base, width: 840, height: 4, background: '#CBD5E1', opacity: pG}} />
      {col(colX[0], base - 10000 * k, 10000 * k, GREEN, pG, 'Gross Profit', 'Rs. 10,000', GREEN_D)}
      {col(colX[1], base - 10000 * k, I * k, RED, pF, 'Financing Cost', `− Rs. ${I}`, RED)}
      {col(colX[2], base - (10000 - I) * k, (10000 - I) * k, GREEN_D, pR, 'Remaining Profit', `Rs. ${inr(10000 - I)}`, GREEN_D)}
      <Foot y={1430}>*Illustrative rate. Before other operating expenses and taxes.</Foot>
      <Sfx name="pop" at={tBank - 4} volume={0.18} />
      <Sfx name="tick" at={tInt + 10} volume={0.2} />
      <Sfx name="tick" at={tReal + 10} volume={0.18} />
      <Sfx name="ding" at={tCut} volume={0.2} />
    </AbsoluteFill>
  );
};

// ============================================================ S13 CHECKLIST
export const UdChecklist: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tBut = at('तर');
  const items = [
    {l: 'Payment History', t: tBut},
    {l: 'Credit Limit', t: at('सीमा')},
    {l: 'Payment Period', t: at('अवधि')},
    {l: 'Collection Follow-up', t: at('असुलीको')},
    {l: 'Overdue Monitoring', t: at('व्यवस्था')},
  ];
  const tRisk = at('जोखिमपूर्ण');
  return (
    <AbsoluteFill>
      <Bg />
      <Title at={0}>
        उधारो बिक्री <span style={{color: GREEN}}>गलत होइन</span>
      </Title>
      <At at={tBut - 8} x={540} y={430}>
        <T s={42} c={SLATE}>
          तर यी व्यवस्था चाहिन्छ:
        </T>
      </At>
      {items.map((it, i) => {
        const on = ramp(f, it.t, it.t + 8);
        return (
          <At key={it.l} at={tBut - 6 + i * 3} x={540} y={560 + i * 150} from="left">
            <Box w={820} accent={on > 0 ? GREEN : '#CBD5E1'} glow={on * (1 - ramp(f, it.t + 14, it.t + 30))} pad="18px 30px 10px" style={{display: 'flex', alignItems: 'center', gap: 26}}>
              <div style={{width: 72, height: 72, borderRadius: 18, border: `4px solid ${on > 0 ? GREEN : '#CBD5E1'}`, background: on > 0.5 ? GREEN : '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{transform: `scale(${on})`}}>
                  <Ico name="check" s={56} c="#FFF" />
                </div>
              </div>
              <T s={50}>{it.l}</T>
            </Box>
          </At>
        );
      })}
      <At at={tRisk - 4} x={540} y={1340}>
        <Banner bg={RED} s={46}>
          व्यवस्था बिना बिक्री बढाउनु = जोखिम
        </Banner>
      </At>
      {items.map((it) => (
        <Sfx key={it.l} name="tick" at={it.t} volume={0.18} />
      ))}
      <Sfx name="impact" at={tRisk - 4} volume={0.14} />
    </AbsoluteFill>
  );
};

// ============================================================ S14 TAKEAWAY + END CARD
export const UdTakeaway: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSale = at('बिक्री');
  const tBiz = at('व्यापारिक');
  const tBut = at('तर');
  const tCash = at('नगदमा');
  const tFin = at('वित्तीय');
  const tEnd = at('हो', 2, {end: true});
  const brand = ramp(f, tEnd + 20, tEnd + 36);
  const nodes = [
    {l: 'Sales', ico: 'cart' as const, c: NAVY, t: tSale - 4},
    {l: 'Receivables', ico: 'doc' as const, c: AMBER, t: tBut},
    {l: 'Cash Collection', ico: 'cash' as const, c: GREEN, t: tCash - 4},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Title at={0}>याद राख्नुहोस्</Title>
      {nodes.map((n, i) => (
        <At key={n.l} at={n.t} x={200 + i * 340} y={560}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: 280}}>
            <Badge name={n.ico} c={n.c} s={140} filled />
            <T s={38} c={n.c}>
              {n.l}
            </T>
          </div>
        </At>
      ))}
      <Arrow x1={290} y1={530} x2={430} y2={530} p={ramp(f, tBut - 6, tBut + 6)} c={SLATE} w={7} />
      <Arrow x1={630} y1={530} x2={770} y2={530} p={ramp(f, tCash - 10, tCash)} c={SLATE} w={7} />
      <At at={tBiz - 4} x={540} y={860} from="up">
        <Box w={900} pad="34px 30px 24px" style={{textAlign: 'center'}}>
          <T s={58} style={{whiteSpace: 'normal'}}>
            बिक्री बढाउनु <span style={{color: NAVY, textDecoration: 'underline', textDecorationColor: '#CBD5E1'}}>व्यापारिक सफलता</span> हो।
          </T>
        </Box>
      </At>
      <At at={tFin - 4} x={540} y={1130} from="up">
        <Box w={900} bg={LC.emeraldSoft} accent={GREEN} pad="34px 30px 24px" style={{textAlign: 'center'}}>
          <T s={58} c={GREEN_D} style={{whiteSpace: 'normal'}}>
            बिक्रीलाई नगदमा बदल्नु वित्तीय सफलता हो।
          </T>
        </Box>
      </At>
      <Ring x={540} y={1130} at={tFin} c={GREEN} size={900} />
      <EndCard p={brand} />
      <Sfx name="pop" at={tSale - 4} volume={0.16} />
      <Sfx name="pop" at={tBut} volume={0.16} />
      <Sfx name="coin" at={tCash - 4} volume={0.2} />
      <Sfx name="ding" at={tFin} volume={0.22} />
      <Sfx name="ding" at={tEnd + 22} volume={0.25} />
    </AbsoluteFill>
  );
};

export const UDHARO_SCENES: Record<string, React.FC> = {
  'ud-hook': UdHook,
  'ud-decision': UdDecision,
  'ud-framework': UdFramework,
  'ud-profit': UdProfit,
  'ud-default': UdDefault,
  'ud-recovery': UdRecovery,
  'ud-factors': UdFactors,
  'ud-history': UdHistory,
  'ud-quality': UdQuality,
  'ud-limit': UdLimit,
  'ud-ccc': UdCcc,
  'ud-interest': UdInterest,
  'ud-checklist': UdChecklist,
  'ud-takeaway': UdTakeaway,
};
