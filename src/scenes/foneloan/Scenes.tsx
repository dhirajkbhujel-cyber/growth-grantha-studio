import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Art} from '../../components/Art';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {Sfx, SfxName} from '../../components/ui';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';
import {Bg, BG1, Box, CHAMP, CX, F, GOLD, IVORY, Kicker, MUTED, NEG, POS, SAGE, Svg, T} from '../ham/Scenes';

/**
 * foneLoan: Is Digital Borrowing Financially Wise? - fl-* (26 boards over 45 sentences). Mobile-first: big type
 * (hero numbers 100-160 px, headlines 65-90, support 42-55, disclaimers 32-38) and big art. No bank or product logos.
 * Checked: 30,000 x 12% x 30/365 = 295.89 (~296); + fee 500 = 795.89 (~796); 795.89 / 30,000 = 2.65% for 30 days
 * (not an annual rate); interest 37.2% / fee 62.8% of the total. Suresh: 30,000 - 35,000 = -5,000 / month.
 * Rates, fees and the 5,00,000 limit are illustrative / subject to bank and customer eligibility.
 */

const useS = (st: number) => (s: number, name: SfxName, at: number, volume = 0.2) => (st === s && at < 1e8 ? <Sfx name={name} at={at} volume={volume} /> : null);
const H: React.FC<{s?: number; c?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({s = 76, c = IVORY, children, style}) => (
  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: s, color: c, lineHeight: 1.12, textAlign: 'center', whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Disc: React.FC<{at: number; y?: number; children: React.ReactNode}> = ({at, y = 1410, children}) => (
  <F at={at} x={CX} y={y} dur={20}>
    <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: CHAMP, border: '1.5px solid rgba(212,175,55,0.45)', borderRadius: 10, padding: '10px 22px 4px', width: 800, textAlign: 'center', lineHeight: 1.3, background: 'rgba(6,34,27,0.85)'}}>{children}</div>
  </F>
);
const Num: React.FC<{from?: number; to: number; at: number; dur?: number; dec?: number; pre?: string; ind?: boolean}> = ({from = 0, to, at, dur = 24, dec = 0, pre = '', ind}) => {
  const f = useCurrentFrame();
  const v = interpolate(ramp(f, at, at + dur), [0, 1], [from, to]);
  const s = ind ? Math.round(v).toLocaleString('en-IN') : v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec});
  return <>{pre + s}</>;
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

