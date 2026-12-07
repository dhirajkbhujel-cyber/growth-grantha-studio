import React from 'react';
import {AbsoluteFill, interpolateColors, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {EndCard} from '../../components/EndCard';
import {At, ramp, useAt} from '../../components/story/kit';
import {Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {FONT, LC} from '../../theme';
import {AMBER, Arrow, Banner, Box, Foot, GREEN, GREEN_D, inr, NAVY, RED, SLATE, T, useCount} from '../udharo/kit';
import {Icon2} from '../teloffer/Scenes';
import {FormulaCard, Phone, StackedBar, useBoard} from '../emi/parts';

/**
 * "5 Habits That Keep You Poor" (bw-*). Illustrative, non-overlapping amounts:
 * 2,000 + 3,000 + 2,000 + 2,000 + 1,000 = 10,000/month; x12 = 1,20,000; x12x20 = 24,00,000.
 * r = 1.1^(1/12) - 1, FV = 10,000 x ((1+r)^240 - 1)/r = 71,82,592 (~72 lakh), growth ~47.8 lakh.
 * Boards: intro s01-03, habits s04-21 (persistent tracker), calc s22-28.
 */
const Bg: React.FC = () => <LightBackground tint="neutral" />;
const R_M = Math.pow(1.1, 1 / 12) - 1;
const fv = (months: number) => (10000 * (Math.pow(1 + R_M, months) - 1)) / R_M;
const lakh = (v: number) => (v / 100000).toFixed(2);

// ------------------------------------------------------------ small icons
const Sym: React.FC<{name: 'bag' | 'shirt' | 'watch' | 'qr' | 'card'; s?: number; c?: string}> = ({name, s = 90, c = NAVY}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={s} height={s} viewBox="0 0 64 64">
      {name === 'bag' && <path d="M12 20 L52 20 L56 58 L8 58 Z M22 26 L22 16 C22 6 42 6 42 16 L42 26" {...st} />}
      {name === 'shirt' && <path d="M22 8 L10 16 L4 28 L14 32 L16 26 L16 58 L48 58 L48 26 L50 32 L60 28 L54 16 L42 8 C40 14 24 14 22 8 Z" {...st} />}
      {name === 'watch' && <path d="M24 4 L40 4 L42 16 M24 4 L22 16 M22 48 L24 60 L40 60 L42 48 M32 22 L32 32 L38 36 M32 16 A16 16 0 1 0 32.1 16" {...st} />}
      {name === 'qr' && <path d="M8 8 L26 8 L26 26 L8 26 Z M38 8 L56 8 L56 26 L38 26 Z M8 38 L26 38 L26 56 L8 56 Z M14 14 L20 14 L20 20 L14 20 Z M44 14 L50 14 L50 20 L44 20 Z M14 44 L20 44 L20 50 L14 50 Z M38 38 L44 38 M50 38 L56 38 L56 44 M38 46 L38 56 L46 56 M50 50 L56 56" {...st} />}
      {name === 'card' && <path d="M6 14 L58 14 L58 50 L6 50 Z M6 24 L58 24 M14 40 L28 40" {...st} />}
    </svg>
  );
};
const Circle: React.FC<{c?: string; s?: number; children: React.ReactNode}> = ({c = NAVY, s = 150, children}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: '#FFF', border: `4px solid ${c}`, boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
);

// ------------------------------------------------------------ reusable components
export const NumberCounter: React.FC<{v: number; at: number; from?: number; s?: number; c?: string; pre?: string; post?: string; dur?: number}> = ({v, at, from = 0, s = 64, c = NAVY, pre = 'Rs. ', post = '', dur = 22}) => {
  const n = useCount(v, at, dur, from);
  return (
    <T s={s} c={c}>
      {pre}
      {inr(n)}
      {post}
    </T>
  );
};

const HABITS = ['Discount Trap', 'Status Spending', 'EMI Trap', 'Lifestyle Inflation', 'Untracked Spending'];
const LEAK = [2000, 3000, 2000, 2000, 1000];

export const HabitCard: React.FC<{n: number}> = ({n}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
    <div style={{width: 96, height: 96, borderRadius: 26, background: RED, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 6, boxSizing: 'border-box'}}>
      0{n}
    </div>
    <T s={66}>{HABITS[n - 1]}</T>
  </div>
);

/** persistent tracker: rows[i] = 0..1 reveal progress, totalAt = frame the latest total counts from */
export const ExpenseTracker: React.FC<{rows: number[]; total: number; prevTotal: number; totalAt: number; glow?: number}> = ({rows, total, prevTotal, totalAt, glow = 0}) => (
  <Box w={900} pad="16px 30px 10px" glow={glow} accent={glow > 0 ? RED : undefined} style={{borderLeft: `2px solid ${RED}22`, borderTop: `8px solid ${RED}`}}>
    <T s={28} c={SLATE} w={700}>
      Monthly Leakage Tracker (illustrative)
    </T>
    {HABITS.map((h, i) => (
      <div key={h} style={{display: 'flex', justifyContent: 'space-between', height: 44, alignItems: 'center', borderBottom: `2px dashed ${NAVY}12`, opacity: 0.25 + 0.75 * rows[i]}}>
        <T s={30} c={rows[i] > 0 ? NAVY : SLATE} w={700}>
          0{i + 1} {h}
        </T>
        <T s={32} c={rows[i] > 0 ? RED : SLATE}>
          {rows[i] > 0 ? `Rs. ${inr(LEAK[i])}/month` : '—'}
        </T>
      </div>
    ))}
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 6}}>
      <T s={32} c={RED}>
        Running Total
      </T>
      <NumberCounter v={total} from={prevTotal} at={totalAt} s={46} c={RED} post="/month" />
    </div>
  </Box>
);

