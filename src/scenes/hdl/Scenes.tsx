import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {ramp, useAt} from '../../components/story/kit';
import {Sfx} from '../../components/ui';
import {useScene} from '../../lib/context';
import {Card, DEV, DISCLAIMER, EN, Foot, Head, INK, In, Icon, inr, Label, Pill, Row, Tx, useCount, useIn, useProg} from './ink';

/**
 * HDL: "What if you had invested NPR 10 lakh ~10 years ago?" (22 scenes, theme "ink").
 * All figures verified in code (see projects/hdl-10lakh/README or the commit message):
 * 10,00,000 / 495 = 2,020.20 sh -> bonuses 50,50,75,60,10,15,20 % -> 19,320 sh;
 * cash (on face value, shares held before that year's bonus) = 9,73,177; 19,320 x 1,325 = 2,55,99,000.
 */

const {green: G, gold: GOLD, grey: GREY, white: W, red: RED, line: LINE} = INK;

// ---------- data ----------
const YEARS = ['2073/74', '2074/75', '2075/76', '2076/77', '2077/78', '2078/79', '2079/80', '2080/81', '2081/82'];
const CASH_PCT = [21.05, 68.42, 52.63, 50, 25, 10, 15, 5, 5];
const BONUS_PCT = [0, 0, 50, 50, 75, 60, 10, 15, 20];
const SHARES = [2020, 2020, 2020, 3030, 4545, 7955, 12727, 14000, 16100, 19320]; // Initial + after each FY
const CASH_RS = [42525, 138222, 106323, 151515, 113636, 79545, 190909, 70000, 80500];

const Big: React.FC<{c?: string; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c = GOLD, s = 120, children, style}) => (
  <Tx en s={s} c={c} w={800} style={{lineHeight: 1.05, ...style}}>
    {children}
  </Tx>
);

// ============ s01: dividend announcement ============
const S01: React.FC = () => {
  const at = useAt();
  const t25 = at('२५');
  const v = useCount(25, t25, 26);
  const pIn = useIn(4);
  return (
    <>
      <Sfx name="notify" at={6} volume={0.22} />
      <div style={{position: 'absolute', left: 60, top: 190, width: 890, opacity: pIn, transform: `translateY(${(1 - pIn) * 30}px)`}}>
        <Card accent={GOLD} pad="30px 36px">
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Icon n="bell" s={46} c={GOLD} />
            <Label c={GOLD} s={26}>
              HDL Dividend Update
            </Label>
          </div>
          <Tx s={38} w={700} style={{marginTop: 10}}>
            हिमालयन डिस्टिलरी लिमिटेड
          </Tx>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 6}}>
            <Big s={190}>{Math.round(v)}%</Big>
            <Tx s={40} c={GREY} w={600}>
              प्रस्तावित लाभांश
            </Tx>
          </div>
          <div style={{display: 'flex', gap: 18, marginTop: 10, opacity: useIn(at('लाभांश'))}}>
            <Pill c={G}>20% Bonus Shares</Pill>
            <Pill c={GOLD}>5% Cash Dividend</Pill>
          </div>
          <div style={{display: 'flex', gap: 30, marginTop: 24, opacity: useIn(at('प्रस्ताव'))}}>
            <Tx en s={28} c={GREY} w={600}>
              FY 2082/83
            </Tx>
            <Tx en s={28} c={GREY} w={600}>
              Proposed: December 7, 2026
            </Tx>
          </div>
        </Card>
      </div>
      <Foot y={890}>{DISCLAIMER}</Foot>
    </>
  );
};

// ============ s02: 10 lakh, 2016 -> 2026 ? ============
const S02: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const tAmt = at('१०', 2);
  const amt = useCount(1000000, tAmt, 28);
  const line = ramp(f, at('१०') - 4, at('वर्षअघि') + 50);
  const tQ = at('कति');
  const q = useIn(tQ, 10, 160);
  const x0 = 110;
  const x1 = 860;
  return (
    <>
      <In at={4} y={200}>
        <Label c={G}>Investment Scenario</Label>
        <Tx s={50} w={800} style={{marginTop: 6}}>
          १० वर्षअघि HDL मा लगानी गरेको भए?
        </Tx>
      </In>
      <In at={tAmt - 6} y={340}>
        <Card accent={GOLD} pad="26px 34px">
          <Label>Initial Investment</Label>
          <Big s={96}>NPR {inr(amt)}</Big>
        </Card>
      </In>
      {/* timeline */}
      <svg width={1080} height={420} style={{position: 'absolute', left: 0, top: 590}}>
        <line x1={x0} y1={150} x2={x0 + (x1 - x0) * line} y2={150} stroke={G} strokeWidth={6} strokeLinecap="round" />
        {Array.from({length: 11}, (_, i) => {
          const x = x0 + ((x1 - x0) * i) / 10;
          const vis = line * 10 >= i ? 1 : 0;
          return (
            <g key={i} opacity={vis}>
              <circle cx={x} cy={150} r={i % 5 === 0 ? 12 : 7} fill={i === 0 ? G : INK.card2} stroke={G} strokeWidth={3} />
              {i % 2 === 0 && (
                <text x={x} y={205} fill={i === 0 || i === 10 ? W : GREY} fontFamily={EN} fontSize={i === 0 || i === 10 ? 32 : 26} fontWeight={700} textAnchor="middle">
                  {2016 + i}
                </text>
              )}
            </g>
          );
        })}
        <text x={x0} y={110} fill={GOLD} fontFamily={EN} fontSize={28} fontWeight={800} textAnchor="middle" opacity={line > 0 ? 1 : 0}>
          10 L
        </text>
        {q > 0.01 && (
          <g transform={`translate(${x1} 84) scale(${q})`}>
            <circle r={78} fill={INK.card2} stroke={GOLD} strokeWidth={5} />
            <text y={34} fill={GOLD} fontFamily={EN} fontSize={100} fontWeight={800} textAnchor="middle">
              ?
            </text>
          </g>
        )}
      </svg>
      {q > 0 && <Sfx name="pop" at={tQ} volume={0.16} />}
    </>
  );
};