// ------------------------------------------------------------ 1. hook (s01)
const FlHook: React.FC = () => {
  const {f, at} = useBoard(1);
  const items: [string, number, number, number, number][] = [
    ['icons/house_green', at('घरजग्गा'), -330, -140, 200],
    ['icons/land_deed_plot', at('धितो'), -330, 160, 190],
    ['icons/bank_green', at('शाखामा'), 330, -140, 200],
    ['icons/loan_contract_chain', at('कागजी'), 330, 160, 190],
  ];
  const rows: [string, number][] = [
    ['NO PHYSICAL COLLATERAL', at('धितो')],
    ['NO BRANCH VISIT', at('शाखामा')],
    ['NO LONG PAPERWORK', at('कागजी')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {rows.map(([t, a]) => (
        <Sfx key={t} name="notify" at={a + 4} volume={0.1} />
      ))}
      <F at={0} x={CX} y={640}>
        <Art name="icons/phone_loan_hand" h={540} />
      </F>
      {items.map(([img, a, dx, dy, h]) => {
        const p = ramp(f, a, a + 22);
        return (
          <div key={img} style={{position: 'absolute', left: CX + dx * (0.55 + 0.45 * p) - h / 2, top: 640 + dy - h / 2, opacity: ramp(f, a - 10, a) * (1 - 0.55 * p), transform: `scale(${1 - 0.2 * p})`}}>
            <Art name={img} h={h} />
            <div style={{position: 'absolute', left: h / 2 - 28, top: h / 2 - 28, opacity: p}}>
              <Cross />
            </div>
          </div>
        );
      })}
      {rows.map(([t, a], i) => (
        <F key={t} at={a} x={CX} y={1060 + i * 112}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, width: 860}}>
            <Check s={60} />
            <T s={54}>{t}</T>
          </div>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. instant loan (s02)
const FlInstant: React.FC = () => {
  const {at} = useBoard(2);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="ding" at={at('ऋण')} volume={0.18} />
      <F at={0} x={CX} y={400} dur={10}>
        <H s={88}>मोबाइलबाटै</H>
        <H s={88} c={GOLD}>
          ऋण!
        </H>
      </F>
      <F at={2} x={CX} y={1010} dur={10}>
        <Art name="characters/owner_phone_tap" h={720} float={2} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. the question (s03-04)
const FlQuestion: React.FC = () => {
  const {on, st} = useBoard(3);
  const S = useS(st);
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'rise', on(1, 'उचित', 1, -20), 0.14)}
      {st === 1 ? (
        <>
          <F at={on(1, 'सजिलो', 1, -4)} x={CX} y={360}>
            <H s={80}>ऋण लिन सजिलो।</H>
          </F>
          <F at={on(1, 'उचित', 1, -4)} x={CX} y={480}>
            <H s={80} c={GOLD}>
              तर लिनु उचित?
            </H>
          </F>
        </>
      ) : (
        <F at={0} x={CX} y={420}>
          <T s={34} c={SAGE} w={600} style={{textAlign: 'center', letterSpacing: 4}}>
            TODAY
          </T>
          <H s={84} c={GOLD}>
            foneLoan
          </H>
          <H s={58}>को वास्तविक अर्थशास्त्र</H>
        </F>
      )}
      <F at={st === 1 ? 2 : null} x={CX} y={1080}>
        <Art name="characters/owner_question" h={640} float={2} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4. what is foneLoan (s05)
const FlWhat: React.FC = () => {
  const {at} = useBoard(5);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={0} volume={0.15} />
      <F at={2} x={CX} y={360}>
        <H s={92} c={GOLD}>
          foneLoan
        </H>
        <H s={50} style={{marginTop: 4}}>
          DIGITAL LENDING
        </H>
      </F>
      <F at={6} x={CX} y={860}>
        <Art name="scenes/bank_network_phone" h={640} />
      </F>
      <F at={at('बैंक') - 4} x={CX} y={1270}>
        <T s={44}>
          <span style={{color: GOLD}}>Bank</span> provides the loan
        </T>
      </F>
      <F at={at('मोबाइल') - 4} x={CX} y={1350}>
        <T s={44}>
          <span style={{color: GOLD}}>Mobile banking</span> enables it
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 5. decision analytics (s06-07)
const FlAnalytics: React.FC = () => {
  const {f, on, st} = useBoard(6);
  const S = useS(st);
  const ind: [string, string, string, number][] = [
    ['REGULAR INCOME', 'नियमित आम्दानी', 'icons/cash_bundle', on(1, 'नियमित')],
    ['BANKING TRANSACTIONS', 'खाताको कारोबार', 'icons/transfer_arrows', on(1, 'कारोबार', 1, -6)],
    ['AVERAGE BALANCE', 'औसत ब्यालेन्स', 'icons/bank_passbook', on(1, 'औसत')],
    ['EXISTING LOANS', 'विद्यमान ऋण', 'icons/loan_contract_chain', on(1, 'विद्यमान')],
    ['REPAYMENT HISTORY', 'भुक्तानी व्यवहार', 'icons/calendar_checks', on(1, 'विगतको')],
  ];
  let cur = -1;
  ind.forEach(([, , , a], i) => {
    if (f >= a - 4) cur = i;
  });
  const tD = on(2, 'Decision');
  return (
    <AbsoluteFill>
      <Bg />
      {ind.map(([t, , , a], i) => (
        <React.Fragment key={t}>{S(1, 'tick', a, 0.2)}</React.Fragment>
      ))}
      {S(2, 'notify', tD, 0.12)}
      <Kicker still={st > 1}>WHAT THE BANK ANALYSES</Kicker>
      {st === 1 &&
        ind.map(([t, np, img, a], i) =>
          i === cur ? (
            <div key={t} style={{position: 'absolute', left: 0, top: 0}}>
              <F at={a - 4} x={CX} y={680} dur={12}>
                <Art name={img} h={340} />
              </F>
              <F at={a - 2} x={CX} y={960} dur={12}>
                <H s={66}>{t}</H>
                <H s={46} c={SAGE} style={{marginTop: 6}}>
                  {np}
                </H>
              </F>
            </div>
          ) : null,
        )}
      {st === 1 && (
        <F at={ind[0][3]} x={CX} y={1240}>
          <div style={{display: 'flex', gap: 14}}>
            {ind.map(([t], i) => (
              <div key={t} style={{width: 150, height: 14, borderRadius: 7, background: i <= cur ? GOLD : 'rgba(245,243,233,0.18)'}} />
            ))}
          </div>
          <T s={34} c={SAGE} w={600} style={{textAlign: 'center', marginTop: 16}}>{`${Math.max(1, cur + 1)} / 5 indicators`}</T>
        </F>
      )}
      {st === 2 && (
        <>
          <F at={0} x={CX} y={680}>
            <Art name="icons/laptop_analytics" h={440} />
          </F>
          <F at={tD - 4} x={CX} y={1060}>
            <H s={88} c={GOLD}>
              DECISION
            </H>
            <H s={88} c={GOLD}>
              ANALYTICS
            </H>
          </F>
          <F at={tD + 10} x={CX} y={1300}>
            <T s={42} c={SAGE} w={600}>
              Data-based credit assessment
            </T>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 6. eligibility pipeline (s08)
const FlEligible: React.FC = () => {
  const {at} = useBoard(8);
  const steps: [string, number][] = [
    ['BANKING DATA', 2],
    ['DECISION ANALYTICS', at('मापदण्ड') - 4],
    ['ELIGIBILITY', at('पूरा') - 4],
    ['LOAN OFFER', at('सुविधा') - 4],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {steps.slice(1).map(([t, a]) => (
        <Sfx key={t} name="tick" at={a + 4} volume={0.18} />
      ))}
      <Sfx name="ding" at={steps[3][1] + 8} volume={0.16} />
      <Kicker>CREDIT ELIGIBILITY</Kicker>
      {steps.map(([t, a], i) => (
        <React.Fragment key={t}>
          <F at={a} x={360} y={430 + i * 190}>
            <Box w={560} gold={i === 3} pad="22px 20px 14px" style={{textAlign: 'center'}}>
              <T s={46} c={i === 3 ? GOLD : IVORY}>
                {t}
              </T>
            </Box>
          </F>
          {i < 3 && (
            <F at={steps[i + 1][1] - 4} x={360} y={525 + i * 190}>
              <T s={44} c={GOLD}>
                ↓
              </T>
            </F>
          )}
        </React.Fragment>
      ))}
      <F at={steps[3][1]} x={815} y={1000}>
        <Art name="icons/phone_approved_cash" h={340} />
      </F>
      <Disc at={steps[3][1] + 10} y={1300}>
        Only customers who meet the bank's criteria get an offer.
      </Disc>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 7. banks (s09)
const FlBanks: React.FC = () => {
  const {f, at} = useBoard(9);
  const batches: [string[], number][] = [
    [['Nabil Bank', 'NIC ASIA Bank', 'Kumari Bank', 'Citizens Bank'], at('नबिल') - 4],
    [['Laxmi Sunrise Bank', 'Nepal Investment Mega Bank', 'Machhapuchchhre Bank', 'Prabhu Bank'], at('लक्ष्मी') - 4],
    [['Agricultural Development Bank', 'Everest Bank', 'Rastriya Banijya Bank', 'Nepal Bank'], at('कृषि') - 4],
  ];
  const dots = [
    [210, 560],
    [330, 610],
    [460, 640],
    [560, 690],
    [640, 720],
    [760, 760],
    [860, 790],
    [400, 560],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh_lo" at={0} volume={0.14} />
      <Kicker>AVAILABLE THROUGH BANKS IN NEPAL</Kicker>
      <F at={2} x={CX} y={660}>
        <Art name="icons/nepal_map" w={900} shadow={false} />
      </F>
      <Svg>
        {dots.map(([x, y], i) => {
          const p = ramp(f, 10 + i * 6, 22 + i * 6);
          return <circle key={i} cx={x} cy={y} r={9 + 5 * Math.sin(f / 8 + i)} fill={GOLD} opacity={0.75 * p} />;
        })}
      </Svg>
      {batches.map(([names, a], b) => {
        const next = batches[b + 1]?.[1];
        return (
          <F key={b} at={a} out={next !== undefined ? next - 14 : undefined} x={CX} y={1080}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', width: 880}}>
              {names.map((n) => (
                <T key={n} s={names.some((x) => x.length > 22) ? 46 : 52} style={{textAlign: 'center'}}>
                  {n}
                </T>
              ))}
            </div>
          </F>
        );
      })}
      <Disc at={at('विस्तार') - 6} y={1390}>
        Availability varies by bank and eligibility.
      </Disc>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. loan amount (s10)
const FlAmount: React.FC = () => {
  const {at} = useBoard(10);
  const t5 = at('पाँच');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="impact" at={t5 + 22} volume={0.14} />
      <Kicker>LOAN AMOUNT</Kicker>
      <F at={2} x={CX} y={680}>
        <Art name="icons/phone_approved_cash" h={560} />
      </F>
      <F at={t5 - 6} x={CX} y={1120}>
        <T s={48} c={SAGE} style={{textAlign: 'center'}}>
          UP TO
        </T>
        <H s={124} c={GOLD}>
          <Num to={500000} at={t5} ind pre="NPR " />
        </H>
      </F>
      <Disc at={at('उपलब्ध') - 6} y={1370}>
        Subject to bank and customer eligibility.
      </Disc>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. loan types (s11)
const FlTypes: React.FC = () => {
  const {at} = useBoard(11);
  const cards: [string, string, string, number][] = [
    ['PAYDAY LOAN', 'Short-term borrowing', 'icons/calendar_due', at('Payday') - 6],
    ['EMI LOAN', 'Installment-based repayment', 'icons/calendar_checklist_coins', at('EMI') - 6],
    ['BUY NOW PAY LATER', 'Purchase financing', 'icons/cart_boxes', at('Buy') - 6],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {cards.map(([t, , , a]) => (
        <Sfx key={t} name="tick" at={a + 6} volume={0.2} />
      ))}
      <Kicker>TYPES OF DIGITAL LOANS</Kicker>
      {cards.map(([t, s, img, a], i) => (
        <F key={t} at={a} x={CX} y={500 + i * 300}>
          <Box w={860} h={270} gold={i === 2} pad="16px 28px" style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <div style={{width: 230, display: 'flex', justifyContent: 'center'}}>
              <Art name={img} h={210} w={230} shadow={false} />
            </div>
            <div>
              <T s={52} c={GOLD}>
                {t}
              </T>
              <T s={38} c={IVORY} w={600}>
                {s}
              </T>
            </div>
          </Box>
        </F>
      ))}
      <Disc at={cards[2][3] + 16} y={1390}>
        Not every product is offered by every bank.
      </Disc>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. Ramesh: emergency (s12-14)
const FlRamesh: React.FC = () => {
  const {on, st} = useBoard(12);
  const S = useS(st);
  const t20 = on(2, '20');
  const t30 = on(3, '30');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh', 0, 0.14)}
      {S(3, 'impact', t30, 0.13)}
      {st === 1 && (
        <>
          <F at={2} x={CX} y={400}>
            <H s={92} c={GOLD}>
              THE BENEFIT?
            </H>
            <H s={54} style={{marginTop: 6}}>
              आर्थिक फाइदा के हो?
            </H>
          </F>
          <F at={4} x={CX} y={1040}>
            <Art name="characters/owner_open_hand" h={620} float={2} />
          </F>
        </>
      )}
      {st === 2 && (
        <>
          <F at={0} x={CX} y={330}>
            <T s={34} c={SAGE} w={600} style={{letterSpacing: 4, textAlign: 'center'}}>
              CASE STUDY 1
            </T>
            <H s={86} c={GOLD}>
              RAMESH
            </H>
          </F>
          <F at={2} x={300} y={900}>
            <Art name="characters/ramesh_loan_stress" h={600} float={2} />
          </F>
          <F at={t20 - 4} x={770} y={880}>
            <div style={{textAlign: 'center'}}>
              <T s={40} c={SAGE} w={600}>
                SALARY IN
              </T>
              <H s={150} c={GOLD}>
                20
              </H>
              <T s={54}>DAYS</T>
            </div>
          </F>
        </>
      )}
      {st === 3 && (
        <>
          <F at={0} x={CX} y={700}>
            <Art name="characters/family_hospital" w={900} />
          </F>
          <F at={t30 - 6} x={CX} y={1200}>
            <Box w={860} pad="18px 26px 10px" style={{textAlign: 'center', border: `2px solid ${NEG}`}}>
              <T s={44}>EMERGENCY EXPENSE</T>
              <H s={120} c={NEG}>
                NPR 30,000
              </H>
            </Box>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11. liquidity gap (s15-16)
const FlGap: React.FC = () => {
  const {f, on, st} = useBoard(15);
  const S = useS(st);
  const tT = on(1, 'तत्काल', 1, -4);
  const tF = on(1, 'भविष्यमा', 1, -4);
  const tG = on(1, 'अन्तर', 1, -4);
  const g = st === 1 ? ramp(f, tG, tG + 18) : 1;
  const tL = on(2, 'Liquidity');
  return (
    <AbsoluteFill>
      <Bg />
      {S(2, 'engine', 2, 0.06)}
      {S(2, 'ding', tL, 0.14)}
      <Kicker still={st > 1}>TIMING MISMATCH</Kicker>
      <Svg>
        <line x1={150} y1={560} x2={880} y2={560} stroke={IVORY} strokeOpacity={0.35} strokeWidth={4} />
        <circle cx={180} cy={560} r={20} fill={NEG} opacity={ramp(f, tT, tT + 10) + (st > 1 ? 1 : 0)} />
        <circle cx={850} cy={560} r={20} fill={POS} opacity={ramp(f, tF, tF + 10) + (st > 1 ? 1 : 0)} />
        <rect x={210} y={540} width={610 * g} height={40} rx={8} fill={GOLD} opacity={0.22} stroke={GOLD} strokeDasharray="10 8" strokeWidth={2} />
      </Svg>
      <F at={st === 1 ? tT : null} x={210} y={690}>
        <div style={{textAlign: 'center', width: 340}}>
          <T s={54}>TODAY</T>
          <T s={40} c={NEG}>
            NPR 30,000
          </T>
          <T s={34} c={SAGE} w={600}>
            needed
          </T>
        </div>
      </F>
      <F at={st === 1 ? tF : null} x={820} y={690}>
        <div style={{textAlign: 'center', width: 300}}>
          <T s={54}>DAY 20</T>
          <T s={40} c={POS}>
            Salary
          </T>
          <T s={34} c={SAGE} w={600}>
            expected
          </T>
        </div>
      </F>
      <F at={st === 1 ? tG : null} x={CX} y={480}>
        <T s={40} c={GOLD}>
          THE GAP
        </T>
      </F>
      {st === 2 && (
        <>
          <F at={0} x={CX} y={1000}>
            <div style={{clipPath: `inset(0 ${(1 - ramp(f, 0, 30)) * 100}% 0 0)`}}>
              <Art name="icons/liquidity_bridge" w={880} />
            </div>
          </F>
          <F at={tL - 4} x={CX} y={1320}>
            <H s={72} c={GOLD}>
              LIQUIDITY GAP
            </H>
            <H s={72} c={GOLD}>
              MANAGEMENT
            </H>
          </F>
        </>
      )}
      {st === 1 && (
        <F at={tG + 10} x={CX} y={1000}>
          <Art name="characters/ramesh_loan_phone_happy" h={420} />
        </F>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 12. Suresh: monthly deficit (s17-19)
const FlSuresh: React.FC = () => {
  const {on, st} = useBoard(17);
  const S = useS(st);
  const t30 = on(2, '30');
  const t35 = on(2, '35');
  const t5 = on(3, 'पाँच');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh_lo', 0, 0.14)}
      {S(2, 'tick', t30, 0.22)}
      {S(2, 'tick', t35, 0.22)}
      {S(3, 'impact', t5, 0.14)}
      {st === 1 && (
        <>
          <F at={0} x={CX} y={360}>
            <T s={34} c={SAGE} w={600} style={{letterSpacing: 4, textAlign: 'center'}}>
              CASE STUDY 2
            </T>
            <H s={86} c={GOLD}>
              SURESH
            </H>
          </F>
          <F at={2} x={CX} y={1000}>
            <Art name="characters/suresh_tired" h={680} float={2} />
          </F>
        </>
      )}
      {st >= 2 && (
        <>
          <F at={st === 2 ? t30 - 4 : null} x={CX} y={480}>
            <Box w={860} pad="16px 30px 8px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `1.5px solid ${POS}88`}}>
              <T s={42}>INCOME</T>
              <T s={84} c={POS}>
                30,000
              </T>
            </Box>
          </F>
          <F at={st === 2 ? t35 - 4 : null} x={CX} y={660}>
            <Box w={860} pad="16px 30px 8px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `1.5px solid ${NEG}88`}}>
              <T s={42}>EXPENSES</T>
              <T s={84} c={NEG}>
                35,000
              </T>
            </Box>
          </F>
        </>
      )}
      {st === 2 && (
        <F at={4} x={CX} y={1120}>
          <Art name="characters/suresh_tired" h={520} float={2} />
        </F>
      )}
      {st === 3 && (
        <>
          <F at={0} x={300} y={1090}>
            <Art name="characters/suresh_wallet" h={480} float={2} />
          </F>
          <F at={t5 - 6} x={740} y={1000}>
            <div style={{textAlign: 'center'}}>
              <T s={42} c={SAGE} w={600}>
                30,000 − 35,000
              </T>
              <H s={120} c={NEG}>
                −5,000
              </H>
              <T s={46} c={NEG}>
                / MONTH
              </T>
            </div>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13. debt trap (s20-22)
const FlTrap: React.FC = () => {
  const {f, on, st} = useBoard(20);
  const S = useS(st);
  const blocks: [string, number][] = [
    ['PRINCIPAL', on(2, 'साँवा')],
    ['INTEREST', on(2, 'ब्याज')],
    ['FEES', on(2, 'शुल्कको')],
  ];
  const tD = on(3, 'Debt');
  return (
    <AbsoluteFill>
      <Bg />
      {blocks.map(([t, a]) => (
        <React.Fragment key={t}>{S(2, 'pop', a, 0.14)}</React.Fragment>
      ))}
      {S(3, 'impact', tD, 0.18)}
      <Kicker still={st > 1}>BORROWING TO COVER A MONTHLY DEFICIT</Kicker>
      <F at={st === 1 ? 2 : null} x={300} y={720}>
        <Art name="characters/suresh_cash_cycle" h={480} />
      </F>
      <F at={st === 1 ? on(1, 'आम्दानी', 1, -4) : null} x={760} y={480}>
        <div style={{textAlign: 'center'}}>
          <T s={38} c={SAGE} w={600}>
            INCOME
          </T>
          <T s={56}>NO CHANGE</T>
        </div>
      </F>
      {blocks.map(([t, a], i) => {
        const p = st === 2 ? ramp(f, a - 4, a + 10) : st > 2 ? 1 : 0;
        return p > 0 ? (
          <div key={t} style={{position: 'absolute', left: 610, top: 960 - (i + 1) * 120 - (1 - p) * 60, width: 300, height: 108, opacity: p, borderRadius: 10, background: i === 0 ? 'rgba(245,243,233,0.14)' : `rgba(224,138,116,${0.25 + i * 0.12})`, border: `2px solid ${NEG}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: IVORY}}>
            {t}
          </div>
        ) : null;
      })}
      {st >= 2 && (
        <F at={st === 2 ? blocks[2][1] + 8 : null} x={760} y={1000}>
          <T s={36} c={NEG}>
            OBLIGATIONS ↑
          </T>
        </F>
      )}
      <F at={st === 3 ? on(3, 'होइन', 1, -6) : 1e9} x={CX} y={1170}>
        <div style={{position: 'relative'}}>
          <T s={44} c={SAGE}>
            LIQUIDITY MANAGEMENT
          </T>
          <div style={{position: 'absolute', left: -10, right: -10, top: 26, height: 5, background: NEG}} />
        </div>
      </F>
      <F at={tD - 4} x={CX} y={1310}>
        <H s={112} c={NEG}>
          DEBT TRAP
        </H>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 14. late repayment (s23)
const FlLate: React.FC = () => {
  const {at} = useBoard(23);
  const rows: [string, number][] = [
    ['Additional Interest', at('थप')],
    ['Late Payment Charges', at('जरिवाना')],
    ['Creditworthiness Risk', at('ऋणयोग्यतामा')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="notify" at={at('नसके')} volume={0.12} />
      <Kicker>IF REPAYMENT IS LATE</Kicker>
      <F at={2} x={290} y={560}>
        <Art name="icons/warning_notice" h={280} />
      </F>
      <F at={8} x={760} y={560}>
        <Art name="icons/credit_gauge" h={250} />
      </F>
      {rows.map(([t, a], i) => (
        <F key={t} at={a - 4} x={CX} y={860 + i * 150}>
          <Box w={860} pad="18px 28px 10px" style={{display: 'flex', alignItems: 'center', gap: 22, border: `1.5px solid ${NEG}77`}}>
            <svg width={54} height={54} viewBox="0 0 54 54">
              <path d="M27 4 L51 48 H3 Z" fill={NEG} opacity={0.9} />
              <rect x={24.5} y={18} width={5} height={16} rx={2} fill={BG1} />
              <circle cx={27} cy={40} r={3} fill={BG1} />
            </svg>
            <T s={50}>{t}</T>
          </Box>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 15. the real cost: assumptions (s24-25)
const FlCost: React.FC = () => {
  const {on, st} = useBoard(24);
  const S = useS(st);
  const rows: [string, string, number][] = [
    ['LOAN AMOUNT', 'NPR 30,000', on(2, '30')],
    ['ANNUAL INTEREST RATE', '12%', on(2, '12')],
    ['LOAN PERIOD', '30 DAYS', on(2, '30', 2)],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh', 0, 0.15)}
      {rows.map(([t, , a]) => (
        <React.Fragment key={t}>{S(2, 'tick', a, 0.22)}</React.Fragment>
      ))}
      {st === 1 && (
        <>
          <F at={2} x={CX} y={420}>
            <H s={80} c={GOLD}>
              TOTAL COST
            </H>
            <H s={80} c={GOLD}>
              OF BORROWING
            </H>
          </F>
          <F at={4} x={CX} y={1040}>
            <Art name="scenes/calculator_bill_desk" h={640} />
          </F>
        </>
      )}
      {st === 2 && (
        <>
          <Kicker>ILLUSTRATIVE EXAMPLE</Kicker>
          {rows.map(([t, v, a], i) => (
            <F key={t} at={a - 4} x={CX} y={500 + i * 290}>
              <div style={{textAlign: 'center'}}>
                <T s={42} c={SAGE} w={600}>
                  {t}
                </T>
                <H s={116} c={i === 1 ? GOLD : IVORY}>
                  {v}
                </H>
              </div>
            </F>
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 16. interest, fee, total (s26-27)
const FlInterest: React.FC = () => {
  const {f, on, st} = useBoard(26);
  const S = useS(st);
  const parts = ['30,000', '× 12%', '× 30', '÷ 365'];
  const tR = on(1, 'लगभग');
  const tP = on(2, 'Processing');
  const t796 = on(2, '796');
  const W = 680;
  const bi = st === 2 ? ramp(f, 0, 16) : 0;
  const bf = st === 2 ? ramp(f, tP, tP + 20) : 0;
  const d = st === 2 ? ramp(f, t796 + 10, t796 + 40) : 0;
  const R = 120;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [CX - 170 + R * Math.sin(a * 2 * Math.PI), 1230 - R * Math.cos(a * 2 * Math.PI)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return `M ${x0} ${y0} A ${R} ${R} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${x1} ${y1}`;
  };
  return (
    <AbsoluteFill>
      <Bg />
      {parts.map((p, i) => (
        <React.Fragment key={p}>{S(1, 'tick', 2 + i * 6, 0.2)}</React.Fragment>
      ))}
      {S(1, 'ding', tR, 0.12)}
      {S(2, 'tick', tP, 0.2)}
      {S(2, 'impact', t796, 0.16)}
      <Kicker still={st > 1}>{st === 1 ? 'INTEREST FOR 30 DAYS' : 'TOTAL BORROWING COST'}</Kicker>
      {st === 1 && (
        <>
          <F at={0} x={CX} y={520}>
            <div style={{display: 'flex', gap: 14, alignItems: 'baseline', whiteSpace: 'nowrap'}}>
              {parts.map((p, i) => (
                <span key={p} style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, color: i === 1 ? GOLD : IVORY, opacity: ramp(f, i * 6, i * 6 + 8)}}>
                  {p}
                </span>
              ))}
            </div>
          </F>
          <F at={tR - 6} x={CX} y={800}>
            <T s={42} c={SAGE} w={600} style={{textAlign: 'center'}}>
              INTEREST
            </T>
            <H s={124} c={GOLD}>
              <Num to={295.89} at={tR} dec={2} pre="NPR " />
            </H>
          </F>
          <F at={on(1, '296', 1, -4)} x={CX} y={990}>
            <T s={54}>≈ NPR 296</T>
          </F>
          <F at={4} x={CX} y={1250}>
            <Art name="icons/calculator_slim" h={260} />
          </F>
        </>
      )}
      {st === 2 && (
        <>
          <F at={0} x={CX} y={450}>
            <div style={{width: 860}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <T s={40}>Interest</T>
                <T s={44}>NPR 296</T>
              </div>
              <div style={{height: 40, width: W * (296 / 500) * bi, background: IVORY, opacity: 0.8, borderRadius: 6, margin: '6px 0 20px'}} />
              <div style={{display: 'flex', justifyContent: 'space-between', opacity: bf > 0 ? 1 : 0}}>
                <T s={40}>Processing Fee</T>
                <T s={44} c={GOLD}>
                  NPR 500
                </T>
              </div>
              <div style={{height: 40, width: W * bf, background: GOLD, borderRadius: 6, marginTop: 6}} />
            </div>
          </F>
          <F at={t796 - 8} x={CX} y={860}>
            <T s={46} c={SAGE} style={{textAlign: 'center'}}>
              296 + 500 =
            </T>
            <H s={136} c={GOLD}>
              NPR 796
            </H>
          </F>
          {d > 0 && (
            <>
              <Svg>
                <path d={arc(0, 0.372 * d)} stroke={IVORY} strokeOpacity={0.85} strokeWidth={50} fill="none" />
                {d > 0.37 && <path d={arc(0.372, 0.372 + 0.628 * Math.min(1, (d - 0.37) / 0.63) - 0.001)} stroke={GOLD} strokeWidth={50} fill="none" />}
              </Svg>
              <F at={t796 + 24} x={720} y={1230}>
                <div style={{width: 340}}>
                  <T s={40}>Interest 37.2%</T>
                  <T s={40} c={GOLD}>
                    Fee 62.8%
                  </T>
                </div>
              </F>
            </>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 17. 2.65% for 30 days (s28-30)
const FlEffective: React.FC = () => {
  const {f, on, st} = useBoard(28);
  const S = useS(st);
  const tE = on(1, '2.65');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'tick', on(1, 'कुल', 1, -6), 0.2)}
      {S(1, 'impact', tE, 0.16)}
      <Kicker still={st > 1}>EFFECTIVE COST FOR 30 DAYS</Kicker>
      <F at={st === 1 ? on(1, 'वार्षिक', 1, -4) : null} x={CX} y={430}>
        <T s={46} c={SAGE}>
          Annual interest rate: <span style={{color: IVORY}}>12%</span>
        </T>
      </F>
      <F at={st === 1 ? on(1, 'कुल', 1, -6) : null} x={CX} y={560}>
        <T s={50}>795.89 ÷ 30,000 × 100</T>
      </F>
      <F at={st === 1 ? tE - 6 : null} x={CX} y={800}>
        <div style={{transform: `scale(${st === 1 ? 1.1 - 0.1 * ramp(f, tE, tE + 14) : 1})`}}>
          <H s={170} c={GOLD}>
            2.65%
          </H>
        </div>
      </F>
      <F at={st === 1 ? tE + 6 : null} x={CX} y={980}>
        <H s={54}>30-DAY TOTAL BORROWING COST</H>
      </F>
      <F at={st === 1 ? tE + 16 : null} x={CX} y={1080}>
        <T s={36} c={SAGE} w={600}>
          Not an annual rate or APR
        </T>
      </F>
      <Disc at={st === 2 ? 4 : st > 2 ? -60 : 1e9} y={1300}>
        Illustrative calculation. Actual bank rates and fees may vary.
      </Disc>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 18. total cost of borrowing (s31)
const FlTcob: React.FC = () => {
  const {f, at} = useBoard(31);
  const tI = at('ब्याजदरबाट');
  const tT = at('Total');
  const chips = ['Interest', 'Processing Fee', 'Penalty', 'Repayment Terms'];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="ding" at={tT} volume={0.14} />
      <F at={tI - 4} x={CX} y={420}>
        <div style={{position: 'relative'}}>
          <H s={64} c={SAGE}>
            INTEREST RATE ONLY
          </H>
          <div style={{position: 'absolute', left: -10, right: -10, top: 36, height: 6, background: NEG, transformOrigin: 'left', transform: `scaleX(${ramp(f, at('होइन') - 4, at('होइन') + 8)})`}} />
        </div>
      </F>
      <F at={at('होइन')} x={CX} y={560}>
        <H s={96} c={GOLD}>
          ≠
        </H>
      </F>
      <F at={tT - 4} x={CX} y={740}>
        <H s={84} c={GOLD}>
          TOTAL COST
        </H>
        <H s={84} c={GOLD}>
          OF BORROWING
        </H>
      </F>
      {chips.map((c, i) => (
        <F key={c} at={tT + 8 + i * 5} x={290 + (i % 2) * 450} y={1010 + Math.floor(i / 2) * 120}>
          <Box w={420} pad="16px 16px 8px" style={{textAlign: 'center'}}>
            <T s={42}>{c}</T>
          </Box>
        </F>
      ))}
      <F at={tT + 20} x={CX} y={1340}>
        <Art name="icons/receipt_percent" h={150} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 19. benefits (s32)
const Stopwatch: React.FC<{h: number; fast?: number}> = ({h, fast = 1}) => {
  const f = useCurrentFrame();
  const a = (f * 6 * fast) % 360;
  return (
    <svg width={h} height={h} viewBox="0 0 100 100">
      <rect x={42} y={2} width={16} height={10} rx={3} fill={GOLD} />
      <circle cx={50} cy={56} r={40} fill={BG1} stroke={GOLD} strokeWidth={6} />
      <circle cx={50} cy={56} r={32} fill="none" stroke={CHAMP} strokeOpacity={0.3} strokeWidth={2} />
      <line x1={50} y1={56} x2={50 + 26 * Math.sin((a * Math.PI) / 180)} y2={56 - 26 * Math.cos((a * Math.PI) / 180)} stroke={IVORY} strokeWidth={5} strokeLinecap="round" />
      <circle cx={50} cy={56} r={5} fill={GOLD} />
    </svg>
  );
};
const FlBenefits: React.FC = () => {
  const {at} = useBoard(32);
  const rows: [string, React.ReactNode, number][] = [
    ['FINANCIAL ACCESS', <Art key="a" name="icons/phone_bank_coins" h={240} />, at('पहुँच') - 6],
    ['SPEED', <Stopwatch key="b" h={220} fast={2} />, at('गति') - 6],
    ['CONVENIENCE', <Art key="c" name="icons/phone_loan_hand" h={240} />, at('सुविधा') - 6],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={0} volume={0.14} />
      {rows.map(([t, , a]) => (
        <Sfx key={t} name="pop" at={a + 6} volume={0.12} />
      ))}
      <Kicker>THE BENEFITS</Kicker>
      {rows.map(([t, img, a], i) => (
        <F key={t} at={a} x={CX} y={510 + i * 310}>
          <div style={{display: 'flex', alignItems: 'center', gap: 40, width: 860}}>
            <div style={{width: 260, display: 'flex', justifyContent: 'center'}}>{img}</div>
            <T s={60} c={i === 0 ? GOLD : IVORY}>
              {t}
            </T>
          </div>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 20. paradox of convenience (s33-34)
const FlParadox: React.FC = () => {
  const {f, on, st} = useBoard(33);
  const S = useS(st);
  const shrink = st === 2 ? ramp(f, on(2, 'सोच्ने'), on(2, 'घट्न') + 10) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'whoosh_rev', 0, 0.16)}
      <F at={st === 1 ? on(1, 'जोखिम', 1, -6) : null} x={CX} y={400}>
        <H s={74}>सुविधा नै</H>
        <H s={74} c={GOLD}>
          जोखिम पनि बन्न सक्छ।
        </H>
      </F>
      {st === 1 && (
        <F at={2} x={CX} y={1060}>
          <Art name="characters/owner_phone_approved" h={620} float={2} />
        </F>
      )}
      {st === 2 && (
        <>
          <div style={{position: 'absolute', left: 70, top: 600, width: 420, height: 620, borderRadius: 18, background: 'rgba(95,211,160,0.14)', border: `2px solid ${POS}88`}} />
          <div style={{position: 'absolute', left: 520, top: 600, width: 420, height: 620, borderRadius: 18, background: 'rgba(224,138,116,0.16)', border: `2px solid ${NEG}88`}} />
          <F at={0} x={280} y={820}>
            <Stopwatch h={260} fast={1 + 5 * ramp(f, 0, 90)} />
          </F>
          <F at={0} x={730} y={820}>
            <svg width={260} height={260} viewBox="0 0 100 100">
              <circle cx={50} cy={50} r={40} fill={BG1} stroke={NEG} strokeWidth={6} />
              <path d={`M50 50 L50 10 A40 40 0 ${1 - shrink > 0.5 ? 1 : 0} 1 ${50 + 40 * Math.sin(2 * Math.PI * Math.max(0.02, 0.95 * (1 - shrink)))} ${50 - 40 * Math.cos(2 * Math.PI * Math.max(0.02, 0.95 * (1 - shrink)))} Z`} fill={NEG} opacity={0.75} />
            </svg>
          </F>
          <F at={on(2, 'लाग्ने', 1, -4)} x={280} y={1090}>
            <div style={{textAlign: 'center', width: 400}}>
              <T s={44}>FAST</T>
              <T s={44} c={POS}>
                BORROWING
              </T>
            </div>
          </F>
          <F at={on(2, 'सोच्ने', 1, -4)} x={730} y={1090}>
            <div style={{textAlign: 'center', width: 400}}>
              <T s={44}>DECISION TIME</T>
              <T s={44} c={NEG}>
                SHRINKS
              </T>
            </div>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 21. three questions (s35-38)
const FlQuestions: React.FC = () => {
  const {on, st} = useBoard(35);
  const S = useS(st);
  const qs: [string, string, string, string][] = [
    ['01', 'PURPOSE', 'ऋण किन लिने?', 'icons/checklist_magnifier'],
    ['02', 'TOTAL COST', 'कुल लागत कति?', 'icons/calculator_slim'],
    ['03', 'REPAYMENT SOURCE', 'ऋण कसरी तिर्ने?', 'icons/cash_bundle'],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh_lo', 0, 0.14)}
      {[2, 3, 4].map((s) => (
        <React.Fragment key={s}>{S(s, 'tick', 2, 0.22)}</React.Fragment>
      ))}
      {st === 1 ? (
        <>
          <F at={on(1, 'तीनवटा', 1, -6)} x={CX} y={420}>
            <H s={150} c={GOLD}>
              3
            </H>
            <H s={70}>FINANCIAL QUESTIONS</H>
          </F>
          <F at={2} x={CX} y={1080}>
            <Art name="characters/owner_question" h={600} float={2} />
          </F>
        </>
      ) : (
        <>
          <Kicker still>BEFORE YOU BORROW</Kicker>
          {qs.map(([n, t, np, img], i) => (
            <F key={n} at={st === i + 2 ? 0 : st > i + 2 ? null : 1e9} x={CX} y={500 + i * 310}>
              <Box w={880} h={280} gold={st === i + 2} pad="14px 26px" style={{display: 'flex', alignItems: 'center', gap: 22, opacity: st === i + 2 ? 1 : 0.6}}>
                <H s={104} c={GOLD} style={{width: 150}}>
                  {n}
                </H>
                <div style={{flex: 1}}>
                  <T s={50}>{t}</T>
                  <T s={46} c={CHAMP}>
                    {np}
                  </T>
                </div>
                <Art name={img} h={170} w={180} shadow={false} />
              </Box>
            </F>
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 22. loan limit is not wealth (s39-40)
const FlLimit: React.FC = () => {
  const {f, on, st} = useBoard(39);
  const S = useS(st);
  const tW = on(1, 'सम्पत्ति');
  const sw = st === 2 ? ramp(f, 0, 20) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'impact', tW, 0.16)}
      <F at={st === 1 ? 2 : null} x={CX} y={680}>
        <div style={{position: 'relative', width: 560, height: 560}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', opacity: 1 - sw, transform: `scale(${1 - 0.15 * sw})`}}>
            <Art name="icons/phone_loan_hand" h={540} />
          </div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', opacity: sw, transform: `scale(${0.85 + 0.15 * sw})`}}>
            <Art name="icons/loan_contract_chain" h={500} />
          </div>
        </div>
      </F>
      <F at={st === 1 ? on(1, 'Loan', 1, -4) : null} x={CX} y={360}>
        <T s={40} c={SAGE} w={600} style={{textAlign: 'center'}}>
          AVAILABLE LOAN LIMIT
        </T>
      </F>
      <F at={st === 1 ? tW - 6 : null} x={CX} y={1100}>
        <H s={88}>
          LOAN LIMIT <span style={{color: GOLD}}>≠</span> WEALTH
        </H>
      </F>
      <F at={st === 2 ? on(2, 'दायित्व', 1, -10) : 1e9} x={CX} y={1260}>
        <H s={50}>Borrowed Money</H>
        <H s={50} c={NEG}>
          = Repayment Obligation
        </H>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 23. future purchasing power (s41)
const FlFuture: React.FC = () => {
  const {at} = useBoard(41);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={0} volume={0.14} />
      <F at={at('भविष्यको') - 6} x={CX} y={400}>
        <H s={64}>FUTURE PURCHASING POWER</H>
        <H s={76} c={GOLD}>
          → PRESENT
        </H>
      </F>
      <F at={4} x={CX} y={900}>
        <Art name="scenes/future_to_present" h={580} />
      </F>
      <F at={at('नयाँ') - 6} x={CX} y={1290}>
        <H s={56}>
          NO <span style={{color: NEG}}>NEW INCOME</span> IS CREATED
        </H>
      </F>
      <F at={at('सिर्जना')} x={CX} y={1390}>
        <T s={38} c={SAGE} w={600}>
          The repayment stays on your future timeline.
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 24. final insight (s42)
const FlFinal: React.FC = () => {
  const {at} = useBoard(42);
  const chips: [string, number][] = [
    ['Loan Purpose', at('उपयोग')],
    ['Borrowing Cost', at('उपयोग') + 8],
    ['Repayment Capacity', at('भुक्तानी')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="ding" at={at('उपयोग')} volume={0.18} />
      <F at={at('मूल्य') - 6} x={CX} y={400}>
        <H s={66}>ऋणको मूल्य त्यसको</H>
        <H s={66} c={GOLD}>
          उपयोगमा निर्भर हुन्छ।
        </H>
      </F>
      <F at={2} x={CX} y={900}>
        <Art name="scenes/owner_balancing" h={600} />
      </F>
      {chips.map(([c, a], i) => (
        <F key={c} at={a} x={CX} y={1250 + i * 70}>
          <T s={44} c={i === 2 ? GOLD : IVORY}>
            {c}
          </T>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 25. CTA (s43-44)
const FlCta: React.FC = () => {
  const {on, st} = useBoard(43);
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
          <F at={on(1, 'Follow', 1, -8)} x={CX} y={420}>
            <H s={74}>FOLLOW</H>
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

// ------------------------------------------------------------ 26. outro (s45)
const FlOutro: React.FC = () => {
  const f = useCurrentFrame();
  const sep = ramp(f, 24, 56);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: BG1}} />
      <Sfx name="ding" at={26} volume={0.14} />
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
      <F at={50} x={CX + 25} y={1200} dur={30}>
        <T s={30} c={MUTED} w={600}>
          Educational content, not a product recommendation.
        </T>
      </F>
    </AbsoluteFill>
  );
};

export const FONELOAN_SCENES: Record<string, React.FC> = {
  'fl-hook': FlHook,
  'fl-instant': FlInstant,
  'fl-question': FlQuestion,
  'fl-what': FlWhat,
  'fl-analytics': FlAnalytics,
  'fl-eligible': FlEligible,
  'fl-banks': FlBanks,
  'fl-amount': FlAmount,
  'fl-types': FlTypes,
  'fl-ramesh': FlRamesh,
  'fl-gap': FlGap,
  'fl-suresh': FlSuresh,
  'fl-trap': FlTrap,
  'fl-late': FlLate,
  'fl-cost': FlCost,
  'fl-interest': FlInterest,
  'fl-effective': FlEffective,
  'fl-tcob': FlTcob,
  'fl-benefits': FlBenefits,
  'fl-paradox': FlParadox,
  'fl-questions': FlQuestions,
  'fl-limit': FlLimit,
  'fl-future': FlFuture,
  'fl-final': FlFinal,
  'fl-cta': FlCta,
  'fl-outro': FlOutro,
};
