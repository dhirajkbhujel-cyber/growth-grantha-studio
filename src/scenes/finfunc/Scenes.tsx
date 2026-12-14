import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Art} from '../../components/Art';
import {EndCard} from '../../components/EndCard';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {Sfx, SfxName} from '../../components/ui';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';
import {Arrow, Bg, BG1, Box, CHAMP, CX, F, GOLD, IVORY, Kicker, MUTED, NEG, POS, SAGE, Svg, T} from '../ham/Scenes';

/**
 * FINANCE OFFICER कि ACCOUNTANT? - ff-* (21 boards over 32 sentences). Green/gold documentary kit, big mobile type.
 * Illustrative case (checked): 10 staff x 160 h = 1,600 h/month; 70% routine = 1,120 h; 60% of the routine hours
 * saved = 672 h; 672 / 160 = 4.2 FTE (capacity, not payroll savings). NPR 1 crore x 12% = NPR 12,00,000 a year,
 * only if the released capital replaces 12% borrowing for a full year; automation costs not included.
 */

const useS = (st: number) => (s: number, name: SfxName, at: number, volume = 0.2) => (st === s && at < 1e8 ? <Sfx name={name} at={at} volume={volume} /> : null);
const H: React.FC<{s?: number; c?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({s = 76, c = IVORY, children, style}) => (
  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: s, color: c, lineHeight: 1.12, textAlign: 'center', whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Disc: React.FC<{at: number; y?: number; out?: number; children: React.ReactNode}> = ({at, y = 1400, out, children}) => (
  <F at={at} x={CX} y={y} dur={20} out={out}>
    <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: CHAMP, border: '1.5px solid rgba(212,175,55,0.45)', borderRadius: 10, padding: '10px 22px 4px', width: 820, textAlign: 'center', lineHeight: 1.3, background: 'rgba(6,34,27,0.85)'}}>{children}</div>
  </F>
);
const Num: React.FC<{from?: number; to: number; at: number; dur?: number; dec?: number; pre?: string; ind?: boolean}> = ({from = 0, to, at, dur = 24, dec = 0, pre = '', ind}) => {
  const f = useCurrentFrame();
  const v = interpolate(ramp(f, at, at + dur), [0, 1], [from, to]);
  const s = ind ? Math.round(v).toLocaleString('en-IN') : v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec});
  return <>{pre + s}</>;
};
/** pop-in with a small overshoot */
const Pop: React.FC<{at: number; x: number; y: number; out?: number; children: React.ReactNode}> = ({at, x, y, out, children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))});
  const o = out !== undefined ? 1 - ramp(f, out, out + 14) : 1;
  if (f < at || o <= 0.001) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * p})`, opacity: Math.min(1, p * 1.6) * o}}>{children}</div>;
};
const Check: React.FC<{s?: number; c?: string}> = ({s = 56, c = POS}) => (
  <svg width={s} height={s} viewBox="0 0 56 56">
    <circle cx={28} cy={28} r={26} fill={c} opacity={0.18} stroke={c} strokeWidth={3} />
    <path d="M15 29 L25 39 L42 19" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Cross: React.FC<{s?: number}> = ({s = 56}) => (
  <svg width={s} height={s} viewBox="0 0 56 56">
    <circle cx={28} cy={28} r={26} fill={NEG} opacity={0.18} stroke={NEG} strokeWidth={3} />
    <path d="M18 18 L38 38 M38 18 L18 38" stroke={NEG} strokeWidth={6} strokeLinecap="round" />
  </svg>
);
/** person icon; `fill` 0..1 = how much of the figure is lit (for 0.2 FTE) */
const Person: React.FC<{s?: number; c?: string; fill?: number}> = ({s = 120, c = GOLD, fill = 1}) => {
  const id = `pc${Math.round(fill * 100)}${c.slice(1)}`;
  return (
    <svg width={s * 0.7} height={s} viewBox="0 0 70 100">
      <defs>
        <clipPath id={id}>
          <rect x={0} y={100 - 100 * fill} width={70} height={100 * fill} />
        </clipPath>
      </defs>
      <g fill="rgba(245,243,233,0.12)" stroke="rgba(245,243,233,0.35)" strokeWidth={2}>
        <circle cx={35} cy={22} r={17} />
        <path d="M6 98 C6 64 18 48 35 48 C52 48 64 64 64 98 Z" />
      </g>
      <g fill={c} clipPath={`url(#${id})`}>
        <circle cx={35} cy={22} r={17} />
        <path d="M6 98 C6 64 18 48 35 48 C52 48 64 64 64 98 Z" />
      </g>
    </svg>
  );
};
const Down: React.FC<{y: number; p: number; h?: number}> = ({y, p, h = 50}) => (
  <Svg>
    <Arrow x1={CX} y1={y} x2={CX} y2={y + h} p={p} w={5} />
  </Svg>
);

