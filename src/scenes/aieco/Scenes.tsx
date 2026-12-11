import React from 'react';
import {Img, staticFile} from 'remotion';
import {ramp} from '../../components/story/kit';
import {EndCard} from '../../components/EndCard';
import {SERIF} from '../../components/film/Sets';
import {useIn} from '../hdl/ink';
import {Badge, Card, In, Kick, Num, P, Src, T, useStep} from '../vat/kit';
import {NEPAL_PATH} from './nepal';

/**
 * "AI ले संसार चलाउँदा मानिसले पैसा कसरी कमाउँछ?" (35 scenes on 11 boards, theme "vat").
 * Illustrative automation example (spoken): 100 staff x NPR 50,000 = NPR 50 lakh payroll;
 * after AI 30 x 50,000 = 15 lakh + AI operating cost 10 lakh = 25 lakh; saving 50 - 25 = 25 lakh;
 * displaced labour income 70 x 50,000 = 35 lakh. Equal output assumed; implementation/severance excluded.
 */

const {green: G, red: R, gold: GOLD, grey: GREY, ink: NAVY} = P;
const W = '#FFFFFF';
const GOLD2 = '#F2C66D';

// ---------------------------------------------------------------- helpers
/** compact chapter bar */
const Bar: React.FC<{k: string; t: string}> = ({k, t}) => (
  <div style={{position: 'absolute', left: 60, top: 180, width: 890, paddingBottom: 12, borderBottom: `3px solid ${GOLD}55`}}>
    <Kick s={22}>{k}</Kick>
    <T en s={34} w={800} style={{whiteSpace: 'normal', marginTop: 4}}>
      {t}
    </T>
  </div>
);

/** serif documentary headline */
const H: React.FC<{s?: number; c?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 80, c = NAVY, style, children}) => (
  <div style={{fontFamily: SERIF, fontSize: s, color: c, fontWeight: 400, lineHeight: 1.12, ...style}}>{children}</div>
);