// ============ s03: 20 lakh? 50 lakh? 1 crore? ============
const S03: React.FC = () => {
  const at = useAt();
  const items = [
    {t: '20 LAKH?', at: at('२०'), c: W},
    {t: '50 LAKH?', at: at('५०'), c: W},
    {t: '1 CRORE?', at: at('एक'), c: GOLD},
  ];
  return (
    <>
      <In at={0} y={200}>
        <Label c={G}>Guess the value</Label>
        <Tx s={50} w={800} style={{marginTop: 6}}>
          आज कति होला?
        </Tx>
      </In>
      {items.map((it, i) => (
        <React.Fragment key={it.t}>
          <In at={it.at} y={380 + i * 230} center dy={40}>
            <Card pad="18px 50px" accent={it.c === GOLD ? GOLD : undefined} style={{width: 700, textAlign: 'center'}}>
              <Big c={it.c} s={130}>
                {it.t}
              </Big>
            </Card>
          </In>
          <Sfx name="tick" at={it.at} volume={0.14} />
        </React.Fragment>
      ))}
    </>
  );
};

// ============ s04: let's do the math ============
const S04: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const u = ramp(f, at('हिसाब') - 4, at('हिसाब') + 18);
  return (
    <>
      <In at={2} y={300} center>
        <Icon n="calc" s={120} c={G} />
      </In>
      <In at={at('वास्तविक') - 6} y={470} center>
        <Big c={W} s={112}>
          LET'S DO
        </Big>
        <Big c={G} s={112}>
          THE MATH
        </Big>
        <div style={{width: 520 * u, height: 8, borderRadius: 4, background: GOLD, marginTop: 18}} />
        <Tx s={44} c={GREY} w={600} style={{marginTop: 22}}>
          वास्तविक हिसाब
        </Tx>
      </In>
    </>
  );
};