/** vertical stacked bars per year (income = expenses + savings), base y, px per rupee */
export const ComparisonChart: React.FC<{years: {l: string; inc: number; exp: number}[]; ats: number[]; base: number; k: number; hiSave?: number}> = ({years, ats, base, k, hiSave = 0}) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: base, width: 860, height: 4, background: '#CBD5E1'}} />
      {years.map((y, i) => {
        const p = ramp(f, ats[i], ats[i] + 18);
        const x = 190 + i * 270;
        const sv = y.inc - y.exp;
        return (
          <React.Fragment key={y.l}>
            <div style={{position: 'absolute', left: x, top: base - y.exp * k * p, width: 170, height: y.exp * k * p, background: RED, opacity: 0.85}} />
            <div style={{position: 'absolute', left: x, top: base - y.inc * k * p, width: 170, height: sv * k * p, background: GREEN, borderRadius: '10px 10px 0 0', boxShadow: hiSave ? `0 0 0 ${7 * hiSave}px ${GREEN}55` : undefined}} />
            <div style={{position: 'absolute', left: x - 40, width: 250, top: base - y.inc * k - 96, textAlign: 'center', opacity: p}}>
              <T s={30} c={NAVY}>
                Income {inr(y.inc)}
              </T>
              <T s={26} c={GREEN_D} w={700}>
                Savings {inr(sv)}
              </T>
            </div>
            <div style={{position: 'absolute', left: x - 30, width: 230, top: base - (y.exp * k) / 2 - 20, textAlign: 'center', opacity: p}}>
              <T s={26} c="#FFF">
                Exp. {inr(y.exp)}
              </T>
            </div>
            <div style={{position: 'absolute', left: x, width: 170, top: base + 10, textAlign: 'center', opacity: p}}>
              <T s={30} c={SLATE}>
                {y.l}
              </T>
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

/** 20-year growth: principal (navy) + growth (green) per year; pP / pG reveal progress (years) */
export const CompoundGrowthChart: React.FC<{pP: number; pG: number; top: number; h: number}> = ({pP, pG, top, h}) => {
  const max = fv(240);
  const base = top + h;
  const cw = 34;
  const gap = 7;
  const x0 = 540 - (20 * (cw + gap) - gap) / 2;
  return (
    <>
      <div style={{position: 'absolute', left: x0 - 10, top: base, width: 20 * (cw + gap) + 14, height: 4, background: '#CBD5E1'}} />
      {new Array(20).fill(0).map((_, i) => {
        const yr = i + 1;
        const prin = 120000 * yr;
        const tot = fv(12 * yr);
        const sp = Math.max(0, Math.min(1, pP * 20 - i));
        const sg = Math.max(0, Math.min(1, pG * 20 - i));
        const ph = (prin / max) * h * sp;
        const gh = ((tot - prin) / max) * h * sg;
        return (
          <React.Fragment key={yr}>
            <div style={{position: 'absolute', left: x0 + i * (cw + gap), top: base - ph, width: cw, height: ph, background: NAVY, opacity: 0.85}} />
            <div style={{position: 'absolute', left: x0 + i * (cw + gap), top: base - ph - gh, width: cw, height: gh, background: GREEN, borderRadius: '6px 6px 0 0'}} />
            {yr % 5 === 0 && (
              <>
                <div style={{position: 'absolute', left: x0 + i * (cw + gap) - 40, width: cw + 80, top: base + 8, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 24, color: SLATE}}>Yr {yr}</div>
                <div style={{position: 'absolute', left: x0 + i * (cw + gap) - 60, width: cw + 120, top: base - ph - gh - 70, textAlign: 'center', opacity: sg}}>
                  <T s={26} c={GREEN_D}>
                    {lakh(tot)} L
                  </T>
                  <T s={20} c={SLATE} w={700}>
                    ({lakh(prin).replace('.00', '')} L invested)
                  </T>
                </div>
              </>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};

/** split timeline: from a source node to path A (red) and path B (green) */
export const FinancialTimeline: React.FC<{at: number; atA: number; atB: number}> = ({at, atA, atB}) => {
  const f = useCurrentFrame();
  return (
    <>
      <At at={at} x={540} y={430}>
        <Banner bg={NAVY} s={52}>
          Rs. 10,000 / month
        </Banner>
      </At>
      <Arrow x1={470} y1={480} x2={290} y2={600} p={ramp(f, atA - 8, atA)} c={RED} w={7} />
      <Arrow x1={610} y1={480} x2={790} y2={600} p={ramp(f, atB - 8, atB)} c={GREEN} w={7} />
      {[
        {x: 290, t: atA, c: RED, a: 'Path A', b: 'Unnecessary Spending', d: 'Rs. 10,000/month spent'},
        {x: 790, t: atB, c: GREEN_D, a: 'Path B', b: 'Regular Investment', d: 'Potential Wealth Creation'},
      ].map((p) => (
        <At key={p.a} at={p.t} x={p.x} y={780}>
          <Box w={440} pad="20px 24px 14px" style={{textAlign: 'center', borderTop: `10px solid ${p.c}`}}>
            <T s={30} c={SLATE} w={700}>
              {p.a}
            </T>
            <T s={40} c={p.c}>
              {p.b}
            </T>
            <div style={{height: 3, background: `${p.c}33`, margin: '12px 30px'}} />
            <T s={32} c={NAVY} style={{whiteSpace: 'normal'}}>
              {p.d}
            </T>
          </Box>
        </At>
      ))}
    </>
  );
};

export const ConclusionCard: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = GREEN}) => (
  <Box w={900} pad="34px 30px 26px" style={{textAlign: 'center', borderTop: `10px solid ${c}`}}>
    {children}
  </Box>
);

// ============================================================ s01-s03 INTRO
export const BwIntro: React.FC = () => {
  const {f, at, st, on, off} = useBoard(1);
  const t70 = st === 1 ? at('७०') : 0;
  const fade1 = st >= 2 ? 1 - ramp(f, st === 2 ? 0 : -20, st === 2 ? 8 : -12) : 1;
  return (
    <AbsoluteFill>
      <Bg />
      {fade1 > 0 && (
        <AbsoluteFill style={{opacity: fade1}}>
          <At at={null} x={540} y={260}>
            <T s={76}>
              ५ बानी = <span style={{color: RED}}>७० लाखभन्दा बढी?</span>
            </T>
          </At>
          <At at={null} x={540} y={470}>
            <NumberCounter v={7000000} at={2} dur={Math.max(24, t70)} s={110} c={RED} post="+" />
          </At>
          {(['bag', 'card', 'shirt', 'watch', 'qr'] as const).map((n, i) => (
            <At key={n} at={6 + i * 4} x={180 + i * 180} y={700}>
              <Circle c={RED} s={130}>
                <Sym name={n} s={72} c={RED} />
              </Circle>
            </At>
          ))}
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={180 + i * 180} y1={770} x2={540} y2={880} stroke={`${RED}55`} strokeWidth={4} strokeDasharray={`${ramp(f, 26, 40) * 300} 400`} />
            ))}
            <path d="M140 960 C 340 940, 520 1000, 640 1080 S 860 1230, 940 1260" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${ramp(f, 30, 60) * 1000} 1200`} />
          </svg>
          <At at={40} x={540} y={1340}>
            <T s={36} c={SLATE} w={700}>
              Wealth ↓ (illustrative)
            </T>
          </At>
        </AbsoluteFill>
      )}
      {/* s02 cycle + flat savings */}
      <At at={on(2, undefined, 1, 4)} out={off(3)} x={540} y={640}>
        <Circle c={NAVY} s={170}>
          <Icon2 name="wallet" s={100} />
        </Circle>
      </At>
      {[
        {l: 'Income', c: GREEN, x: 540, y: 400, w: 'मेहनत'},
        {l: 'Expenses', c: RED, x: 850, y: 640, w: 'कमाउनुहुन्छ'},
        {l: 'Low Savings', c: AMBER, x: 540, y: 880, w: 'परिवारको'},
        {l: 'Repeat', c: SLATE, x: 230, y: 640, w: 'भविष्य'},
      ].map((n, i) => (
        <React.Fragment key={n.l}>
          <At at={on(2, n.w, 1, -4)} out={off(3)} x={n.x} y={n.y}>
            <Banner bg={n.c} s={44}>
              {n.l}
            </Banner>
          </At>
          {st === 2 && (
            <Arrow
              x1={[640, 850, 440, 230][i]}
              y1={[420, 700, 870, 590][i]}
              x2={[820, 620, 260, 400][i]}
              y2={[590, 860, 700, 420][i]}
              p={ramp(f, at(n.w) + 4, at(n.w) + 14)}
              c={`${n.c}`}
              w={6}
            />
          )}
        </React.Fragment>
      ))}
      <At at={on(2, 'वर्षौँ', 1, -4)} out={off(3)} x={540} y={1210}>
        <div style={{width: 880}}>
          <T s={30} c={SLATE} w={700}>
            Savings over the years
          </T>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 160, borderBottom: '4px solid #CBD5E1'}}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{flex: 1, height: 34 + (i % 2) * 6, background: GREEN, borderRadius: '8px 8px 0 0', opacity: st === 2 ? ramp(f, at('वर्षौँ') + i * 3, at('वर्षौँ') + i * 3 + 8) : 1}} />
            ))}
          </div>
          <T s={30} c={AMBER} style={{marginTop: 8}}>
            खासै परिवर्तन छैन
          </T>
        </div>
      </At>
      {/* s03 five cards */}
      {st === 3 && (
        <>
          <At at={0} x={540} y={330}>
            <T s={64}>कतै तपाईंमा पनि?</T>
          </At>
          {[0, 1, 2, 3, 4].map((i) => (
            <At key={i} at={4 + i * 4} x={i < 3 ? 220 + i * 320 : 380 + (i - 3) * 320} y={i < 3 ? 650 : 990}>
              <Box w={280} h={290} pad="20px" style={{textAlign: 'center', borderTop: `10px solid ${RED}`}}>
                <T s={44} c={RED}>
                  0{i + 1}
                </T>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 130, color: `${NAVY}55`, lineHeight: 1.2}}>?</div>
              </Box>
            </At>
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <Sfx key={i} name="tick" at={4 + i * 4} volume={0.1} />
          ))}
        </>
      )}
      {st === 1 && <Sfx name="rise" at={2} volume={0.14} />}
      {st === 1 && <Sfx name="impact" at={t70} volume={0.14} />}
    </AbsoluteFill>
  );
};

// ============================================================ s04-s21 HABITS (persistent tracker)
const HABIT_OF_STEP = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5];
const ROW_STEP = [3, 7, 11, 15, 18]; // step where each tracker row is added
const INTRO_STEP = [1, 4, 8, 12, 16];

export const BwHabits: React.FC = () => {
  const {f, at, st} = useBoard(4);
  const h = HABIT_OF_STEP[st - 1];
  const isIntro = INTRO_STEP.includes(st);
  const rowIdx = ROW_STEP.indexOf(st);
  const tRow = rowIdx >= 0 ? (rowIdx === 4 ? at('एक') : at('हजार')) - 6 : 0;
  const rows = ROW_STEP.map((s) => (st > s ? 1 : st === s ? ramp(f, tRow, tRow + 8) : 0));
  const added = ROW_STEP.filter((s) => st >= s).length;
  const total = LEAK.slice(0, added).reduce((a, b) => a + b, 0);
  const prev = rowIdx >= 0 ? total - LEAK[rowIdx] : total;
  const headP = isIntro ? ramp(f, 0, 12) : 1;
  const sums = [0, 2000, 5000, 7000, 9000, 10000];
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', left: 80, top: 250, opacity: headP, transform: `translateX(${(1 - headP) * -60}px) scale(${isIntro ? 1.06 - 0.06 * headP : 1})`, transformOrigin: 'left'}}>
        <HabitCard n={h} />
      </div>
      <div style={{position: 'absolute', left: 90, top: 1120}}>
        <ExpenseTracker rows={rows} total={total} prevTotal={prev} totalAt={rowIdx >= 0 ? tRow + 4 : -60} glow={st === 18 ? ramp(f, tRow + 10, tRow + 20) : 0} />
      </div>
      {/* middle area y 420..1090 */}
      {st === 1 && (
        <>
          <At at={6} x={480} y={720}>
            <Circle c={NAVY} s={300}>
              <Sym name="bag" s={180} />
            </Circle>
          </At>
          <At at={14} x={720} y={560}>
            <div style={{transform: 'rotate(12deg)'}}>
              <Banner bg={RED} s={60}>
                50% OFF
              </Banner>
            </div>
          </At>
          <Sfx name="pop" at={14} volume={0.14} />
        </>
      )}
      {st === 2 && <DiscountMath />}
      {rowIdx >= 0 && rowIdx > 0 && (
        <At at={tRow - 4} x={540} y={720}>
          <div style={{textAlign: 'center'}}>
            <T s={40} c={SLATE}>
              Running Total
            </T>
            <T s={70}>
              {inr(sums[rowIdx])} + {inr(LEAK[rowIdx])} = <span style={{color: RED}}>Rs. {inr(sums[rowIdx + 1])}</span>
            </T>
          </div>
        </At>
      )}
      {rowIdx === 0 && (
        <At at={tRow - 4} x={540} y={720}>
          <div style={{textAlign: 'center'}}>
            <T s={40} c={SLATE}>
              Extra spending
            </T>
            <NumberCounter v={2000} at={tRow} s={100} c={RED} post="/month" />
          </div>
        </At>
      )}
      {rowIdx >= 0 && <Sfx name="tick" at={tRow} volume={0.18} />}
      {st === 4 && (
        <>
          {[
            {el: <Phone s={130} />, l: 'Mobile'},
            {el: <Sym name="shirt" s={100} />, l: 'Branded'},
            {el: <Sym name="watch" s={100} />, l: 'Luxury'},
          ].map((x, i) => (
            <At key={x.l} at={8 + i * 5} x={230 + i * 310} y={700}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
                <Circle c={RED} s={190}>
                  {x.el}
                </Circle>
                <T s={38}>{x.l}</T>
              </div>
            </At>
          ))}
          <Sfx name="pop" at={8} volume={0.12} />
        </>
      )}
      {st === 5 && (
        <>
          {[
            {l: 'Social Pressure', w: 'अरूले', c: AMBER},
            {l: 'Expensive Purchases', w: 'मोबाइल', c: RED},
            {l: 'Financial Pressure', w: 'जीवनशैली', c: RED},
          ].map((n, i) => (
            <React.Fragment key={n.l}>
              {i > 0 && <Arrow x1={540} y1={470 + (i - 1) * 230 + 50} x2={540} y2={470 + i * 230 - 50} p={ramp(f, at(n.w) - 8, at(n.w))} c={SLATE} w={7} />}
              <At at={at(n.w) - 2} x={540} y={470 + i * 230}>
                <Banner bg={n.c} s={52}>
                  {n.l}
                </Banner>
              </At>
            </React.Fragment>
          ))}
          <Sfx name="pop" at={at('जीवनशैली')} volume={0.12} />
        </>
      )}
      {st === 6 && <TwoTrends />}
      {st === 8 && <EmiMorph />}
      {st === 9 && <EmiCompare />}
      {st === 10 && <DebtBlocks />}
      {st === 12 && (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={140} y1={1020} x2={940} y2={1020} stroke="#CBD5E1" strokeWidth={4} />
            <path d="M160 900 L 920 520" stroke={GREEN} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${ramp(f, 10, 40) * 900} 1000`} />
            <path d="M160 950 L 920 580" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${ramp(f, 16, 46) * 900} 1000`} />
          </svg>
          <At at={30} x={760} y={470}>
            <T s={38} c={GREEN_D}>
              Income ↑
            </T>
          </At>
          <At at={36} x={830} y={680}>
            <T s={38} c={RED}>
              Expenses ↑
            </T>
          </At>
        </>
      )}
      {(st === 13 || st === 14) && <SalaryBars instant={st === 14} />}
      {st === 16 && (
        <>
          {[100, 200, 100].map((v, i) => (
            <At key={i} at={6 + i * 8} x={430} y={520 + i * 150} from="right">
              <Box w={560} pad="16px 24px 10px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <Icon2 name="bell" s={50} c={RED} />
                <T s={36}>Paid Rs. {v}</T>
                <T s={26} c={SLATE} w={700}>
                  · QR payment
                </T>
              </Box>
            </At>
          ))}
          <At at={12} x={850} y={700}>
            <Circle c={NAVY} s={170}>
              <Sym name="qr" s={100} />
            </Circle>
          </At>
          <Sfx name="notify" at={6} volume={0.12} />
          <Sfx name="notify" at={22} volume={0.12} />
        </>
      )}
      {st === 17 && <SmallSpends />}
      {isIntro && <Sfx name="whoosh" at={0} volume={0.08} />}
    </AbsoluteFill>
  );
};

const DiscountMath: React.FC = () => {
  const at = useAt();
  const tNeed = at('याद');
  const tSave = at('बचत');
  return (
    <>
      <At at={4} x={540} y={540}>
        <Box w={760} pad="18px 30px 10px">
          {[
            ['Original Price', 'Rs. 4,000', NAVY],
            ['Discount', '50%', AMBER],
            ['Purchase Price', 'Rs. 2,000', NAVY],
          ].map(([a, b, c]) => (
            <div key={a} style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}>
              <T s={36} c={SLATE} w={700}>
                {a}
              </T>
              <T s={42} c={c}>
                {b}
              </T>
            </div>
          ))}
        </Box>
      </At>
      <At at={tNeed - 4} x={540} y={830}>
        <Box w={760} bg={LC.redSoft} pad="16px 30px 10px" style={{border: `3px solid ${RED}`}}>
          <T s={30} c={RED}>
            If Not Needed:
          </T>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <T s={36} c={SLATE} w={700}>
              Actual Savings
            </T>
            <T s={40} c={SLATE}>
              Rs. 0
            </T>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <T s={36} c={RED} w={700}>
              Unnecessary Spending
            </T>
            <T s={44} c={RED}>
              Rs. 2,000
            </T>
          </div>
        </Box>
      </At>
      <At at={tSave - 4} x={540} y={1030}>
        <Banner bg={NAVY} s={50}>
          बचत होइन, <span style={{color: '#FCA5A5'}}>खर्च हो।</span>
        </Banner>
      </At>
      <Sfx name="tick" at={tNeed - 4} volume={0.14} />
      <Sfx name="ding" at={tSave - 4} volume={0.16} />
    </>
  );
};

const TwoTrends: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t1 = at('देखाउने') - 6;
  const t2 = at('कमजोर') - 6;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={140} y1={1040} x2={940} y2={1040} stroke="#CBD5E1" strokeWidth={4} />
        <line x1={140} y1={460} x2={140} y2={1040} stroke="#CBD5E1" strokeWidth={4} />
        <path d="M160 900 C 420 860, 640 640, 920 480" fill="none" stroke={AMBER} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${ramp(f, t1, t1 + 26) * 900} 1000`} />
        <path d="M160 600 C 420 640, 640 860, 920 990" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${ramp(f, t2, t2 + 26) * 900} 1000`} />
      </svg>
      <At at={t1 + 20} x={720} y={470}>
        <T s={40} c={AMBER}>
          Visible Lifestyle ↑
        </T>
      </At>
      <At at={t2 + 20} x={700} y={1000}>
        <T s={40} c={RED}>
          Financial Stability ↓
        </T>
      </At>
      <At at={0} x={540} y={420}>
        <T s={26} c={SLATE} w={700}>
          (conceptual, no data)
        </T>
      </At>
    </>
  );
};

const EmiMorph: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tM = at('मासिक') - 4;
  const m = ramp(f, tM, tM + 14);
  return (
    <>
      <At at={4} x={540} y={720}>
        <div style={{position: 'relative', width: 640, height: 280}}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - m, transform: `scale(${1 - 0.2 * m})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Box w={600} pad="30px" style={{textAlign: 'center', borderTop: `10px solid ${NAVY}`}}>
              <Icon2 name="tag" s={80} />
              <T s={40} c={SLATE}>
                Price
              </T>
              <T s={80}>Rs. 1,00,000</T>
            </Box>
          </div>
          <div style={{position: 'absolute', inset: 0, opacity: m, transform: `scale(${0.8 + 0.2 * m})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Box w={600} pad="30px" style={{textAlign: 'center', borderTop: `10px solid ${AMBER}`}}>
              <Icon2 name="calendar" s={80} c={AMBER} />
              <T s={40} c={SLATE}>
                Monthly Installment
              </T>
              <T s={80} c={AMBER}>
                Rs. 5,000
              </T>
            </Box>
          </div>
        </div>
      </At>
      <Sfx name="whoosh" at={tM} volume={0.1} />
    </>
  );
};

const EmiCompare: React.FC = () => {
  const at = useAt();
  const t5 = at('पाँच') - 4;
  const tCheap = at('सस्तो');
  return (
    <>
      <At at={2} x={290} y={540}>
        <Box w={440} pad="18px 22px 12px" style={{textAlign: 'center', borderTop: `10px solid ${NAVY}`}}>
          <T s={30} c={SLATE} w={700}>
            Total Purchase Price
          </T>
          <T s={54}>Rs. 1,00,000</T>
        </Box>
      </At>
      <At at={t5} x={790} y={540}>
        <Box w={440} pad="18px 22px 12px" style={{textAlign: 'center', borderTop: `10px solid ${AMBER}`}}>
          <T s={30} c={SLATE} w={700}>
            Monthly EMI
          </T>
          <T s={54} c={AMBER}>
            Rs. 5,000
          </T>
        </Box>
      </At>
      <FormulaCard y={760} lines={[{t: <>Rs. 5,000 × 20 Months = Rs. 1,00,000</>, at: t5 + 14, s: 50}]} />
      <At at={tCheap - 2} x={540} y={900}>
        <Banner bg={RED} s={52}>
          Small EMI ≠ Cheap Product
        </Banner>
      </At>
      <Foot y={990}>Illustrative: no interest or fees assumed.</Foot>
      <Sfx name="tick" at={t5 + 14} volume={0.14} />
      <Sfx name="ding" at={tCheap - 2} volume={0.16} />
    </>
  );
};

const DebtBlocks: React.FC = () => {
  const at = useAt();
  const tDebt = at('ऋण');
  const tUp = at('बढाउँछ');
  const n = (m: number) => (m < 4 ? 1 : m < 8 ? 2 : 3);
  return (
    <>
      {new Array(12).fill(0).map((_, m) => (
        <React.Fragment key={m}>
          {new Array(n(m)).fill(0).map((__, b) => (
            <At key={b} at={2 + m * 2 + b * 6} x={140 + m * 72} y={820 - b * 56}>
              <div style={{width: 62, height: 48, borderRadius: 8, background: [AMBER, '#F97316', RED][b], color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>EMI</div>
            </At>
          ))}
          <div style={{position: 'absolute', left: 140 + m * 72 - 31, width: 62, top: 860, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: SLATE}}>M{m + 1}</div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 100, top: 850, width: 880, height: 4, background: '#CBD5E1'}} />
      <At at={tDebt} x={540} y={520}>
        <T s={36} c={SLATE} w={700}>
          More EMIs every few months
        </T>
      </At>
      <At at={tUp - 4} x={540} y={980}>
        <Box w={900} pad="16px 20px 10px" style={{textAlign: 'center'}}>
          <T s={34} style={{whiteSpace: 'normal'}}>
            Monthly Income − <span style={{color: RED}}>Debt Payments</span> = <span style={{color: AMBER}}>Reduced Available Cash</span>
          </T>
        </Box>
      </At>
      <Sfx name="tick" at={tUp - 4} volume={0.14} />
    </>
  );
};

const YEARS = [
  {l: 'Year 1', inc: 50000, exp: 40000},
  {l: 'Year 2', inc: 65000, exp: 55000},
  {l: 'Year 3', inc: 80000, exp: 70000},
];
const SalaryBars: React.FC<{instant: boolean}> = ({instant}) => {
  const f = useCurrentFrame();
  const at = useAt();
  const ats = instant ? [-60, -60, -60] : [2, at('फेरि') - 4, at('फेरि', 2) - 4];
  const tSave = instant ? at('बचत') : 0;
  return (
    <>
      <ComparisonChart years={YEARS} ats={ats} base={1060} k={430 / 80000} hiSave={instant ? ramp(f, tSave - 4, tSave + 6) : 0} />
      {instant && (
        <At at={tSave - 8} x={540} y={430}>
          <div style={{display: 'flex', gap: 20}}>
            <Banner bg={NAVY} s={42}>
              Salary Growth: +60%
            </Banner>
            <Banner bg={GREEN} s={42}>
              Savings Growth: 0%
            </Banner>
          </div>
        </At>
      )}
      {!instant && ats.map((t, i) => <Sfx key={i} name="tick" at={t} volume={0.12} />)}
      {instant && <Sfx name="ding" at={tSave - 8} volume={0.16} />}
    </>
  );
};

const SMALL = [100, 200, 100, 300, 100, 200];
const SmallSpends: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tEnd = at('जोडेर') - 4;
  const ts = SMALL.map((_, i) => 4 + Math.round(((tEnd - 4) * i) / SMALL.length));
  const shown = ts.filter((t) => f >= t).length;
  const sum = SMALL.slice(0, shown).reduce((a, b) => a + b, 0);
  return (
    <>
      {SMALL.map((v, i) => (
        <At key={i} at={ts[i]} x={210 + (i % 3) * 330} y={520 + Math.floor(i / 3) * 140}>
          <Banner bg="#FFFFFF" c={RED} s={44}>
            Rs. {v}
          </Banner>
        </At>
      ))}
      <At at={ts[0]} x={540} y={900}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
          <T s={44} c={SLATE}>
            Total:
          </T>
          <T s={90} c={RED}>
            Rs. {inr(sum)}
          </T>
        </div>
      </At>
      {ts.map((t, i) => (
        <Sfx key={i} name="tick" at={t} volume={0.1} />
      ))}
    </>
  );
};

// ============================================================ s22-s28 CALCULATION DASHBOARD
export const BwCalc: React.FC = () => {
  const {f, at, st, on, off, prog} = useBoard(22);
  const W = 560 / 3000;
  const barAts = st === 2 ? [at('दुई'), at('तीन'), at('दुई', 2), at('दुई', 3), at('एक')] : [];
  const barP = (i: number) => (st > 2 ? 1 : st === 2 ? ramp(f, barAts[i] - 4, barAts[i] + 10) : 0);
  const green = prog(5, 4, 30);
  const tGrowth = st === 7 ? at('सम्भावित') - 4 : 0;
  const pP = st === 6 ? ramp(f, 4, 40) : st >= 7 ? 1 : 0;
  const pG = st === 7 ? ramp(f, tGrowth, tGrowth + 60) : 0;
  const t72 = st === 7 ? at('बहत्तर') : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <At at={on(1)} out={off(3)} x={540} y={270}>
        <T s={60}>५ बानीको हिसाब</T>
      </At>
      {/* s22-23 horizontal bars */}
      {st <= 2 &&
        HABITS.map((h, i) => (
          <At key={h} at={4 + i * 3} x={540} y={470 + i * 150}>
            <div style={{width: 900}}>
              <T s={34} c={SLATE} w={700}>
                0{i + 1} {h}
              </T>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}>
                <div style={{width: LEAK[i] * W * barP(i), height: 58, background: RED, borderRadius: 12}} />
                <T s={44} c={RED} style={{opacity: barP(i)}}>
                  Rs. {inr(LEAK[i])}
                </T>
              </div>
            </div>
          </At>
        ))}
      {st === 2 && barAts.map((t, i) => <Sfx key={i} name="tick" at={t} volume={0.14} />)}
      {/* s24 merge */}
      <At at={on(3)} out={off(5)} x={540} y={560}>
        <StackedBar
          w={900}
          at={on(3, undefined, 1, 2)}
          legend={st === 3}
          segs={HABITS.map((h, i) => ({v: LEAK[i], c: ['#B91C1C', RED, '#F87171', '#DC2626', '#FCA5A5'][i], l: h}))}
        />
      </At>
      <At at={on(3, 'दस', 1, -4)} out={off(4)} x={540} y={900}>
        <NumberCounter v={10000} at={on(3, 'दस', 1, -4)} s={110} c={RED} post="/month" />
      </At>
      {st === 3 && <Sfx name="impact" at={at('दस') - 4} volume={0.14} />}
      {/* s25 annual */}
      {st === 4 && (
        <>
          <FormulaCard y={330} lines={[{t: <>10,000 × 12 = <span style={{color: RED}}>Rs. 1,20,000</span></>, at: 2, s: 64}]} />
          {new Array(12).fill(0).map((_, m) => {
            const t = 4 + m * 3;
            return (
              <At key={m} at={t} x={200 + (m % 4) * 227} y={800 + Math.floor(m / 4) * 160}>
                <div style={{width: 190, height: 130, borderRadius: 18, background: f >= t + 6 ? LC.redSoft : '#FFF', border: `3px solid ${RED}55`, boxShadow: LC.shadow, overflow: 'hidden', textAlign: 'center'}}>
                  <div style={{height: 26, background: RED}} />
                  <T s={28} c={SLATE} w={700} style={{marginTop: 8}}>
                    Month {m + 1}
                  </T>
                  <T s={30} c={RED}>
                    10,000
                  </T>
                </div>
              </At>
            );
          })}
          <Sfx name="tick" at={2} volume={0.16} />
        </>
      )}
      {/* s26 red -> green, inputs */}
      <At at={on(5)} out={off(6)} x={540} y={330}>
        <div style={{width: 900}}>
          <div style={{height: 70, borderRadius: 14, background: interpolateColors(green, [0, 1], [RED, GREEN])}} />
          <T s={36} c={interpolateColors(green, [0, 1], [RED, GREEN_D])} style={{marginTop: 8, textAlign: 'center'}}>
            {green < 0.5 ? 'Rs. 10,000 expense' : 'Rs. 10,000 monthly investment'}
          </T>
        </div>
      </At>
      <At at={on(5, 'वार्षिक', 1, -6)} out={off(6)} x={540} y={640}>
        <Box w={860} pad="18px 30px 10px" style={{borderTop: `10px solid ${GREEN}`}}>
          {[
            ['Monthly Investment', 'Rs. 10,000'],
            ['Effective Annual Return', '10%*'],
            ['Investment Period', '20 Years'],
            ['Total Contributions', '240 Months'],
          ].map(([a, b], i) => (
            <div key={a} style={{display: 'flex', justifyContent: 'space-between', padding: '3px 0', opacity: st > 5 ? 1 : ramp(f, at('वार्षिक') - 6 + i * 8, at('वार्षिक') + 2 + i * 8)}}>
              <T s={34} c={SLATE} w={700}>
                {a}
              </T>
              <T s={38}>{b}</T>
            </div>
          ))}
        </Box>
      </At>
      {st >= 5 && (
        <>
          <CompoundGrowthChart pP={st === 5 ? 0 : pP} pG={pG} top={st === 5 ? 880 : 700} h={st === 5 ? 380 : 560} />
          <Foot y={1440}>*Illustrative return. Not guaranteed. End-of-month contributions.</Foot>
        </>
      )}
      {st === 5 && <Sfx name="rise" at={4} volume={0.12} />}
      {/* s27 principal */}
      {st >= 6 && (
        <At at={st === 6 ? 2 : -60} x={540} y={380}>
          <div style={{textAlign: 'center'}}>
            <T s={50}>10,000 × 12 × 20</T>
            <NumberCounter v={2400000} at={st === 6 ? Math.min(at('चौबीस') - 4, 30) : -60} s={74} c={NAVY} pre="= Rs. " />
          </div>
        </At>
      )}
      {st === 6 && <Sfx name="tick" at={Math.min(at('चौबीस') - 4, 30)} volume={0.16} />}
      {/* s28 big reveal */}
      {st === 7 && (
        <>
          <At at={t72 - 4} x={540} y={560}>
            <div style={{textAlign: 'center'}}>
              <T s={30} c={SLATE} w={700}>
                Potential Wealth (20 yrs)
              </T>
              <T s={96} c={GREEN_D}>
                ≈ Rs. 72 LAKH
              </T>
            </div>
          </At>
          <Ring x={540} y={560} at={t72} c={GREEN} size={700} />
          <At at={t72 + 6} x={540} y={1360}>
            <div style={{display: 'flex', gap: 30}}>
              <T s={32} c={NAVY}>
                ■ Principal: Rs. 24 lakh
              </T>
              <T s={32} c={GREEN_D}>
                ■ Potential Growth: ≈ Rs. 48 lakh
              </T>
            </div>
          </At>
          <Sfx name="rise" at={tGrowth} volume={0.12} />
          <Sfx name="ding" at={t72} volume={0.2} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ s29 OPPORTUNITY COST
export const BwOpp: React.FC = () => {
  const at = useAt();
  const tA = at('अनावश्यक');
  const tB = at('सम्पत्ति');
  const tOpp = at('अवसर');
  return (
    <AbsoluteFill>
      <Bg />
      <FinancialTimeline at={0} atA={tA} atB={tB} />
      <At at={tOpp - 4} x={540} y={1100}>
        <Banner bg={AMBER} s={64}>
          Opportunity Cost
        </Banner>
      </At>
      <Foot y={1220}>Future wealth is a hypothetical opportunity, not money you already lost.</Foot>
      <Sfx name="pop" at={tA} volume={0.14} />
      <Sfx name="pop" at={tB} volume={0.14} />
      <Sfx name="ding" at={tOpp - 4} volume={0.16} />
    </AbsoluteFill>
  );
};

// ============================================================ s30 NEEDS / WANTS / STATUS
export const BwClassify: React.FC = () => {
  const at = useAt();
  const cards = [
    {t: 'Needs', n: 'आवश्यक खर्च', c: GREEN, el: <Icon2 name="home" s={90} c={GREEN_D} />, at: at('आवश्यक')},
    {t: 'Wants', n: 'इच्छाको खर्च', c: AMBER, el: <Icon2 name="basket" s={90} c={AMBER} />, at: at('इच्छाको')},
    {t: 'Status', n: 'देखावटी खर्च', c: RED, el: <Sym name="watch" s={90} c={RED} />, at: at('देखावटी')},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <At at={0} x={540} y={300}>
        <T s={56}>
          खर्च छोड्ने होइन, <span style={{color: GREEN_D}}>फरक बुझ्ने</span>
        </T>
      </At>
      {cards.map((c, i) => (
        <At key={c.t} at={c.at - 4} x={540} y={560 + i * 250} from="left">
          <Box w={860} pad="24px 30px 18px" style={{display: 'flex', alignItems: 'center', gap: 30, borderLeft: `12px solid ${c.c}`}}>
            <Circle c={c.c} s={140}>
              {c.el}
            </Circle>
            <div>
              <T s={60} c={c.c}>
                {c.t}
              </T>
              <T s={44}>{c.n}</T>
            </div>
          </Box>
        </At>
      ))}
      {cards.map((c) => (
        <Sfx key={c.t} name="pop" at={c.at - 4} volume={0.14} />
      ))}
    </AbsoluteFill>
  );
};

// ============================================================ s31 EQUATION
export const BwEquation: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tInc = at('आम्दानी');
  const tUse = at('सही');
  const tImp = at('त्यत्तिकै');
  return (
    <AbsoluteFill>
      <Bg />
      <At at={tInc - 4} x={540} y={330}>
        <Banner bg={GREEN} s={50}>
          Income Growth
        </Banner>
      </At>
      <At at={tUse - 10} x={540} y={430}>
        <T s={60} c={SLATE}>
          +
        </T>
      </At>
      <At at={tUse - 4} x={540} y={530}>
        <Banner bg={NAVY} s={50}>
          Better Money Allocation
        </Banner>
      </At>
      <At at={tImp - 4} x={540} y={660}>
        <T s={60} c={GREEN_D}>
          = Financial Progress
        </T>
      </At>
      {/* income flows into three uses */}
      <At at={tUse + 6} x={540} y={850}>
        <Circle c={GREEN} s={140}>
          <Icon2 name="wallet" s={84} c={GREEN_D} />
        </Circle>
      </At>
      {[
        {l: 'Essential Expenses', c: NAVY, x: 220},
        {l: 'Savings', c: GREEN, x: 540},
        {l: 'Investments', c: GREEN_D, x: 860},
      ].map((o, i) => (
        <React.Fragment key={o.l}>
          <Arrow x1={540} y1={930} x2={o.x} y2={1070} p={ramp(f, tUse + 14 + i * 5, tUse + 26 + i * 5)} c={o.c} w={6} />
          <At at={tUse + 22 + i * 5} x={o.x} y={1130}>
            <Banner bg={o.c} s={36}>
              {o.l}
            </Banner>
          </At>
        </React.Fragment>
      ))}
      <Foot y={1250}>आम्दानी, अवसर र परिस्थितिले पनि आर्थिक अवस्थामा असर गर्छन्।</Foot>
      <Sfx name="pop" at={tInc - 4} volume={0.14} />
      <Sfx name="pop" at={tUse - 4} volume={0.14} />
      <Sfx name="ding" at={tImp - 4} volume={0.16} />
    </AbsoluteFill>
  );
};

// ============================================================ s32 CONCLUSION + LOGO
export const BwFinal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tToday = at('आजको');
  const tFuture = at('भविष्यमा');
  const tAsset = at('सम्पत्ति');
  const tEnd = at('हो', 1, {end: true});
  const brand = ramp(f, tEnd + 18, tEnd + 34);
  return (
    <AbsoluteFill>
      <Bg />
      <At at={tToday - 4} x={540} y={400}>
        <ConclusionCard c={RED}>
          <T s={70} c={RED}>
            Rs. 10,000 Today
          </T>
        </ConclusionCard>
      </At>
      <Arrow x1={540} y1={500} x2={540} y2={640} p={ramp(f, tFuture - 8, tFuture + 4)} c={SLATE} w={8} />
      <At at={tFuture} x={540} y={770}>
        <ConclusionCard>
          <T s={64} c={GREEN_D}>
            Potential Rs. 72 Lakh
          </T>
          <T s={34} c={SLATE} w={700}>
            Over 20 Years Through Monthly Investing*
          </T>
        </ConclusionCard>
      </At>
      <At at={tAsset} x={540} y={1060}>
        <Banner bg={NAVY} s={60}>
          आजको खर्च, <span style={{color: '#7CE0B4'}}>भोलिको सम्पत्ति।</span>
        </Banner>
      </At>
      <Foot y={1170}>*10% वार्षिक प्रतिफल मानिएको, ग्यारेन्टी होइन</Foot>
      <EndCard p={brand} />
      <Sfx name="pop" at={tToday - 4} volume={0.14} />
      <Sfx name="ding" at={tAsset} volume={0.18} />
      <Sfx name="ding" at={tEnd + 20} volume={0.2} />
    </AbsoluteFill>
  );
};

export const HABITS_SCENES: Record<string, React.FC> = {
  'bw-intro': BwIntro,
  'bw-habits': BwHabits,
  'bw-calc': BwCalc,
  'bw-opp': BwOpp,
  'bw-classify': BwClassify,
  'bw-equation': BwEquation,
  'bw-final': BwFinal,
};