const Pill: React.FC<{c: string; s?: number; children: React.ReactNode}> = ({c, s = 24, children}) => (
  <div style={{display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', padding: '8px 18px', borderRadius: 999, background: c + '1A', border: `2px solid ${c}55`}}>
    <T en s={s} c={c} w={800}>
      {children}
    </T>
  </div>
);

const Concl: React.FC<{at: number; c?: string; y?: number; children: React.ReactNode}> = ({at, c = NAVY, y = 1080, children}) => (
  <In at={at} y={y}>
    <div style={{padding: '20px 28px', borderRadius: 18, background: c, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{width: 6, alignSelf: 'stretch', background: GOLD2, borderRadius: 3}} />
      <T en s={34} c={W} w={800} style={{whiteSpace: 'normal', lineHeight: 1.25}}>
        {children}
      </T>
    </div>
  </In>
);

/** line drawing that draws itself on (pathLength 1) */
const Draw: React.FC<{d: string; p: number; c?: string; sw?: number; fill?: string}> = ({d, p, c = NAVY, sw = 4, fill = 'none'}) => (
  <path d={d} pathLength={1} fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - p} />
);

/** line icons (64 x 64 grid) */
type LI = 'flask' | 'factory' | 'robot' | 'office' | 'brain' | 'chip' | 'person' | 'wallet' | 'gear' | 'coin' | 'house' | 'box' | 'plane' | 'code' | 'bolt' | 'chart' | 'heart' | 'scale' | 'shares' | 'key' | 'globe';
const ICONS: Record<LI, React.ReactNode> = {
  flask: <path d="M24 8h16M28 8v16L14 50a6 6 0 0 0 5 8h26a6 6 0 0 0 5-8L36 24V8M19 40h26" />,
  factory: <path d="M6 56V28l14 9v-9l14 9v-9l14 9V10h8v46zM14 46h6M28 46h6M42 46h6" />,
  robot: (
    <>
      <rect x="14" y="20" width="36" height="28" rx="6" />
      <path d="M32 20v-8M26 12h12M24 32h0M40 32h0M26 40h12M8 30v10M56 30v10M22 48v8M42 48v8" />
      <circle cx="25" cy="32" r="2.5" />
      <circle cx="39" cy="32" r="2.5" />
    </>
  ),
  office: <path d="M12 58V8h28v50M40 22h12v36M6 58h52M20 16h4M28 16h4M20 26h4M28 26h4M20 36h4M28 36h4M26 58v-10" />,
  brain: (
    <>
      <path d="M32 12v40M32 12c-6-6-18-2-17 7-7 2-8 12-2 15-3 7 3 14 10 12 2 6 9 6 9 6M32 12c6-6 18-2 17 7 7 2 8 12 2 15 3 7-3 14-10 12-2 6-9 6-9 6" />
      <path d="M20 26h6l3 6M44 26h-6l-3 6M22 42h6M42 42h-6" />
    </>
  ),
  chip: <path d="M18 18h28v28H18zM26 26h12v12H26zM24 10v8M32 10v8M40 10v8M24 46v8M32 46v8M40 46v8M10 24h8M10 32h8M10 40h8M46 24h8M46 32h8M46 40h8" />,
  person: (
    <>
      <circle cx="32" cy="18" r="9" />
      <path d="M14 58c0-12 8-20 18-20s18 8 18 20" />
    </>
  ),
  wallet: <path d="M10 20h40a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4zM10 20l30-10 4 10M54 32H42a4 4 0 0 0 0 8h12" />,
  gear: (
    <>
      <circle cx="32" cy="32" r="8" />
      <path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6" />
    </>
  ),
  coin: (
    <>
      <circle cx="32" cy="32" r="22" />
      <path d="M26 24h12M26 30h12M30 24c8 0 8 12 0 12l10 10" />
    </>
  ),
  house: <path d="M8 30L32 10l24 20M14 26v30h36V26M27 56V42h10v14" />,
  box: <path d="M8 22l24-12 24 12v24L32 58 8 46zM8 22l24 12 24-12M32 34v24" />,
  plane: <path d="M6 36l52-22-14 40-10-14-12 8 2-14z" />,
  code: <path d="M22 18L8 32l14 14M42 18l14 14-14 14M36 12l-8 40" />,
  bolt: <path d="M36 6L14 36h16l-4 22 24-32H34z" />,
  chart: <path d="M8 56h48M14 46l12-12 10 8 18-20M44 22h10v10" />,
  heart: <path d="M32 54S8 40 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 16-24 30-24 30z" />,
  scale: <path d="M32 8v48M18 56h28M12 16h40M12 16L4 34h16zM52 16l-8 18h16zM4 34a8 6 0 0 0 16 0M44 34a8 6 0 0 0 16 0" />,
  shares: <path d="M10 54V30M22 54V20M34 54V36M46 54V12M6 54h52" />,
  key: (
    <>
      <circle cx="20" cy="32" r="10" />
      <path d="M30 32h26M48 32v8M56 32v10" />
    </>
  ),
  globe: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M8 32h48M32 8c-10 12-10 36 0 48M32 8c10 12 10 36 0 48" />
    </>
  ),
};
const Li: React.FC<{n: LI; s?: number; c?: string; sw?: number}> = ({n, s = 64, c = NAVY, sw = 3.5}) => (
  <svg width={s} height={s} viewBox="0 0 64 64" fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {ICONS[n]}
  </svg>
);
const LBadge: React.FC<{n: LI; c?: string; bg?: string; s?: number}> = ({n, c = NAVY, bg = P.navyL, s = 96}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <Li n={n} s={s * 0.58} c={c} />
  </div>
);

/** neural network graphic (deterministic) */
const NODES: [number, number][] = [
  [60, 120], [60, 220], [60, 320], [200, 70], [200, 170], [200, 270], [200, 370], [340, 120], [340, 220], [340, 320], [460, 220],
];
const EDGES: [number, number][] = [
  [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [0, 5], [1, 3], [2, 4], [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [3, 8], [6, 8], [7, 10], [8, 10], [9, 10],
];
const Net: React.FC<{p: number; f: number; c?: string; w?: number; glow?: number}> = ({p, f, c = NAVY, w = 520, glow = 1}) => (
  <svg width={w} height={w * (440 / 520)} viewBox="0 0 520 440">
    {EDGES.map(([a, b], i) => {
      const q = ramp(p * 1.4 - i * 0.02, 0, 0.6);
      const [x1, y1] = NODES[a];
      const [x2, y2] = NODES[b];
      const pulse = (f * 0.02 + i * 0.13) % 1;
      return (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * q} y2={y1 + (y2 - y1) * q} stroke={c} strokeOpacity={0.35} strokeWidth={3} />
          {q >= 1 && glow > 0 && <circle cx={x1 + (x2 - x1) * pulse} cy={y1 + (y2 - y1) * pulse} r={5} fill={GOLD} opacity={0.8 * glow} />}
        </g>
      );
    })}
    {NODES.map(([x, y], i) => {
      const q = ramp(p * 1.3 - i * 0.03, 0, 0.3);
      return <circle key={i} cx={x} cy={y} r={14 * q} fill={W} stroke={i === 10 ? GOLD : c} strokeWidth={5} />;
    })}
  </svg>
);

/** city skyline (draw-on) */
const SKY =
  'M0 300H60V200H110V250H150V120H200V250H240V170H280V60L310 30L340 60V300H380V190H430V230H470V140H520V300H560V210H600V100H650V300H690V180H740V240H790V160H830V300H890';
const Skyline: React.FC<{p: number; dim?: number}> = ({p, dim = 1}) => (
  <svg width={890} height={310} viewBox="0 0 890 310" style={{opacity: dim}}>
    <Draw d={SKY} p={p} sw={4} />
    <Draw d="M0 300H890" p={p} c={GOLD} sw={3} />
    {[
      [165, 150], [175, 200], [295, 100], [315, 140], [305, 200], [615, 140], [625, 200], [485, 180], [485, 240],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width={14} height={18} fill={GOLD} opacity={ramp(p, 0.6 + i * 0.03, 0.8 + i * 0.03) * 0.7} />
    ))}
  </svg>
);

const fmtIn = (n: number) => {
  const s = String(Math.round(n));
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return rest + ',' + last3;
};
/** counter that rolls up to v from frame a */
const Count: React.FC<{a: number; v: number; s?: number; c?: string; pre?: string; post?: string}> = ({a, v, s = 64, c = NAVY, pre = '', post = ''}) => {
  const {f} = useStep();
  const x = ramp(f, a, a + 22) * v;
  return (
    <Num s={s} c={c}>
      {f < a ? '?' : `${pre}${fmtIn(x)}${post}`}
    </Num>
  );
};

// ================= 1. hook: the future of humanity =================
const Hook: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 1) {
    const p = useIn(2);
    return (
      <>
        <div style={{position: 'absolute', left: 60, top: 280, opacity: p}}>
          <Kick s={26}>THE FUTURE OF MONEY, WORK &amp; HUMANITY</Kick>
        </div>
        <div style={{position: 'absolute', left: 60, top: 360, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
          <H s={150}>Imagine.</H>
        </div>
        <div style={{position: 'absolute', left: 60, top: 560}}>
          <Skyline p={ramp(f, 4, 60)} />
        </div>
      </>
    );
  }
  const sky = ramp(f, -40, 20);
  if (st === 2) {
    const tiles = [
      {n: 'flask' as LI, t: 'AI makes medicine', a: at('औषधि')},
      {n: 'factory' as LI, t: 'Machines produce', a: at('मेसिनले')},
      {n: 'robot' as LI, t: 'Robots serve', a: at('Robot')},
      {n: 'office' as LI, t: 'Minimal human labour', a: at('न्यून')},
    ];
    return (
      <>
        <div style={{position: 'absolute', left: 60, top: 200}}>
          <Skyline p={sky} />
        </div>
        <div style={{position: 'absolute', left: 60, top: 560, width: 890, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22}}>
          {tiles.map((t) => (
            <In key={t.t} at={t.a} x={0} y={0} w={434} style={{position: 'relative'}}>
              <Card pad="22px 22px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <LBadge n={t.n} s={88} c={t.n === 'office' ? GOLD : NAVY} bg={t.n === 'office' ? P.goldL : P.navyL} />
                <T en s={28} w={800} style={{whiteSpace: 'normal'}}>
                  {t.t}
                </T>
              </Card>
            </In>
          ))}
        </div>
        <Src at={at('न्यून')} y={1010}>
          A possible future, not a forecast.
        </Src>
      </>
    );
  }
  // st 3: a person in the automated economy
  const tQ = at('यदि');
  const tW = at('पैसा');
  const w = ramp(f, tW, tW + 14);
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 200}}>
        <Skyline p={1} dim={0.25} />
      </div>
      <div style={{position: 'absolute', left: 560, top: 300, opacity: ramp(f, 0, 12)}}>
        <Li n="person" s={220} c={NAVY} sw={2.6} />
      </div>
      <div style={{position: 'absolute', left: 760, top: 420, opacity: w, transform: `scale(${0.6 + 0.4 * w})`}}>
        <div style={{width: 150, height: 150, borderRadius: 75, background: P.redL, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Li n="wallet" s={92} c={R} />
        </div>
        <T en s={22} c={R} w={800} style={{textAlign: 'center', marginTop: 6}}>
          EMPTY WALLET?
        </T>
      </div>
      <In at={tQ} y={620} x={60} w={890}>
        <T en s={30} c={GREY} w={800}>
          IF AI DOES THE WORK,
        </T>
        <Num s={84} style={{whiteSpace: 'normal', marginTop: 6}}>
          WHO EARNS THE <span style={{color: GOLD}}>MONEY?</span>
        </Num>
      </In>
    </>
  );
};

