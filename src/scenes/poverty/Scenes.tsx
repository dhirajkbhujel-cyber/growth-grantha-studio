import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';
import {Bg, BG1, Box, CHAMP, CX, F, GOLD, Icon, IVORY, Kicker, MUTED, NEG, Note, Pill, POS, SAGE, Svg, T} from '../ham/Scenes';

/**
 * Poverty Premium: पैसा नहुनु पनि महँगो पर्छ - pp-* (16 boards). Same green/gold documentary kit as HAM.
 * Illustrative maths (checked): shoes A 1,000 x 10 = 10,000 vs B 4,000 -> 6,000 extra = 150% higher;
 * rice 25 kg x 80 = 2,000 vs x 70 = 1,750 -> 250/month, 3,000/yr; loan 50,000 x 24% simple 1 yr = 12,000 -> 62,000.
 * Research: Orhun & Palazzolo (2019), "Frugality Is Hard to Afford", Journal of Marketing Research. No invented stats.
 */
const rs = (n: number) => `Rs. ${Math.round(n).toLocaleString('en-IN')}`;
const Count: React.FC<{to: number; at: number; dur?: number; from?: number}> = ({to, at, dur = 24, from = 0}) => {
  const f = useCurrentFrame();
  return <>{rs(interpolate(ramp(f, at, at + dur), [0, 1], [from, to]))}</>;
};

// ------------------------------------------------------------ props
const Note500: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-150} y={-70} width={300} height={140} rx={8} fill="#2F6B55" stroke={CHAMP} strokeOpacity={0.5} strokeWidth={2} />
    <rect x={-136} y={-56} width={272} height={112} rx={4} fill="none" stroke={IVORY} strokeOpacity={0.25} />
    <circle cx={70} cy={0} r={34} fill="none" stroke={IVORY} strokeOpacity={0.35} strokeWidth={2} />
    <text x={-120} y={-22} fill={IVORY} fontFamily={FONT} fontWeight={700} fontSize={28}>
      500
    </text>
    <text x={-120} y={44} fill={CHAMP} fontFamily={FONT} fontWeight={600} fontSize={20} opacity={0.8}>
      RUPEES
    </text>
  </g>
);

/** calm side-view shoe: basic canvas (a) or durable leather (b); wear 0..1 */
const Shoe: React.FC<{kind: 'a' | 'b'; w?: number; wear?: number}> = ({kind, w = 300, wear = 0}) => {
  const up = kind === 'a' ? '#C9C2AE' : '#6B4A2E';
  const up2 = kind === 'a' ? '#B3AC98' : '#4E3420';
  const sole = kind === 'a' ? '#EDE8DA' : '#2A1C12';
  return (
    <svg width={w} height={w * 0.5} viewBox="0 0 300 150">
      <ellipse cx={150} cy={140} rx={130} ry={7} fill="rgba(0,0,0,0.35)" />
      <path d="M22 118 C20 92 30 74 58 70 L112 60 C130 40 150 34 172 40 C196 48 214 66 240 76 C268 86 284 98 284 116 L284 124 L22 124 Z" fill={up} />
      <path d="M112 60 C130 40 150 34 172 40 L176 70 L114 78 Z" fill={up2} />
      <rect x={18} y={118} width={270} height={14} rx={6} fill={sole} />
      {kind === 'b' ? (
        <path d="M40 110 H270" stroke="#C9A27A" strokeWidth={2} strokeDasharray="5 5" opacity={0.8} />
      ) : (
        [0, 1, 2, 3].map((i) => <line key={i} x1={128 + i * 12} y1={56 + i * 4} x2={140 + i * 12} y2={64 + i * 4} stroke={IVORY} strokeWidth={3} opacity={0.7} />)
      )}
      {wear > 0 && (
        <g opacity={wear} stroke="#3A3326" strokeWidth={2.5} fill="none">
          <path d="M60 96 l10 8 l-6 8 l10 6" />
          <path d="M200 84 l-8 10 l8 6" />
          <path d="M120 126 h40" stroke={BG1} strokeWidth={6} />
        </g>
      )}
    </svg>
  );
};