// ============ s05: initial investment ============
const S05: React.FC = () => {
  const at = useAt();
  const tRes = at('करिब');
  const sh = useCount(2020.2, tRes, 34);
  const tHi = at('कित्ता');
  return (
    <>
      <Head k="Step 1 · Initial Investment" t="सुरुको लगानी" />
      <In at={4} y={360}>
        <Card pad="10px 34px 18px">
          <Row l="Initial Investment" v="Rs. 10,00,000" at={at('१०')} />
          <Row l="Reference Share Price (2016)" v="Rs. 495" c={GOLD} at={at('४९५')} />
          <Row l="Shares = 10,00,000 ÷ 495" v={`${sh.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} at={tRes} sub />
        </Card>
      </In>
      <In at={tHi} y={720} center>
        <Card accent={G} pad="26px 60px" style={{textAlign: 'center'}}>
          <Label>Approximately</Label>
          <Big c={G} s={130}>
            2,020 Shares
          </Big>
          <Tx s={36} c={GREY} w={600}>
            करिब २ हजार २० कित्ता
          </Tx>
        </Card>
      </In>
      <Sfx name="ding" at={tHi} volume={0.16} />
      <Foot at={20}>Historical FY 2072/73 year-end price used as an illustrative reference.</Foot>
    </>
  );
};

// ============ s06: hold ============
const S06: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const {durationInFrames: dur} = useScene();
  const tHold = at('होल्ड');
  const hold = useIn(tHold, 9, 180);
  const yearP = ramp(f, 10, dur - 10);
  const year = Math.round(2016 + 10 * yearP);
  const pulse = 1 + 0.04 * Math.sin(f / 5) * (hold > 0.5 ? 1 : 0);
  return (
    <>
      <Head k="Step 2 · Hold" t="एक कित्ता पनि नबेची होल्ड" />
      <In at={4} y={360}>
        <Card pad="28px 36px">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <Label>My Portfolio</Label>
              <Tx en s={46} w={800} style={{marginTop: 6}}>
                HDL
              </Tx>
              <Tx s={28} c={GREY} w={600}>
                Himalayan Distillery
              </Tx>
            </div>
            <div style={{textAlign: 'right'}}>
              <Label>Quantity</Label>
              <Big c={G} s={88}>
                2,020
              </Big>
            </div>
          </div>
          <div style={{height: 1.5, background: LINE, margin: '22px 0'}} />
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{transform: `scale(${hold * pulse})`, transformOrigin: 'left center'}}>
              <Pill c={G} fill s={40}>
                ● HOLD
              </Pill>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: hold}}>
              <Icon n="lock" s={44} c={GREY} />
              <Tx en s={30} c={GREY} w={700}>
                Shares sold: 0
              </Tx>
            </div>
          </div>
        </Card>
      </In>
      {/* calendar moving forward */}
      <In at={8} y={760}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Card pad="18px 26px" style={{textAlign: 'center', width: 230}}>
            <Icon n="cal" s={54} c={GOLD} />
            <Big c={W} s={64}>
              {year}
            </Big>
          </Card>
          <div style={{flex: 1}}>
            <div style={{height: 14, borderRadius: 7, background: INK.card2, overflow: 'hidden'}}>
              <div style={{width: `${yearP * 100}%`, height: '100%', background: G, borderRadius: 7}} />
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 12}}>
              <Tx en s={28} c={GREY} w={700}>
                2016
              </Tx>
              <Tx en s={28} c={GREY} w={700}>
                10 years
              </Tx>
              <Tx en s={28} c={GREY} w={700}>
                2026
              </Tx>
            </div>
          </div>
        </div>
      </In>
    </>
  );
};

// ============ s07: stacked dividend chart ============
const S07: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const hl = [
    {i: 2, t: at('५०')},
    {i: 4, t: at('७५')},
    {i: 5, t: at('६०')},
  ];
  const X0 = 120;
  const X1 = 950;
  const Y0 = 1010; // baseline
  const H = 560; // px for 120 %
  const px = (p: number) => (p / 120) * H;
  const bw = 62;
  const step = (X1 - X0) / 9;
  return (
    <>
      <Head k="Dividend History · % of face value (Rs. 100)" t="बोनस र नगद लाभांश" />
      <In at={6} y={345}>
        <div style={{display: 'flex', gap: 30}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 26, height: 26, borderRadius: 6, background: G}} />
            <Tx en s={26} c={W} w={700}>
              Bonus Shares
            </Tx>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 26, height: 26, borderRadius: 6, background: GOLD}} />
            <Tx en s={26} c={W} w={700}>
              Cash Dividend
            </Tx>
          </div>
        </div>
      </In>
      <svg width={1080} height={1150} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 40, 80, 120].map((g) => (
          <g key={g}>
            <line x1={X0 - 10} x2={X1} y1={Y0 - px(g)} y2={Y0 - px(g)} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
            <text x={X0 - 18} y={Y0 - px(g) + 9} fill={GREY} fontFamily={EN} fontSize={22} fontWeight={600} textAnchor="end">
              {g}%
            </text>
          </g>
        ))}
        {YEARS.map((y, i) => {
          const a = 14 + i * 14;
          const p = ramp(f, a, a + 18);
          const cx = X0 + step * i + step / 2;
          const cH = px(CASH_PCT[i]) * p;
          const bH = px(BONUS_PCT[i]) * ramp(f, a + 6, a + 24);
          const h = hl.find((q) => q.i === i);
          const glow = h ? ramp(f, h.t - 4, h.t + 8) : 0;
          return (
            <g key={y}>
              <rect x={cx - bw / 2} y={Y0 - cH} width={bw} height={cH} rx={4} fill={GOLD} opacity={0.92} />
              {BONUS_PCT[i] > 0 && (
                <rect x={cx - bw / 2} y={Y0 - cH - bH} width={bw} height={bH} rx={4} fill={G} stroke={glow > 0 ? W : 'none'} strokeWidth={4 * glow} />
              )}
              {BONUS_PCT[i] > 0 && bH > 30 && (
                <text x={cx} y={Y0 - cH - bH / 2 + 9} fill={INK.bg} fontFamily={EN} fontSize={24} fontWeight={800} textAnchor="middle">
                  {BONUS_PCT[i]}
                </text>
              )}
              <text x={cx} y={Y0 - cH - bH - 12} fill={GOLD} fontFamily={EN} fontSize={20} fontWeight={700} textAnchor="middle" opacity={p}>
                {CASH_PCT[i]}
              </text>
              <text x={cx} y={Y0 + 34} fill={GREY} fontFamily={EN} fontSize={20} fontWeight={600} textAnchor="middle" opacity={p}>
                {y.slice(2)}
              </text>
              {glow > 0 && (
                <g opacity={glow} transform={`translate(${cx} ${Y0 - cH - bH - 64})`}>
                  <rect x={-62} y={-30} width={124} height={50} rx={25} fill={G} />
                  <text y={5} fill={INK.bg} fontFamily={EN} fontSize={30} fontWeight={800} textAnchor="middle">
                    {BONUS_PCT[i]}%
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <text x={X1} y={Y0 + 70} fill={GREY} fontFamily={EN} fontSize={20} fontWeight={600} textAnchor="end">
          Fiscal year (20xx/xx) · bonus % in green, cash % in gold
        </text>
      </svg>
    </>
  );
};

// ============ s08: share quantity line chart ============
const S08: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tEnd = at('१९');
  const prog = ramp(f, 10, tEnd + 10, (t) => t);
  const X0 = 130;
  const X1 = 900;
  const Y0 = 1040;
  const H = 420;
  const pts = SHARES.map((v, i) => [X0 + ((X1 - X0) * i) / 9, Y0 - (v / 20000) * H] as const);
  const n = prog * 9;
  const k = Math.min(8, Math.floor(n));
  const fr = n - k;
  const head = n >= 9 ? pts[9] : ([pts[k][0] + (pts[k + 1][0] - pts[k][0]) * fr, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * fr] as const);
  const shown = [...pts.slice(0, k + 1), head];
  const d = shown.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const cur = SHARES[k] + (SHARES[Math.min(9, k + 1)] - SHARES[k]) * (n >= 9 ? 1 : fr);
  const tX = at('पुग्ने');
  return (
    <>
      <Head k="Share Quantity Growth" t="शेयर संख्या (मूल्य होइन)" />
      <In at={4} y={345}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <Big c={GREY} s={60}>
            2,020
          </Big>
          <Big c={GREY} s={50}>
            →
          </Big>
          <Big c={G} s={96}>
            {inr(n >= 9 ? 19320 : cur)}
          </Big>
          <Tx en s={34} c={GREY} w={700}>
            Shares
          </Tx>
        </div>
      </In>
      <In at={tX} x={600} y={500} w={350}>
        <Card accent={GOLD} pad="14px 24px" style={{textAlign: 'center'}}>
          <Big s={64}>9.56x</Big>
          <Tx en s={22} c={GREY} w={700}>
            Share Quantity Growth
          </Tx>
        </Card>
      </In>
      <svg width={1080} height={1150} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 5000, 10000, 15000, 20000].map((g) => (
          <g key={g}>
            <line x1={X0} x2={X1} y1={Y0 - (g / 20000) * H} y2={Y0 - (g / 20000) * H} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
            <text x={X0 - 14} y={Y0 - (g / 20000) * H + 8} fill={GREY} fontFamily={EN} fontSize={22} fontWeight={600} textAnchor="end">
              {g / 1000}k
            </text>
          </g>
        ))}
        <path d={`${d} L${head[0]} ${Y0} L${X0} ${Y0} Z`} fill={G} opacity={0.1} />
        <path d={d} fill="none" stroke={G} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        {pts.slice(0, k + 1).map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={INK.bg} stroke={G} strokeWidth={3} />
        ))}
        <circle cx={head[0]} cy={head[1]} r={18} fill={G} opacity={0.25} />
        <circle cx={head[0]} cy={head[1]} r={9} fill={G} />
        {['Start', ...YEARS.map((y) => y.slice(2))].map((y, i) => (
          <text key={y} x={pts[i][0]} y={Y0 + 34} fill={GREY} fontFamily={EN} fontSize={19} fontWeight={600} textAnchor="middle">
            {y}
          </text>
        ))}
      </svg>
      <Foot y={1110}>Share quantity after each fiscal year's bonus (fractional shares, rounded). Not the share price.</Foot>
    </>
  );
};

// ============ s09: current share value ============
const S09: React.FC = () => {
  const at = useAt();
  const tCalc = at('हिसाब');
  const val = useCount(25599000, tCalc, 50);
  const tBig = at('करोड');
  return (
    <>
      <Head k="Step 3 · Current Share Value" t="शेयरको आजको मूल्य" />
      <In at={4} y={360}>
        <Card pad="10px 34px 18px">
          <Row l="Total Shares" v="19,320" c={G} at={4} />
          <Row l="Reference Market Price" v="Rs. 1,325" c={GOLD} at={at('१')} />
          <Row l="19,320 × 1,325" v={`Rs. ${inr(val)}`} at={tCalc} sub />
        </Card>
      </In>
      <In at={tBig - 4} y={730} center>
        <Card accent={GOLD} pad="26px 60px" style={{textAlign: 'center'}}>
          <Label>Share value only</Label>
          <Big s={112}>Rs. 2.56 CRORE</Big>
        </Card>
      </In>
      <Sfx name="cash" at={tBig} volume={0.18} />
      <Foot at={20}>Reference market price as of December 4, 2026.</Foot>
    </>
  );
};

// ============ s10: what about cash dividends? ============
const S10: React.FC = () => {
  const at = useAt();
  return (
    <>
      <In at={at('पर्खनुस्') - 4} y={250} center>
        <Icon n="coin" s={110} c={GOLD} />
        <Big c={W} s={96} style={{marginTop: 20}}>
          WHAT ABOUT
        </Big>
        <Big c={GOLD} s={96}>
          CASH DIVIDENDS?
        </Big>
        <Tx s={44} c={GREY} w={600} style={{marginTop: 26}}>
          हिसाब अझै सकिएको छैन
        </Tx>
      </In>
    </>
  );
};

// ============ s11: cash dividend bars ============
const S11: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tTot = at('नगद');
  const X0 = 90;
  const X1 = 950;
  const Y0 = 1010;
  const H = 400;
  const step = (X1 - X0) / 9;
  const bw = 64;
  let cum = 0;
  CASH_RS.forEach((v, i) => {
    const a = 12 + i * 12;
    cum += v * ramp(f, a, a + 14);
  });
  const done = f >= tTot;
  return (
    <>
      <Head k="Cash Dividend Received" t="हरेक वर्षको नगद लाभांश" />
      <In at={4} y={345}>
        <Card accent={done ? GOLD : undefined} pad="18px 30px">
          <Label c={done ? GOLD : GREY}>{done ? 'Total Cash Dividend' : 'Cumulative cash'}</Label>
          <Big s={done ? 100 : 84}>Rs. {inr(done ? 973177 : cum)}</Big>
        </Card>
      </In>
      <svg width={1080} height={1150} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={LINE} strokeWidth={2} />
        {CASH_RS.map((v, i) => {
          const a = 12 + i * 12;
          const p = ramp(f, a, a + 14);
          const h = (v / 200000) * H * p;
          const cx = X0 + step * i + step / 2;
          return (
            <g key={i}>
              <rect x={cx - bw / 2} y={Y0 - h} width={bw} height={h} rx={5} fill={GOLD} opacity={0.9} />
              <text x={cx} y={Y0 - h - 12} fill={W} fontFamily={EN} fontSize={20} fontWeight={700} textAnchor="middle" opacity={p}>
                {(v / 1000).toFixed(v < 100000 ? 1 : 0)}K
              </text>
              <text x={cx} y={Y0 + 32} fill={GREY} fontFamily={EN} fontSize={19} fontWeight={600} textAnchor="middle" opacity={p}>
                {YEARS[i].slice(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <Foot y={1080}>Gross cash dividend, before applicable taxes. No dividend reinvestment assumed. Cash % × Rs. 100 face value × shares held.</Foot>
    </>
  );
};

// ============ s12: the big reveal ============
const S12: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tTot = at('२');
  const tot = useCount(26572177, tTot, 40);
  const bars = ramp(f, tTot + 20, tTot + 50);
  return (
    <>
      <Head k="Investment Summary" t="कुल मूल्य" />
      <In at={4} y={340}>
        <Card pad="8px 34px 14px">
          <Row l="Original Investment" v="Rs. 10,00,000" c={GREY} at={at('सुरुको')} s={38} />
          <Row l="Current Share Value" v="Rs. 2,55,99,000" c={G} at={at('लगानीको')} s={38} />
          <Row l="Total Cash Dividend" v="Rs. 9,73,177" c={GOLD} at={at('कुल')} s={38} />
          <Row l="Total Investment Value" v={`Rs. ${inr(tot)}`} c={GOLD} at={tTot} s={46} sub />
        </Card>
      </In>
      <In at={at('कुल')} y={735} center>
        <Tx en s={40} c={W} w={800}>
          <span style={{color: G}}>2.56 Cr</span> + <span style={{color: GOLD}}>9.73 L</span> = <span style={{color: GOLD}}>2.66 Cr</span>
        </Tx>
      </In>
      <In at={tTot + 16} y={830}>
        <Tx en s={24} c={GREY} w={700}>
          Initial · Rs. 10 L
        </Tx>
        <div style={{width: Math.max(8, (890 * 1000000) / 26572177) * bars, height: 40, background: GREY, borderRadius: 6, margin: '8px 0 18px'}} />
        <Tx en s={24} c={GREY} w={700}>
          Total value today · Rs. 2.66 Cr
        </Tx>
        <div style={{display: 'flex', width: 890 * bars, height: 40, borderRadius: 6, overflow: 'hidden', marginTop: 8}}>
          <div style={{width: `${(25599000 / 26572177) * 100}%`, background: G}} />
          <div style={{flex: 1, background: GOLD}} />
        </div>
      </In>
      <Sfx name="rise" at={tTot} volume={0.16} />
      <Foot y={1110}>Before taxes and fees. Fractional shares assumed.</Foot>
    </>
  );
};

// ============ s13: multiple + CAGR ============
const S13: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t1 = at('२६');
  const t2 = at('३९');
  const m = useCount(26.57, t1 - 6, 24);
  const c = useCount(38.8, t2 - 10, 18);
  const curve = ramp(f, 6, 120);
  const pts = Array.from({length: 41}, (_, i) => {
    const x = 70 + (870 * i) / 40;
    const y = 1080 - (Math.pow(1.388, (i / 40) * 10) - 1) / 25.6 * 520;
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return (
    <>
      <svg width={1080} height={1150} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={pts.join(' ')} fill="none" stroke={G} strokeOpacity={0.35} strokeWidth={5} strokeDasharray={2000} strokeDashoffset={2000 * (1 - curve)} />
        <text x={940} y={1110} fill={GREY} fontFamily={EN} fontSize={20} fontWeight={600} textAnchor="end" opacity={curve}>
          Illustrative compounding curve, not yearly market prices
        </text>
      </svg>
      <Head k="Returns" t="१० वर्षमा कति गुणा?" />
      <In at={t1 - 4} y={360}>
        <Card accent={GOLD} pad="24px 36px">
          <Big s={140}>{m.toFixed(2)}x</Big>
          <Tx en s={32} c={GREY} w={700}>
            Total Wealth Multiple
          </Tx>
        </Card>
      </In>
      <In at={t2 - 4} y={640}>
        <Card accent={G} pad="24px 36px">
          <Big c={G} s={140}>
            {c.toFixed(1)}%
          </Big>
          <Tx en s={32} c={GREY} w={700}>
            Approximate CAGR (10 years)
          </Tx>
        </Card>
      </In>
      <Foot y={930} at={t2}>
        Approximate 10-year annualized return, based on assumed starting price and ending wealth. {DISCLAIMER}
      </Foot>
    </>
  );
};

// ============ s14: latest proposed dividend split ============
const S14: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tB = at('२०');
  const tC = at('५');
  const split = ramp(f, tB - 4, tB + 16);
  return (
    <>
      <Head k="Latest Dividend · FY 2082/83" t="भर्खरै प्रस्तावित लाभांश" />
      <In at={at('प्रस्ताव') - 4} y={350}>
        <Card accent={GOLD} pad="26px 34px">
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <Big s={130}>25%</Big>
            <Tx en s={34} c={GREY} w={700}>
              Proposed Dividend
            </Tx>
          </div>
          <div style={{display: 'flex', height: 70, borderRadius: 14, overflow: 'hidden', marginTop: 18, background: INK.card2}}>
            <div style={{width: `${80 * split}%`, background: G, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {split > 0.6 && (
                <Tx en s={32} c={INK.bg} w={800}>
                  20%
                </Tx>
              )}
            </div>
            <div style={{width: `${20 * ramp(f, tC - 4, tC + 12)}%`, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Tx en s={32} c={INK.bg} w={800}>
                5%
              </Tx>
            </div>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16}}>
            <div style={{opacity: useIn(tB)}}>
              <Tx en s={34} c={G} w={800}>
                20% Bonus Shares
              </Tx>
            </div>
            <div style={{opacity: useIn(tC)}}>
              <Tx en s={34} c={GOLD} w={800}>
                5% Cash Dividend
              </Tx>
            </div>
          </div>
        </Card>
      </In>
      <In at={at('प्रस्ताव', 2)} y={720}>
        <div style={{display: 'flex', gap: 18}}>
          <Pill c={GREY}>FY 2082/83</Pill>
          <Pill c={GOLD}>Proposed, subject to approval</Pill>
        </div>
      </In>
    </>
  );
};

// ============ s15: benefit to old investor ============
const S15: React.FC = () => {
  const at = useAt();
  const tB = at('३');
  const tC = at('९६');
  const tS = at('प्राप्त');
  const b = useCount(3864, tB, 26);
  const c = useCount(96600, tC, 26);
  const s = useCount(23184, tS, 30, 19320);
  return (
    <>
      <Head k="If approved · Old investor" t="पुरानो लगानीकर्तालाई के मिल्छ?" />
      <In at={tB - 6} y={350}>
        <Card accent={G} pad="20px 32px">
          <Label c={G}>Bonus Shares</Label>
          <Tx en s={54} w={800} style={{marginTop: 6}}>
            19,320 × 20% = <span style={{color: G}}>{inr(b)}</span>
          </Tx>
        </Card>
      </In>
      <In at={tC - 6} y={560}>
        <Card accent={GOLD} pad="20px 32px">
          <Label c={GOLD}>Cash Dividend</Label>
          <Tx en s={54} w={800} style={{marginTop: 6}}>
            19,320 × Rs. 5 = <span style={{color: GOLD}}>Rs. {inr(c)}</span>
          </Tx>
        </Card>
      </In>
      <In at={tS - 4} y={790} center>
        <Tx en s={40} c={GREY} w={700}>
          19,320 + 3,864 =
        </Tx>
        <Big c={G} s={110}>
          {inr(s)} shares
        </Big>
      </In>
    </>
  );
};

// ============ s16: cash recovery ============
const S16: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const p1 = ramp(f, at('नगद') - 4, at('नगद') + 40);
  const tP = at('१०');
  const p2 = ramp(f, tP, tP + 24);
  const tDone = at('बढी');
  const pct = useCount(106.98, tDone, 26, 97.32);
  const BW = 760; // = 110 %
  const px = (v: number) => (v / 1100000) * BW;
  return (
    <>
      <Head k="Cash Recovery" t="नगद लाभांशबाटै लगानी फिर्ता" />
      <In at={4} y={340}>
        <Card pad="26px 34px">
          <div style={{position: 'relative', height: 96}}>
            <div style={{position: 'absolute', left: 0, top: 20, width: BW, height: 56, borderRadius: 12, background: INK.card2}} />
            <div style={{position: 'absolute', left: 0, top: 20, width: px(973177) * p1, height: 56, borderRadius: '12px 0 0 12px', background: GOLD}} />
            <div style={{position: 'absolute', left: px(973177), top: 20, width: px(96600) * p2, height: 56, background: '#F9DE9A', borderRadius: '0 12px 12px 0'}} />
            <div style={{position: 'absolute', left: px(1000000) - 2, top: 0, width: 4, height: 96, background: W}} />
            <div style={{position: 'absolute', left: px(1000000) - 60, top: -36}}>
              <Tx en s={22} c={W} w={700}>
                10 L = 100%
              </Tx>
            </div>
          </div>
          <Row l="Original Investment" v="Rs. 10,00,000" c={GREY} at={4} s={36} />
          <Row l="Historical Cash Dividend" v="Rs. 9,73,177" c={GOLD} at={at('नगद')} s={36} />
          <Row l="Proposed Cash Dividend" v="Rs. 96,600" c="#F9DE9A" at={tP} s={36} />
          <Row l="Total Gross Cash" v="Rs. 10,69,777" c={GOLD} at={tDone} s={42} sub />
        </Card>
      </In>
      <In at={tDone} y={800} center>
        <Big c={G} s={110}>
          {pct.toFixed(2)}%
        </Big>
        <Tx en s={30} c={GREY} w={700}>
          of initial investment · including proposed dividend, before tax
        </Tx>
      </In>
      <In at={tDone + 20} y={1010}>
        <Card pad="14px 26px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Tx en s={26} c={GREY} w={700}>
            Equity portfolio still held (separate)
          </Tx>
          <Tx en s={34} c={G} w={800}>
            19,320 shares
          </Tx>
        </Card>
      </In>
    </>
  );
};

// ============ s17: 2016 vs 2026 investor ============
const S17: React.FC = () => {
  const at = useAt();
  const tQ = at('पाउँछ');
  const col = (t: string, c: string, a: number, q?: boolean) => (
    <In at={a} x={0} y={0} w={420} style={{position: 'relative'}}>
      <Card accent={c} pad="24px 26px" style={{textAlign: 'center'}}>
        <Icon n="user" s={70} c={c} />
        <Tx en s={32} c={W} w={800} style={{marginTop: 6}}>
          {t}
        </Tx>
        <Big c={GOLD} s={60} style={{marginTop: 8}}>
          Rs. 10 L
        </Big>
        <div style={{height: 1.5, background: LINE, margin: '16px 0'}} />
        <Big c={q ? GOLD : G} s={q ? 80 : 56}>
          {q ? '?' : '26.6x'}
        </Big>
      </Card>
    </In>
  );
  return (
    <>
      <Head k="Reality Check" t="आज लगानी गर्नेले पनि?" />
      <div style={{position: 'absolute', left: 60, top: 360, width: 890, display: 'flex', justifyContent: 'space-between'}}>
        {col('Investor in 2016', G, 6)}
        {col('Investor in 2026', GOLD, at('आज') - 4, useCurrentFrame() >= tQ - 30)}
      </div>
    </>
  );
};

// ============ s18: new investor calculator ============
const S18: React.FC = () => {
  const at = useAt();
  const tR = at('७५४');
  const sh = useCount(754, tR, 24);
  return (
    <>
      <Head k="New Investor · Today" t="आज १० लाख लगानी गर्दा" />
      <In at={4} y={350}>
        <Card pad="26px 34px" style={{background: INK.card2}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}>
            <Icon n="calc" s={46} c={G} />
            <Label>Calculator</Label>
          </div>
          <Row l="Investment" v="Rs. 10,00,000" at={at('१०')} />
          <Row l="Share Price (reference)" v="Rs. 1,325" c={GOLD} at={at('सन्दर्भ')} />
          <Row l="10,00,000 ÷ 1,325 = 754.7" v="↓" c={GREY} at={at('लगानी')} />
          <div style={{marginTop: 20, background: INK.bg, borderRadius: 18, padding: '18px 26px', textAlign: 'right', border: `1.5px solid ${G}66`, opacity: useIn(tR - 6)}}>
            <Label>Purchasable Shares</Label>
            <Big c={G} s={120}>
              {Math.round(sh)}
            </Big>
          </div>
        </Card>
      </In>
      <Foot at={tR}>Whole shares only (754.7 rounded down).</Foot>
    </>
  );
};

// ============ s19: old vs new comparison ============
const S19: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tCash = at('३');
  const tB = at('बोनस');
  const rows: {l: string; o: string; n: string; at: number; c?: string}[] = [
    {l: 'Initial Investment', o: '10 Lakh', n: '10 Lakh', at: 4},
    {l: 'Share Quantity', o: '19,320', n: '754', at: 8, c: G},
    {l: 'Proposed Bonus Shares', o: '3,864', n: '≈ 151', at: tB, c: G},
    {l: 'Gross Cash Dividend', o: 'Rs. 96,600', n: 'Rs. 3,770', at: tCash, c: GOLD},
    {l: 'Cash Yield on Original Inv.', o: '9.66%', n: '0.38%', at: tCash + 30, c: GOLD},
  ];
  const bar = ramp(f, tCash, tCash + 30);
  return (
    <>
      <Head k="Old vs New Investor" t="पुरानो र नयाँ लगानीकर्ता" />
      <In at={4} y={340}>
        <Card pad="14px 26px">
          <div style={{display: 'flex', padding: '6px 0 10px', borderBottom: `1.5px solid ${LINE}`}}>
            <div style={{flex: 1.5}} />
            <Label c={G} style={{flex: 1, textAlign: 'right'}}>
              Old (2016)
            </Label>
            <Label c={GOLD} style={{flex: 1, textAlign: 'right'}}>
              New (2026)
            </Label>
          </div>
          {rows.map((r) => {
            const p = useIn(r.at);
            return (
              <div key={r.l} style={{display: 'flex', alignItems: 'baseline', padding: '12px 0', borderBottom: `1.5px solid ${LINE}`, opacity: p}}>
                <Tx en s={24} c={GREY} w={600} style={{flex: 1.5, whiteSpace: 'normal'}}>
                  {r.l}
                </Tx>
                <Tx en s={34} c={r.c ?? W} w={800} style={{flex: 1, textAlign: 'right'}}>
                  {r.o}
                </Tx>
                <Tx en s={34} c={r.c ?? W} w={800} style={{flex: 1, textAlign: 'right'}}>
                  {r.n}
                </Tx>
              </div>
            );
          })}
        </Card>
      </In>
      <In at={tCash} y={830}>
        <Tx en s={24} c={GREY} w={700}>
          Proposed cash dividend
        </Tx>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 10}}>
          <div style={{width: 700 * bar, height: 42, background: GOLD, borderRadius: 6}} />
          <Tx en s={30} c={GOLD} w={800}>
            96,600
          </Tx>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12}}>
          <div style={{width: Math.max(6, (700 * 3770) / 96600) * bar, height: 42, background: GOLD, opacity: 0.7, borderRadius: 6}} />
          <Tx en s={30} c={GOLD} w={800}>
            3,770
          </Tx>
        </div>
      </In>
      <Foot y={1100}>Yields are returns on the original Rs. 10 lakh investment, not on current portfolio value.</Foot>
    </>
  );
};

// ============ s20: meaning of 25 % ============
const S20: React.FC = () => {
  const at = useAt();
  const tNo = at('होइन');
  const tFV = at('अंकित');
  const tB = at('बोनसपछि');
  const no = useIn(tNo);
  return (
    <>
      <In at={4} y={195}>
        <Label c={G}>What does 25% mean?</Label>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 6}}>
          <Tx s={44} w={800} style={{textDecoration: no > 0.5 ? 'line-through' : 'none', textDecorationColor: RED, color: no > 0.5 ? GREY : W}}>
            २५% = लगानीको २५%
          </Tx>
          {no > 0.01 && (
            <div style={{transform: `scale(${no})`}}>
              <Icon n="cross" s={56} c={RED} />
            </div>
          )}
        </div>
      </In>
      <In at={tFV - 4} y={330}>
        <Card pad="8px 30px 12px">
          <Row l="Face Value" v="Rs. 100" at={tFV} s={34} />
          <Row l="5% Cash Dividend" v="Rs. 5 / share" c={GOLD} at={tFV + 8} s={34} />
          <Row l="Market Price" v="Rs. 1,325" at={tFV + 16} s={34} />
          <Row l="Actual Cash Yield: 5 ÷ 1,325 × 100" v="0.38%" c={G} at={tFV + 26} s={40} sub />
        </Card>
      </In>
      <In at={tB - 4} y={720}>
        <Card pad="14px 30px">
          <Label>Bonus adjustment (20%)</Label>
          <Tx en s={30} c={W} w={700} style={{marginTop: 10}}>
            Before: 100 sh × Rs. 1,325 = <span style={{color: GOLD}}>Rs. 1,32,500</span>
          </Tx>
          <Tx en s={30} c={W} w={700} style={{marginTop: 8, opacity: useIn(at('समायोजन'))}}>
            After: 120 sh × Rs. 1,104.17 ≈ <span style={{color: GOLD}}>Rs. 1,32,500</span>
          </Tx>
          <Tx en s={28} c={G} w={800} style={{marginTop: 12, opacity: useIn(at('समायोजन') + 15)}}>
            More shares ≠ more wealth
          </Tx>
        </Card>
      </In>
      <Foot y={1080} at={tB}>Theoretical bonus-only price adjustment, ignoring market movements.</Foot>
    </>
  );
};

// ============ s21: past performance ============
const S21: React.FC = () => {
  const at = useAt();
  const tP = at('विगतमा');
  const tF = at('भविष्यमा');
  const icons = [
    {n: 'growth' as const, t: 'Business Growth'},
    {n: 'profit' as const, t: 'Profitability'},
    {n: 'scale' as const, t: 'Valuation'},
  ];
  return (
    <>
      <In at={tP - 4} y={220} center>
        <Label c={G}>Remember</Label>
        <Tx en s={64} w={800} style={{marginTop: 10}}>
          Past Performance
        </Tx>
        <Tx en s={64} w={800} c={GOLD}>
          ≠ Future Returns
        </Tx>
      </In>
      <div style={{position: 'absolute', left: 60, top: 520, width: 890, display: 'flex', justifyContent: 'space-between'}}>
        {icons.map((ic, i) => (
          <In key={ic.t} at={tF + i * 12} x={0} y={0} w={280} style={{position: 'relative'}}>
            <Card pad="22px 10px" style={{textAlign: 'center'}}>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <Icon n={ic.n} s={76} c={G} />
              </div>
              <Tx en s={28} c={W} w={700} style={{marginTop: 10}}>
                {ic.t}
              </Tx>
            </Card>
          </In>
        ))}
      </div>
      <Foot y={800} at={tF}>
        {DISCLAIMER}
      </Foot>
    </>
  );
};

// ============ s22: right company, right price ============
const S22: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const {durationInFrames: dur} = useScene();
  const tC = at('कम्पनी');
  const tP = at('मूल्यमा');
  const tL = at('त्यत्तिकै');
  const fade = interpolate(f, [dur - 24, dur - 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 220, width: 890, display: 'flex', justifyContent: 'space-between'}}>
        <In at={tC - 4} x={0} y={0} w={430} style={{position: 'relative'}}>
          <Card accent={G} pad="26px 10px" style={{textAlign: 'center'}}>
            <Icon n="check" s={60} c={G} />
            <Big c={W} s={54}>
              RIGHT
            </Big>
            <Big c={G} s={54}>
              COMPANY
            </Big>
          </Card>
        </In>
        <In at={tP - 4} x={0} y={0} w={430} style={{position: 'relative'}}>
          <Card accent={GOLD} pad="26px 10px" style={{textAlign: 'center'}}>
            <Icon n="check" s={60} c={GOLD} />
            <Big c={W} s={54}>
              RIGHT
            </Big>
            <Big c={GOLD} s={54}>
              PRICE
            </Big>
          </Card>
        </In>
      </div>
      <In at={tL} y={590} center>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <Img src={staticFile('brand/logo.png')} style={{width: 110, height: 110}} />
          <div>
            <Tx en s={46} w={800}>
              Growth Grantha
            </Tx>
            <Tx s={30} c={GREY} w={600}>
              वित्तीय निर्णय, बुझेर गरौं।
            </Tx>
          </div>
        </div>
      </In>
      <Foot y={790} at={tL}>
        {DISCLAIMER} Sources: Himalayan Distillery annual reports, historical dividend records, Dec 7, 2026 dividend announcement. Actual results vary with purchase date, fractional shares, dividend eligibility, taxes and fees.
      </Foot>
      <div style={{position: 'absolute', inset: 0, background: INK.bg, opacity: fade}} />
    </>
  );
};

void DEV;

export const HDL_SCENES: Record<string, React.FC> = {
  'hd-01': S01,
  'hd-02': S02,
  'hd-03': S03,
  'hd-04': S04,
  'hd-05': S05,
  'hd-06': S06,
  'hd-07': S07,
  'hd-08': S08,
  'hd-09': S09,
  'hd-10': S10,
  'hd-11': S11,
  'hd-12': S12,
  'hd-13': S13,
  'hd-14': S14,
  'hd-15': S15,
  'hd-16': S16,
  'hd-17': S17,
  'hd-18': S18,
  'hd-19': S19,
  'hd-20': S20,
  'hd-21': S21,
  'hd-22': S22,
};