// ================= 2. the intelligence revolution =================
const Rev: React.FC = () => {
  const {on, st, f, at} = useStep();
  const K = 'THE INTELLIGENCE REVOLUTION';
  if (st === 1) {
    const t = at('बुद्धिमत्ता');
    return (
      <>
        <Bar k={K} t="Humanity's greatest economic power" />
        <In at={4} y={330} center>
          <div style={{width: 300, height: 300, borderRadius: 150, background: P.goldL, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Li n="brain" s={190} c={GOLD} sw={3} />
          </div>
        </In>
        <In at={t} y={690} center>
          <H s={84}>Human Intelligence</H>
        </In>
      </>
    );
  }
  const card = (k: string, t: string, n: LI, c: string, a: number, tag: string, ta: number, y: number) => (
    <In at={a} y={y}>
      <Card pad="26px 30px" style={{display: 'flex', alignItems: 'center', gap: 24, borderLeft: `10px solid ${c}`}}>
        <LBadge n={n} c={c} bg={c === GOLD ? P.goldL : P.navyL} s={110} />
        <div style={{flex: 1}}>
          <Kick s={22} c={GREY}>
            {k}
          </Kick>
          <T en s={46} w={800}>
            {t}
          </T>
        </div>
        <div style={{opacity: ramp(f, ta, ta + 10)}}>
          <Pill c={c === GOLD ? R : NAVY} s={22}>
            {tag}
          </Pill>
        </div>
      </Card>
    </In>
  );
  if (st === 4) {
    const tI = at('Intelligence');
    const tW = at('Wealth');
    return (
      <>
        <Bar k={K} t="Intelligence: cheaper, accessible to all?" />
        <div style={{position: 'absolute', left: 60, top: 330, opacity: ramp(f, 0, 12)}}>
          <Net p={ramp(f, tI - 6, tI + 50)} f={f} w={420} />
        </div>
        <div style={{position: 'absolute', left: 560, top: 360, width: 390, display: 'flex', flexDirection: 'column', gap: 18}}>
          <In at={at('सस्तो')} x={0} y={0} w={390} style={{position: 'relative'}}>
            <Pill c={G} s={30}>
              Cheaper
            </Pill>
          </In>
          <In at={at('सर्वसुलभ')} x={0} y={0} w={390} style={{position: 'relative'}}>
            <Pill c={G} s={30}>
              Accessible to all
            </Pill>
          </In>
          <In at={at('सर्वसुलभ') + 10} x={0} y={0} w={390} style={{position: 'relative'}}>
            <T en s={22} c={GREY} w={700} style={{whiteSpace: 'normal'}}>
              Possible, not certain
            </T>
          </In>
        </div>
        <In at={tW} y={690}>
          <div style={{padding: '22px 30px', borderRadius: 22, background: NAVY}}>
            <Num s={62} c={W} style={{whiteSpace: 'normal'}}>
              WHO WILL OWN THE <span style={{color: GOLD2}}>WEALTH?</span>
            </Num>
          </div>
        </In>
      </>
    );
  }
  return (
    <>
      <Bar k={K} t="From muscle to mind" />
      {card('INDUSTRIAL REVOLUTION', 'Physical Labour', 'gear', NAVY, on(2, 'औद्योगिक') - 4, 'Replaced', on(2, 'विकल्प'), 330)}
      <In at={on(3, 'AI') - 8} y={560} center>
        <svg width={60} height={80} viewBox="0 0 60 80">
          <path d="M30 4v64M12 50l18 20 18-20" fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </In>
      {card('AI REVOLUTION', 'Intellectual Labour', 'brain', GOLD, on(3, 'AI'), 'Challenged', on(3, 'चुनौती'), 670)}
    </>
  );
};

// ================= 3. the economics of automation =================
const Dots: React.FC<{n: number; kept: number; showAt: number; cutAt: number; redAt: number}> = ({n, kept, showAt, cutAt, redAt}) => {
  const {f} = useStep();
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 34px)', gap: 8}}>
      {Array.from({length: n}).map((_, i) => {
        const appear = ramp(f, showAt + i * 0.35, showAt + i * 0.35 + 6);
        const isCut = i >= kept;
        const cut = isCut ? ramp(f, cutAt + (i - kept) * 0.3, cutAt + (i - kept) * 0.3 + 8) : 0;
        const red = isCut ? ramp(f, redAt, redAt + 12) : 0;
        const col = red > 0 ? R : NAVY;
        return (
          <div key={i} style={{width: 34, height: 34, opacity: appear * (1 - cut * 0.75 + red * 0.75)}}>
            <svg width={34} height={34} viewBox="0 0 34 34">
              <circle cx={17} cy={11} r={7} fill={cut > 0.5 && red === 0 ? 'none' : col} stroke={col} strokeWidth={2} />
              <path d="M5 33c0-8 5-13 12-13s12 5 12 13z" fill={cut > 0.5 && red === 0 ? 'none' : col} stroke={col} strokeWidth={2} />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

const Auto: React.FC = () => {
  const {on, st, f, at} = useStep();
  const tShow = on(1, 'एक');
  const tPay = on(1, 'पचास');
  const tCut = on(2, 'तीस');
  const tAI = on(2, 'दस');
  const tSave = on(3, 'पच्चीस');
  const tRed = on(4, 'सत्तरी');
  const tDisp = on(4, 'पैंतीस');
  const BARH = 300;
  return (
    <>
      <Bar k="THE ECONOMICS OF AUTOMATION" t="One company, before and after AI" />
      {/* staff grid */}
      <div style={{position: 'absolute', left: 60, top: 300}}>
        <Dots n={100} kept={30} showAt={tShow} cutAt={tCut} redAt={tRed} />
      </div>
      {/* right column: staff count + payroll */}
      <div style={{position: 'absolute', left: 520, top: 300, width: 430, display: 'flex', flexDirection: 'column', gap: 16}}>
        <In at={tShow} x={0} y={0} w={430} style={{position: 'relative'}}>
          <Card pad="18px 24px">
            <Kick s={20} c={GREY}>
              EMPLOYEES
            </Kick>
            <Num s={64}>
              {f < tCut ? '100' : f < tCut + 20 ? String(Math.round(100 - 70 * ramp(f, tCut, tCut + 20))) : '30'}
              {f >= tCut && (
                <span style={{fontSize: 30, color: GREY}}>
                  {' '}
                  of 100
                </span>
              )}
            </Num>
          </Card>
        </In>
        <In at={tPay} x={0} y={0} w={430} style={{position: 'relative'}}>
          <Card pad="18px 24px">
            <Kick s={20} c={GREY}>
              {f < tCut ? 'MONTHLY PAYROLL COST' : 'REVISED PAYROLL'}
            </Kick>
            {f < tCut ? <Count a={tPay} v={5000000} s={52} pre="NPR " /> : <Count a={tCut} v={1500000} s={52} pre="NPR " />}
            <T en s={20} c={GREY} w={700}>
              {f < tCut ? '100 × NPR 50,000 (assumed avg. salary)' : '30 × NPR 50,000'}
            </T>
          </Card>
        </In>
        <In at={tAI} x={0} y={0} w={430} style={{position: 'relative'}}>
          <Card pad="18px 24px" accent={GOLD} style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <LBadge n="chip" c={GOLD} bg={P.goldL} s={70} />
            <div>
              <Kick s={20} c={GREY}>
                AI OPERATING COST
              </Kick>
              <Count a={tAI} v={1000000} s={44} pre="NPR " />
            </div>
          </Card>
        </In>
      </div>
      {/* step 3: before / after bars */}
      {st >= 3 && (
        <div style={{position: 'absolute', left: 60, top: 760, width: 890, height: 400}}>
          {[
            {l: 'BEFORE AI', v: 50, c: NAVY},
            {l: 'AFTER AI', v: 25, c: NAVY},
          ].map((b, i) => {
            const h = ramp(f, tSave - 10 + i * 8, tSave + 14 + i * 8) * (b.v / 50) * BARH;
            return (
              <div key={b.l} style={{position: 'absolute', left: i * 240, bottom: 40, width: 190, height: h, borderRadius: '12px 12px 0 0', overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
                {i === 1 ? (
                  <>
                    <div style={{flex: 10, background: GOLD, color: W, fontFamily: 'Inter', fontWeight: 800, fontSize: 18, padding: 6}}>AI 10 L</div>
                    <div style={{flex: 15, background: NAVY, color: W, fontFamily: 'Inter', fontWeight: 800, fontSize: 18, padding: 6}}>Payroll 15 L</div>
                  </>
                ) : (
                  <div style={{flex: 1, background: NAVY, color: W, fontFamily: 'Inter', fontWeight: 800, fontSize: 18, padding: 6}}>Payroll 50 L</div>
                )}
              </div>
            );
          })}
          {['BEFORE AI · 50 LAKH', 'AFTER AI · 25 LAKH'].map((l, i) => (
            <div key={l} style={{position: 'absolute', left: i * 240, bottom: 0, width: 220, opacity: ramp(f, tSave + i * 8, tSave + 10 + i * 8)}}>
              <T en s={20} c={GREY} w={800}>
                {l}
              </T>
            </div>
          ))}
          <In at={tSave + 16} x={500} y={60} w={390}>
            <Card pad="20px 24px" accent={G} style={{background: P.greenL}}>
              <Kick s={20} c={G}>
                MONTHLY COST SAVING
              </Kick>
              <Num s={60} c={G}>
                NPR 25 LAKH
              </Num>
            </Card>
          </In>
          {st >= 4 && (
            <In at={tDisp} x={500} y={210} w={390}>
              <Card pad="20px 24px" accent={R} style={{background: P.redL}}>
                <Kick s={20} c={R}>
                  DISPLACED LABOUR INCOME
                </Kick>
                <Num s={52} c={R}>
                  NPR 35 LAKH <span style={{fontSize: 26}}>/ MONTH</span>
                </Num>
                <T en s={20} c={GREY} w={700}>
                  70 × NPR 50,000
                </T>
              </Card>
            </In>
          )}
        </div>
      )}
      {st === 4 && (
        <In at={tRed} x={60} y={735} w={420}>
          <Pill c={R} s={22}>
            70 positions displaced
          </Pill>
        </In>
      )}
      {st < 3 && (
        <In at={on(2, 'उही')} y={800}>
          <Pill c={NAVY} s={24}>
            Same work, same output
          </Pill>
        </In>
      )}
      <Src at={tShow} y={1195}>
        Illustrative Scenario | Assumed Equal Output | Implementation and severance costs excluded
      </Src>
    </>
  );
};

// ================= 4. three perspectives =================
const Persp: React.FC = () => {
  const {f, at} = useStep();
  const rows = [
    {who: 'FOR THE COMPANY', t: 'OPERATIONAL EFFICIENCY', n: 'office' as LI, c: G, a: at('कम्पनीका'), k: at('Efficiency'), up: true},
    {who: 'FOR EMPLOYEES', t: 'INCOME DISPLACEMENT', n: 'person' as LI, c: R, a: at('कर्मचारीका'), k: at('Displacement'), up: false},
    {who: 'FOR THE ECONOMY', t: 'WEALTH DISTRIBUTION', n: 'scale' as LI, c: GOLD, a: at('अर्थतन्त्रका'), k: at('Distribution'), up: null},
  ];
  return (
    <>
      <Bar k="THREE PERSPECTIVES" t="The same change, seen three ways" />
      {rows.map((r, i) => {
        const q = ramp(f, r.k, r.k + 24);
        return (
          <In key={r.t} at={r.a} y={320 + i * 280}>
            <Card pad="24px 28px" style={{display: 'flex', alignItems: 'center', gap: 22, borderLeft: `10px solid ${r.c}`}}>
              <LBadge n={r.n} c={r.c} bg={r.c + '1F'} s={104} />
              <div style={{flex: 1}}>
                <Kick s={20} c={GREY}>
                  {r.who}
                </Kick>
                <div style={{opacity: ramp(f, r.k - 4, r.k + 6)}}>
                  <T en s={40} c={r.c} w={800}>
                    {r.t}
                  </T>
                </div>
              </div>
              <svg width={150} height={110} viewBox="0 0 150 110">
                {r.up === null ? (
                  <>
                    {[
                      [20, 20], [130, 20], [75, 90],
                    ].map(([x, y], j) => (
                      <circle key={j} cx={x} cy={y} r={j === 0 ? 16 * q + 4 : 6} fill={r.c} opacity={0.3 + 0.7 * q} />
                    ))}
                    <line x1={20} y1={20} x2={130} y2={20} stroke={r.c} strokeWidth={3} strokeDasharray="4 6" opacity={q} />
                    <line x1={20} y1={20} x2={75} y2={90} stroke={r.c} strokeWidth={3} strokeDasharray="4 6" opacity={q} />
                    <line x1={130} y1={20} x2={75} y2={90} stroke={r.c} strokeWidth={3} strokeDasharray="4 6" opacity={q} />
                  </>
                ) : (
                  <Draw d={r.up ? 'M6 96L40 70L70 78L104 40L144 14' : 'M6 14L40 34L70 28L104 66L144 96'} p={q} c={r.c} sw={6} />
                )}
              </svg>
            </Card>
          </In>
        );
      })}
    </>
  );
};

// ================= 5. the economic paradox =================
const FLOW = ['PRODUCTION', 'EMPLOYMENT', 'INCOME', 'CONSUMPTION', 'BUSINESS REVENUE'];
const Paradox: React.FC = () => {
  const {on, st, f, at} = useStep();
  const K = 'THE ECONOMIC PARADOX';
  if (st === 1) {
    const cues = [at('उत्पादन'), at('रोजगारीले'), at('आम्दानी'), at('Consumption'), at('बढाउँछ')];
    const cx = 505;
    const cy = 690;
    const rad = 300;
    return (
      <>
        <Bar k={K} t="How an economy circulates" />
        <svg width={1080} height={1300} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={cx} cy={cy} r={rad} fill="none" stroke={P.line} strokeWidth={4} />
          {FLOW.map((_, i) => {
            const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
            const a1 = a0 + (2 * Math.PI) / 5;
            const q = ramp(f, cues[(i + 1) % 5] - 10, cues[(i + 1) % 5] + 6) * (i === 4 ? ramp(f, cues[4] + 6, cues[4] + 20) : 1);
            const am = a0 + (a1 - a0) * q;
            const d = `M${cx + rad * Math.cos(a0)} ${cy + rad * Math.sin(a0)} A${rad} ${rad} 0 0 1 ${cx + rad * Math.cos(am)} ${cy + rad * Math.sin(am)}`;
            return q > 0 ? <path key={i} d={d} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" /> : null;
          })}
        </svg>
        {FLOW.map((t, i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          const x = cx + rad * Math.cos(a);
          const y = cy + rad * Math.sin(a);
          const p = useIn(cues[i]);
          return (
            <div key={t} style={{position: 'absolute', left: x - 120, top: y - 34, width: 240, opacity: p, transform: `scale(${0.7 + 0.3 * p})`, display: 'flex', justifyContent: 'center'}}>
              <div style={{padding: '14px 18px', borderRadius: 16, background: i === 3 ? NAVY : W, border: `3px solid ${i === 3 ? NAVY : GOLD}`, boxShadow: '0 10px 24px rgba(15,42,74,0.1)'}}>
                <T en s={24} c={i === 3 ? W : NAVY} w={800}>
                  {t}
                </T>
              </div>
            </div>
          );
        })}
      </>
    );
  }
  if (st === 2) {
    const tP = at('बढायो');
    const tD = at('घट्यो');
    const tB = at('किन्छ');
    const up = ramp(f, tP, tP + 20);
    const dn = ramp(f, tD, tD + 20);
    return (
      <>
        <Bar k={K} t="If output rises but purchasing power falls" />
        <div style={{position: 'absolute', left: 60, top: 320, width: 890, display: 'flex', gap: 30}}>
          {[
            {l: 'PRODUCTION', c: G, n: 'factory' as LI, q: up, sign: '▲', a: tP},
            {l: 'PURCHASING POWER', c: R, n: 'wallet' as LI, q: dn, sign: '▼', a: at('Purchasing')},
          ].map((b) => (
            <In key={b.l} at={b.a} x={0} y={0} w={430} style={{position: 'relative'}}>
              <Card pad="24px 24px" accent={b.c} style={{height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <LBadge n={b.n} c={b.c} bg={b.c + '1F'} s={96} />
                <T en s={26} w={800} style={{marginTop: 12}}>
                  {b.l}
                </T>
                <div style={{flex: 1, display: 'flex', alignItems: 'flex-end', gap: 12, marginTop: 10}}>
                  {[0, 1, 2, 3].map((j) => {
                    const base = b.c === G ? 40 + j * 30 * b.q : 130 - j * 30 * b.q;
                    return <div key={j} style={{width: 44, height: base, background: b.c, opacity: 0.35 + j * 0.2, borderRadius: '6px 6px 0 0'}} />;
                  })}
                </div>
              </Card>
            </In>
          ))}
        </div>
        <In at={tB} y={760}>
          <Card pad="22px 28px" style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{display: 'flex', flexWrap: 'wrap', width: 200, gap: 6}}>
              {Array.from({length: 9}).map((_, j) => (
                <div key={j} style={{opacity: ramp(f, tB + j * 3, tB + j * 3 + 6)}}>
                  <Li n="box" s={58} c={GREY} sw={3} />
                </div>
              ))}
            </div>
            <div style={{flex: 1}}>
              <Kick s={20} c={GREY}>
                UNSOLD INVENTORY
              </Kick>
              <Num s={56} style={{whiteSpace: 'normal'}}>
                Who will buy it?
              </Num>
            </div>
          </Card>
        </In>
      </>
    );
  }
  const tS = at('Supply');
  const tD = at('Demand');
  return (
    <>
      <Bar k={K} t="Supply and demand are different problems" />
      <div style={{position: 'absolute', left: 60, top: 320, width: 890, display: 'flex', gap: 30}}>
        {[
          {l: 'SUPPLY', c: G, s: '↑', a: tS},
          {l: 'DEMAND', c: R, s: '↓', a: tD},
        ].map((b) => (
          <In key={b.l} at={b.a} x={0} y={0} w={430} style={{position: 'relative'}}>
            <div style={{height: 300, borderRadius: 26, background: b.c + '14', border: `3px solid ${b.c}55`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <Num s={150} c={b.c}>
                {b.s}
              </Num>
              <Num s={56} c={b.c}>
                {b.l}
              </Num>
            </div>
          </In>
        ))}
      </div>
      <Concl at={at('गर्दैन') - 4} y={680}>
        MORE PRODUCTION DOES NOT GUARANTEE MORE PROSPERITY
      </Concl>
      <Src at={at('गर्दैन') + 8} y={860}>
        A conditional scenario, not an inevitable outcome.
      </Src>
    </>
  );
};

// ================= 6. the future of wealth =================
const Wealth: React.FC = () => {
  const {on, st, f, at} = useStep();
  const K = 'THE FUTURE OF WEALTH';
  if (st === 1) {
    const items = [
      {n: 'code' as LI, t: 'New jobs', a: at('रोजगारी')},
      {n: 'chart' as LI, t: 'Lower production cost', a: at('लागत')},
      {n: 'flask' as LI, t: 'Faster scientific research', a: at('अनुसन्धानलाई')},
    ];
    return (
      <>
        <Bar k={K} t="What AI could make possible" />
        {items.map((it, i) => (
          <In key={it.t} at={it.a} y={320 + i * 200}>
            <Card pad="22px 26px" style={{display: 'flex', alignItems: 'center', gap: 22, borderLeft: `10px solid ${G}`}}>
              <LBadge n={it.n} c={G} bg={P.greenL} s={96} />
              <T en s={40} w={800}>
                {it.t}
              </T>
            </Card>
          </In>
        ))}
      </>
    );
  }
  if (st === 2) {
    const t = at('वितरण');
    const q = ramp(f, t - 6, t + 30);
    return (
      <>
        <Bar k={K} t="The open question" />
        <svg width={1080} height={900} style={{position: 'absolute', left: 0, top: 260}}>
          <circle cx={505} cy={150} r={70} fill={P.goldL} stroke={GOLD} strokeWidth={5} opacity={ramp(f, 0, 10)} />
          <text x={505} y={162} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={30} fill={GOLD} opacity={ramp(f, 0, 10)}>
            GAINS
          </text>
          {[180, 505, 830].map((x, i) => (
            <g key={x}>
              <Draw d={`M505 220 C505 330 ${x} 300 ${x} 420`} p={q} c={GOLD} sw={5} />
              <circle cx={x} cy={470} r={50} fill={W} stroke={NAVY} strokeWidth={4} opacity={ramp(q, 0.8, 1)} />
              <text x={x} y={488} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={48} fill={NAVY} opacity={ramp(q, 0.8, 1)}>
                ?
              </text>
            </g>
          ))}
        </svg>
        <In at={t} y={820} center>
          <Num s={58} style={{whiteSpace: 'normal', textAlign: 'center'}}>
            HOW WILL THE GAINS BE <span style={{color: GOLD}}>DISTRIBUTED?</span>
          </Num>
        </In>
      </>
    );
  }
  const labour = (
    <In at={on(3, 'Labour')} y={320}>
      <Card pad="24px 28px" style={{display: 'flex', alignItems: 'center', gap: 22, borderLeft: `10px solid ${NAVY}`}}>
        <LBadge n="person" s={96} />
        <div style={{flex: 1}}>
          <T en s={40} w={800}>
            LABOUR INCOME
          </T>
          <T en s={24} c={GREY} w={700}>
            Time and skills exchanged for a salary
          </T>
        </div>
        <Pill c={NAVY} s={22}>
          Today: most people
        </Pill>
      </Card>
    </In>
  );
  if (st === 3) return (
    <>
      <Bar k={K} t="Where income comes from" />
      {labour}
    </>
  );
  const own = [
    {n: 'chip' as LI, t: 'AI', a: at('AI')},
    {n: 'gear' as LI, t: 'Technology', a: at('Technology')},
    {n: 'factory' as LI, t: 'Productive Assets', a: at('Productive')},
  ];
  return (
    <>
      <Bar k={K} t="Where income comes from" />
      {labour}
      <In at={at('Ownership') - 6} y={530}>
        <Card pad="24px 28px" accent={GOLD} style={{borderLeft: `10px solid ${GOLD}`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <LBadge n="key" c={GOLD} bg={P.goldL} s={96} />
            <div style={{flex: 1}}>
              <div style={{opacity: ramp(f, at('Capital') - 4, at('Capital') + 8)}}>
                <T en s={40} c={GOLD} w={800}>
                  CAPITAL INCOME
                </T>
              </div>
              <T en s={24} c={GREY} w={700}>
                Profits and dividends from ownership
              </T>
            </div>
          </div>
        </Card>
      </In>
      <div style={{position: 'absolute', left: 60, top: 740, width: 890, display: 'flex', gap: 18}}>
        {own.map((o) => (
          <In key={o.t} at={o.a} x={0} y={0} w={284} style={{position: 'relative'}}>
            <Card pad="16px 14px" style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <Li n={o.n} s={46} c={GOLD} />
              <T en s={24} w={800} style={{whiteSpace: 'normal'}}>
                {o.t}
              </T>
            </Card>
          </In>
        ))}
      </div>
      <Concl at={at('महत्त्वपूर्ण')} y={900}>
        LABOUR INCOME + GROWING IMPORTANCE OF CAPITAL OWNERSHIP
      </Concl>
      <Src at={at('महत्त्वपूर्ण') + 10} y={1060}>
        Labour income does not disappear; ownership may matter more.
      </Src>
    </>
  );
};

// ================= 7. rethinking capitalism =================
const Policy: React.FC = () => {
  const {at} = useStep();
  const cards = [
    {t: 'UNIVERSAL BASIC INCOME', d: 'Regular citizen income', n: 'wallet' as LI, a: at('Universal')},
    {t: 'PROFIT SHARING', d: 'Participation in economic gains', n: 'shares' as LI, a: at('Profit')},
    {t: 'CAPITAL-BASED TAXATION', d: 'Taxation of capital and wealth', n: 'scale' as LI, a: at('Capital')},
  ];
  return (
    <>
      <Bar k="RETHINKING CAPITALISM" t="Ideas in the debate" />
      {cards.map((c, i) => (
        <In key={c.t} at={c.a} y={320 + i * 200}>
          <Card pad="22px 26px" style={{display: 'flex', alignItems: 'center', gap: 22, borderLeft: `10px solid ${GOLD}`}}>
            <LBadge n={c.n} c={GOLD} bg={P.goldL} s={96} />
            <div>
              <T en s={36} w={800}>
                {c.t}
              </T>
              <T en s={24} c={GREY} w={700}>
                {c.d}
              </T>
            </div>
          </Card>
        </In>
      ))}
      <Concl at={at('बहस')} y={950}>
        DEBATED POSSIBILITIES, NOT GUARANTEED SOLUTIONS
      </Concl>
    </>
  );
};

// ================= 8. Nepal in the AI era =================
const NepalShape: React.FC<{p: number; w: number; fill?: number}> = ({p, w, fill = 0}) => (
  <svg width={w} height={w * (460 / 805)} viewBox="-3 -3 806 461">
    <path d={NEPAL_PATH} fill={GOLD} fillOpacity={0.12 * fill} stroke="none" />
    <Draw d={NEPAL_PATH} p={p} c={GOLD} sw={4} />
  </svg>
);
const Nepal: React.FC = () => {
  const {on, st, f, at} = useStep();
  const K = 'NEPAL IN THE AI ERA';
  if (st === 1) {
    const t = at('नेपालका');
    return (
      <>
        <Bar k={K} t="A more serious question for Nepal" />
        <div style={{position: 'absolute', left: 90, top: 330}}>
          <NepalShape p={ramp(f, t - 4, t + 40)} w={830} fill={ramp(f, t + 30, t + 50)} />
        </div>
        <In at={at('गम्भीर')} y={830} center>
          <H s={70}>Nepal</H>
        </In>
      </>
    );
  }
  if (st === 2) {
    const tL = at('श्रम');
    const tRm = at('Remittance');
    const tC = at('Competitive');
    const q1 = ramp(f, tL, tL + 20);
    const q2 = ramp(f, tRm, tRm + 20);
    return (
      <>
        <Bar k={K} t="An economy built on labour and remittance" />
        <div style={{position: 'absolute', left: 300, top: 320}}>
          <NepalShape p={1} w={420} fill={1} />
        </div>
        <svg width={1080} height={400} style={{position: 'absolute', left: 0, top: 300}}>
          <Draw d="M300 150 C200 120 140 140 90 200" p={q1} c={NAVY} sw={5} />
          <Draw d="M90 280 C150 330 230 320 320 260" p={q2} c={G} sw={5} />
          <Draw d="M720 150 C820 120 880 140 930 200" p={q1} c={NAVY} sw={5} />
          <Draw d="M930 280 C870 330 790 320 700 260" p={q2} c={G} sw={5} />
        </svg>
        <div style={{position: 'absolute', left: 60, top: 640, width: 890, display: 'flex', justifyContent: 'space-between'}}>
          <In at={tL} x={0} y={0} w={420} style={{position: 'relative'}}>
            <Card pad="18px 22px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Li n="plane" s={50} c={NAVY} />
              <div>
                <T en s={28} w={800}>
                  Labour out
                </T>
                <T en s={20} c={GREY} w={700}>
                  Workers abroad
                </T>
              </div>
            </Card>
          </In>
          <In at={tRm} x={0} y={0} w={420} style={{position: 'relative'}}>
            <Card pad="18px 22px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Li n="coin" s={50} c={G} />
              <div>
                <T en s={28} w={800}>
                  Remittance in
                </T>
                <T en s={20} c={GREY} w={700}>
                  Money sent home
                </T>
              </div>
            </Card>
          </In>
        </div>
        <In at={tC} y={830}>
          <div style={{padding: '24px 28px', borderRadius: 22, background: NAVY}}>
            <T en s={24} c={GOLD2} w={800}>
              IN THE AI ERA
            </T>
            <Num s={60} c={W} style={{whiteSpace: 'normal'}}>
              Competitive Advantage?
            </Num>
          </div>
        </In>
      </>
    );
  }
  const chips = [
    {t: 'Knowledge', n: 'brain' as LI, a: at('ज्ञान')},
    {t: 'Technology', n: 'code' as LI, a: at('प्रविधि')},
    {t: 'High value', n: 'bolt' as LI, a: at('उच्च')},
  ];
  return (
    <>
      <Bar k={K} t="A possible direction" />
      <In at={at('श्रम') - 4} y={320}>
        <Card pad="20px 26px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Li n="plane" s={56} c={GREY} />
          <Num s={52} c={GREY}>
            LABOUR EXPORT
          </Num>
        </Card>
      </In>
      <In at={at('ज्ञान') - 6} y={470} center>
        <svg width={60} height={70} viewBox="0 0 60 70">
          <path d="M30 4v56M12 42l18 20 18-20" fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </In>
      <In at={at('ज्ञान')} y={570}>
        <Card pad="20px 26px" accent={GOLD} style={{display: 'flex', alignItems: 'center', gap: 18, borderLeft: `10px solid ${GOLD}`}}>
          <Li n="globe" s={56} c={GOLD} />
          <Num s={52} c={NAVY}>
            KNOWLEDGE EXPORT
          </Num>
        </Card>
      </In>
      <div style={{position: 'absolute', left: 60, top: 730, width: 890, display: 'flex', gap: 18}}>
        {chips.map((c) => (
          <In key={c.t} at={c.a} x={0} y={0} w={284} style={{position: 'relative'}}>
            <Card pad="16px 14px" style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <Li n={c.n} s={46} c={GOLD} />
              <T en s={26} w={800}>
                {c.t}
              </T>
            </Card>
          </In>
        ))}
      </div>
      <Concl at={at('अघि')} y={890}>
        NEPAL&apos;S NEXT ECONOMIC TRANSFORMATION?
      </Concl>
    </>
  );
};

// ================= 9. the meaning of human existence =================
const Phil: React.FC = () => {
  const {st, f, at} = useStep();
  const K = 'THE MEANING OF HUMAN EXISTENCE';
  if (st === 1) {
    const t = at('दार्शनिक');
    return (
      <>
        <In at={4} y={300}>
          <Kick s={26}>BEYOND ECONOMICS</Kick>
        </In>
        <In at={t - 4} y={360}>
          <H s={110}>A philosophical question</H>
        </In>
        <div style={{position: 'absolute', left: 60, top: 640, width: 890 * ramp(f, t, t + 30), height: 3, background: GOLD}} />
      </>
    );
  }
  if (st === 2) {
    const chips = [
      {t: 'Calculates better', a: at('गणना')},
      {t: 'Analyses better', a: at('विश्लेषण')},
      {t: 'Does more work', a: at('धेरै')},
    ];
    return (
      <>
        <Bar k={K} t="If AI can do more than us" />
        <div style={{position: 'absolute', left: 70, top: 330, opacity: ramp(f, 0, 12)}}>
          <Li n="person" s={240} c={NAVY} sw={2.4} />
        </div>
        <div style={{position: 'absolute', left: 430, top: 320, opacity: ramp(f, 0, 12)}}>
          <Net p={ramp(f, 0, 50)} f={f} w={500} c={GREY} />
        </div>
        <div style={{position: 'absolute', left: 60, top: 760, width: 890, display: 'flex', gap: 16}}>
          {chips.map((c) => (
            <In key={c.t} at={c.a} x={0} y={0} w={286} style={{position: 'relative'}}>
              <Pill c={NAVY} s={24}>
                {c.t}
              </Pill>
            </In>
          ))}
        </div>
        <In at={at('उद्देश्य') - 4} y={860}>
          <H s={74}>
            What is the <span style={{color: GOLD}}>purpose</span> of human life?
          </H>
        </In>
      </>
    );
  }
  if (st === 3) {
    const t = at('Productivity');
    return (
      <>
        <Bar k={K} t="Is a person's worth only their output?" />
        <div style={{position: 'absolute', left: 60, top: 330, width: 890, display: 'flex', justifyContent: 'space-between'}}>
          {[
            {n: 'house' as LI, t: 'Family'},
            {n: 'heart' as LI, t: 'Compassion'},
            {n: 'person' as LI, t: 'Relationships'},
            {n: 'brain' as LI, t: 'Creativity'},
          ].map((x, i) => (
            <In key={x.t} at={2 + i * 6} x={0} y={0} w={205} style={{position: 'relative'}}>
              <Card pad="20px 10px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
                <Li n={x.n} s={64} c={GOLD} />
                <T en s={24} w={800}>
                  {x.t}
                </T>
              </Card>
            </In>
          ))}
        </div>
        <In at={t - 4} y={600}>
          <H s={84}>
            Human worth <span style={{color: GOLD}}>=</span> Productivity<span style={{color: GOLD}}>?</span>
          </H>
        </In>
      </>
    );
  }
  const tI = at('Intelligence');
  const tW = at('Wisdom');
  const tS = at('एउटै');
  return (
    <>
      <Bar k={K} t="Two different things?" />
      <div style={{position: 'absolute', left: 60, top: 330, width: 890, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <In at={tI} x={0} y={0} w={380} style={{position: 'relative'}}>
          <Card pad="30px 24px" style={{textAlign: 'center', height: 330}}>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <LBadge n="chip" s={110} />
            </div>
            <Num s={44} style={{marginTop: 16}}>
              INTELLIGENCE
            </Num>
            <T en s={24} c={GREY} w={700} style={{marginTop: 6}}>
              Problem-solving capability
            </T>
          </Card>
        </In>
        <div style={{opacity: ramp(f, tS, tS + 10)}}>
          <Num s={110} c={GOLD}>
            ≠
          </Num>
        </div>
        <In at={tW} x={0} y={0} w={380} style={{position: 'relative'}}>
          <Card pad="30px 24px" accent={GOLD} style={{textAlign: 'center', height: 330}}>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <LBadge n="scale" c={GOLD} bg={P.goldL} s={110} />
            </div>
            <Num s={44} c={GOLD} style={{marginTop: 16}}>
              WISDOM
            </Num>
            <T en s={24} c={GREY} w={700} style={{marginTop: 6}}>
              Responsible judgement
            </T>
          </Card>
        </In>
      </div>
      <In at={tS + 6} y={740} center>
        <H s={80}>
          Intelligence <span style={{color: GOLD}}>≠</span> Wisdom
        </H>
      </In>
    </>
  );
};

// ================= 10. the defining question =================
const Own: React.FC = () => {
  const {st, f, at} = useStep();
  const K = 'THE DEFINING QUESTION';
  if (st === 1) {
    const t = at('मुक्त');
    return (
      <>
        <Bar k={K} t="Freedom from work" />
        <div style={{position: 'absolute', left: 560, top: 330, display: 'grid', gridTemplateColumns: 'repeat(3, 120px)', gap: 12}}>
          {Array.from({length: 9}).map((_, i) => (
            <div key={i} style={{width: 120, height: 90, borderRadius: 12, border: `3px solid ${P.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - ramp(f, t + i * 2, t + 20 + i * 2) * 0.6}}>
              <Li n="gear" s={46} c={GREY} />
            </div>
          ))}
        </div>
        <In at={at('मानिसलाई') - 4} y={330} x={60} w={460}>
          <H s={90}>Free from work?</H>
        </In>
      </>
    );
  }
  if (st === 2) {
    const tB = at('बाध्यताबाट');
    const tS = at('संरचनामा');
    return (
      <>
        <Bar k={K} t="But free from economic need?" />
        <div style={{position: 'absolute', left: 60, top: 320, width: 890, display: 'flex', gap: 30}}>
          {[
            {t: 'FINANCIAL FREEDOM', c: G, n: 'key' as LI},
            {t: 'FINANCIAL INSECURITY', c: R, n: 'wallet' as LI},
          ].map((b, i) => (
            <In key={b.t} at={tB + i * 8} x={0} y={0} w={430} style={{position: 'relative'}}>
              <Card pad="28px 20px" accent={b.c} style={{textAlign: 'center', background: b.c + '10'}}>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                  <LBadge n={b.n} c={b.c} bg={W} s={110} />
                </div>
                <T en s={32} c={b.c} w={800} style={{marginTop: 14}}>
                  {b.t}
                </T>
              </Card>
            </In>
          ))}
        </div>
        <Concl at={tS} y={720}>
          IT DEPENDS ON OUR ECONOMIC STRUCTURE
        </Concl>
      </>
    );
  }
  if (st === 3) {
    const tB = at('बुद्धिमान');
    const tH = at('होइन');
    const x = ramp(f, tH, tH + 10);
    return (
      <>
        <Bar k={K} t="The biggest question of the future" />
        <div style={{position: 'absolute', left: 290, top: 300, opacity: ramp(f, 0, 12)}}>
          <Net p={ramp(f, 0, 40)} f={f} w={430} />
        </div>
        <In at={tB - 6} y={700}>
          <div style={{position: 'relative', alignSelf: 'flex-start'}}>
            <H s={72}>How intelligent will AI become?</H>
            <div style={{position: 'absolute', left: 0, top: '50%', height: 6, width: `${x * 100}%`, background: R, borderRadius: 3}} />
          </div>
          <div style={{opacity: x, marginTop: 14}}>
            <Pill c={R} s={26}>
              Not the biggest question
            </Pill>
          </div>
        </In>
      </>
    );
  }
  const words = [
    {t: 'OWNERSHIP', a: at('स्वामित्व')},
    {t: 'WEALTH', a: at('सम्पत्ति')},
    {t: 'DISTRIBUTION', a: at('वितरण')},
  ];
  const last = at('हो');
  return (
    <>
      <Bar k={K} t="The real question" />
      {words.map((w, i) => (
        <In key={w.t} at={w.a} y={320 + i * 150}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 12, height: 100, background: i === 0 ? GOLD : NAVY, borderRadius: 6}} />
            <Num s={100} c={i === 0 ? GOLD : NAVY}>
              {w.t}
            </Num>
          </div>
        </In>
      ))}
      <In at={last - 6} y={800}>
        <div style={{padding: '26px 30px', borderRadius: 22, background: NAVY}}>
          <T en s={30} c="#C8D3E3" w={800} style={{whiteSpace: 'normal'}}>
            THE FUTURE IS NOT JUST ABOUT INTELLIGENCE.
          </T>
          <Num s={58} c={GOLD2} style={{whiteSpace: 'normal', marginTop: 6}}>
            IT IS ABOUT OWNERSHIP.
          </Num>
        </div>
      </In>
    </>
  );
};

// ================= 11. conclusion =================
const End: React.FC = () => {
  const {st, f, at} = useStep();
  if (st === 1) {
    const t = at('संसार');
    return (
      <>
        <div style={{position: 'absolute', left: 290, top: 260, opacity: ramp(f, 0, 14)}}>
          <svg width={500} height={500} viewBox="0 0 500 500">
            <circle cx={250} cy={250} r={190} fill="none" stroke={NAVY} strokeWidth={4} />
            <ellipse cx={250} cy={250} rx={80} ry={190} fill="none" stroke={NAVY} strokeWidth={3} opacity={0.5} />
            <path d="M60 250h380M80 160h340M80 340h340" stroke={NAVY} strokeWidth={3} opacity={0.4} />
            <g transform={`rotate(${f * 0.4} 250 250)`}>
              <ellipse cx={250} cy={250} rx={235} ry={90} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="6 10" />
              {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx={250 + 235 * Math.cos((a * Math.PI) / 180)} cy={250 + 90 * Math.sin((a * Math.PI) / 180)} r={9} fill={GOLD} />
              ))}
            </g>
          </svg>
        </div>
        <In at={t - 4} y={800} center>
          <H s={78}>AI can change the world</H>
        </In>
      </>
    );
  }
  if (st === 2) {
    const tG = at('स्वर्णिम');
    const tE = at('असमानताको');
    return (
      <>
        <div style={{position: 'absolute', left: 60, top: 260, width: 890, display: 'flex', gap: 24}}>
          {[
            {k: 'FUTURE A', t: 'GOLDEN AGE OF PROSPERITY', c: GOLD, bg: P.goldL, n: 'chart' as LI, a: tG},
            {k: 'FUTURE B', t: 'A NEW EMPIRE OF INEQUALITY', c: R, bg: P.redL, n: 'scale' as LI, a: tE},
          ].map((b) => (
            <In key={b.t} at={b.a} x={0} y={0} w={433} style={{position: 'relative'}}>
              <div style={{height: 520, borderRadius: 26, background: b.bg, border: `3px solid ${b.c}55`, padding: 30, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                <Kick s={22} c={b.c}>
                  {b.k}
                </Kick>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                  <Li n={b.n} s={150} c={b.c} sw={3} />
                </div>
                <Num s={44} c={b.c} style={{whiteSpace: 'normal'}}>
                  {b.t}
                </Num>
              </div>
            </In>
          ))}
        </div>
      </>
    );
  }
  if (st === 3) {
    const t = at('विवेकको');
    return (
      <>
        <div style={{position: 'absolute', left: 60, top: 260, width: 890, display: 'flex', gap: 24, opacity: 1 - ramp(f, 0, 30) * 0.8}}>
          <div style={{flex: 1, height: 300, borderRadius: 26, background: P.goldL}} />
          <div style={{flex: 1, height: 300, borderRadius: 26, background: P.redL}} />
        </div>
        <div style={{position: 'absolute', left: 405, top: 270, opacity: ramp(f, 6, 24)}}>
          <Li n="person" s={270} c={NAVY} sw={2.4} />
        </div>
        <In at={t - 4} y={600} x={480} w={470}>
          <H s={76}>
            Human <span style={{color: GOLD}}>judgement</span> decides.
          </H>
        </In>
      </>
    );
  }
  const last = at('Numbers') + 24;
  const end = ramp(f, last, last + 12);
  return (
    <>
      <In at={at('Growth') - 6} x={500} y={260} w={450} center>
        <Img src={staticFile('brand/logo.png')} style={{width: 240, height: 240}} />
        <T en s={42} w={800} style={{marginTop: 16}}>
          GROWTH GRANTHA
        </T>
      </In>
      <In at={at('Beyond') - 4} x={500} y={600} w={450} center>
        <H s={46} c={GOLD} style={{whiteSpace: 'nowrap'}}>
          Beyond the Numbers
        </H>
      </In>
      <EndCard p={end} />
    </>
  );
};

export const AIECO_SCENES: Record<string, React.FC> = {
  'ai-hook': Hook,
  'ai-rev': Rev,
  'ai-auto': Auto,
  'ai-persp': Persp,
  'ai-paradox': Paradox,
  'ai-wealth': Wealth,
  'ai-policy': Policy,
  'ai-nepal': Nepal,
  'ai-phil': Phil,
  'ai-own': Own,
  'ai-end': End,
};