/** dignified minimal person bust */
const Bust: React.FC<{c?: string; s?: number}> = ({c = IVORY, s = 120}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx={50} cy={34} r={17} fill="none" stroke={c} strokeWidth={3} />
    <path d="M18 92 C20 66 34 58 50 58 C66 58 80 66 82 92" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const Lock: React.FC<{s?: number; c?: string}> = ({s = 40, c = SAGE}) => (
  <svg width={s} height={s} viewBox="0 0 40 40">
    <rect x={8} y={18} width={24} height={18} rx={3} fill="none" stroke={c} strokeWidth={2.6} />
    <path d="M13 18 V12 a7 7 0 0 1 14 0 V18" fill="none" stroke={c} strokeWidth={2.6} />
  </svg>
);

const Row: React.FC<{l: React.ReactNode; v: React.ReactNode; c?: string; s?: number}> = ({l, v, c = IVORY, s = 32}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '6px 0 2px'}}>
    <T s={s * 0.8} c={SAGE} w={600}>
      {l}
    </T>
    <T s={s} c={c}>
      {v}
    </T>
  </div>
);

// ------------------------------------------------------------ 1. hook (s01)
const PpHook: React.FC = () => {
  const {f, at, dur} = useBoard(1);
  const z = 1 + 0.06 * (f / dur);
  const tag = ramp(f, at('महँगो') - 4, dur);
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{transform: `scale(${z})`}}>
        <F at={0} x={CX} y={420} dur={22}>
          <div style={{textAlign: 'center'}}>
            <T s={70}>पैसा नहुनु पनि</T>
            <T s={92} c={IVORY}>
              <span style={{color: GOLD}}>महँगो</span> पर्छ!
            </T>
          </div>
        </F>
        <Svg>
          <g opacity={ramp(f, 6, 26)}>
            <Note500 x={330} y={880} r={-10} />
            <Note500 x={350} y={905} r={4} />
          </g>
        </Svg>
        <F at={10} x={330} y={1060}>
          <div style={{textAlign: 'center'}}>
            <T s={24} c={SAGE} w={600}>
              Available
            </T>
            <T s={40}>Rs. 1,000</T>
          </div>
        </F>
        <F at={at('महँगो') - 6} x={760} y={900}>
          <Box w={300} gold pad="22px 24px 14px" style={{textAlign: 'center', transform: 'rotate(6deg)'}}>
            <T s={24} c={SAGE} w={600}>
              Price
            </T>
            <T s={44} c={GOLD}>
              {rs(1000 + 600 * tag)}
            </T>
          </Box>
        </F>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. paradox (s02)
