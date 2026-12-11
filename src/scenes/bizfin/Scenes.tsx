import React from 'react';
import {Img, staticFile} from 'remotion';
import {ramp} from '../../components/story/kit';
import {Sfx} from '../../components/ui';
import {EndCard} from '../../components/EndCard';
import {useIn} from '../hdl/ink';
import {Badge, Card, Ico, In, Kick, Num, P, Src, T, useStep} from '../vat/kit';

/**
 * "Business मा सफल हुन यति Financial Knowledge चाहिँ हुनैपर्छ!" (47 scenes on 14 boards, theme "vat").
 * The recorded narration names concepts but gives no figures, so boards show definitions, formulas and
 * shape-only charts (no invented numbers). Formulas: Gross Profit = Revenue - Cost of Sales;
 * Operating Profit = Gross Profit - Operating Expenses; Net Profit = Operating Profit - Interest - Tax;
 * Margin = Profit / Selling Price; Markup = Profit / Cost; NOWC = Inventory + Receivables - Payables;
 * Contribution Margin = Sales - Variable Cost; Break-even Sales = Fixed Cost / CM Ratio; ROI = Return / Investment.
 */

const {green: G, red: R, gold: GOLD, grey: GREY, ink: NAVY, amber: AMB} = P;
const W = '#FFFFFF';

