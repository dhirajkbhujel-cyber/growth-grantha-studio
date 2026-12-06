import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {EndCard} from '../../components/EndCard';
import {At, ramp, useAt} from '../../components/story/kit';
import {Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {LC} from '../../theme';
import {Arrow, Foot, Ico} from '../udharo/kit';
import {Checklist, Icon2} from '../teloffer/Scenes';
import {
  AMBER,
  Banner,
  Big,
  Box,
  CashFlowTimeline,
  ComparisonBar,
  DecisionDiagram,
  FormulaCard,
  GREEN,
  GREEN_D,
  InvoiceCard,
  LoanBalanceChart,
  NAVY,
  NumberReveal,
  Phone,
  RED,
  SLATE,
  StackedBar,
  T,
  useBoard,
  WaterfallChart,
} from './parts';

/**
 * "०% EMI को नाममा १७% लागत?" (em-*). Illustrative numbers, all checked in code:
 * cash 50,000 - 3,000 = 47,000; EMI 50,000 + 2% fee 1,000 = 51,000; extra 4,000 = 8.51% of 47,000;
 * net benefit 46,000 vs 12 x 4,166.67 -> monthly IRR 1.3067%, (1+r)^12 - 1 = 16.86%;
 * 60,000 - 47,000 = 13,000 (21.67%); 60,000 - 1,000 = 59,000.
 */
const Bg: React.FC = () => <LightBackground tint="neutral" />;
const SL = '#94A3B8';

// ============================================================ s01-s02 HOOK
export const EmHook: React.FC = () => {
  const {f, at, st, on} = useBoard(1);
  const tBut = st === 1 ? at('तर') : 0;
  const t17 = st === 1 ? at('१७') : 0;
  const out = st === 2 ? 1 - ramp(f, 0, 8) : 1;
  return (
    <AbsoluteFill>
      <Bg />
      {out > 0 && (
        <AbsoluteFill style={{opacity: out}}>
          <At at={null} x={540} y={250}>
            <T s={70}>
              ब्याज <span style={{color: GREEN}}>शून्य</span>, लागत <span style={{color: RED}}>झन्डै १७%?</span>
            </T>
          </At>
          <At at={null} x={540} y={600}>
            <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
              <Phone s={190} />
              <Big c={GREEN} s={150}>
                0% EMI
              </Big>
            </div>
          </At>
          <Arrow x1={540} y1={730} x2={540} y2={930} p={ramp(f, on(1, 'तर', 1, -4), on(1, 'तर', 1, 12))} c={SLATE} w={9} />
          <At at={on(1, 'थाहै')} x={640} y={830}>
            <Big c={AMBER} s={110}>
              ?
            </Big>
          </At>
          <At at={on(1, '१७', 1, -4)} x={540} y={1070}>
            <div style={{textAlign: 'center'}}>
              <Big c={RED} s={150}>
                16.86%
              </Big>
              <T s={48} c={RED}>
                Effective Annual Cost?
              </T>
            </div>
          </At>
          <Foot y={1260}>Illustrative financing scenario.</Foot>
        </AbsoluteFill>
      )}
      {st === 2 && (
        <>
          <At at={2} x={540} y={760}>
            <div style={{position: 'relative', width: 260, height: 260, borderRadius: 130, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon2 name="calc" s={160} />
              <div style={{position: 'absolute', right: -10, top: -20, opacity: Math.floor(f / 8) % 2 ? 1 : 0.25}}>
                <Big c={AMBER} s={110}>
                  ?
                </Big>
              </div>
            </div>
          </At>
          <At at={6} x={540} y={1060}>
            <Banner bg={NAVY} s={64}>
              Let's Calculate
            </Banner>
          </At>
          <Sfx name="pop" at={4} volume={0.16} />
        </>
      )}
      {st === 1 && <Sfx name="tick" at={tBut} volume={0.14} />}
      {st === 1 && <Sfx name="impact" at={t17 - 4} volume={0.16} />}
    </AbsoluteFill>
  );
};

// ============================================================ s03-s10 INVOICE BOARD
export const EmInvoice: React.FC = () => {
  const {f, at, st, on, off, prog} = useBoard(3);
  const shrink = prog(2, 0, 14);
  const fee = prog(4, st === 4 ? at('एक') : 0, st === 4 ? at('एक') + 12 : 0);
  const hiCash = st === 6 ? ramp(f, 0, 8) : 0;
  const hiEmi = st === 7 ? ramp(f, 0, 8) : 0;
  const bw = 820 / 51000; // px per rupee for bars
  return (
    <AbsoluteFill>
      <Bg />
      {/* product: big at s03, compact header from s04 */}
      <div style={{position: 'absolute', left: 540, top: interpolate(shrink, [0, 1], [600, 250]), transform: `translate(-50%, -50%) scale(${interpolate(shrink, [0, 1], [1, 0.55])})`}}>
        <At at={on(1, undefined, 1, 2)} x={0} y={0}>
          <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
            <Phone s={260} />
            <Box w={480} pad="20px 30px 12px" style={{borderTop: `10px solid ${NAVY}`}}>
              <T s={36} c={SLATE}>
                Listed Price
              </T>
              <T s={76}>Rs. 50,000</T>
            </Box>
          </div>
        </At>
      </div>
      <At at={on(1, 'मोबाइलको', 1, 4)} out={off(2)} x={540} y={1000}>
        <div style={{display: 'flex', gap: 24}}>
          <Banner bg={GREEN} s={50}>
            Cash Purchase
          </Banner>
          <Banner bg={AMBER} s={50}>
            0% EMI
          </Banner>
        </div>
      </At>
      {/* s07 heading */}
      <At at={on(5)} x={540} y={350}>
        <T s={50}>
          <span style={{color: GREEN_D}}>Cash</span> vs. <span style={{color: AMBER}}>0% EMI</span>
        </T>
      </At>
      {/* invoices */}
      <At at={on(2, 'नगदमा', 1, -2)} x={290} y={640}>
        <InvoiceCard
          title="Cash Purchase"
          hi={hiCash}
          rows={[
            {l: 'Listed Price', v: '50,000'},
            {l: 'Cash Discount', v: '− 3,000', c: RED, show: prog(2, at('तीन') - 2, at('तीन') + 8)},
            {l: 'Processing Fee', v: '0', show: fee},
          ]}
          total={{l: 'Cash Price', v: prog(2, at('४७') - 4, at('४७') + 4) > 0 ? 'Rs. 47,000' : '—', c: GREEN_D}}
        />
      </At>
      <At at={on(3, 'किस्तामा', 1, -2)} x={790} y={640}>
        <InvoiceCard
          title="0% EMI"
          hi={hiEmi}
          rows={[
            {l: 'Listed Price', v: '50,000'},
            {l: 'Cash Discount', v: '0'},
            {l: 'Processing Fee', v: '+ 1,000', c: RED, show: fee},
          ]}
          total={{l: 'EMI Price', v: fee > 0.5 ? 'Rs. 51,000' : 'Rs. 50,000', c: AMBER}}
        />
      </At>
      {/* s04 waterfall */}
      {st === 2 && <WaterfallChart x0={190} base={1400} scale={330 / 50000} at={at('अर्थात्') - 6} items={[{l: 'Listed Price', v: 50000, kind: 'start', c: NAVY}, {l: 'Cash Discount', v: -3000, kind: 'delta', c: RED}, {l: 'Cash Price', v: 47000, kind: 'end', c: GREEN}]} />}
      {/* s05 comparison bars */}
      <At at={on(3, 'पूरा', 1, -4)} out={off(4)} x={540} y={1150}>
        <div style={{width: 900, display: 'flex', flexDirection: 'column', gap: 20}}>
          <ComparisonBar label="Cash" v={47000} scale={bw * 0.9} c={GREEN} at={on(3, 'पूरा', 1, -4)} />
          <ComparisonBar label="EMI" v={50000} scale={bw * 0.9} c={AMBER} at={on(3, 'पूरा', 1, 2)} />
          <div style={{alignSelf: 'center', opacity: ramp(f, on(3, 'तिर्नुपर्छ'), on(3, 'तिर्नुपर्छ', 1, 8))}}>
            <Banner bg={RED} s={44}>
              Difference: Rs. 3,000
            </Banner>
          </div>
        </div>
      </At>
      {/* s06 fee formula */}
      <FormulaCard
        y={1080}
        lines={[
          {t: '50,000 × 2% = 1,000', at: on(4, 'दुई', 1, -2), out: off(5)},
          {t: '50,000 + 1,000 = Rs. 51,000', at: on(4, 'थपिन्छ', 1, -4), out: off(5), c: AMBER, s: 58},
        ]}
      />
      <At at={on(4, 'Processing', 1, 4)} out={off(5)} x={540} y={1300}>
        <T s={30} c={SLATE} w={700}>
          Processing Fee (2%, paid upfront)
        </T>
      </At>
      {/* s08 cash cost bar */}
      <At at={on(6)} out={off(8)} x={540} y={1030}>
        <div style={{width: 900}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <T s={36} c={SLATE}>
              Cash
            </T>
            <NumberReveal v={47000} at={on(6)} s={60} c={GREEN_D} />
          </div>
          <StackedBar w={47000 * bw} at={on(6, undefined, 1, 4)} legend={false} segs={[{v: 47000, c: GREEN, l: 'Cash'}]} />
        </div>
      </At>
      {/* s09 EMI stacked bar */}
      <At at={on(7)} out={off(8)} x={540} y={1260}>
        <div style={{width: 900}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <T s={36} c={SLATE}>
              0% EMI
            </T>
            <NumberReveal v={51000} at={on(7, '५१', 1, -4)} s={60} c={AMBER} />
          </div>
          <StackedBar
            w={820}
            at={on(7, 'किस्तामा', 1, -4)}
            segs={[
              {v: 47000, c: '#CBD5E1', l: 'Cash-equivalent price'},
              {v: 3000, c: AMBER, l: 'Lost discount'},
              {v: 1000, c: RED, l: 'Processing fee'},
            ]}
          />
        </div>
      </At>
      {/* s10 hidden cost */}
      <FormulaCard y={1010} lines={[{t: <>51,000 − 47,000 = <span style={{color: RED}}>Rs. 4,000</span></>, at: on(8, 'चार', 1, -6), s: 58}]} />
      <At at={on(8, 'अतिरिक्त', 1, -4)} x={540} y={1160}>
        <Box w={760} pad="16px 30px 8px">
          {[
            ['Lost Cash Discount', 'Rs. 3,000'],
            ['Processing Fee', 'Rs. 1,000'],
          ].map(([a, b]) => (
            <div key={a} style={{display: 'flex', justifyContent: 'space-between'}}>
              <T s={34} c={SLATE} w={700}>
                {a}
              </T>
              <T s={36}>{b}</T>
            </div>
          ))}
          <div style={{display: 'flex', justifyContent: 'space-between', borderTop: `2px solid ${NAVY}22`, paddingTop: 6, marginTop: 4}}>
            <T s={36} c={RED}>
              Total Additional Cost
            </T>
            <T s={40} c={RED}>
              Rs. 4,000
            </T>
          </div>
        </Box>
      </At>
      <At at={on(8, 'तिरिरहनुभएको', 1, -2)} x={540} y={1360}>
        <Banner bg={NAVY} s={52}>
          0% Interest <span style={{color: '#FCA5A5'}}>≠</span> Zero Cost
        </Banner>
      </At>
      {st === 2 && <Sfx name="tick" at={at('तीन')} volume={0.18} />}
      {st === 2 && <Sfx name="ding" at={at('४७')} volume={0.18} />}
      {st === 3 && <Sfx name="pop" at={at('किस्तामा') - 2} volume={0.16} />}
      {st === 4 && <Sfx name="tick" at={at('एक')} volume={0.2} />}
      {st === 6 && <Sfx name="tick" at={0} volume={0.16} />}
      {st === 7 && <Sfx name="tick" at={at('५१') - 4} volume={0.18} />}
      {st === 8 && <Sfx name="impact" at={at('चार') - 6} volume={0.14} />}
      {st === 8 && <Sfx name="ding" at={at('तिरिरहनुभएको') - 2} volume={0.18} />}
    </AbsoluteFill>
  );
};

// ============================================================ s11-s15 COST %, LOAN BALANCE, IRR
export const EmCost: React.FC = () => {
  const {f, at, st, on, off, prog} = useBoard(11);
  const up = prog(2, 0, 14);
  const t17 = st === 4 ? at('१७') : 0;
  const tEff = st === 4 ? at('प्रभावकारी') : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {/* s11 formula, s12 moves up as a pill */}
      <FormulaCard
        y={460}
        gap={110}
        lines={[
          {t: 'Additional Cost ÷ Cash Price × 100', at: on(1), out: off(2), s: 44, c: SLATE},
          {t: '4,000 ÷ 47,000 × 100', at: on(1, 'लागत', 1, -4), out: off(2), s: 56},
        ]}
      />
      <div style={{position: 'absolute', left: 540, top: interpolate(up, [0, 1], [820, 250]), transform: `translate(-50%, -50%) scale(${interpolate(up, [0, 1], [1, 0.6])})`, opacity: st === 5 ? 1 - ramp(f, 0, 8) : 1}}>
        <At at={on(1, 'साढे', 1, -4)} x={0} y={0}>
          <div style={{textAlign: 'center'}}>
            <Big c={AMBER} s={150}>
              8.51%
            </Big>
            <T s={40} c={SLATE}>
              Total Additional Cost
            </T>
          </div>
        </At>
      </div>
      <At at={on(2, 'वित्तीय', 1, -4)} out={off(3)} x={540} y={800}>
        <Box w={860} pad="30px 34px 22px" style={{textAlign: 'center', borderTop: `10px solid ${RED}`}}>
          <T s={50} style={{whiteSpace: 'normal'}}>
            Is 8.51% the actual annual financing cost?
          </T>
        </Box>
      </At>
      {/* s13 loan balance */}
      {st === 3 && (
        <>
          <LoanBalanceChart at={at('किस्ता') - 6} top={420} h={600} step={Math.max(3, Math.floor((at('घटिरहेको') - at('किस्ता')) / 13))} />
          <At at={at('किस्ता')} x={540} y={1190}>
            <T s={48}>
              Monthly Installment: 50,000 ÷ 12 = <span style={{color: AMBER}}>Rs. 4,166.67</span>
            </T>
          </At>
          <At at={at('घटिरहेको') - 6} x={540} y={1320}>
            <Banner bg={AMBER} s={44}>
              Outstanding Loan Balance Decreases Every Month
            </Banner>
          </At>
          <Foot y={1410}>Contractual installment balance (not the net financing benefit used in the IRR).</Foot>
          <Sfx name="tick" at={at('किस्ता')} volume={0.16} />
          <Sfx name="ding" at={at('घटिरहेको') - 6} volume={0.16} />
        </>
      )}
      {/* s14 cash flows + IRR */}
      {st === 4 && (
        <>
          <CashFlowTimeline at={2} y={720} />
          <FormulaCard
            y={1010}
            gap={95}
            lines={[
              {t: 'Monthly IRR ≈ 1.3067%', at: at('महिनामा') - 4, s: 50},
              {t: <>Effective Annual Cost = (1 + Monthly IRR)<sup style={{fontSize: 28}}>12</sup> − 1</>, at: tEff - 4, s: 40, c: SLATE},
            ]}
          />
          <At at={t17 - 6} x={540} y={1300}>
            <Big c={RED} s={130}>
              16.86% ≈ 17%
            </Big>
          </At>
          <Ring x={540} y={1300} at={t17 - 4} c={RED} size={800} />
          <Sfx name="tick" at={at('महिनामा') - 4} volume={0.16} />
          <Sfx name="impact" at={t17 - 6} volume={0.18} />
        </>
      )}
      {/* s15 three measures */}
      {st === 5 && <Measures />}
      {st === 1 && <Sfx name="ding" at={at('साढे') - 4} volume={0.18} />}
      {st === 2 && <Sfx name="notify" at={at('वित्तीय') - 4} volume={0.16} />}
    </AbsoluteFill>
  );
};

const Measures: React.FC = () => {
  const at = useAt();
  const tE = at('Effective');
  const bars = [
    {v: 0, l: 'Advertised Interest Rate', sub: 'shop ले भनेको दर', c: GREEN, t: 0},
    {v: 8.51, l: 'Additional Cost vs Cash Price', sub: 'कुल थप लागत', c: AMBER, t: 8},
    {v: 16.86, l: 'Effective Annual Financing Cost', sub: 'वार्षिक वास्तविक लागत', c: RED, t: tE - 4},
  ];
  const base = 1150;
  const k = 560 / 16.86;
  return (
    <>
      <At at={0} x={540} y={300}>
        <T s={52}>३ फरक मापन</T>
      </At>
      {bars.map((b, i) => (
        <React.Fragment key={b.l}>
          <At at={b.t} x={230 + i * 310} y={base - (b.v * k) / 2} from="up">
            <div style={{width: 190, height: Math.max(8, b.v * k), background: b.c, borderRadius: 12, boxShadow: i === 2 ? `0 0 0 8px ${RED}33` : undefined}} />
          </At>
          <At at={b.t} x={230 + i * 310} y={base - b.v * k - 50}>
            <T s={i === 2 ? 64 : 52} c={b.c}>
              {b.v.toFixed(b.v ? 2 : 0)}%
            </T>
          </At>
          <At at={b.t + 4} x={230 + i * 310} y={base + 80}>
            <div style={{width: 290, textAlign: 'center'}}>
              <T s={28} style={{whiteSpace: 'normal'}}>
                {b.l}
              </T>
              <T s={24} c={SLATE} w={700}>
                {b.sub}
              </T>
            </div>
          </At>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 90, top: base, width: 900, height: 4, background: '#CBD5E1'}} />
      <Sfx name="ding" at={tE - 4} volume={0.18} />
    </>
  );
};

// ============================================================ s16-s20 LIQUIDITY
export const EmLiq: React.FC = () => {
  const {f, at, st, on, off, prog} = useBoard(16);
  const up = prog(2, 0, 14);
  const card = (t: string, c: string) => (
    <Box w={400} pad="26px 20px 18px" style={{textAlign: 'center', borderTop: `10px solid ${c}`}}>
      <T s={46}>{t}</T>
    </Box>
  );
  return (
    <AbsoluteFill>
      <Bg />
      {/* s16 cards */}
      <div style={{position: 'absolute', left: 540, top: interpolate(up, [0, 1], [750, 300]), transform: `translate(-50%, -50%) scale(${interpolate(up, [0, 1], [1, 0.7])})`, opacity: st >= 3 ? 1 - prog(3, 0, 10) : 1}}>
        <At at={on(1, undefined, 1, 2)} x={0} y={0}>
          <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
            {card('Cash Purchase', GREEN)}
            <Big c={AMBER} s={110}>
              ?
            </Big>
            {card('EMI Purchase', AMBER)}
          </div>
        </At>
      </div>
      {/* s17 */}
      <At at={on(2)} out={off(3)} x={540} y={700}>
        <T s={60}>Cost is not the only factor.</T>
      </At>
      <At at={on(2, undefined, 1, 6)} out={off(3)} x={540} y={960}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, background: '#FFF', borderRadius: 40, padding: '20px 44px', boxShadow: LC.shadow, border: `4px solid ${GREEN}`}}>
          <Icon2 name="wallet" s={100} c={GREEN_D} />
          <T s={60} c={GREEN_D}>
            Liquidity
          </T>
        </div>
      </At>
      {/* s18-s19 bank balance */}
      <At at={on(3, 'बैंक', 1, -4)} out={off(5)} x={540} y={450}>
        <Box w={900} pad="20px 32px 14px" style={{borderTop: `10px solid ${NAVY}`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Icon2 name="wallet" s={56} />
              <T s={36} c={SLATE}>
                Available Bank Balance
              </T>
            </div>
            <NumberReveal v={60000} at={on(3, '६०', 1, -6)} s={56} />
          </div>
          <div style={{marginTop: 16}}>
            <StackedBar
              w={836}
              at={st === 3 ? at('६०') - 2 : -60}
              legend={false}
              segs={[{v: 60000, c: GREEN, l: 'Balance'}]}
            />
          </div>
        </Box>
      </At>
      <At at={on(4)} out={off(5)} x={540} y={760}>
        <StackedBar w={900} at={on(4, 'मोबाइल', 1, -2)} segs={[{v: 47000, c: AMBER, l: 'Mobile Purchase'}, {v: 13000, c: GREEN, l: 'Remaining Cash'}]} />
      </At>
      <FormulaCard y={980} lines={[{t: '60,000 − 47,000 = 13,000', at: on(4, '१३', 1, -6), out: off(5), s: 58}]} />
      <At at={on(4, 'मात्रै', 1, -2)} out={off(5)} x={540} y={1130}>
        <Banner bg={RED} s={46}>
          Only 21.67% of cash remains
        </Banner>
      </At>
      {/* s20 EMI liquidity */}
      {st === 5 && <EmiLiquidity />}
      {st === 4 && <Sfx name="tick" at={at('१३') - 6} volume={0.18} />}
      {st === 3 && <Sfx name="pop" at={at('बैंक') - 4} volume={0.16} />}
      {st === 2 && <Sfx name="pop" at={6} volume={0.16} />}
    </AbsoluteFill>
  );
};

const EmiLiquidity: React.FC = () => {
  const at = useAt();
  const tSafe = at('सुरक्षित');
  const tYet = at('यद्यपि');
  const tDuty = at('दायित्व');
  const sc = 760 / 60000;
  return (
    <>
      <FormulaCard y={420} lines={[{t: <>60,000 − 1,000 Processing Fee = <span style={{color: GREEN_D}}>Rs. 59,000</span></>, at: 0, s: 44}]} />
      <At at={tSafe - 10} x={540} y={640}>
        <div style={{width: 900, display: 'flex', flexDirection: 'column', gap: 14}}>
          <ComparisonBar label="Cash Purchase: remaining" v={13000} scale={sc} c={AMBER} at={tSafe - 10} />
          <ComparisonBar label="EMI Purchase: remaining initially" v={59000} scale={sc} c={GREEN} at={tSafe - 2} />
        </div>
      </At>
      {new Array(12).fill(0).map((_, i) => (
        <At key={i} at={tYet + i * 2} x={128 + (i % 6) * 165} y={930 + Math.floor(i / 6) * 110}>
          <div style={{width: 150, height: 92, borderRadius: 16, background: '#FFF7E6', border: `3px solid ${AMBER}`, textAlign: 'center', boxShadow: LC.shadow}}>
            <T s={22} c={SLATE} w={700} style={{marginTop: 8}}>
              Month {i + 1}
            </T>
            <T s={30} c={AMBER}>
              ≈ 4,167
            </T>
          </div>
        </At>
      ))}
      <At at={tYet + 26} x={540} y={1170}>
        <T s={40}>
          Total installment obligation: <span style={{color: AMBER}}>Rs. 50,000</span>
        </T>
      </At>
      <At at={tDuty - 4} x={540} y={1310}>
        <Banner bg={NAVY} s={40}>
          <span style={{color: '#7CE0B4'}}>Higher Liquidity Today</span>, <span style={{color: '#FCD34D'}}>Future Payment Obligations</span>
        </Banner>
      </At>
      <Foot y={1400}>Retained cash is not profit or savings: it is matched by future installments.</Foot>
      <Sfx name="tick" at={tSafe - 2} volume={0.16} />
      <Sfx name="pop" at={tYet} volume={0.14} />
      <Sfx name="ding" at={tDuty - 4} volume={0.16} />
    </>
  );
};

// ============================================================ s21-s24 3-STEP TEST
const STEPS = ['Cash Price', 'Total EMI Cost', 'Liquidity & Affordability'];
export const EmTest: React.FC = () => {
  const {f, at, st} = useBoard(21);
  const q = st - 1; // 0 intro, 1..3
  const shown = STEPS.map((_, i) => (q > i + 1 ? 1 : q === i + 1 ? ramp(f, 0, 10) : q === 0 ? 0.35 * ramp(f, 8 + i * 6, 18 + i * 6) : 0.35));
  const done = [0, 1, 2].filter((i) => q > i + 1);
  const sc = q === 3 ? 0.72 : 0.9;
  const calc = (a: string, b: string, v: number, c: string, label: string, extra?: React.ReactNode) => {
    const t2 = Math.min(at(q === 1 ? 'मूल्य' : 'कुल'), 40);
    return (
      <>
        <At at={4} x={540} y={830}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <Icon2 name="calc" s={90} />
            <T s={42} c={SLATE}>
              {a}
            </T>
          </div>
        </At>
        <At at={10} x={540} y={960}>
          <T s={66}>{b}</T>
        </At>
        <At at={t2} x={540} y={1080}>
          <div style={{display: 'flex', gap: 14}}>
            <T s={80} c={c}>
              =
            </T>
            <NumberReveal v={v} at={t2} s={80} c={c} />
          </div>
        </At>
        <At at={t2 + 12} x={540} y={1230}>
          <Banner bg={c} s={50}>
            {label}
          </Banner>
        </At>
        {extra}
        <Sfx name="tick" at={t2} volume={0.18} />
      </>
    );
  };
  return (
    <AbsoluteFill>
      <Bg />
      <At at={q === 0 ? 0 : -60} out={q === 0 ? undefined : -60} x={540} y={250}>
        <T s={60}>३ वित्तीय हिसाब</T>
      </At>
      <div style={{position: 'absolute', left: 540 - (880 * sc) / 2, top: q === 0 ? 340 : 230, transform: `scale(${sc})`, transformOrigin: 'top left'}}>
        <Checklist items={STEPS.map((s, i) => `0${i + 1}  ${s}`)} shown={shown} active={q - 1} done={done} />
      </div>
      {q === 1 && calc('Listed Price − Cash Discount', '50,000 − 3,000', 47000, GREEN_D, 'Actual Cash Price')}
      {q === 2 &&
        calc(
          'Total Installments + All Fees',
          '50,000 + 1,000',
          51000,
          AMBER,
          'Total EMI Cost',
          <At at={Math.min(at('तिर्नुपर्छ'), 60)} x={540} y={1360}>
            <T s={44} c={RED}>
              Additional Financing Cost = Rs. 4,000
            </T>
          </At>,
        )}
      {q === 3 && <Afford />}
      {q > 0 && <Sfx name="pop" at={0} volume={0.14} />}
    </AbsoluteFill>
  );
};

const Afford: React.FC = () => {
  const at = useAt();
  const tFee = at('लागतभन्दा');
  const tMonthly = at('मासिक');
  const tCap = at('क्षमता');
  const rows = ['Monthly Income', '− Essential Expenses', '− Existing EMI'];
  return (
    <>
      <DecisionDiagram
        y={640}
        at={2}
        at2={tFee - 6}
        left={{t: 'Liquidity Benefit', pts: ['Emergency cash available', 'Financial flexibility'], c: GREEN_D}}
        right={{t: 'Financing Cost', pts: ['Rs. 4,000 additional cost', 'Rs. 4,167 monthly obligation'], c: RED}}
      />
      <At at={tMonthly - 4} x={330} y={1010}>
        <Box w={520} pad="16px 26px 10px">
          {rows.map((r) => (
            <T key={r} s={32} c={SLATE} w={700}>
              {r}
            </T>
          ))}
          <T s={34} c={GREEN_D} style={{borderTop: `2px solid ${NAVY}22`, marginTop: 4, paddingTop: 4}}>
            = Available Monthly Cash Flow
          </T>
        </Box>
      </At>
      <At at={tMonthly + 6} x={630} y={1010}>
        <T s={60} c={AMBER}>
          vs
        </T>
      </At>
      <At at={tMonthly + 8} x={815} y={1010}>
        <Box w={250} pad="16px 18px 10px" style={{textAlign: 'center', borderTop: `8px solid ${AMBER}`}}>
          <T s={28} c={SLATE} w={700}>
            Proposed EMI
          </T>
          <T s={40} c={AMBER}>
            Rs. 4,167
          </T>
        </Box>
      </At>
      <At at={tCap - 4} x={540} y={1260}>
        <Banner bg={NAVY} s={48}>
          Can You Afford the Monthly Obligation?
        </Banner>
      </At>
      <Sfx name="pop" at={tFee - 6} volume={0.14} />
      <Sfx name="pop" at={tMonthly - 4} volume={0.14} />
      <Sfx name="ding" at={tCap - 4} volume={0.16} />
    </>
  );
};

// ============================================================ s25 GENUINE ZERO-COST
export const EmGenuine: React.FC = () => {
  const at = useAt();
  const tNo = at('लागत');
  const tGood = at('साँच्चिकै');
  const rows: [string, string][] = [
    ['Cash Price', 'Rs. 50,000'],
    ['Total EMI Payments', 'Rs. 50,000'],
    ['Additional Fees', 'Rs. 0'],
    ['Lost Cash Discount', 'Rs. 0'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <At at={0} x={540} y={260}>
        <T s={44} c={SLATE}>
          Alternative scenario (illustrative)
        </T>
      </At>
      {rows.map(([a, b], i) => (
        <At key={a} at={tNo - 8 + i * 5} x={540} y={420 + i * 110} from="left">
          <Box w={860} pad="18px 30px 10px" style={{display: 'flex', justifyContent: 'space-between'}}>
            <T s={38} c={SLATE} w={700}>
              {a}
            </T>
            <T s={42}>{b}</T>
          </Box>
        </At>
      ))}
      <At at={tGood - 10} x={540} y={880}>
        <Box w={860} bg={LC.emeraldSoft} pad="20px 30px 12px" style={{display: 'flex', justifyContent: 'space-between', border: `3px solid ${GREEN}`}}>
          <T s={40} c={GREEN_D}>
            Additional Financing Cost
          </T>
          <T s={46} c={GREEN_D}>
            Rs. 0
          </T>
        </Box>
      </At>
      <At at={tGood - 2} x={540} y={1070}>
        <div style={{width: 140, height: 140, borderRadius: 70, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: LC.shadow}}>
          <Ico name="check" s={96} c="#FFF" />
        </div>
      </At>
      <Ring x={540} y={1070} at={tGood} c={GREEN} size={500} />
      <At at={tGood + 6} x={540} y={1260}>
        <Banner bg={GREEN} s={58}>
          Genuine Zero-Cost EMI
        </Banner>
      </At>
      <Foot y={1360}>Assuming timely payments and no other charges.</Foot>
      <Sfx name="tick" at={tNo - 8} volume={0.14} />
      <Sfx name="ding" at={tGood} volume={0.2} />
    </AbsoluteFill>
  );
};

// ============================================================ s26 AFFORDABILITY TRAP
export const EmTrap: React.FC = () => {
  const at = useAt();
  const tSmall = at('सानो');
  const tCostly = at('महँगो');
  const tNo = at('होइन');
  const card = (t: string, price: string, emi: string, c: string, x: number, at0: number) => (
    <At at={at0} x={x} y={560}>
      <Box w={430} pad="22px 26px 16px" style={{borderTop: `10px solid ${c}`}}>
        <T s={42}>{t}</T>
        <T s={30} c={SLATE} w={700} style={{marginTop: 8}}>
          Monthly EMI
        </T>
        <T s={44} c={SLATE}>
          {emi}
        </T>
        <T s={30} c={SLATE} w={700} style={{marginTop: 8}}>
          Total Price
        </T>
        <T s={56} c={c}>
          {price}
        </T>
      </Box>
    </At>
  );
  const sc = 820 / 60000;
  return (
    <AbsoluteFill>
      <Bg />
      {card('Product A', 'Rs. 30,000', 'Rs. 2,500', GREEN_D, 290, tSmall - 6)}
      {card('Product B', 'Rs. 60,000', 'Rs. 5,000', RED, 790, tCostly - 6)}
      <At at={tCostly + 4} x={540} y={980}>
        <div style={{width: 900, display: 'flex', flexDirection: 'column', gap: 12}}>
          <ComparisonBar label="Product A: total" v={30000} scale={sc * 0.85} c={GREEN} at={tCostly + 4} />
          <ComparisonBar label="Product B: total" v={60000} scale={sc * 0.85} c={RED} at={tCostly + 10} />
        </div>
      </At>
      <At at={tNo - 6} x={540} y={1290}>
        <Banner bg={NAVY} s={34}>
          Small Monthly EMI Does Not Mean Low Total Cost
        </Banner>
      </At>
      <Foot y={1380}>12 equal installments, no additional charges assumed.</Foot>
      <Sfx name="pop" at={tSmall - 6} volume={0.14} />
      <Sfx name="pop" at={tCostly - 6} volume={0.14} />
      <Sfx name="ding" at={tNo - 6} volume={0.18} />
    </AbsoluteFill>
  );
};

// ============================================================ s27 LESSON
export const EmLesson: React.FC = () => {
  const at = useAt();
  const tZero = at('शून्य', 2);
  const tSame = at('एउटै');
  return (
    <AbsoluteFill>
      <Bg />
      <At at={0} x={540} y={300}>
        <T s={56}>याद राख्नुहोस्</T>
      </At>
      <At at={tZero - 6} x={540} y={600}>
        <Box w={920} pad="40px 30px 30px" style={{textAlign: 'center'}}>
          <Big c={GREEN} s={84}>
            0% Interest
          </Big>
          <Big c={AMBER} s={90}>
            ≠
          </Big>
          <Big c={RED} s={84}>
            0% Financing Cost
          </Big>
        </Box>
      </At>
      <FormulaCard
        y={1000}
        gap={110}
        lines={[
          {t: 'Lost Discount + Fees + Other Charges', at: tSame - 4, s: 46},
          {t: '= Potential Additional Financing Cost', at: tSame + 8, s: 46, c: RED},
        ]}
      />
      <Sfx name="ding" at={tZero - 6} volume={0.18} />
      <Sfx name="tick" at={tSame + 8} volume={0.16} />
    </AbsoluteFill>
  );
};

// ============================================================ s28 CLOSE + BRAND
export const EmClose: React.FC = () => {
  const {f, at} = useBoard(28);
  const tMonthly = at('मासिक');
  const tReal = at('वास्तविक');
  const tCalc = at('हिसाब');
  const tEnd = at('गर्छ', 1, {end: true});
  const brand = ramp(f, tEnd + 18, tEnd + 34);
  const inds = [
    {l: 'Total Payable', t: tMonthly, c: NAVY},
    {l: 'Effective Financing Cost', t: tReal - 4, c: RED},
    {l: 'Monthly Affordability', t: tReal + 6, c: AMBER},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {inds.map((d, i) => (
        <React.Fragment key={d.l}>
          <At at={d.t} x={540} y={420 + i * 160} from="left">
            <Box w={760} pad="20px 30px 12px" style={{textAlign: 'center', borderTop: `8px solid ${d.c}`}}>
              <T s={46}>{d.l}</T>
            </Box>
          </At>
        </React.Fragment>
      ))}
      <Arrow x1={540} y1={830} x2={540} y2={960} p={ramp(f, tCalc - 10, tCalc)} c={SLATE} w={8} />
      <At at={tCalc - 2} x={540} y={1060}>
        <Banner bg={GREEN} s={62}>
          Smart Financial Decision
        </Banner>
      </At>
      <Ring x={540} y={1060} at={tCalc} c={GREEN} size={700} />
      <At at={tCalc + 10} x={540} y={1220}>
        <T s={34} c={SLATE} w={700}>
          GROWTH GRANTHA · Business Finance | Personal Finance
        </T>
      </At>
      <EndCard p={brand} />
      {inds.map((d) => (
        <Sfx key={d.l} name="pop" at={d.t} volume={0.14} />
      ))}
      <Sfx name="ding" at={tCalc - 2} volume={0.2} />
      <Sfx name="ding" at={tEnd + 20} volume={0.22} />
    </AbsoluteFill>
  );
};

export const EMI_SCENES: Record<string, React.FC> = {
  'em-hook': EmHook,
  'em-invoice': EmInvoice,
  'em-cost': EmCost,
  'em-liq': EmLiq,
  'em-test': EmTest,
  'em-genuine': EmGenuine,
  'em-trap': EmTrap,
  'em-lesson': EmLesson,
  'em-close': EmClose,
};