const PpParadox: React.FC = () => {
  const {at} = useBoard(2);
  const t = at('कम');
  const t2 = at('धनी');
  const tB = at('बढी');
  const Side: React.FC<{x: number; title: string; sub: string; price: string; c: string; at: number}> = ({x, title, sub, price, c, at: a}) => (
    <F at={a} x={x} y={820}>
      <Box w={390} h={560} pad="30px 24px 18px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <Bust s={120} />
        <T s={34}>{title}</T>
        <T s={24} c={SAGE} w={600}>
          {sub}
        </T>
        <div style={{width: 200, height: 1, background: 'rgba(245,243,233,0.2)', margin: '14px 0'}} />
        <T s={24} c={SAGE} w={600}>
          Effective Price
        </T>
        <T s={44} c={c}>
          {price}
        </T>
      </Box>
    </F>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="उही आवश्यक सामान">THE PARADOX</Kicker>
      <Side x={300} title="सीमित नगद" sub="थोरै-थोरै किनमेल" price="Higher" c={NEG} at={t} />
      <Side x={730} title="पर्याप्त नगद" sub="एकैपटक किनमेल" price="Lower" c={POS} at={t2} />
      <F at={tB} x={CX} y={1250}>
        <div style={{textAlign: 'center'}}>
          <T s={50}>Less Money.</T>
          <T s={50} c={GOLD}>
            Higher Cost.
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. term (s03)
const PpTerm: React.FC = () => {
  const {f, at} = useBoard(3);
  const t = at('Poverty');
  const u = ramp(f, t + 14, t + 44);
  return (
    <AbsoluteFill>
      <Bg />
      <F at={0} x={CX} y={640}>
        <T s={30} c={SAGE} w={600}>
          अर्थशास्त्रमा
        </T>
      </F>
      <F at={t} x={CX} y={800} dur={24}>
        <div style={{textAlign: 'center'}}>
          <T s={100} c={GOLD} style={{letterSpacing: 6}}>
            POVERTY
          </T>
          <T s={100} c={GOLD} style={{letterSpacing: 6}}>
            PREMIUM
          </T>
        </div>
      </F>
      <div style={{position: 'absolute', left: CX - 230 * u, top: 940, width: 460 * u, height: 2, background: GOLD}} />
      <F at={at('भनिन्छ')} x={CX} y={1020}>
        <T s={32} c={IVORY} w={600}>
          सीमित आर्थिक विकल्पका कारण तिर्नुपर्ने अतिरिक्त मूल्य
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4. shoes (s04-07)
const PpShoes: React.FC = () => {
  const {f, on, st} = useBoard(4);
  const tA = on(2, 'हजार');
  const t6 = on(3, '6');
  const tB = on(4, 'चार');
  const t5 = on(4, 'पाँच');
  const months = st > 3 ? 6 : st < 3 ? 0 : Math.floor(6 * ramp(f, t6, t6 + 36, (x) => x));
  const wear = st > 3 ? 1 : st < 3 ? 0 : ramp(f, t6 + 24, t6 + 44);
  const years = st > 4 ? 5 : st < 4 ? 0 : 5 * ramp(f, t5, t5 + 36, (x) => x);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title={<>Same Need.<br /><span style={{color: GOLD}}>Different Lifetime Cost.</span></>}>
        AN EXAMPLE
      </Kicker>
      {/* platforms */}
      {[300, 730].map((x, i) => (
        <F key={x} at={on(1) + i * 6} x={x} y={720}>
          <div style={{width: 360, height: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end'}}>
            <div style={{opacity: i === 0 ? (st >= 2 ? 1 : 0.35) : st >= 4 ? 1 : 0.35}}>
              <Shoe kind={i === 0 ? 'a' : 'b'} w={300} wear={i === 0 ? wear : 0} />
            </div>
            <div style={{width: 340, height: 14, background: 'linear-gradient(180deg, rgba(242,214,138,0.35), rgba(242,214,138,0.05))', borderRadius: 4}} />
          </div>
        </F>
      ))}
      <F at={on(2)} x={300} y={1010}>
        <Box w={390} pad="20px 26px 14px">
          <T s={26} c={GOLD}>
            PERSON A
          </T>
          <Row l="Price" v={<Count to={1000} at={tA} />} />
          <div style={{opacity: st >= 3 ? 1 : 0}}>
            <Row l="Useful Life" v={`${months} Months`} />
          </div>
        </Box>
      </F>
      <F at={on(4)} x={730} y={1010}>
        <Box w={390} gold pad="20px 26px 14px">
          <T s={26} c={GOLD}>
            PERSON B
          </T>
          <Row l="Price" v={<Count to={4000} at={tB} />} />
          <Row l="Useful Life" v={`${Math.floor(years)} Years`} c={GOLD} />
        </Box>
      </F>
      {/* timelines */}
      <F at={t6} x={300} y={1210}>
        <div style={{display: 'flex', gap: 8}}>
          {Array.from({length: 6}).map((_, i) => (
            <div key={i} style={{width: 46, height: 10, borderRadius: 3, background: i < months ? CHAMP : 'rgba(245,243,233,0.15)'}} />
          ))}
        </div>
      </F>
      <F at={t5} x={730} y={1210}>
        <div style={{display: 'flex', gap: 8}}>
          {Array.from({length: 5}).map((_, i) => (
            <div key={i} style={{width: 58, height: 10, borderRadius: 3, background: i < Math.ceil(years - 0.001) ? GOLD : 'rgba(245,243,233,0.15)'}} />
          ))}
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 5. reveal (s08)
const PpReveal: React.FC = () => {
  const {f, at} = useBoard(8);
  const tA = at('10');
  const tB = at('दोस्रो');
  const tX = at('मात्र');
  const W = 780;
  const pA = ramp(f, tA - 10, tA + 30);
  const pB = ramp(f, tB, tB + 24);
  const pairs = Math.min(10, Math.floor(10 * ramp(f, at('पहिलो') - 4, tA + 6, (x) => x)) + (f >= at('पहिलो') - 4 ? 1 : 0));
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="5 वर्षको कुल खर्च">THE REVELATION</Kicker>
      <F at={at('पहिलो') - 4} x={110} y={540} anchor="left">
        <div>
          <div style={{display: 'flex', justifyContent: 'space-between', width: W}}>
            <T s={30}>Person A</T>
            <T s={28} c={SAGE} w={600}>
              Rs. 1,000 × 10 pairs
            </T>
          </div>
          <div style={{display: 'flex', gap: 6, margin: '10px 0'}}>
            {Array.from({length: 10}).map((_, i) => (
              <div key={i} style={{opacity: i < pairs ? 1 : 0.12}}>
                <Shoe kind="a" w={72} />
              </div>
            ))}
          </div>
          <div style={{width: W, height: 54, background: 'rgba(245,243,233,0.06)', borderRadius: 6}}>
            <div style={{width: W * pA, height: 54, background: 'linear-gradient(90deg, rgba(224,138,116,0.55), rgba(224,138,116,0.85))', borderRadius: 6}} />
          </div>
          <T s={44} style={{marginTop: 8}}>
            <Count to={10000} at={tA - 10} dur={40} />
          </T>
        </div>
      </F>
      <F at={tB} x={110} y={880} anchor="left">
        <div>
          <div style={{display: 'flex', justifyContent: 'space-between', width: W}}>
            <T s={30}>Person B</T>
            <T s={28} c={SAGE} w={600}>
              Rs. 4,000 × 1 pair
            </T>
          </div>
          <div style={{margin: '10px 0'}}>
            <Shoe kind="b" w={72} />
          </div>
          <div style={{width: W, height: 54, background: 'rgba(245,243,233,0.06)', borderRadius: 6}}>
            <div style={{width: W * 0.4 * pB, height: 54, background: `linear-gradient(90deg, ${GOLD}, ${CHAMP})`, borderRadius: 6}} />
          </div>
          <T s={44} c={GOLD} style={{marginTop: 8}}>
            <Count to={4000} at={tB} />
          </T>
        </div>
      </F>
      <F at={tX} x={CX} y={1220} dur={24}>
        <Box w={800} gold pad="22px 30px 14px" style={{textAlign: 'center'}}>
          <T s={58} c={GOLD}>
            Rs. 6,000 Extra Cost
          </T>
          <T s={32}>150% Higher Lifetime Cost</T>
        </Box>
      </F>
      <Note at={tX + 20} y={1400}>
        Illustrative example; actual durability and prices vary.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 6. reason (s09)
const PpReason: React.FC = () => {
  const {f, at} = useBoard(9);
  const tLock = at('ऊसँग');
  const lock = ramp(f, tLock, tLock + 20);
  const lines: [string, number, string][] = [
    ['Limited Cash.', at('ऊसँग'), IVORY],
    ['Limited Choices.', at('विकल्प'), IVORY],
    ['Higher Long-term Cost.', at('थिएन') - 6, GOLD],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="खराब व्यवस्थापन होइन">THE REAL REASON</Kicker>
      <F at={0} x={CX} y={500}>
        <Pill c={CHAMP} s={30}>
          Available Cash: Rs. 1,000
        </Pill>
      </F>
      <F at={4} x={300} y={720}>
        <Box w={360} pad="22px 24px 14px" style={{textAlign: 'center', border: `1.5px solid ${POS}88`}}>
          <Shoe kind="a" w={200} />
          <T s={40}>Rs. 1,000</T>
          <T s={22} c={POS} w={600}>
            पहुँचमा
          </T>
        </Box>
      </F>
      <F at={10} x={730} y={720}>
        <Box w={360} pad="22px 24px 14px" style={{textAlign: 'center', opacity: 1 - 0.55 * lock}}>
          <Shoe kind="b" w={200} />
          <T s={40}>Rs. 4,000</T>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, opacity: lock}}>
            <Lock s={28} />
            <T s={22} c={SAGE} w={600}>
              पहुँचभन्दा बाहिर
            </T>
          </div>
        </Box>
      </F>
      {lines.map(([s, t, c], i) => (
        <F key={s} at={t} x={CX} y={1000 + i * 90}>
          <T s={50} c={c}>
            {s}
          </T>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 7. research (s10)
const PpResearch: React.FC = () => {
  const {f, at} = useBoard(10);
  const tJ = at('Journal');
  const tK = at('सीमित');
  return (
    <AbsoluteFill>
      <Bg />
      {/* faint shelves with bulk packs and discount labels */}
      <Svg>
        <g opacity={0.16 * ramp(f, 0, 30)}>
          {[1480, 1300].map((y, r) => (
            <g key={y}>
              <rect x={60} y={y} width={900} height={10} fill={IVORY} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={90 + i * 145} y={y - (r ? 120 : 160) + (i % 2) * 30} width={r ? 90 : 120} height={(r ? 120 : 160) - (i % 2) * 30} rx={6} fill="none" stroke={IVORY} strokeWidth={3} />
              ))}
            </g>
          ))}
        </g>
      </Svg>
      <Kicker title="अनुसन्धान के भन्छ?">RESEARCH EVIDENCE</Kicker>
      <F at={tJ} x={CX} y={720} dur={24}>
        <Box w={840} gold pad="34px 40px 26px">
          <T s={24} c={SAGE} w={600}>
            Journal of Marketing Research · 2019
          </T>
          <div style={{fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: 58, color: IVORY, margin: '14px 0 10px', whiteSpace: 'nowrap'}}>“Frugality Is Hard to Afford”</div>
          <T s={30} c={CHAMP} w={600}>
            A. Yeşim Orhun &amp; Mike Palazzolo
          </T>
        </Box>
      </F>
      <F at={tK} x={CX} y={1010}>
        <Box w={840} pad="24px 34px 18px">
          <T s={22} c={GOLD}>
            KEY FINDING
          </T>
          <T s={34} style={{whiteSpace: 'normal', marginTop: 6}}>
            Limited liquidity can restrict access to money-saving purchase opportunities.
          </T>
        </Box>
      </F>
      <F at={at('Bulk')} x={340} y={1200}>
        <Pill s={32}>Bulk Purchase</Pill>
      </F>
      <F at={at('Discount')} x={690} y={1200}>
        <Pill s={32}>Discount</Pill>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. rice (s11-12)
const Shop: React.FC = () => (
  <svg width={840} height={360} viewBox="0 0 840 360">
    <rect x={0} y={330} width={840} height={8} fill={IVORY} opacity={0.4} />
    <rect x={0} y={170} width={840} height={6} fill={IVORY} opacity={0.3} />
    {/* rice sacks */}
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${30 + i * 120} 200)`}>
        <path d="M10 130 C0 70 10 20 30 8 L80 8 C100 20 110 70 100 130 Z" fill="#E9E2CC" stroke="#BFB596" strokeWidth={2} />
        <path d="M30 8 L40 0 L70 0 L80 8" fill="none" stroke="#BFB596" strokeWidth={2} />
        <rect x={28} y={60} width={54} height={30} fill="none" stroke={GOLD} strokeWidth={2} />
        <text x={55} y={81} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={14} fill="#6B5B2E">
          RICE
        </text>
      </g>
    ))}
    {/* oil bottles */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${420 + i * 60} 222)`}>
        <rect x={6} y={0} width={14} height={14} fill="#C9A227" />
        <rect x={0} y={14} width={26} height={94} rx={6} fill="rgba(212,175,55,0.65)" />
      </g>
    ))}
    {/* lentil jars */}
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${680 + i * 52} 250)`}>
        <rect x={0} y={0} width={44} height={80} rx={8} fill={['#D9A441', '#B5532E', '#E5C35E'][i]} opacity={0.75} />
        <rect x={-2} y={-8} width={48} height={10} rx={3} fill={IVORY} opacity={0.7} />
      </g>
    ))}
    {/* top shelf packs */}
    {Array.from({length: 9}).map((_, i) => (
      <rect key={i} x={20 + i * 92} y={90 + (i % 3) * 10} width={70} height={80 - (i % 3) * 10} rx={5} fill="none" stroke={IVORY} strokeOpacity={0.45} strokeWidth={2} />
    ))}
  </svg>
);
const PpRice: React.FC = () => {
  const {f, on, st} = useBoard(11);
  const t = on(2, 'एकैपटक');
  const shrink = st >= 2 ? ramp(f, st > 2 ? -60 : t - 6, (st > 2 ? -60 : t) + 14) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <F at={on(1)} x={CX} y={300}>
        <T s={46}>हाम्रो दैनिक जीवनमा पनि...</T>
      </F>
      <F at={on(1)} x={CX} y={620 - 110 * shrink}>
        <div style={{transform: `scale(${1 - 0.35 * shrink})`, opacity: 1 - 0.5 * shrink}}>
          <Shop />
        </div>
      </F>
      <F at={t + 4} x={CX} y={800}>
        <Box w={840} pad="20px 30px 14px">
          <T s={24} c={SAGE} w={600}>
            Small Purchases
          </T>
          <Row l="25 kg × Rs. 80" v="Rs. 2,000" c={NEG} s={38} />
        </Box>
      </F>
      <F at={t + 14} x={CX} y={960}>
        <Box w={840} pad="20px 30px 14px">
          <T s={24} c={SAGE} w={600}>
            Bulk Purchase
          </T>
          <Row l="25 kg × Rs. 70" v="Rs. 1,750" c={POS} s={38} />
        </Box>
      </F>
      <F at={on(2, 'प्रतिकिलो')} x={CX} y={1150}>
        <Box w={840} gold pad="18px 30px 12px" style={{display: 'flex', justifyContent: 'space-around'}}>
          <div style={{textAlign: 'center'}}>
            <T s={46} c={GOLD}>
              Rs. 250
            </T>
            <T s={22} c={SAGE} w={600}>
              Extra Monthly Cost
            </T>
          </div>
          <div style={{width: 1, background: 'rgba(212,175,55,0.5)'}} />
          <div style={{textAlign: 'center'}}>
            <T s={46} c={GOLD}>
              Rs. 3,000
            </T>
            <T s={22} c={SAGE} w={600}>
              Extra Annual Cost
            </T>
          </div>
        </Box>
      </F>
      <Note at={t + 20} y={1320}>
        Illustrative prices, not Nepal market data
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. loan (s13)
const PpLoan: React.FC = () => {
  const {at} = useBoard(13);
  const t = at('बचत');
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="आकस्मिक खर्च: Rs. 50,000">EMERGENCY BORROWING</Kicker>
      <F at={0} x={300} y={720}>
        <Box w={390} h={330} pad="26px 26px 18px" style={{border: `1.5px solid ${POS}77`}}>
          <Icon k="shield" s={56} c={POS} />
          <T s={28} style={{marginTop: 6}}>
            Emergency Fund
          </T>
          <T s={24} c={SAGE} w={600}>
            Total Expense
          </T>
          <T s={50} c={POS}>
            Rs. 50,000
          </T>
        </Box>
      </F>
      <F at={t} x={730} y={720}>
        <Box w={390} h={330} pad="26px 26px 18px" style={{border: `1.5px solid ${NEG}77`}}>
          <Icon k="bank" s={56} c={NEG} />
          <T s={28} style={{marginTop: 6}}>
            Loan at 24%
          </T>
          <T s={24} c={SAGE} w={600}>
            Expense + Interest
          </T>
          <T s={50} c={NEG}>
            <Count from={50000} to={62000} at={at('ब्याजमा')} dur={30} />
          </T>
        </Box>
      </F>
      <F at={at('ऋण')} x={CX} y={1010}>
        <Box w={800} gold pad="20px 30px 12px" style={{textAlign: 'center'}}>
          <T s={54} c={GOLD}>
            Rs. 12,000
          </T>
          <T s={28}>Additional Interest</T>
        </Box>
      </F>
      <F at={at('ऋण') + 10} x={CX} y={1200}>
        <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 600, color: SAGE, width: 800, textAlign: 'center', lineHeight: 1.4}}>
          * Illustrative one-year simple-interest loan with unchanged principal. Excludes other charges.
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. poverty trap (s14-15)
const PpTrap: React.FC = () => {
  const {f, on, st} = useBoard(14);
  const C = {x: CX, y: 860};
  const R = 270;
  const nodes: [string, number, number][] = [
    ['LOW SAVINGS', -90, on(1)],
    ['LIMITED CHOICES', 0, on(1, 'अतिरिक्त')],
    ['HIGHER COST', 90, on(1, 'खर्चले')],
    ['LOWER SAVINGS', 180, on(1, 'कठिन')],
  ];
  const arc = (a0: number, a1: number, p: number) => {
    const r = (d: number) => (d * Math.PI) / 180;
    const e = a0 + (a1 - a0) * p;
    const x0 = C.x + R * Math.cos(r(a0));
    const y0 = C.y + R * Math.sin(r(a0));
    const x1 = C.x + R * Math.cos(r(e));
    const y1 = C.y + R * Math.sin(r(e));
    return {d: `M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`, x1, y1, e: r(e)};
  };
  const tClose = on(2, 'चक्र');
  const prog = (a: number, i: number) => (i === 3 ? (st > 2 ? 1 : st < 2 ? 0 : ramp(f, tClose - 10, tClose + 20)) : ramp(f, a + 6, a + 26));
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="आर्थिक समस्याको चक्र">THE CYCLE</Kicker>
      <Svg>
        {nodes.map(([, a], i) => {
          const start = nodes[(i + 1) % 4][2];
          const p = prog(i === 3 ? 0 : start, i);
          if (p <= 0) return null;
          const A = arc(a + 18, a + 72, p);
          const h = 14;
          const tx = -Math.sin(A.e);
          const ty = Math.cos(A.e);
          return (
            <g key={i}>
              <path d={A.d} fill="none" stroke={GOLD} strokeWidth={3} />
              {p > 0.95 && <polygon points={`${A.x1 + tx * h},${A.y1 + ty * h} ${A.x1 - ty * 8},${A.y1 + tx * 8} ${A.x1 + ty * 8},${A.y1 - tx * 8}`} fill={GOLD} />}
            </g>
          );
        })}
      </Svg>
      {nodes.map(([s, a, t]) => {
        const r = (a * Math.PI) / 180;
        return (
          <F key={s} at={t} x={C.x + R * Math.cos(r)} y={C.y + R * Math.sin(r)}>
            <Box w={a === 0 || a === 180 ? 270 : 300} pad="16px 14px 10px" style={{textAlign: 'center'}}>
              <T s={a === 0 || a === 180 ? 26 : 30} c={s === 'HIGHER COST' ? NEG : IVORY}>
                {s}
              </T>
            </Box>
          </F>
        );
      })}
      <F at={tClose} x={C.x} y={C.y} dur={24}>
        <div style={{textAlign: 'center'}}>
          <T s={44} c={GOLD}>
            POVERTY
          </T>
          <T s={44} c={GOLD}>
            TRAP
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11. emergency fund (s16)
const PpFund: React.FC = () => {
  const {f, at, dur} = useBoard(16);
  const fill = ramp(f, 4, Math.min(dur - 10, at('Emergency') + 20));
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="सम्भव भएसम्म">SOLUTION 01</Kicker>
      {/* reserve jar */}
      <F at={0} x={CX} y={760}>
        <div style={{position: 'relative', width: 300, height: 360, border: `2px solid rgba(245,243,233,0.45)`, borderRadius: '30px 30px 40px 40px', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 360 * 0.85 * fill, background: `linear-gradient(180deg, ${CHAMP}, ${GOLD})`, opacity: 0.85}} />
          {Array.from({length: 7}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 0, right: 0, bottom: 44 * (i + 1), height: 1, background: 'rgba(8,45,36,0.4)', opacity: fill * 0.85 * 360 > 44 * (i + 1) ? 1 : 0}} />
          ))}
        </div>
      </F>
      <F at={at('Emergency') - 4} x={CX} y={760}>
        <Icon k="shield" s={110} c={BG1} />
      </F>
      <F at={at('Emergency')} x={CX} y={1080}>
        <T s={66} c={GOLD}>
          EMERGENCY FUND
        </T>
      </F>
      <F at={at('Emergency') + 14} x={CX} y={1170}>
        <T s={32}>Reduce Dependence on Expensive Debt</T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 12. total cost of ownership (s17)
const MiniIco: React.FC<{k: 'clock' | 'wrench' | 'cycle'}> = ({k}) => (
  <svg width={56} height={56} viewBox="0 0 56 56" fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round">
    {k === 'clock' && (
      <>
        <circle cx={28} cy={28} r={20} />
        <path d="M28 16 V28 L36 34" />
      </>
    )}
    {k === 'wrench' && <path d="M38 10 a10 10 0 0 0 -10 14 L12 40 a4 4 0 0 0 6 6 L34 30 a10 10 0 0 0 14 -10 l-7 4 l-5 -5 l4 -7 Z" />}
    {k === 'cycle' && (
      <>
        <path d="M44 22 A17 17 0 0 0 13 20" />
        <path d="M12 34 A17 17 0 0 0 43 36" />
        <path d="M44 12 V22 H34 M12 44 V34 H22" />
      </>
    )}
  </svg>
);
const PpTco: React.FC = () => {
  const {f, at} = useBoard(17);
  const tM = at('कति');
  const m = ramp(f, tM - 6, tM + 20);
  const items: [string, 'clock' | 'wrench' | 'cycle'][] = [
    ['Durability', 'clock'],
    ['Maintenance', 'wrench'],
    ['Replacement', 'cycle'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="मूल्य मात्र होइन">SOLUTION 02</Kicker>
      <F at={0} x={CX} y={560}>
        <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
          <Box w={300} pad="18px 22px 12px" style={{textAlign: 'center', opacity: 1 - 0.4 * m}}>
            <T s={24} c={SAGE} w={600}>
              Purchase Price
            </T>
            <T s={40}>Rs. 1,000</T>
          </Box>
          <T s={60} c={GOLD} style={{opacity: m}}>
            ≠
          </T>
          <Box w={300} gold pad="18px 22px 12px" style={{textAlign: 'center', opacity: m}}>
            <T s={24} c={SAGE} w={600}>
              Lifetime Cost
            </T>
            <T s={40} c={GOLD}>
              Rs. 10,000
            </T>
          </Box>
        </div>
      </F>
      <F at={tM + 10} x={CX} y={780}>
        <T s={50} c={IVORY} style={{letterSpacing: 2}}>
          TOTAL COST OF OWNERSHIP
        </T>
      </F>
      {items.map(([s, k], i) => (
        <F key={s} at={at('टिक्छ') + i * 8} x={215 + i * 300} y={1000}>
          <div style={{textAlign: 'center', width: 260}}>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <MiniIco k={k} />
            </div>
            <T s={30} style={{marginTop: 10}}>
              {s}
            </T>
          </div>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13. plan ahead (s18)
const PpPlan: React.FC = () => {
  const {f, at, dur} = useBoard(18);
  const p = ramp(f, 6, dur - 8, (x) => x);
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const n = Math.floor(12 * p);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="ठूला खर्चको योजना">SOLUTION 03</Kicker>
      <F at={0} x={CX} y={680}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, height: 300}}>
          {M.map((m, i) => (
            <div key={m} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
              <div style={{width: 46, height: 24 + i * 20, background: i < n ? `linear-gradient(180deg, ${CHAMP}, ${GOLD})` : 'rgba(245,243,233,0.08)', borderRadius: 4}} />
              <T s={18} c={i < n ? IVORY : MUTED} w={600}>
                {m}
              </T>
            </div>
          ))}
        </div>
      </F>
      <F at={0} x={CX} y={480}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{width: 300, height: 0, borderTop: `2px dashed ${GOLD}`}} />
          <T s={26} c={GOLD}>
            Future Expense
          </T>
        </div>
      </F>
      <F at={at('योजना')} x={CX} y={1010}>
        <div style={{textAlign: 'center'}}>
          <T s={56}>Plan Early.</T>
          <T s={56} c={GOLD}>
            Avoid Forced Decisions.
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 14. pillars (s19-20)
const PpPillars: React.FC = () => {
  const {on, st} = useBoard(19);
  const ps: [string, string, number, 'pvt' | 'bank' | 'shield'][] = [
    ['INCOME', 'OPPORTUNITIES', on(2, 'आम्दानी'), 'pvt'],
    ['FINANCIAL', 'ACCESS', on(2, 'पहुँच'), 'bank'],
    ['FINANCIAL', 'DISCIPLINE', on(1, 'बानीले'), 'shield'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="व्यक्तिगत बानी मात्र पर्याप्त छैन">THE BIGGER PICTURE</Kicker>
      <F at={on(2, 'पर्याप्त')} x={CX} y={540}>
        <div style={{width: 860, height: 0, borderBottom: '50px solid rgba(212,175,55,0.18)', borderLeft: '40px solid transparent', borderRight: '40px solid transparent', boxSizing: 'border-box'}} />
      </F>
      {ps.map(([a, b, t, k], i) => (
        <F key={b} at={t} x={225 + i * 290} y={830}>
          <div style={{width: 250, height: 500, boxSizing: 'border-box', background: 'rgba(6,34,27,0.78)', border: `1.5px solid ${i === 2 ? 'rgba(245,243,233,0.25)' : 'rgba(212,175,55,0.6)'}`, borderRadius: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
            <Icon k={k} s={72} c={i === 2 ? IVORY : GOLD} />
            <T s={26} c={SAGE}>
              {a}
            </T>
            <T s={28} c={i === 2 ? IVORY : GOLD}>
              {b}
            </T>
          </div>
        </F>
      ))}
      <F at={on(2, 'आवश्यक')} x={CX} y={1180}>
        <div style={{textAlign: 'center'}}>
          <T s={34}>Financial Resilience Requires</T>
          <T s={34} c={GOLD}>
            More Than Discipline.
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 15. power (s21)
const PpPower: React.FC = () => {
  const {f, at, dur} = useBoard(21);
  const t2 = at('बाध्यताबाट') - 4;
  const glow = ramp(f, t2 + 20, dur);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(18,76,59,${0.9 + 0.1 * glow}) 0%, #082D24 60%, #04190F 100%)`}} />
      <F at={8} x={CX} y={640} dur={30}>
        <T s={64}>पैसाको वास्तविक शक्ति</T>
      </F>
      <F at={8} x={CX} y={720} dur={30}>
        <div style={{width: 120, height: 1.5, background: GOLD}} />
      </F>
      <F at={t2} x={CX} y={880} dur={36}>
        <div style={{textAlign: 'center'}}>
          <T s={54}>राम्रो आर्थिक विकल्प रोज्ने</T>
          <T s={84} style={{marginTop: 12}}>
            <span style={{color: GOLD}}>स्वतन्त्रता</span> हो।
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 16. outro (s22)
const PpOutro: React.FC = () => {
  const f = useCurrentFrame();
  const b = ramp(f, 0, 30);
  const sep = ramp(f, 24, 56);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#082D24'}} />
      <div style={{position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, border: `1.5px solid rgba(212,175,55,${0.7 * b})`}} />
      <F at={6} x={CX + 25} y={820} dur={30}>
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
    </AbsoluteFill>
  );
};

export const POVERTY_SCENES: Record<string, React.FC> = {
  'pp-hook': PpHook,
  'pp-paradox': PpParadox,
  'pp-term': PpTerm,
  'pp-shoes': PpShoes,
  'pp-reveal': PpReveal,
  'pp-reason': PpReason,
  'pp-research': PpResearch,
  'pp-rice': PpRice,
  'pp-loan': PpLoan,
  'pp-trap': PpTrap,
  'pp-fund': PpFund,
  'pp-tco': PpTco,
  'pp-plan': PpPlan,
  'pp-pillars': PpPillars,
  'pp-power': PpPower,
  'pp-outro': PpOutro,
};