const Pill: React.FC<{c: string; s?: number; children: React.ReactNode}> = ({c, s = 24, children}) => (
  <div style={{display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', padding: '8px 18px', borderRadius: 999, background: c + '1A', border: `2px solid ${c}55`}}>
    <T en s={s} c={c} w={800}>
      {children}
    </T>
  </div>
);

/** concept header: big title card on its own line (step 1), compact bar afterwards */
const Head: React.FC<{n: number; t: string; sub?: string}> = ({n, t, sub}) => {
  const {st, at} = useStep();
  const num = String(n).padStart(2, '0');
  if (st === 1) {
    const p = useIn(2);
    return (
      <>
        <div style={{position: 'absolute', left: 60, top: 300, width: 890, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 10, height: 120, background: GOLD, borderRadius: 5}} />
            <Num s={150} c={GOLD}>
              {num}
            </Num>
            <T en s={26} c={GREY} w={800} style={{letterSpacing: 3}}>
              / 12
            </T>
          </div>
        </div>
        <In at={at(t.split(' ')[0]) - 4} y={500}>
          <Num s={86} style={{whiteSpace: 'normal', lineHeight: 1.1}}>
            {t}
          </Num>
          {sub && (
            <T en s={30} c={GREY} w={700} style={{marginTop: 14}}>
              {sub}
            </T>
          )}
        </In>
        <div style={{position: 'absolute', left: 60, top: 760, width: 890 * ramp(useStep().f, 10, 40), height: 4, background: GOLD, borderRadius: 2}} />
      </>
    );
  }
  return (
    <div style={{position: 'absolute', left: 60, top: 190, width: 890, display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 14, borderBottom: `3px solid ${GOLD}55`}}>
      <Num s={44} c={GOLD}>
        {num}
      </Num>
      <T en s={32} w={800} style={{whiteSpace: 'normal'}}>
        {t}
      </T>
    </div>
  );
};

const Concl: React.FC<{at: number; c?: string; y?: number; children: React.ReactNode}> = ({at, c = NAVY, y = 1080, children}) => (
  <In at={at} y={y}>
    <div style={{padding: '18px 26px', borderRadius: 18, background: c, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{width: 6, alignSelf: 'stretch', background: '#F2C66D', borderRadius: 3}} />
      <T en s={32} c={W} w={800} style={{whiteSpace: 'normal', lineHeight: 1.25}}>
        {children}
      </T>
    </div>
  </In>
);

const Formula: React.FC<{at: number; l: string; r: React.ReactNode; c?: string; y: number}> = ({at, l, r, c = NAVY, y}) => (
  <In at={at} y={y}>
    <Card pad="16px 24px" style={{display: 'flex', alignItems: 'center', gap: 16, borderLeft: `8px solid ${c}`}}>
      <T en s={32} c={c} w={800}>
        {l}
      </T>
      <T en s={32} c={GREY} w={700}>
        =
      </T>
      <T en s={30} w={800} style={{whiteSpace: 'normal', flex: 1}}>
        {r}
      </T>
    </Card>
  </In>
);

// ================= hook =================
const CONCEPTS = [
  'Revenue & Profitability',
  'Margin & Markup',
  'Cash Flow',
  'Working Capital',
  'Cost Structure',
  'Break-even Point',
  'Debt & Cost of Capital',
  'Return on Investment',
  'Budget & Forecast',
  'Financial Statements',
  'Tax & Compliance',
  'Risk Management',
];
const Hook: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) {
    const tE = on(1, 'Expert');
    const x = ramp(f, on(1, 'छैन'), on(1, 'छैन') + 10);
    return (
      <>
        <In at={on(1, 'Business')} y={240}>
          <Kick>Growth Grantha · Beyond the Numbers</Kick>
          <T s={58} w={800} style={{marginTop: 14, whiteSpace: 'normal', lineHeight: 1.35}}>
            Business मा सफल हुन
          </T>
        </In>
        <In at={tE - 6} y={430}>
          <Card pad="24px 30px" style={{display: 'flex', alignItems: 'center', gap: 22, position: 'relative'}}>
            <Badge n="grad" s={96} />
            <div>
              <T en s={24} c={GREY} w={800}>
                MUST YOU BE A
              </T>
              <Num s={64}>Finance Expert?</Num>
            </div>
            <div style={{position: 'absolute', right: 30, opacity: x, transform: `scale(${0.6 + 0.4 * x})`}}>
              <Ico n="cross" s={90} c={R} sw={7} />
            </div>
          </Card>
        </In>
        <In at={on(1, 'छैन')} y={640}>
          <Pill c={G} s={30}>
            No. But you need financial understanding.
          </Pill>
        </In>
      </>
    );
  }
  const tK = on(2, 'Financial');
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Every business owner must know</Kick>
        <Num s={50} style={{marginTop: 6}}>
          12 ESSENTIAL FINANCIAL CONCEPTS
        </Num>
      </In>
      <div style={{position: 'absolute', left: 60, top: 350, width: 890, display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {CONCEPTS.map((c, i) => {
          const p = ramp(f, tK - 20 + i * 4, tK - 8 + i * 4);
          return (
            <div key={c} style={{width: 287, height: 112, borderRadius: 16, background: W, border: `2px solid ${P.line}`, boxShadow: '0 8px 20px rgba(15,42,74,0.06)', padding: '12px 16px', boxSizing: 'border-box', opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
              <T en s={22} c={GOLD} w={800}>
                {String(i + 1).padStart(2, '0')}
              </T>
              <T en s={24} w={800} style={{whiteSpace: 'normal', lineHeight: 1.15}}>
                {c}
              </T>
            </div>
          );
        })}
      </div>
    </>
  );
};

// ================= 1. revenue & profitability: waterfall =================
const Rev: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={1} t="Revenue and Profitability" sub="बिक्री होइन, नाफा" />;
  const tS = on(2, 'बिक्री');
  const tN = on(2, 'नाफा');
  const tG = on(3, 'Gross');
  const tO = on(3, 'Operating');
  const tNP = on(3, 'Net');
  // shape-only waterfall (relative heights, no figures)
  const bars = [
    {l: 'Revenue', v0: 0, v1: 100, c: NAVY, a: tS},
    {l: 'Cost of Sales', v0: 100, v1: 40, c: R, a: tN - 6, neg: true},
    {l: 'Gross Profit', v0: 0, v1: 40, c: G, a: tG},
    {l: 'Operating Exp.', v0: 40, v1: 22, c: R, a: tO - 6, neg: true},
    {l: 'Operating Profit', v0: 0, v1: 22, c: G, a: tO},
    {l: 'Interest & Tax', v0: 22, v1: 14, c: R, a: tNP - 6, neg: true},
    {l: 'Net Profit', v0: 0, v1: 14, c: GOLD, a: tNP},
  ];
  const Y0 = 960;
  const H = 520;
  const BW = 104;
  return (
    <>
      <Head n={1} t="Revenue and Profitability" />
      <In at={tS} y={300}>
        <T s={36} w={800}>
          कति बिक्री भयो <span style={{color: GREY}}>→</span> <span style={{color: G}}>कति नाफा भयो?</span>
        </T>
      </In>
      <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={60} x2={950} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        {bars.map((b, i) => {
          const p = ramp(f, b.a, b.a + 14);
          const lo = Math.min(b.v0, b.v1);
          const hi = Math.max(b.v0, b.v1);
          const x = 70 + i * 126;
          const h = ((hi - lo) / 100) * H * p;
          const top = Y0 - (lo / 100) * H - h;
          return (
            <g key={b.l} opacity={p > 0 ? 1 : 0}>
              <rect x={x} y={b.neg ? Y0 - (hi / 100) * H : top} width={BW} height={h} rx={8} fill={b.c} opacity={b.neg ? 0.75 : 1} />
              <foreignObject x={x - 12} y={Y0 + 10} width={BW + 24} height={80}>
                <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 19, color: b.c === R ? GREY : b.c, textAlign: 'center', lineHeight: 1.15}}>{b.l}</div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
      {st === 3 && (
        <div style={{position: 'absolute', left: 60, top: 1070, width: 890, display: 'flex', gap: 12}}>
          {[
            {t: 'Gross', a: tG, c: G},
            {t: 'Operating', a: tO, c: G},
            {t: 'Net', a: tNP, c: GOLD},
          ].map((x) => (
            <In key={x.t} at={x.a} x={0} y={0} w={288} style={{position: 'relative'}}>
              <Pill c={x.c}>{x.t} Profit</Pill>
            </In>
          ))}
        </div>
      )}
      <Src y={1150}>Illustrative shape only. Net Profit = Operating Profit − Interest − Tax.</Src>
    </>
  );
};

// ================= 2. margin & markup =================
const Margin: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={2} t="Margin and Markup" sub="Pricing को आधार" />;
  const tMg = on(2, 'Margin');
  return (
    <>
      <Head n={2} t="Margin and Markup" />
      <In at={-60} y={300}>
        <Card pad="20px 26px">
          <div style={{display: 'flex', height: 70, borderRadius: 12, overflow: 'hidden'}}>
            <div style={{flex: 5, background: NAVY, display: 'flex', alignItems: 'center', paddingLeft: 18}}>
              <T en s={28} c={W} w={800}>
                Cost
              </T>
            </div>
            <div style={{flex: 1, background: G, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <T en s={24} c={W} w={800}>
                Profit
              </T>
            </div>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10}}>
            <T en s={24} c={GREY} w={700}>
              ← Selling Price →
            </T>
            <T en s={24} c={GREY} w={700}>
              same profit, two ratios
            </T>
          </div>
        </Card>
      </In>
      <Formula at={st === 2 ? on(2, 'मूल्य') : -60} y={500} l="Markup" r="Profit ÷ Cost" />
      <Formula at={st === 2 ? tMg - 6 : -60} y={620} l="Margin" r="Profit ÷ Selling Price" c={G} />
      {st === 2 && (
        <In at={on(2, 'कति')} y={750}>
          <T en s={26} c={GREY} w={700} style={{whiteSpace: 'normal'}}>
            Margin is always lower than markup on the same sale: price on margin, not on markup.
          </T>
        </In>
      )}
      {st === 3 && (
        <>
          <In at={on(3, 'Pricing')} y={760}>
            <Card accent={R} pad="20px 26px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <Ico n="up" s={56} c={G} sw={5} />
                <T en s={20} c={G} w={800}>
                  Sales
                </T>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ramp(f, on(3, 'घाटामा') - 4, on(3, 'घाटामा') + 8)}}>
                <Ico n="down" s={56} c={R} sw={5} />
                <T en s={20} c={R} w={800}>
                  Loss
                </T>
              </div>
              <T en s={30} w={800} style={{whiteSpace: 'normal', flex: 1}}>
                Wrong pricing: more sales, still a loss
              </T>
            </Card>
          </In>
          <Concl at={on(3, 'सक्छ')} c={R} y={960}>
            WRONG PRICING ERODES PROFITABILITY.
          </Concl>
        </>
      )}
    </>
  );
};

// ================= 3. cash flow =================
const Cash: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={3} t="Cash Flow Management" sub="नाफा र नगद फरक कुरा" />;
  if (st === 2) {
    return (
      <>
        <Head n={3} t="Cash Flow Management" />
        <In at={0} y={330}>
          <Num s={120} style={{lineHeight: 1}}>
            Profit
          </Num>
          <Num s={120} c={R} style={{lineHeight: 1.05}}>
            is not
          </Num>
          <Num s={120} c={G} style={{lineHeight: 1}}>
            Cash.
          </Num>
        </In>
        <Sfx name="impact" at={on(2, 'Cash')} volume={0.12} />
      </>
    );
  }
  const tC = on(3, 'Cash');
  const tB = on(3, 'बन्द');
  const drain = ramp(f, tC, tB + 10);
  return (
    <>
      <Head n={3} t="Cash Flow Management" />
      <div style={{position: 'absolute', left: 60, top: 320, width: 890, display: 'flex', gap: 24}}>
        <In at={-60} x={0} y={0} w={433} style={{position: 'relative'}}>
          <Card accent={G} pad="24px 22px" style={{textAlign: 'center', minHeight: 430}}>
            <T en s={26} c={GREY} w={800}>
              PROFIT &amp; LOSS
            </T>
            <div style={{display: 'flex', justifyContent: 'center', margin: '20px 0'}}>
              <Badge n="growth" c={G} bg={P.greenL} s={120} />
            </div>
            <Num s={52} c={G}>
              In profit
            </Num>
          </Card>
        </In>
        <In at={-60} x={0} y={0} w={433} style={{position: 'relative'}}>
          <Card accent={R} pad="24px 22px" style={{textAlign: 'center', minHeight: 430}}>
            <T en s={26} c={GREY} w={800}>
              CASH IN BANK
            </T>
            <div style={{margin: '20px auto', width: 120, height: 150, border: `5px solid ${NAVY}`, borderRadius: 14, position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${90 - 82 * drain}%`, background: drain > 0.7 ? R : G}} />
            </div>
            <Num s={52} c={drain > 0.7 ? R : NAVY}>
              {drain > 0.7 ? 'Running out' : 'Draining'}
            </Num>
          </Card>
        </In>
      </div>
      <In at={tB - 4} y={800}>
        <Pill c={R} s={30}>
          Profitable business can still shut down
        </Pill>
      </In>
      <Concl at={on(3, 'सक्छ')} y={920}>
        PROFIT IS PERFORMANCE. CASH IS SURVIVAL.
      </Concl>
    </>
  );
};

// ================= 4. working capital =================
const Wc: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={4} t="Working Capital Management" sub="व्यवसायमा अड्किएको पैसा" />;
  const nodes = [
    {t: 'Cash', i: 'wallet' as const, c: G, x: 450, y: 340},
    {t: 'Inventory', i: 'bag' as const, c: NAVY, x: 670, y: 560},
    {t: 'Receivable', i: 'invoice' as const, c: GOLD, x: 450, y: 780},
    {t: 'Payable', i: 'cal' as const, c: R, x: 230, y: 560},
  ];
  const cyc = ramp(f, st === 2 ? on(2, 'सञ्चालन') : -60, (st === 2 ? on(2, 'सञ्चालन') : -60) + 50);
  const show = (i: number) => (i === 0 ? 0 : i === 1 || i === 2 ? on(3, i === 1 ? 'Inventory' : 'Receivable') : on(4, 'Payable'));
  const cx = 450;
  const cy = 560;
  return (
    <>
      <Head n={4} t="Working Capital Management" />
      <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={220} fill="none" stroke={P.line} strokeWidth={10} />
        <circle cx={cx} cy={cy} r={220} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray={`${2 * Math.PI * 220 * cyc} 2000`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: cx - 110, top: cy - 40, width: 220, textAlign: 'center'}}>
        <T en s={24} c={GREY} w={800}>
          OPERATING
        </T>
        <T en s={30} w={800}>
          CYCLE
        </T>
      </div>
      {nodes.map((n, i) => {
        const a = show(i);
        const p = useIn(a);
        const hl = (st === 3 && (i === 1 || i === 2)) || (st === 4 && i === 3);
        return (
          <div key={n.t} style={{position: 'absolute', left: n.x - 75, top: n.y - 55, width: 150, textAlign: 'center', opacity: Math.max(0.15, p), transform: `scale(${hl ? 1.1 : 1})`}}>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <div style={{borderRadius: 60, border: `4px solid ${n.c}`, background: W}}>
                <Badge n={n.i} c={n.c} bg={W} s={102} />
              </div>
            </div>
            <T en s={24} c={n.c} w={800} style={{marginTop: 4, background: W, borderRadius: 8}}>
              {n.t}
            </T>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 760, top: 300, width: 190}}>
        {st >= 3 && (
          <In at={on(3, 'अड्किएको')} x={0} y={0} w={190} style={{position: 'relative'}}>
            <Card accent={AMB} pad="14px 16px">
              <Ico n="clock" s={44} c={AMB} />
              <T en s={22} w={800} style={{whiteSpace: 'normal'}}>
                Cash trapped in stock &amp; dues
              </T>
            </Card>
          </In>
        )}
        {st >= 4 && (
          <In at={on(4, 'कहिले')} x={0} y={0} w={190} style={{position: 'relative', marginTop: 16}}>
            <Card accent={R} pad="14px 16px">
              <Ico n="cal" s={44} c={R} />
              <T en s={22} w={800} style={{whiteSpace: 'normal'}}>
                When are payables due?
              </T>
            </Card>
          </In>
        )}
      </div>
      {st === 5 && (
        <>
          <Formula at={on(5, 'हिसाब') - 6} y={880} l="Net Working Capital" r="Inventory + Receivable − Payable" c={GOLD} />
          <Concl at={on(5, 'हुनुपर्छ')} y={1010}>
            MANAGE THE MONEY TRAPPED IN YOUR BUSINESS.
          </Concl>
        </>
      )}
    </>
  );
};

// ================= 5. cost structure =================
const Cost: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={5} t="Cost Structure" sub="खर्च कहाँ भइरहेको छ?" />;
  const tF = on(2, 'Fixed');
  const tV = on(2, 'Variable');
  const tC = on(2, 'Contribution');
  const X0 = 140;
  const X1 = 900;
  const Y0 = 900;
  const pf = ramp(f, tF, tF + 20);
  const pv = ramp(f, tV, tV + 20);
  return (
    <>
      <Head n={5} t="Cost Structure" />
      <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        <line x1={X0} x2={X0} y1={Y0} y2={420} stroke={P.line} strokeWidth={3} />
        <text x={X1} y={Y0 + 40} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={22} textAnchor="end">
          Volume of sales →
        </text>
        <line x1={X0} x2={X0 + (X1 - X0) * pf} y1={760} y2={760} stroke={NAVY} strokeWidth={8} strokeLinecap="round" />
        <line x1={X0} x2={X0 + (X1 - X0) * pv} y1={Y0} y2={Y0 - 420 * pv} stroke={AMB} strokeWidth={8} strokeLinecap="round" />
        {pf > 0.9 && (
          <text x={X1} y={745} fill={NAVY} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="end">
            Fixed Cost
          </text>
        )}
        {pv > 0.9 && (
          <text x={X1 - 10} y={Y0 - 430} fill={AMB} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="end">
            Variable Cost
          </text>
        )}
      </svg>
      <div style={{position: 'absolute', left: 60, top: 300, width: 890, display: 'flex', gap: 14}}>
        {[
          {t: 'Fixed', d: 'Rent · salaries · insurance', c: NAVY, a: tF},
          {t: 'Variable', d: 'Materials · commission · packing', c: AMB, a: tV},
          {t: 'Contribution', d: 'Sales − Variable Cost', c: G, a: tC},
        ].map((x) => (
          <In key={x.t} at={st === 2 ? x.a : -60} x={0} y={0} w={287} style={{position: 'relative'}}>
            <Card pad="12px 16px" style={{borderTop: `6px solid ${x.c}`}}>
              <T en s={26} c={x.c} w={800}>
                {x.t}
              </T>
              <T en s={18} c={GREY} w={700} style={{whiteSpace: 'normal'}}>
                {x.d}
              </T>
            </Card>
          </In>
        ))}
      </div>
      {st === 3 && (
        <>
          <In at={on(3, 'खर्च')} x={560} y={480} w={390}>
            <Card accent={GOLD} pad="16px 20px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Ico n="eye" s={56} c={GOLD} />
              <T en s={26} w={800} style={{whiteSpace: 'normal'}}>
                Know where money goes first
              </T>
            </Card>
          </In>
          <Concl at={on(3, 'Optimization')} y={1000}>
            UNDERSTAND YOUR COST BEFORE CUTTING YOUR COST.
          </Concl>
        </>
      )}
    </>
  );
};

// ================= 6. break-even =================
const Be: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={6} t="Break-even Point" sub="घाटा नहुने न्यूनतम बिक्री" />;
  const tB = st === 2 ? on(2, 'बिक्री') : -60;
  const p = ramp(f, tB, tB + 36);
  const X0 = 140;
  const X1 = 920;
  const Y0 = 860;
  const bx = X0 + (X1 - X0) * 0.5;
  const by = Y0 - 260;
  const big = st === 2;
  return (
    <>
      <Head n={6} t="Break-even Point" />
      <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: 0, opacity: big ? 1 : 0.9}}>
        <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        <line x1={X0} x2={X0} y1={Y0} y2={340} stroke={P.line} strokeWidth={3} />
        {p > 0.6 && (
          <>
            <path d={`M${X0} ${Y0 - 160} L${bx} ${by} L${X0} ${Y0} Z`} fill={R} opacity={0.12} />
            <path d={`M${bx} ${by} L${X1} ${Y0 - 360} L${X1} ${Y0 - 520 + 0} Z`} fill={G} opacity={0.12} />
            <text x={X0 + 60} y={Y0 - 60} fill={R} fontFamily="Inter" fontWeight={800} fontSize={26}>
              LOSS
            </text>
            <text x={X1 - 120} y={Y0 - 470} fill={G} fontFamily="Inter" fontWeight={800} fontSize={26}>
              PROFIT
            </text>
          </>
        )}
        <line x1={X0} x2={X0 + (X1 - X0) * p} y1={Y0 - 160} y2={Y0 - 160 - 200 * p} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
        <line x1={X0} x2={X0 + (X1 - X0) * p} y1={Y0} y2={Y0 - 520 * p} stroke={G} strokeWidth={7} strokeLinecap="round" />
        {p > 0.98 && (
          <>
            <text x={X1} y={Y0 - 530} fill={G} fontFamily="Inter" fontWeight={800} fontSize={24} textAnchor="end">
              Sales
            </text>
            <text x={X1} y={Y0 - 330} fill={NAVY} fontFamily="Inter" fontWeight={800} fontSize={24} textAnchor="end">
              Total Cost
            </text>
            <circle cx={bx} cy={by} r={16} fill={GOLD} />
            <line x1={bx} x2={bx} y1={by} y2={Y0} stroke={GOLD} strokeWidth={3} strokeDasharray="8 8" />
            <text x={bx} y={Y0 + 40} fill={GOLD} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="middle">
              Break-even sales
            </text>
          </>
        )}
      </svg>
      <Formula at={st === 2 ? on(2, 'थाहा') : -60} y={940} l="Break-even Sales" r="Fixed Cost ÷ Contribution Margin %" c={GOLD} />
      {st === 3 && (
        <In at={on(3, 'Target')} y={300}>
          <Card accent={R} pad="16px 22px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Ico n="alert" s={50} c={R} sw={5} />
            <T en s={28} w={800} style={{whiteSpace: 'normal', flex: 1}}>
              Sales target without break-even = decision without a financial basis
            </T>
          </Card>
        </In>
      )}
      {st === 3 && (
        <Concl at={on(3, 'निर्णय')} y={1070}>
          KNOW YOUR MINIMUM SURVIVAL TARGET.
        </Concl>
      )}
    </>
  );
};

// ================= 7. debt =================
const Debt: React.FC = () => {
  const {on, st} = useStep();
  if (st === 1) return <Head n={7} t="Debt Management and Cost of Capital" sub="ऋणको वास्तविक लागत" />;
  const cards = [
    {t: 'How much debt?', d: 'Loans, overdrafts, supplier credit', i: 'bank' as const, c: NAVY, a: on(2, 'ऋण')},
    {t: 'Real cost of debt', d: 'Interest + fees + charges, not just the headline rate', i: 'percent' as const, c: AMB, a: on(2, 'वास्तविक')},
    {t: 'Repayment capacity', d: 'Cash flow available to pay interest and principal', i: 'shield' as const, c: G, a: on(2, 'क्षमता')},
  ];
  return (
    <>
      <Head n={7} t="Debt Management and Cost of Capital" />
      {cards.map((c, i) => (
        <In key={c.t} at={c.a} y={320 + i * 200}>
          <Card pad="20px 24px" style={{display: 'flex', alignItems: 'center', gap: 20, borderLeft: `10px solid ${c.c}`}}>
            <Badge n={c.i} c={c.c} s={90} />
            <div style={{flex: 1}}>
              <T en s={34} w={800}>
                {c.t}
              </T>
              <T en s={22} c={GREY} w={700} style={{whiteSpace: 'normal'}}>
                {c.d}
              </T>
            </div>
          </Card>
        </In>
      ))}
      <Concl at={on(2, 'बुझ्नुपर्छ')} y={950}>
        DEBT MUST CREATE VALUE, NOT JUST LIABILITIES.
      </Concl>
    </>
  );
};

// ================= 8. ROI =================
const Roi: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={8} t="Return on Investment" sub="हरेक रुपैयाँको प्रतिफल" />;
  const tR = st === 2 ? on(2, 'प्रतिफल') : -60;
  const g = st === 3 ? ramp(f, on(3, 'Efficiency'), on(3, 'Efficiency') + 30) : 0;
  return (
    <>
      <Head n={8} t="Return on Investment" />
      <In at={st === 2 ? on(2, 'लगानी') : -60} y={320}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}>
          <div style={{textAlign: 'center'}}>
            <Badge n="wallet" s={120} />
            <T en s={26} w={800} style={{marginTop: 8}}>
              Every Rs. 1 invested
            </T>
          </div>
          <Ico n="flow" s={80} c={GOLD} />
          <div style={{textAlign: 'center', opacity: ramp(f, tR, tR + 12)}}>
            <Badge n="growth" c={G} bg={P.greenL} s={120} />
            <T en s={26} c={G} w={800} style={{marginTop: 8}}>
              What return?
            </T>
          </div>
        </div>
      </In>
      <Formula at={tR} y={600} l="ROI" r="Return ÷ Investment" c={G} />
      {st === 3 && (
        <>
          <In at={on(3, 'Capital')} y={730}>
            <Card pad="18px 24px">
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <T en s={28} w={800}>
                  Capital Efficiency
                </T>
                <T en s={22} c={GREY} w={700}>
                  profit relative to capital used
                </T>
              </div>
              <div style={{height: 26, borderRadius: 13, background: P.line, marginTop: 14, overflow: 'hidden'}}>
                <div style={{width: `${20 + 70 * g}%`, height: '100%', background: G, borderRadius: 13}} />
              </div>
            </Card>
          </In>
          <Concl at={on(3, 'मापन')} y={930}>
            MAKE EVERY RUPEE OF CAPITAL WORK HARDER.
          </Concl>
        </>
      )}
    </>
  );
};

// ================= 9. budget & forecast =================
const Budget: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={9} t="Budgeting and Financial Forecasting" sub="पछाडि होइन, अगाडि हेर्ने" />;
  const tP = on(2, 'विगतमा');
  const tF = on(2, 'भविष्यमा');
  const series = [
    {t: 'Income', c: G, w: 'आम्दानी', pts: [60, 64, 62, 68, 71, 74, 76, 80, 83, 86]},
    {t: 'Expenses', c: R, w: 'खर्च', pts: [50, 52, 55, 54, 57, 59, 61, 63, 64, 66]},
    {t: 'Cash Flow', c: GOLD, w: 'Cash', pts: [20, 24, 18, 26, 28, 25, 30, 33, 35, 38]},
  ];
  const X0 = 120;
  const X1 = 930;
  const Y0 = 940;
  const x = (i: number) => X0 + ((X1 - X0) * i) / 9;
  const y = (v: number) => Y0 - v * 5.6;
  const pPast = ramp(f, tP, tP + 30);
  return (
    <>
      <Head n={9} t="Budgeting and Financial Forecasting" />
      <svg width={1080} height={1100} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={x(5) - 4} y={360} width={X1 - x(5) + 8} height={Y0 - 360} fill={P.navyL} opacity={ramp(f, tF, tF + 10)} />
        <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        <text x={(X0 + x(5)) / 2} y={Y0 + 40} fill={GREY} fontFamily="Inter" fontWeight={800} fontSize={24} textAnchor="middle">
          PAST (actual)
        </text>
        <text x={(x(5) + X1) / 2} y={Y0 + 40} fill={NAVY} fontFamily="Inter" fontWeight={800} fontSize={24} textAnchor="middle" opacity={ramp(f, tF, tF + 10)}>
          FUTURE (forecast)
        </text>
        {series.map((s) => {
          const a = on(2, s.w);
          const pf = ramp(f, Math.max(tF, a - 6), a + 20);
          const past = s.pts.slice(0, 6).map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');
          const fut = s.pts.slice(5).map((v, i) => `${i ? 'L' : 'M'}${x(i + 5)} ${y(v)}`).join(' ');
          return (
            <g key={s.t}>
              <path d={past} fill="none" stroke={s.c} strokeWidth={6} strokeDasharray={`${2000 * pPast} 2000`} strokeLinecap="round" strokeLinejoin="round" />
              <path d={fut} fill="none" stroke={s.c} strokeWidth={6} strokeDasharray="14 10" opacity={pf} strokeLinecap="round" />
              {pf > 0.8 && (
                <text x={X1 + 4} y={y(s.pts[9]) - 14} fill={s.c} fontFamily="Inter" fontWeight={800} fontSize={22} textAnchor="end">
                  {s.t}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <In at={tF} y={300}>
        <Pill c={NAVY}>Budget sets the target · Forecast updates the outlook</Pill>
      </In>
      <Concl at={on(2, 'सक्नुपर्छ')} y={1050}>
        PLAN AHEAD. MEASURE. ADJUST.
      </Concl>
      <Src y={1170}>Illustrative trend lines, not actual data.</Src>
    </>
  );
};

// ================= 10. financial statements =================
const Fs: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={10} t="Financial Statements" sub="व्यवसायको Financial Health" />;
  const docs = [
    {t: 'Profit & Loss', d: 'Performance', i: 'chart' as const, c: G, a: on(2, 'Profit')},
    {t: 'Balance Sheet', d: 'Assets = Liabilities + Equity', i: 'scale' as const, c: NAVY, a: on(2, 'Balance')},
    {t: 'Cash Flow Statement', d: 'Operating · Investing · Financing', i: 'flow' as const, c: GOLD, a: on(2, 'Cash')},
  ];
  const hp = st === 3 ? ramp(f, on(3, 'Health'), on(3, 'Health') + 30) : 0;
  return (
    <>
      <Head n={10} t="Financial Statements" />
      {docs.map((d, i) => (
        <In key={d.t} at={st === 2 ? d.a : -60} y={310 + i * 170}>
          <Card pad="18px 22px" style={{display: 'flex', alignItems: 'center', gap: 18, borderLeft: `10px solid ${d.c}`, opacity: st === 3 ? 0.9 : 1}}>
            <Badge n={d.i} c={d.c} s={84} />
            <div style={{flex: 1}}>
              <T en s={34} w={800}>
                {d.t}
              </T>
              <T en s={22} c={GREY} w={700}>
                {d.d}
              </T>
            </div>
            <Ico n="doc" s={50} c={P.line} />
          </Card>
        </In>
      ))}
      {st === 3 && (
        <>
          <In at={on(3, 'Financial')} y={840}>
            <Card accent={G} pad="18px 24px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <svg width={160} height={70} viewBox="0 0 160 70">
                <path d="M0 40 H40 L52 12 L66 62 L80 22 L92 40 H160" fill="none" stroke={G} strokeWidth={5} strokeDasharray={`${300 * hp} 300`} strokeLinejoin="round" />
              </svg>
              <div>
                <T en s={22} c={GREY} w={800}>
                  ALL THREE TOGETHER
                </T>
                <T en s={34} c={G} w={800}>
                  Financial Health
                </T>
              </div>
            </Card>
          </In>
          <Concl at={on(3, 'आधार')} y={1010}>
            KNOW YOUR NUMBERS. KNOW YOUR BUSINESS.
          </Concl>
        </>
      )}
    </>
  );
};

// ================= 11. tax & compliance =================
const Tax: React.FC = () => {
  const {on, st} = useStep();
  if (st === 1) return <Head n={11} t="Tax and Regulatory Compliance" sub="कानुनी दायित्व" />;
  const items = [
    {t: 'VAT', w: 'VAT'},
    {t: 'TDS', w: 'TDS'},
    {t: 'Income Tax', w: 'Income'},
    {t: 'Other legal duties', w: 'अन्य'},
  ];
  return (
    <>
      <Head n={11} t="Tax and Regulatory Compliance" />
      <div style={{position: 'absolute', left: 60, top: 310, width: 890, display: 'flex', flexWrap: 'wrap', gap: 16}}>
        {items.map((it) => (
          <In key={it.t} at={st === 2 ? on(2, it.w) : -60} x={0} y={0} w={437} style={{position: 'relative'}}>
            <Card pad="16px 20px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Ico n="check" s={44} c={G} sw={6} />
              <T en s={30} w={800}>
                {it.t}
              </T>
            </Card>
          </In>
        ))}
      </div>
      {st === 2 && (
        <In at={on(2, 'आधारभूत')} y={530}>
          <Pill c={NAVY}>Basic knowledge for every owner</Pill>
        </In>
      )}
      {st === 3 && (
        <>
          <In at={on(3, 'Accountant')} x={60} y={560} w={430}>
            <Card pad="18px 20px" style={{minHeight: 230}}>
              <Badge n="calc" s={70} />
              <T en s={28} w={800} style={{marginTop: 10}}>
                Accountant
              </T>
              <T en s={22} c={GREY} w={700} style={{whiteSpace: 'normal'}}>
                Prepares and files
              </T>
            </Card>
          </In>
          <In at={on(3, 'जिम्मेवारी')} x={520} y={560} w={430}>
            <Card accent={GOLD} pad="18px 20px" style={{minHeight: 230}}>
              <Badge n="shield" c={GOLD} bg={P.goldL} s={70} />
              <T en s={28} w={800} style={{marginTop: 10}}>
                Business Owner
              </T>
              <T en s={22} c={GREY} w={700} style={{whiteSpace: 'normal'}}>
                Final responsibility too
              </T>
            </Card>
          </In>
          <Concl at={on(3, 'हो')} y={830}>
            COMPLIANCE PROTECTS BUSINESS VALUE.
          </Concl>
        </>
      )}
    </>
  );
};

// ================= 12. risk =================
const Risk: React.FC = () => {
  const {on, st, f} = useStep();
  if (st === 1) return <Head n={12} t="Financial Risk Management" sub="समस्या आउनुअघि तयारी" />;
  const shocks = [
    {t: 'Sales fall', i: 'down' as const, w: 'बिक्री'},
    {t: 'Customer does not pay', i: 'invoice' as const, w: 'ग्राहकले'},
    {t: 'Interest rate rises', i: 'percent' as const, w: 'ब्याजदर'},
  ];
  const gauge = (t: string, a: number, v: number, c: string) => {
    const p = ramp(f, a, a + 24);
    return (
      <div style={{marginTop: 16}}>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <T en s={26} w={800}>
            {t}
          </T>
          <T en s={22} c={c} w={800}>
            {p > 0.9 ? 'Enough?' : ''}
          </T>
        </div>
        <div style={{height: 24, borderRadius: 12, background: P.line, marginTop: 8, overflow: 'hidden'}}>
          <div style={{width: `${v * p}%`, height: '100%', background: c, borderRadius: 12}} />
        </div>
      </div>
    );
  };
  return (
    <>
      <Head n={12} t="Financial Risk Management" />
      <In at={-60} y={300}>
        <Kick c={R}>Stress test</Kick>
      </In>
      <div style={{position: 'absolute', left: 60, top: 350, width: 890, display: 'flex', gap: 16}}>
        {shocks.map((s) => (
          <In key={s.t} at={st === 2 ? on(2, s.w) : -60} x={0} y={0} w={286} style={{position: 'relative'}}>
            <Card accent={R} pad="16px 14px" style={{textAlign: 'center', minHeight: 190}}>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <Badge n={s.i} c={R} bg={P.redL} s={74} />
              </div>
              <T en s={24} w={800} style={{marginTop: 10, whiteSpace: 'normal'}}>
                {s.t}
              </T>
            </Card>
          </In>
        ))}
      </div>
      {st === 2 && (
        <In at={on(2, 'सुरक्षित') - 6} y={580}>
          <Pill c={AMB} s={30}>
            How safe is the business?
          </Pill>
        </In>
      )}
      {st >= 3 && (
        <In at={st === 3 ? on(3, 'Cash') - 6 : -60} y={580}>
          <Card pad="18px 24px">
            {gauge('Cash Reserve', st === 3 ? on(3, 'Reserve') : -60, 55, G)}
            {gauge('Financial Buffer', st === 3 ? on(3, 'Buffer') : -60, 40, GOLD)}
          </Card>
        </In>
      )}
      {st === 4 && (
        <Concl at={0} y={880}>
          PREPARE FOR RISK BEFORE RISK ARRIVES.
        </Concl>
      )}
    </>
  );
};

// ================= conclusion =================
const PILLARS = [
  {t: 'Cash Flow', w: 'Cash', c: GOLD},
  {t: 'Profitability', w: 'Profitability', c: G},
  {t: 'Liquidity', w: 'Liquidity', c: NAVY},
  {t: 'Solvency', w: 'Solvency', c: NAVY},
  {t: 'Capital Efficiency', w: 'Capital', c: G},
];
const End: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 1) {
    return (
      <>
        <div style={{position: 'absolute', left: 60, top: 520, width: 890 * ramp(f, 0, 30), height: 4, background: GOLD}} />
        <In at={at('याद') - 4} y={380}>
          <Num s={76}>याद राख्नुहोस्।</Num>
        </In>
      </>
    );
  }
  if (st === 2 || st === 3) {
    return (
      <>
        <In at={st === 2 ? at('Turnover') : -60} y={300}>
          <Card pad="26px 30px" style={{borderLeft: `10px solid ${R}`, opacity: st === 3 ? 0.6 : 1}}>
            <Num s={72}>
              TURNOVER <span style={{color: R}}>≠</span> SUCCESS
            </Num>
          </Card>
        </In>
        {st === 3 && (
          <In at={at('Profit')} y={500}>
            <Card pad="26px 30px" style={{borderLeft: `10px solid ${AMB}`}}>
              <Num s={60}>
                PROFIT <span style={{color: AMB}}>≠</span> ENOUGH
              </Num>
            </Card>
          </In>
        )}
      </>
    );
  }
  if (st === 4) {
    const tH = at('आधार');
    return (
      <>
        <In at={0} y={210}>
          <Kick>The balance of a financially successful business</Kick>
        </In>
        <div style={{position: 'absolute', left: 60, top: 300, width: 890, display: 'flex', gap: 12, alignItems: 'flex-end', height: 520}}>
          {PILLARS.map((p, i) => {
            const a = at(p.w);
            const pr = ramp(f, a, a + 16);
            return (
              <div key={p.t} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%'}}>
                <div style={{width: '100%', height: `${70 * pr}%`, background: p.c, borderRadius: '12px 12px 0 0', opacity: 0.9, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 14}}>
                  <T en s={20} c={W} w={800} style={{whiteSpace: 'normal', textAlign: 'center', opacity: pr, padding: '0 4px'}}>
                    {p.t}
                  </T>
                </div>
                <div style={{width: '100%', height: 10, background: NAVY, opacity: i < 0 ? 0 : 1}} />
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 40, top: 830, width: 930, height: 18, background: NAVY, borderRadius: 9}} />
        <Concl at={tH - 6} y={900}>
          BALANCE IS THE FOUNDATION OF A FINANCIALLY SUCCESSFUL BUSINESS.
        </Concl>
      </>
    );
  }
  if (st === 5 || st === 6) {
    return (
      <div style={{position: 'absolute', left: 520, top: 260, width: 430}}>
        <In at={st === 5 ? at('Accounting') : -60} x={0} y={0} w={430} style={{position: 'relative'}}>
          <Card pad="20px 22px" style={{display: 'flex', alignItems: 'center', gap: 16, opacity: st === 6 ? 0.65 : 1}}>
            <Badge n="calc" s={74} />
            <div>
              <T en s={30} w={800}>
                Accounting
              </T>
              <T en s={22} c={G} w={800}>
                Can be delegated
              </T>
            </div>
          </Card>
        </In>
        {st === 6 && (
          <>
            <In at={at('Understanding')} x={0} y={0} w={430} style={{position: 'relative', marginTop: 20}}>
              <Card accent={GOLD} pad="20px 22px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Badge n="eye" c={GOLD} bg={P.goldL} s={74} />
                <T en s={28} w={800} style={{whiteSpace: 'normal'}}>
                  Financial Understanding
                </T>
              </Card>
            </In>
            <In at={at('Decision')} x={0} y={0} w={430} style={{position: 'relative', marginTop: 20}}>
              <Card accent={GOLD} pad="20px 22px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Badge n="plan" c={GOLD} bg={P.goldL} s={74} />
                <T en s={28} w={800} style={{whiteSpace: 'normal'}}>
                  Decision Making
                </T>
              </Card>
            </In>
            <In at={at('हुँदैन')} x={0} y={0} w={430} style={{position: 'relative', marginTop: 20}}>
              <Pill c={R}>Cannot simply be handed over</Pill>
            </In>
          </>
        )}
      </div>
    );
  }
  if (st === 7) {
    return (
      <In at={at('Business') - 4} y={260}>
        <Card dark pad="40px 40px">
          <T en s={30} c="#F2C66D" w={800}>
            GROWTH GRANTHA
          </T>
          <T en s={70} c={W} w={800} style={{whiteSpace: 'normal', lineHeight: 1.15, marginTop: 10}}>
            Business Ownership demands <span style={{color: '#F2C66D'}}>Financial Intelligence.</span>
          </T>
        </Card>
      </In>
    );
  }
  const last = at('Numbers') + 24;
  const end = ramp(f, last, last + 12);
  return (
    <>
      <In at={0} x={500} y={260} w={450} center>
        <Img src={staticFile('brand/logo.png')} style={{width: 240, height: 240}} />
        <T en s={40} w={800} style={{marginTop: 16}}>
          GROWTH GRANTHA
        </T>
        <T en s={32} c={GOLD} w={800}>
          Beyond the Numbers
        </T>
        <T en s={22} c={GREY} w={700} style={{marginTop: 10}}>
          Financial Knowledge. Better Decisions.
        </T>
      </In>
      <EndCard p={end} />
      <Sfx name="ding" at={last + 12} volume={0.16} />
    </>
  );
};

export const BIZFIN_SCENES: Record<string, React.FC> = {
  'bf-hook': Hook,
  'bf-rev': Rev,
  'bf-margin': Margin,
  'bf-cash': Cash,
  'bf-wc': Wc,
  'bf-cost': Cost,
  'bf-be': Be,
  'bf-debt': Debt,
  'bf-roi': Roi,
  'bf-budget': Budget,
  'bf-fs': Fs,
  'bf-tax': Tax,
  'bf-risk': Risk,
  'bf-end': End,
};