// ------------------------------------------------------------ 1. hook (s01)
const FfHook: React.FC = () => {
  const {f, at} = useBoard(1);
  const tO = at('Officer');
  const tA = at('Accountant');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={tO - 6} volume={0.14} />
      <Sfx name="impact" at={tA + 2} volume={0.18} />
      <F at={0} x={CX} y={480} dur={14}>
        <div style={{borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', transform: `scale(${1.04 - 0.04 * ramp(f, 0, 90)})`}}>
          <Art name="scenes/owner_dilemma" w={930} />
        </div>
      </F>
      <F at={tO - 8} x={CX} y={880} dur={12}>
        <H s={98}>FINANCE OFFICER</H>
      </F>
      <F at={tO + 6} x={CX} y={995} dur={10}>
        <H s={76} c={GOLD}>
          कि
        </H>
      </F>
      <F at={tA - 4} x={CX} y={1110} dur={10}>
        <div style={{transform: `scale(${1.12 - 0.12 * ramp(f, tA - 4, tA + 10)})`}}>
          <H s={104}>ACCOUNTANT?</H>
        </div>
      </F>
      <Pop at={tA + 4} x={CX} y={1320}>
        <Art name="icons/question_gold" h={210} float={3} />
      </Pop>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. designation != function (s02)
const FfDesig: React.FC = () => {
  const {f, at} = useBoard(2);
  const tP = at('पद');
  const tK = at('काम');
  const tC = at('छैन');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh_lo" at={tK - 4} volume={0.14} />
      <Sfx name="tick" at={tC} volume={0.16} />
      <Kicker>TITLE vs WORK</Kicker>
      <F at={tP} x={270} y={620}>
        <Box w={420} h={420} gold style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18}}>
          <T s={30} c={SAGE} style={{letterSpacing: 3}}>
            DESIGNATION
          </T>
          {['Finance Manager', 'Finance Officer'].map((t, i) => (
            <div key={t} style={{background: 'linear-gradient(180deg,#E9D28A,#B8912B)', color: '#1E2A22', fontFamily: FONT, fontWeight: 800, fontSize: 36, padding: '12px 22px 4px', borderRadius: 8, boxShadow: '0 8px 18px rgba(0,0,0,0.35)', opacity: ramp(f, tP + 4 + i * 8, tP + 16 + i * 8)}}>
              {t}
            </div>
          ))}
        </Box>
      </F>
      <Pop at={tK} x={CX} y={620}>
        <H s={150} c={GOLD}>
          ≠
        </H>
      </Pop>
      <F at={tK + 4} x={760} y={620}>
        <Box w={420} h={420} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
          <T s={30} c={SAGE} style={{letterSpacing: 3}}>
            FUNCTION
          </T>
          <Art name="icons/gears" h={190} />
          <T s={40}>Actual Work</T>
        </Box>
      </F>
      <F at={Math.min(tC - 6, tK + 24)} x={CX} y={1000}>
        <H s={84}>DESIGNATION</H>
        <H s={84} c={GOLD}>
          ≠ FUNCTION
        </H>
      </F>
      <F at={Math.min(tC + 6, tK + 34)} x={CX} y={1290}>
        <Art name="characters/owner_thinking" h={300} float={2} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. accounting active / finance active? (s03-s04)
const FfActive: React.FC = () => {
  const {f, on, st} = useBoard(3);
  const S = useS(st);
  const out1 = st === 2 ? 0 : undefined;
  const tasks: [string, string, string][] = [
    ['icons/ledger_green', 'Recording', 'अभिलेख'],
    ['icons/sync_arrows', 'Reconciliation', 'मिलाउने'],
    ['icons/cash_stacks', 'Payments', 'भुक्तानी'],
    ['icons/receipt_percent', 'Tax', 'कर'],
    ['icons/report_chart', 'Reporting', 'Statement'],
  ];
  const tS = on(1, 'सक्रिय', 1, -6);
  const tQ = on(2, 'Finance', 1, -4);
  return (
    <AbsoluteFill>
      <Bg />
      {tasks.map(([, l, w]) => (
        <React.Fragment key={l}>{S(1, 'tick', on(1, w), 0.16)}</React.Fragment>
      ))}
      {S(1, 'ding', tS + 4, 0.12)}
      {S(2, 'swoosh', 0, 0.14)}
      {st === 1 && <Kicker>ACCOUNTING FUNCTION</Kicker>}
      <F at={st === 1 ? 2 : -60} x={CX} y={540} out={out1}>
        <div style={{borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <Art name="scenes/team_paperwork" w={640} />
        </div>
      </F>
      {tasks.map(([img, l, w], i) => (
        <F key={l} at={on(1, w, 1, -4)} x={i < 3 ? 70 : 540} y={890 + (i % 3) * 130} anchor="left" out={out1}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Art name={img} h={104} />
            <T s={46}>{l}</T>
          </div>
        </F>
      ))}
      <F at={tS} x={CX} y={1310} out={out1}>
        <Box w={860} gold pad="22px 30px 14px" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, transform: `scale(${1.06 - 0.06 * ramp(f, tS, tS + 14)})`}}>
          <Check s={64} />
          <T s={50}>
            ACCOUNTING FUNCTION: <span style={{color: POS}}>ACTIVE</span>
          </T>
        </Box>
      </F>
      {st === 2 && (
        <>
          <F at={tQ - 4} x={CX} y={560}>
            <Art name="icons/question_gold" h={300} float={3} />
          </F>
          <F at={tQ} x={CX} y={900}>
            <H s={70} c={SAGE}>
              IS YOUR
            </H>
            <H s={96} c={GOLD}>
              FINANCE FUNCTION
            </H>
            <H s={96}>ACTIVE?</H>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4-6. accounting vs finance (s05-s10)
type Side = {img: string; panel?: boolean; lines: string[]; sub: string};
const VsBoard: React.FC<{first: number; n: number; a: Side; b: Side}> = ({first, n, a, b}) => {
  const {f, on, st} = useBoard(first);
  const S = useS(st);
  const tB = on(2, 'Finance', 1, -2);
  const dim = st === 2 ? 1 - 0.4 * ramp(f, tB, tB + 16) : 1;
  const card = (s: Side, gold: boolean, tag: string, y: number, at: number, op: number) => (
    <F at={at} x={CX} y={y}>
      <Box w={900} h={480} gold={gold} pad="26px 30px" style={{opacity: op, display: 'flex', alignItems: 'center', gap: 26, boxShadow: gold ? '0 0 50px rgba(212,175,55,0.28), 0 18px 40px rgba(0,0,0,0.35)' : undefined}}>
        <div style={{width: 330, display: 'flex', justifyContent: 'center'}}>
          {s.panel ? (
            <div style={{borderRadius: 14, overflow: 'hidden'}}>
              <Art name={s.img} w={330} />
            </div>
          ) : (
            <Art name={s.img} h={280} />
          )}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
          <T s={32} c={gold ? GOLD : SAGE} style={{letterSpacing: 4}}>
            {tag}
          </T>
          {s.lines.map((l) => (
            <T key={l} s={56} c={IVORY} w={800}>
              {l}
            </T>
          ))}
          <T s={40} c={gold ? CHAMP : SAGE} w={600} style={{marginTop: 8}}>
            {s.sub}
          </T>
        </div>
      </Box>
    </F>
  );
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh_lo', 2, 0.12)}
      {S(2, 'swoosh', tB, 0.14)}
      <Kicker still={st > 1}>{`ACCOUNTING vs FINANCE  ${n}/3`}</Kicker>
      {card(a, false, 'ACCOUNTING', 560, st === 1 ? 2 : -60, dim)}
      <Down y={815} p={st === 2 ? ramp(f, tB - 6, tB + 6) : 0} h={60} />
      {card(b, true, 'FINANCE', 1150, tB, 1)}
    </AbsoluteFill>
  );
};
const FfVs1: React.FC = () => (
  <VsBoard first={5} n={1} a={{img: 'icons/ledger_green', lines: ['MEASURE PROFIT'], sub: 'कति नाफा भयो?'}} b={{img: 'icons/chart_arrow_bars', lines: ['IMPROVE', 'PROFITABILITY'], sub: 'पर्याप्त छ? कसरी बढाउने?'}} />
);
const FfVs2: React.FC = () => (
  <VsBoard first={7} n={2} a={{img: 'icons/invoice_stack', lines: ['RECEIVABLE', 'REPORTING'], sub: 'कति उठ्न बाँकी?'}} b={{img: 'scenes/capital_locked', panel: true, lines: ['WORKING CAPITAL', 'MANAGEMENT'], sub: 'अड्किएको पैसाको लागत'}} />
);
const FfVs3: React.FC = () => (
  <VsBoard first={9} n={3} a={{img: 'icons/calculator_cream', lines: ['MEASURE', 'POSITION'], sub: 'आर्थिक अवस्था मापन'}} b={{img: 'icons/target_arrow', lines: ['IMPROVE IT', 'WITH DECISIONS'], sub: 'सुधारका लागि निर्णय'}} />
);

// ------------------------------------------------------------ 7. output -> input chain (s11)
const FfChain: React.FC = () => {
  const {f, at} = useBoard(11);
  const tO = at('Output');
  const tI = at('Input');
  const steps: [string, boolean][] = [
    ['ACCOUNTING', false],
    ['FINANCIAL INFORMATION', false],
    ['FINANCIAL INTELLIGENCE', true],
    ['BUSINESS DECISIONS', true],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="tick" at={tO} volume={0.14} />
      <Sfx name="tick" at={tI} volume={0.14} />
      <F at={tO - 6} x={CX} y={330}>
        <T s={50}>
          Accounting <span style={{color: SAGE}}>OUTPUT</span>
          <span style={{color: GOLD}}> = </span>
          Finance <span style={{color: GOLD}}>INPUT</span>
        </T>
      </F>
      {steps.map(([t, g], i) => {
        const a = 4 + i * 13;
        return (
          <React.Fragment key={t}>
            <F at={a} x={CX} y={540 + i * 230} dur={12}>
              <Box w={820} h={150} gold={g} pad="0 20px" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: g ? '0 0 40px rgba(212,175,55,0.25)' : undefined}}>
                <T s={58} c={g ? GOLD : IVORY} w={800}>
                  {t}
                </T>
              </Box>
            </F>
            {i < 3 && <Down y={620 + i * 230} p={ramp(f, a + 8, a + 16)} h={58} />}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. limited capacity (s12)
const FfCapacity: React.FC = () => {
  const {f, at} = useBoard(12);
  const tA = at('Accounting');
  const tK = at('खर्च');
  const fill = ramp(f, tA - 6, tA + 30);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="rise" at={tA - 6} volume={0.1} />
      <Sfx name="impact" at={tK + 6} volume={0.12} />
      <Kicker>FINANCE TEAM CAPACITY</Kicker>
      <F at={2} x={CX} y={480}>
        <div style={{width: 900}}>
          <div style={{height: 130, borderRadius: 16, background: 'rgba(245,243,233,0.08)', border: '2px solid rgba(245,243,233,0.2)', display: 'flex', overflow: 'hidden'}}>
            <div style={{width: `${88 * fill}%`, background: 'linear-gradient(180deg,#4F7F6A,#36604F)', display: 'flex', alignItems: 'center', paddingLeft: 26}}>
              <T s={42} style={{opacity: fill}}>
                ACCOUNTING
              </T>
            </div>
            <div style={{flex: 1, background: 'linear-gradient(180deg,#E6C65A,#B8912B)', opacity: fill}} />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, opacity: fill}}>
            <T s={36} c={SAGE} w={600}>
              Routine work
            </T>
            <T s={36} c={GOLD} w={600}>
              Finance
            </T>
          </div>
        </div>
      </F>
      <F at={tA} x={CX} y={860}>
        <Art name="characters/owner_full_thinking" h={400} float={2} />
      </F>
      <F at={tK - 4} x={CX} y={1170}>
        <H s={80}>LIMITED CAPACITY.</H>
      </F>
      <F at={tK + 10} x={CX} y={1290}>
        <H s={66} c={GOLD}>
          UNTAPPED BUSINESS VALUE.
        </H>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. accounting automation (s13)
const FfAuto: React.FC = () => {
  const {f, at} = useBoard(13);
  const tS = at('समाधान');
  const tA = at('Automation');
  const papers: [string, number, number, number][] = [
    ['icons/invoice_stack', -280, -120, 230],
    ['icons/box_invoices', 260, -150, 230],
    ['icons/invoice_doc', -220, 170, 200],
    ['icons/ledger_green', 250, 160, 210],
    ['icons/checklist_clip', 0, 10, 220],
  ];
  const fly = ramp(f, tS - 4, tS + 22);
  const ticks = ['Recording', 'Reconciliation', 'Reporting'];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={tS - 4} volume={0.14} />
      <Sfx name="notify" at={tS + 18} volume={0.12} />
      {ticks.map((t, i) => (
        <Sfx key={t} name="tick" at={tS + 34 + i * 9} volume={0.15} />
      ))}
      <Kicker>THE SOLUTION</Kicker>
      {fly < 1 &&
        papers.map(([img, dx, dy, h], i) => (
          <div key={img} style={{position: 'absolute', left: CX + dx * (1 + 1.6 * fly) - h / 2, top: 660 + dy * (1 + 1.2 * fly) - h / 2 - 300 * fly * (i % 2), opacity: ramp(f, i * 3, i * 3 + 10) * (1 - fly), transform: `rotate(${(i - 2) * 8 * (1 + 2 * fly)}deg) scale(${1 - 0.4 * fly})`}}>
            <Art name={img} h={h} />
          </div>
        ))}
      <F at={tS + 12} x={CX} y={660} dur={20}>
        <div style={{borderRadius: 22, overflow: 'hidden', boxShadow: '0 0 60px rgba(212,175,55,0.25), 0 24px 60px rgba(0,0,0,0.5)'}}>
          <Art name="scenes/automation_robot" w={820} />
        </div>
      </F>
      <F at={Math.min(tA - 6, tS + 24)} x={CX} y={1080}>
        <H s={78} c={GOLD}>
          ACCOUNTING
        </H>
        <H s={78} c={GOLD}>
          AUTOMATION
        </H>
      </F>
      {ticks.map((t, i) => (
        <F key={t} at={tS + 34 + i * 9} x={[90, 370, 720][i]} y={1310} anchor="left" dur={12}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <Check s={48} />
            <T s={34}>{t}</T>
          </div>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. case study: 10 employees (s14-s15)
const FfCase: React.FC = () => {
  const {f, on, st} = useBoard(14);
  const S = useS(st);
  const t10 = on(2, 'दस', 1, -4);
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh', 2, 0.14)}
      {S(2, 'pop', t10, 0.14)}
      <Kicker still={st > 1}>ILLUSTRATIVE SCENARIO</Kicker>
      <F at={st === 1 ? 4 : -60} out={st === 2 ? 0 : undefined} x={CX} y={520}>
        <Art name="icons/report_chart" h={260} float={2} />
      </F>
      <F at={st === 1 ? 8 : -60} out={st === 2 ? 0 : undefined} x={CX} y={780}>
        <H s={92} c={GOLD}>
          FINANCIAL
        </H>
        <H s={92}>CASE STUDY</H>
      </F>
      <Disc at={st === 1 ? on(1, 'Case', 1, 4) : -60} y={1390}>
        उदाहरणात्मक परिदृश्य मात्र; कुनै वास्तविक कम्पनीको नतिजा होइन।
      </Disc>
      {st === 2 && (
        <>
          {Array.from({length: 10}).map((_, i) => (
            <Pop key={i} at={t10 + i * 3} x={CX - 340 + (i % 5) * 170} y={620 + Math.floor(i / 5) * 210}>
              <Person s={160} />
            </Pop>
          ))}
          <F at={t10 + 30} x={CX} y={1000} dur={14}>
            <T s={50}>
              <span style={{color: GOLD, fontSize: 96}}>10</span> Finance Employees
            </T>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11-12. 1,600 hours, 70% routine (s16)
const FfBar: React.FC = () => {
  const {f, at} = useBoard(16);
  const t70 = at('सत्तरी');
  const tR = at('Routine');
  const g = ramp(f, t70 - 4, t70 + 20);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="tick" at={6} volume={0.14} />
      <Sfx name="rise" at={t70 - 4} volume={0.1} />
      <Sfx name="ding" at={tR + 4} volume={0.12} />
      <Kicker>TEAM TIME</Kicker>
      <F at={2} x={CX} y={400}>
        <H s={70}>
          10 × 160 = <span style={{color: GOLD, fontSize: 110}}>1,600</span>
        </H>
        <H s={44} c={SAGE}>
          HOURS / MONTH
        </H>
      </F>
      <F at={t70 - 6} x={CX} y={760}>
        <div style={{width: 900}}>
          <div style={{display: 'flex', height: 170, borderRadius: 16, overflow: 'hidden', border: '2px solid rgba(245,243,233,0.2)'}}>
            <div style={{width: `${70 * g}%`, background: 'linear-gradient(180deg,#4F7F6A,#36604F)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <T s={72} style={{opacity: g}}>
                70%
              </T>
            </div>
            <div style={{flex: 1, background: 'linear-gradient(180deg,#E6C65A,#B8912B)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <T s={56} c="#1E2A22" style={{opacity: g}}>
                30%
              </T>
            </div>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, opacity: g}}>
            <T s={38} c={SAGE}>
              Routine Accounting
            </T>
            <T s={38} c={GOLD}>
              Other work
            </T>
          </div>
        </div>
      </F>
      <F at={tR - 4} x={CX} y={1120}>
        <H s={150} c={GOLD}>
          <Num to={1120} at={tR - 4} dur={26} />
        </H>
        <H s={50}>HOURS ON ROUTINE ACCOUNTING</H>
      </F>
      <F at={tR + 20} x={CX} y={1380}>
        <T s={32} c={SAGE} w={600}>
          * 160 working hours per person per month (assumed)
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13-14. 672 hours -> 4.2 FTE (s17)
const FfCalc: React.FC = () => {
  const {f, at} = useBoard(17);
  const t60 = at('साठी');
  const tG = at('घटाउन');
  const tN = at('नियुक्त');
  const t4 = at('चार');
  const tU = at('उपलब्ध');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="tick" at={t60} volume={0.15} />
      <Sfx name="impact" at={tG + 4} volume={0.14} />
      <Sfx name="pop" at={tN} volume={0.12} />
      <Sfx name="rise" at={t4 - 4} volume={0.1} />
      <Sfx name="ding" at={tU + 2} volume={0.14} />
      <Kicker>CAPACITY RELEASED</Kicker>
      <F at={t60 - 6} x={CX} y={360}>
        <H s={66}>
          1,120 × <span style={{color: GOLD}}>60%</span>
        </H>
      </F>
      <F at={tG} x={CX} y={520}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 22, justifyContent: 'center', transform: `scale(${1.1 - 0.1 * ramp(f, tG, tG + 14)})`}}>
          <H s={140} c={GOLD}>
            <Num to={672} at={tG} dur={24} />
          </H>
          <T s={48}>HOURS RELEASED</T>
        </div>
      </F>
      <F at={tG + 14} x={CX} y={640}>
        <T s={32} c={SAGE} w={600}>
          60% of the routine accounting hours
        </T>
      </F>
      <F at={tN - 4} x={CX} y={745}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: POS, border: `2px solid ${POS}88`, borderRadius: 40, padding: '10px 30px 2px'}}>NO NEW HIRING</div>
      </F>
      {Array.from({length: 5}).map((_, i) => (
        <Pop key={i} at={t4 + i * 6} x={CX - 340 + i * 170} y={930}>
          <Person s={170} fill={i < 4 ? 1 : 0.2} />
        </Pop>
      ))}
      <F at={t4 + 26} x={CX} y={1120}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 22, justifyContent: 'center'}}>
          <H s={130} c={GOLD}>
            4.2 FTE
          </H>
          <T s={36} c={SAGE} w={600}>
            672 ÷ 160
          </T>
        </div>
      </F>
      <F at={tU - 4} x={CX} y={1250}>
        <H s={48}>EQUIVALENT CAPACITY RELEASED</H>
      </F>
      <Disc at={tU + 12} y={1390}>
        Not employee reduction. Released capacity ≠ payroll savings.
      </Disc>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 15. redeploy (s18)
const FfRedeploy: React.FC = () => {
  const {f, at} = useBoard(18);
  const tM = at('मूल्य');
  const tiles: [string, string, string][] = [
    ['icons/rupee_cycle', 'Working', 'Capital'],
    ['icons/chart_arrow_bars', 'Profit-', 'ability'],
    ['icons/gears', 'Cost', 'Optimization'],
    ['icons/calendar_check2', 'Financial', 'Planning'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {tiles.map((t, i) => (
        <Sfx key={t[0]} name="tick" at={tM + i * 12} volume={0.15} />
      ))}
      <Kicker>REDEPLOY THE CAPACITY</Kicker>
      <F at={2} x={CX} y={420}>
        <Box w={520} gold pad="18px 24px 10px" style={{textAlign: 'center', boxShadow: '0 0 50px rgba(212,175,55,0.3)'}}>
          <H s={84} c={GOLD}>
            4.2 FTE
          </H>
          <T s={34} c={SAGE} w={600}>
            released capacity
          </T>
        </Box>
      </F>
      <Svg>
        {tiles.map((_, i) => {
          const x = i % 2 ? 765 : 265;
          const y = i < 2 ? 760 : 1150;
          return <Arrow key={i} x1={CX} y1={540} x2={x} y2={y - 150} p={ramp(f, tM - 8 + i * 12, tM + 4 + i * 12)} w={3} dash />;
        })}
      </Svg>
      {tiles.map(([img, a, b], i) => (
        <F key={img} at={tM + i * 12} x={i % 2 ? 765 : 265} y={i < 2 ? 800 : 1190} dur={14}>
          <Box w={440} h={340} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
            <Art name={img} h={150} />
            <T s={44}>{a}</T>
            <T s={44} c={GOLD}>
              {b}
            </T>
          </Box>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 16. 1 crore capital released (s19)
const FfCrore: React.FC = () => {
  const {f, at} = useBoard(19);
  const tW = at('Working');
  const tR = at('करोड');
  const tU = at('मुक्त');
  const u = ramp(f, tU - 2, tU + 16);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="tick" at={tU - 4} volume={0.2} />
      <Sfx name="coin" at={tU + 4} volume={0.16} />
      <Kicker>ILLUSTRATIVE EXAMPLE</Kicker>
      <F at={2} x={CX} y={340}>
        <H s={54}>CAPITAL TRAPPED IN RECEIVABLES</H>
      </F>
      <F at={4} x={CX} y={700}>
        <div style={{position: 'relative', width: 820, height: 521, borderRadius: 22, overflow: 'hidden', boxShadow: `0 0 ${60 * u}px rgba(212,175,55,0.35), 0 24px 60px rgba(0,0,0,0.5)`}}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - u}}>
            <Art name="scenes/capital_locked" w={820} />
          </div>
          <div style={{position: 'absolute', inset: 0, opacity: u}}>
            <Art name="scenes/capital_to_bank" w={820} />
          </div>
        </div>
      </F>
      {f >= tU - 4 && f < tU + 24 && (
        <div style={{position: 'absolute', left: CX - 90, top: 610, opacity: 1 - ramp(f, tU + 8, tU + 24), transform: `scale(${1 + 0.6 * ramp(f, tU, tU + 24)})`}}>
          <Art name="icons/padlock" h={180} />
        </div>
      )}
      <F at={tW - 4} x={CX} y={1035}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 38, color: CHAMP, border: '1.5px solid rgba(212,175,55,0.6)', borderRadius: 40, padding: '8px 28px 2px'}}>Working Capital Management</div>
      </F>
      <F at={tR - 6} x={CX} y={1180}>
        <H s={140} c={GOLD}>
          NPR 1 CRORE
        </H>
      </F>
      <F at={tU + 6} x={CX} y={1320}>
        <H s={60} c={POS}>
          CAPITAL RELEASED
        </H>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 17. 12 lakh interest (s20)
const FfInterest: React.FC = () => {
  const {f, at} = useBoard(20);
  const t12 = at('बाह्र');
  const tP = at('प्रतिस्थापन');
  const tL = at('बाह्र', 2);
  const tB = at('बचाउन');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="tick" at={t12} volume={0.15} />
      <Sfx name="swoosh_lo" at={tP - 4} volume={0.12} />
      <Sfx name="impact" at={tL + 4} volume={0.18} />
      <Sfx name="ding" at={tB} volume={0.12} />
      <Kicker>POTENTIAL INTEREST SAVINGS</Kicker>
      <F at={2} x={CX} y={360}>
        <H s={76}>NPR 1,00,00,000</H>
      </F>
      <F at={t12 - 4} x={CX} y={470}>
        <T s={50}>
          × <span style={{color: GOLD, fontSize: 70}}>12%</span> annual borrowing cost
        </T>
      </F>
      <F at={tP - 6} x={CX} y={720}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Art name="icons/money_bag_rupee" h={210} />
          <svg width={160} height={60}>
            <Arrow x1={10} y1={30} x2={150} y2={30} p={ramp(f, tP, tP + 14)} w={6} />
          </svg>
          <Art name="icons/bank_label" h={220} />
        </div>
        <T s={36} c={SAGE} w={600} style={{textAlign: 'center', marginTop: 6}}>
          Costly loan replaced
        </T>
      </F>
      <F at={tL - 4} x={CX} y={1040}>
        <div style={{transform: `scale(${1.12 - 0.12 * ramp(f, tL - 4, tL + 12)})`}}>
          <H s={150} c={GOLD}>
            NPR 12 LAKH
          </H>
        </div>
        <T s={40} c={SAGE} w={600} style={{textAlign: 'center'}}>
          (NPR <Num to={1200000} at={tL - 4} dur={26} ind />)
        </T>
      </F>
      <F at={tB - 4} x={CX} y={1230}>
        <H s={46}>POTENTIAL ANNUAL INTEREST SAVINGS</H>
      </F>
      <Disc at={tB + 14} y={1385}>
        Assuming full-year replacement of borrowing at 12%. Automation costs not included.
      </Disc>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 18. sales unchanged (s21)
const FfSales: React.FC = () => {
  const rows: [string, string, string, string][] = [
    ['SALES', 'UNCHANGED', SAGE, '='],
    ['FINANCING COST', 'LOWER', POS, '↓'],
    ['PROFIT POTENTIAL', 'HIGHER', GOLD, '↑'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {rows.map((r, i) => (
        <Sfx key={r[0]} name="tick" at={4 + i * 14} volume={0.15} />
      ))}
      <Kicker>WITHOUT NEW SALES</Kicker>
      {rows.map(([l, v, c, s], i) => (
        <F key={l} at={4 + i * 14} x={CX} y={480 + i * 210} dur={12}>
          <Box w={900} h={170} gold={i === 2} pad="0 34px" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <T s={44} c={SAGE}>
              {l}
            </T>
            <T s={60} c={c} w={800}>
              {`${s} ${v}`}
            </T>
          </Box>
        </F>
      ))}
      <F at={40} x={CX} y={1210}>
        <div style={{borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
          <Art name="scenes/business_growth" h={340} />
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 19-20. revenue != profitability, levers (s22)
const FfLevers: React.FC = () => {
  const {at} = useBoard(22);
  const lv: [string, string, string, string][] = [
    ['icons/pie_green', 'Customer', 'Profitability', 'Customer'],
    ['icons/gears', 'Cost', 'Optimization', 'Cost'],
    ['icons/donut_green', 'Capital', 'Allocation', 'Capital'],
    ['icons/calendar_check2', 'Financial', 'Planning', 'Planning'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {lv.map(([, , , w]) => (
        <Sfx key={w} name="tick" at={at(w)} volume={0.15} />
      ))}
      <F at={2} x={CX} y={300}>
        <H s={70}>
          REVENUE <span style={{color: GOLD}}>≠</span> PROFITABILITY
        </H>
      </F>
      <F at={6} x={CX} y={610}>
        <div style={{borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <Art name="scenes/analyst_magnifier" h={440} />
        </div>
      </F>
      {lv.map(([img, a, b, w], i) => (
        <F key={img} at={at(w) - 4} x={i % 2 ? 765 : 265} y={i < 2 ? 1000 : 1260} dur={14}>
          <Box w={450} h={230} gold pad="14px 20px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Art name={img} h={130} />
            <div>
              <T s={40}>{a}</T>
              <T s={40} c={GOLD}>
                {b}
              </T>
            </div>
          </Box>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 21. transformation + Growth Grantha view (s23-s24)
const FfTransform: React.FC = () => {
  const {f, on, st} = useBoard(23);
  const S = useS(st);
  const out1 = st === 2 ? 0 : undefined;
  const chain: [string, boolean][] = [
    ['ACCOUNTING AUTOMATION', false],
    ['FINANCIAL INTELLIGENCE', false],
    ['BETTER BUSINESS DECISIONS', true],
    ['VALUE CREATION', true],
  ];
  const tX = on(2, 'घटाउने', 1, -6);
  const tI = on(2, 'Intelligence', 1, -6);
  const tD = on(2, 'Decision', 1, -6);
  const tR = on(2, 'रणनीति', 1, -6);
  return (
    <AbsoluteFill>
      <Bg />
      {chain.map((c, i) => (
        <React.Fragment key={c[0]}>{S(1, 'tick', 6 + i * 14, 0.14)}</React.Fragment>
      ))}
      {S(2, 'swoosh', 0, 0.12)}
      {S(2, 'tick', tI, 0.15)}
      {S(2, 'tick', tD, 0.15)}
      {S(2, 'ding', tR + 4, 0.12)}
      {st === 1 && <Kicker>FINANCE TRANSFORMATION</Kicker>}
      {chain.map(([t, g], i) => (
        <React.Fragment key={t}>
          <F at={st === 1 ? 6 + i * 14 : -60} x={CX} y={400 + i * 200} dur={12} out={out1}>
            <Box w={860} h={130} gold={g} pad="0 20px" style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <T s={52} c={g ? GOLD : IVORY} w={800}>
                {t}
              </T>
            </Box>
          </F>
          {i < 3 && st === 1 && <Down y={470 + i * 200} p={ramp(f, 14 + i * 14, 22 + i * 14)} h={55} />}
        </React.Fragment>
      ))}
      <F at={st === 1 ? 50 : -60} x={CX} y={1250} out={out1}>
        <Art name="characters/owner_full_point_up" h={330} float={2} />
      </F>
      {st === 2 && (
        <>
          <F at={2} x={CX} y={330}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <Logo size={90} />
              <T s={46} c={GOLD}>
                GROWTH GRANTHA VIEW
              </T>
            </div>
          </F>
          <F at={tX} x={CX} y={540}>
            <Box w={880} pad="22px 30px 14px" style={{display: 'flex', alignItems: 'center', gap: 22, opacity: 0.85}}>
              <Cross s={64} />
              <div>
                <T s={30} c={SAGE} w={600}>
                  NOT ONLY
                </T>
                <T s={50} c={NEG} style={{textDecoration: 'line-through', textDecorationThickness: 4}}>
                  Headcount Reduction
                </T>
              </div>
            </Box>
          </F>
          <F at={tI} x={CX} y={790}>
            <H s={30} c={SAGE}>
              IT BUILDS
            </H>
            <H s={64} c={POS}>
              FINANCIAL INTELLIGENCE ↑
            </H>
          </F>
          <F at={tD} x={CX} y={950}>
            <H s={60} c={POS}>
              DECISION-MAKING CAPACITY ↑
            </H>
          </F>
          <F at={tR} x={CX} y={1100}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, color: '#1E2A22', background: 'linear-gradient(90deg,#E9D28A,#C9A23A)', borderRadius: 40, padding: '10px 40px 2px'}}>= A STRATEGY</div>
          </F>
          <F at={tR + 8} x={CX} y={1310}>
            <Art name="characters/owner_presenting" h={280} float={2} />
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 22. accounting = foundation (s25-s26)
const FfFound: React.FC = () => {
  const {f, on, st} = useBoard(25);
  const S = useS(st);
  const tB = on(2, 'बलियो', 1, -6);
  const tS = on(2, 'सक्षम', 1, -6);
  const pillars: [string, string][] = [
    ['Financial', 'Analysis'],
    ['Business', 'Finance'],
    ['Strategic', 'Finance'],
  ];
  const roof = st === 2 ? ramp(f, tS, tS + 18) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'pop', 6, 0.12)}
      {pillars.map((p, i) => (
        <React.Fragment key={p[0] + p[1]}>{S(2, 'tick', tB + 8 + i * 8, 0.15)}</React.Fragment>
      ))}
      {S(2, 'ding', tS + 4, 0.12)}
      <F at={st === 1 ? 4 : -60} x={CX} y={560} out={st === 2 ? 0 : undefined}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <Art name="icons/shield_check" h={220} />
          <div>
            <H s={52} style={{textAlign: 'left'}}>
              Accountant को महत्व
            </H>
            <H s={64} c={GOLD} style={{textAlign: 'left'}}>
              कम होइन।
            </H>
          </div>
        </div>
      </F>
      <F at={st === 1 ? 10 : null} x={CX} y={1250}>
        <Box w={920} h={170} gold pad="0 30px" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, background: 'linear-gradient(180deg,rgba(212,175,55,0.22),rgba(6,34,27,0.85))'}}>
          <Art name="icons/ledger_green" h={120} />
          <div>
            <T s={62} c={IVORY} w={800}>
              ACCOUNTING
            </T>
            <T s={32} c={GOLD} w={600}>
              THE FOUNDATION
            </T>
          </div>
        </Box>
      </F>
      {st === 2 &&
        pillars.map(([a, b], i) => (
          <F key={a + b} at={tB + 8 + i * 8} x={CX - 300 + i * 300} y={920} dur={14}>
            <Box w={270} h={400} pad="0 10px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
              <T s={40}>{a}</T>
              <T s={40} c={GOLD}>
                {b}
              </T>
            </Box>
          </F>
        ))}
      {st === 2 && (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, opacity: roof, transform: `translateY(${(1 - roof) * -20}px)`}}>
          <svg width={1080} height={720} style={{position: 'absolute', left: 0, top: 0}}>
            <polygon points={`${CX - 470},690 ${CX},390 ${CX + 470},690`} fill="rgba(212,175,55,0.16)" stroke={GOLD} strokeWidth={3} />
          </svg>
          <div style={{position: 'absolute', left: CX - 400, top: 540, width: 800}}>
            <H s={42}>STRONG ACCOUNTING</H>
            <H s={54} c={GOLD}>
              STRONGER FINANCE
            </H>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 23. the question (s27-s28)
const FfQuestion: React.FC = () => {
  const {f, on, st} = useBoard(27);
  const S = useS(st);
  const tH = on(2, 'हिसाब', 1, -6);
  const tM = on(2, 'मूल्य', 1, -6);
  const tY = on(2, 'योगदान', 1, -4);
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'pop', on(1, 'प्रश्न', 1, -4), 0.14)}
      {S(2, 'tick', tH, 0.14)}
      {S(2, 'swoosh', tM, 0.12)}
      {st === 1 && (
        <>
          <F at={2} x={CX} y={380}>
            <H s={60}>ONE QUESTION</H>
            <H s={60} c={GOLD}>
              FOR YOUR FINANCE TEAM
            </H>
          </F>
          <F at={6} x={CX} y={900}>
            <Art name="characters/owner_question" h={620} float={2} />
          </F>
        </>
      )}
      {st === 2 && (
        <>
          <F at={tH} x={CX} y={460}>
            <Box w={900} h={260} pad="0 30px" style={{display: 'flex', alignItems: 'center', gap: 26, opacity: 1 - 0.35 * ramp(f, tM, tM + 16)}}>
              <Art name="icons/ledger_green" h={190} />
              <div>
                <T s={34} c={SAGE} w={600}>
                  ONLY
                </T>
                <T s={54}>RECORDING</T>
                <T s={54}>BUSINESS HISTORY?</T>
              </div>
            </Box>
          </F>
          <F at={tM} x={CX} y={790}>
            <H s={60} c={SAGE}>
              — OR —
            </H>
          </F>
          <F at={tM + 4} x={CX} y={1080}>
            <Box w={900} h={300} gold pad="0 30px" style={{display: 'flex', alignItems: 'center', gap: 26, boxShadow: '0 0 50px rgba(212,175,55,0.3)'}}>
              <Art name="icons/chart_arrow_bars" h={200} />
              <div>
                <T s={54} c={GOLD}>
                  CREATING
                </T>
                <T s={54} c={GOLD}>
                  BUSINESS VALUE?
                </T>
              </div>
            </Box>
          </F>
          <F at={tY} x={CX} y={1350}>
            <H s={42}>WHAT IS YOUR FINANCE TEAM CONTRIBUTING?</H>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 24. past -> future (s29)
const FfFuture: React.FC = () => {
  const {f, at} = useBoard(29);
  const tI = at('इतिहास');
  const tL = at('लेख्दैन');
  const tF = at('भविष्य');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="tick" at={tL} volume={0.14} />
      <Sfx name="rise" at={tF - 6} volume={0.1} />
      <Sfx name="ding" at={tF + 14} volume={0.12} />
      <Kicker>A CAPABLE FINANCE DEPARTMENT</Kicker>
      <F at={tI - 8} x={CX} y={510}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: 1 - 0.4 * ramp(f, tF, tF + 20)}}>
          <Art name="icons/ledger_green" h={220} />
          <T s={44} c={SAGE}>
            THE PAST
          </T>
        </div>
      </F>
      <F at={tL - 4} x={CX} y={720}>
        <H s={62}>BEYOND RECORDING</H>
        <H s={62}>THE PAST.</H>
      </F>
      <F at={tF - 8} x={CX} y={1040} dur={22}>
        <div style={{borderRadius: 20, overflow: 'hidden', boxShadow: '0 0 60px rgba(212,175,55,0.25), 0 20px 50px rgba(0,0,0,0.5)'}}>
          <Art name="scenes/business_growth" h={360} />
        </div>
      </F>
      <F at={tF + 6} x={CX} y={1320}>
        <H s={60} c={GOLD}>
          SHAPING THE
        </H>
        <H s={60} c={GOLD}>
          FINANCIAL FUTURE.
        </H>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 25. CTA (s30-s31)
const FfCta: React.FC = () => {
  const {on, st} = useBoard(30);
  const S = useS(st);
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'pop', on(1, 'Follow'), 0.16)}
      {S(2, 'pop', on(2, 'Comment'), 0.16)}
      <F at={2} x={330} y={1000}>
        <Art name="characters/owner_follow" h={640} float={2} />
      </F>
      {st === 1 ? (
        <>
          <F at={4} x={CX} y={400}>
            <H s={50} c={SAGE}>
              पैसा • व्यवसाय • लगानी
            </H>
            <H s={74} style={{marginTop: 12}}>
              FOLLOW
            </H>
            <H s={74} c={GOLD}>
              GROWTH GRANTHA
            </H>
          </F>
          <F at={on(1, 'Follow', 1, -2)} x={790} y={900}>
            <Art name="icons/follow_button" h={230} />
          </F>
        </>
      ) : (
        <>
          <F at={on(2, 'जिज्ञासा', 1, -6)} x={CX} y={420}>
            <H s={58}>कुनै जिज्ञासा वा अनुभव छ?</H>
            <H s={72} c={GOLD}>
              COMMENT गर्नुहोस्।
            </H>
          </F>
          <F at={on(2, 'Comment', 1, -6)} x={790} y={900}>
            <Art name="icons/comment_bubble" h={220} />
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 26. outro + end card (s32)
const FfOutro: React.FC = () => {
  const f = useCurrentFrame();
  const sep = ramp(f, 24, 56);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: BG1}} />
      <Sfx name="ding" at={26} volume={0.14} />
      <Sfx name="swoosh" at={86} volume={0.12} />
      <div style={{position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, border: `1.5px solid rgba(212,175,55,${0.6 * ramp(f, 0, 30)})`}} />
      <F at={6} x={CX + 25} y={820} dur={30}>
        <div style={{textAlign: 'center'}}>
          <Logo size={150} style={{margin: '0 auto 40px'}} />
          <T s={76} c={GOLD} style={{letterSpacing: 8}}>
            GROWTH GRANTHA
          </T>
          <div style={{width: 480 * sep, height: 2, background: GOLD, margin: '26px auto'}} />
          <T s={38} c={CHAMP} w={600} style={{letterSpacing: 6}}>
            FINANCE BEYOND THE NUMBERS
          </T>
        </div>
      </F>
      <F at={40} x={CX + 25} y={1200} dur={30}>
        <T s={30} c={MUTED} w={600}>
          Illustrative example. Results vary by business.
        </T>
      </F>
      <EndCard p={ramp(f, 86, 104)} />
    </AbsoluteFill>
  );
};

export const FINFUNC_SCENES: Record<string, React.FC> = {
  'ff-hook': FfHook,
  'ff-desig': FfDesig,
  'ff-active': FfActive,
  'ff-vs1': FfVs1,
  'ff-vs2': FfVs2,
  'ff-vs3': FfVs3,
  'ff-chain': FfChain,
  'ff-capacity': FfCapacity,
  'ff-auto': FfAuto,
  'ff-case': FfCase,
  'ff-bar': FfBar,
  'ff-calc': FfCalc,
  'ff-redeploy': FfRedeploy,
  'ff-crore': FfCrore,
  'ff-interest': FfInterest,
  'ff-sales': FfSales,
  'ff-levers': FfLevers,
  'ff-transform': FfTransform,
  'ff-found': FfFound,
  'ff-question': FfQuestion,
  'ff-future': FfFuture,
  'ff-cta': FfCta,
  'ff-outro': FfOutro,
};
