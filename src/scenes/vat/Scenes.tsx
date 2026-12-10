import React from 'react';
import {Img, staticFile} from 'remotion';
import {ramp} from '../../components/story/kit';
import {Sfx} from '../../components/ui';
import {EndCard} from '../../components/EndCard';
import {inr, useCount, useIn} from '../hdl/ink';
import {Badge, Card, Ico, In, Kick, Num, P, Src, T, useStep} from './kit';

/**
 * "VAT संशोधन २०८३: १८० दिनको नियम" (54 scenes on 13 boards, theme "vat").
 * Law (Nepal Gazette, Part 2, Khanda 76, Atiriktanka 63, 2083-08-23; Ordinance No. 21 of 2083,
 * "अर्थ सम्बन्धी केही नेपाल ऐनलाई संशोधन गर्ने अध्यादेश, २०८३", in force immediately, s.1(2)):
 *   VAT Act s.14क(2क) billing software, s.17(9) 180-day rule + proviso, Schedule 2 item 2 replaced.
 * Numbers (checked in code): 10,00,000 x 13% = 1,30,000; total 11,30,000; 11,30,000 x 10% x 60 / 365 = 18,575.34;
 * 50% paid = 5,65,000; proportionate VAT on the unpaid half = 65,000; retention 5% of 1,00,00,000 = 5,00,000.
 */

const {green: G, red: R, gold: GOLD, grey: GREY, ink: NAVY, amber: AMB} = P;
const W = '#FFFFFF';
const LAW = 'Nepal Gazette, Part 2, 23 Mangsir 2083 · Ordinance No. 21/2083';

/** small pill */
const Pill: React.FC<{c: string; bg?: string; s?: number; children: React.ReactNode}> = ({c, bg, s = 24, children}) => (
  <div style={{display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 8, padding: '8px 18px', borderRadius: 999, background: bg ?? c + '1A', border: `2px solid ${c}55`}}>
    <T en s={s} c={c} w={800}>
      {children}
    </T>
  </div>
);

/** label ..... value row */
const Row: React.FC<{l: React.ReactNode; v: React.ReactNode; c?: string; at: number; s?: number; bold?: boolean; line?: boolean; ls?: number}> = ({l, v, c = NAVY, at, s = 40, bold, line = true, ls = 28}) => {
  const p = useIn(at);
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0', borderBottom: line ? `2px solid ${P.line}` : 'none', opacity: Math.min(1, p * 1.3), transform: `translateX(${(1 - p) * 30}px)`}}>
      <T en s={ls} c={bold ? NAVY : GREY} w={bold ? 800 : 700}>
        {l}
      </T>
      <T en s={s} c={c} w={800}>
        {v}
      </T>
    </div>
  );
};

// ================= 1. hook: invoice + 180 days =================
const Hook: React.FC = () => {
  const {on, st, f} = useStep();
  const tP = on(1, 'दस');
  const tV = on(2, 'एक');
  const tC = on(3, 'भुक्तानी');
  const tR = on(3, 'समायोजन');
  const days = Math.round(useCount(180, tC, 50));
  if (st === 4) {
    return (
      <>
        <In at={-60} y={210}>
          <Card dark pad="30px 34px">
            <T s={58} c={W} w={800} style={{whiteSpace: 'normal', lineHeight: 1.4}}>
              <span style={{color: '#F2C66D'}}>180 दिनमा</span> Supplier लाई पैसा नतिरे VAT Credit के हुन्छ?
            </T>
          </Card>
        </In>
        <div style={{position: 'absolute', left: 500, top: 600, width: 450, display: 'flex', flexDirection: 'column', gap: 16}}>
          <In at={-60} x={0} y={0} w={450} style={{position: 'relative'}}>
            <Card accent={R} pad="14px 20px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Badge n="invoice" c={R} bg={P.redL} s={60} />
              <div>
                <T en s={20} c={GREY} w={800}>
                  INPUT VAT CREDIT
                </T>
                <T en s={36} c={R} w={800}>
                  Rs. 1,30,000
                </T>
              </div>
            </Card>
          </In>
          <In at={-60} x={0} y={0} w={450} style={{position: 'relative'}}>
            <Card pad="14px 20px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Badge n="cal" s={60} />
              <div>
                <T en s={20} c={GREY} w={800}>
                  PAY SUPPLIER WITHIN
                </T>
                <T en s={36} w={800}>
                  180 days
                </T>
              </div>
            </Card>
          </In>
        </div>
      </>
    );
  }
  const red = f >= tR;
  return (
    <>
      <In at={0} y={200}>
        <Card pad="22px 30px">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `3px solid ${NAVY}`, paddingBottom: 10}}>
            <T en s={30} w={800}>
              TAX INVOICE
            </T>
            <T en s={20} c={GREY} w={700}>
              Credit purchase
            </T>
          </div>
          <Row l="Purchase" v="Rs. 10,00,000" at={tP} s={st === 1 ? 56 : 40} />
          {st >= 2 && <Row l="VAT @ 13%" v="Rs. 1,30,000" c={R} at={tV} s={48} />}
          {st >= 2 && <Row l="Total Payable" v="Rs. 11,30,000" at={tV + 12} bold line={false} />}
        </Card>
      </In>
      {st >= 2 && (
        <In at={on(2, 'VAT')} y={st === 2 ? 640 : 610} x={60} w={420}>
          <Pill c={G}>Input VAT Credit claimed ✓</Pill>
        </In>
      )}
      {st === 3 && (
        <In at={tC - 6} y={700}>
          <Card accent={red ? R : undefined} pad="22px 30px" style={{display: 'flex', alignItems: 'center', gap: 30}}>
            <div style={{width: 200, height: 210, borderRadius: 22, border: `3px solid ${red ? R : NAVY}`, overflow: 'hidden', flex: 'none'}}>
              <div style={{background: red ? R : NAVY, padding: '8px 0', textAlign: 'center'}}>
                <T en s={22} c={W} w={800}>
                  DAYS
                </T>
              </div>
              <div style={{textAlign: 'center', paddingTop: 22}}>
                <Num s={92} c={red ? R : NAVY}>
                  {days}
                </Num>
              </div>
            </div>
            <div>
              <T en s={26} c={GREY} w={700}>
                Supplier not paid on time?
              </T>
              <T s={44} w={800} c={red ? R : NAVY} style={{whiteSpace: 'normal', marginTop: 6}}>
                VAT Credit समायोजन
              </T>
            </div>
          </Card>
        </In>
      )}
      {st === 2 && <Sfx name="ding" at={tV} volume={0.14} />}
      {st === 3 && <Sfx name="impact" at={tR} volume={0.14} />}
    </>
  );
};

// ================= 2. what changed =================
const CHANGES = [
  {n: '01', t: '180-Day Supplier Payment', s: 'VAT Act s.17(9)', i: 'clock' as const, w: 'समयसीमा'},
  {n: '02', t: 'Zero-rated Service Export', s: 'Schedule 2, item 2', i: 'globe' as const, w: 'शून्य'},
  {n: '03', t: 'Electronic Billing', s: 'VAT Act s.14क(2क)', i: 'laptop' as const, w: 'विद्युतीय'},
];
const Change: React.FC = () => {
  const {on, st, f} = useStep();
  const hl = st === 3 ? ramp(f, on(3, 'एक'), on(3, 'एक') + 14) : 0;
  return (
    <>
      <In at={on(1, 'प्रकाशित')} x={60} y={200} w={480}>
        <Kick>VAT Amendment 2083</Kick>
        <T s={44} w={800} style={{marginTop: 8, whiteSpace: 'normal', lineHeight: 1.35}}>
          मूल्य अभिवृद्धि कर ऐन, २०५२ मा संशोधन
        </T>
        <T en s={26} c={GREY} w={700} style={{marginTop: 12, whiteSpace: 'normal'}}>
          Published: Mangsir 23, 2083
        </T>
        <T en s={26} c={GREY} w={700} style={{whiteSpace: 'normal'}}>
          Ordinance No. 21 · in force immediately
        </T>
      </In>
      <In at={0} x={590} y={190} w={360}>
        <div style={{borderRadius: 12, overflow: 'hidden', boxShadow: '0 16px 40px rgba(15,42,74,0.18)', border: `2px solid ${P.line}`, height: 470, background: W}}>
          <Img src={staticFile('projects/vat-2083/gazette-p1.jpg')} style={{width: 360, marginTop: -60}} />
        </div>
        <T en s={18} c={GREY} w={600} style={{marginTop: 8, whiteSpace: 'normal'}}>
          Nepal Gazette, Part 2 (copy shared by the creator)
        </T>
      </In>
      {st >= 2 &&
        CHANGES.map((c, i) => {
          const a = on(2, c.w);
          const dim = st === 3 && i > 0 ? 1 - hl * 0.55 : 1;
          const big = st === 3 && i === 0;
          return (
            <In key={c.n} at={a} y={730 + i * 165} style={{opacity: dim}}>
              <Card accent={big ? GOLD : undefined} pad="18px 26px" style={{display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${big ? 1 + hl * 0.03 : 1})`, borderLeft: `10px solid ${big ? GOLD : NAVY}`}}>
                <Num s={52} c={big ? GOLD : NAVY}>
                  {c.n}
                </Num>
                <div style={{flex: 1}}>
                  <T en s={36} w={800}>
                    {c.t}
                  </T>
                  <T en s={22} c={GREY} w={700}>
                    {c.s}
                  </T>
                </div>
                <Badge n={c.i} s={70} />
              </Card>
            </In>
          );
        })}
      {st === 3 && (
        <In at={on(3, 'Cash')} x={560} y={1235} w={390}>
          <Pill c={R}>Direct Cash Flow impact</Pill>
        </In>
      )}
    </>
  );
};

// ================= 3. the 180-day rule =================
const NODES = [
  {d: 0, t: 'Purchase Invoice', c: NAVY},
  {d: 30, t: 'VAT Credit Claimed', c: G},
  {d: 90, t: 'Payment Pending', c: GREY},
  {d: 150, t: 'Warning', c: AMB},
  {d: 180, t: 'VAT Credit Adjustment Risk', c: R},
];
const Rule: React.FC = () => {
  const {on, st, f, at} = useStep();
  const cues = [on(1, 'नयाँ'), on(1, 'तोकिएको'), on(1, 'आपूर्तिकर्तालाई'), on(1, 'Input'), on(1, 'लिइसकेको')];
  const X0 = 110;
  const X1 = 900;
  const x = (d: number) => X0 + ((X1 - X0) * d) / 180;
  const head = Math.max(...NODES.map((n, i) => (f >= cues[i] ? n.d : 0)));
  const prog = ramp(f, cues[0], cues[4] + 10);
  const p5 = useIn(cues[4]);
  if (st === 2) {
    const tL = at('त्यसको');
    return (
      <>
        <In at={0} y={200}>
          <Kick>Now linked</Kick>
          <T s={48} w={800} style={{marginTop: 6}}>
            खरिद बिल + भुक्तानीको अवस्था
          </T>
        </In>
        <div style={{position: 'absolute', left: 60, top: 400, width: 890, display: 'flex', gap: 24}}>
          {[
            {t: 'Supplier Payable', s: 'Owed to the supplier', v: 'Rs. 11,30,000', c: NAVY, i: 'invoice' as const, a: at('खरिद')},
            {t: 'Input VAT Credit', s: 'Claimed against your VAT', v: 'Rs. 1,30,000', c: G, i: 'percent' as const, a: at('बिल') + 6},
          ].map((b) => (
            <In key={b.t} at={b.a} x={0} y={0} w={433} style={{position: 'relative'}}>
              <Card pad="24px 22px" style={{textAlign: 'center'}}>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                  <Badge n={b.i} c={b.c} s={84} />
                </div>
                <T en s={32} w={800} style={{marginTop: 12}}>
                  {b.t}
                </T>
                <T en s={22} c={GREY} w={700}>
                  {b.s}
                </T>
                <Num s={46} c={b.c} style={{marginTop: 10}}>
                  {b.v}
                </Num>
              </Card>
            </In>
          ))}
        </div>
        <In at={tL} y={800}>
          <Card accent={GOLD} pad="20px 28px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <Ico n="flow" s={64} c={GOLD} />
            <T en s={30} w={800} style={{whiteSpace: 'normal', flex: 1}}>
              Credit now depends on whether the invoice is <span style={{color: GOLD}}>paid within 180 days</span>
            </T>
          </Card>
        </In>
        <Src y={1000}>Example amounts. 180 days are counted from the date the tax invoice was issued (VAT Act s.17(9)).</Src>
      </>
    );
  }
  return (
    <>
      <In at={0} y={200}>
        <Kick>The 180-Day Rule · VAT Act s.17(9)</Kick>
        <T en s={26} c={GREY} w={700}>
          Days counted from the tax invoice date
        </T>
      </In>
      <svg width={1080} height={520} style={{position: 'absolute', left: 0, top: 300}}>
        <line x1={X0} x2={X1} y1={200} y2={200} stroke={P.line} strokeWidth={10} strokeLinecap="round" />
        <line x1={X0} x2={X0 + (X1 - X0) * prog} y1={200} y2={200} stroke={head >= 180 ? R : NAVY} strokeWidth={10} strokeLinecap="round" />
        {NODES.map((n, i) => {
          const p = ramp(f, cues[i], cues[i] + 8);
          const up = i % 2 === 0;
          return (
            <g key={n.d} opacity={0.25 + 0.75 * p}>
              <circle cx={x(n.d)} cy={200} r={i === 4 ? 22 : 16} fill={p > 0.5 ? n.c : W} stroke={n.c} strokeWidth={5} />
              <text x={x(n.d)} y={up ? 150 : 268} fill={n.c} fontFamily="Inter" fontWeight={800} fontSize={30} textAnchor="middle">
                Day {n.d}
              </text>
            </g>
          );
        })}
      </svg>
      {NODES.map((n, i) => {
        const up = i % 2 === 0;
        const w = i === 4 ? 230 : 190;
        return (
          <In key={n.t} at={cues[i]} x={Math.min(950 - w, Math.max(60, x(n.d) - w / 2))} y={up ? 330 : 590} w={w} dy={10}>
            <T en s={22} c={n.c} w={800} style={{textAlign: 'center', whiteSpace: 'normal', lineHeight: 1.2}}>
              {n.t}
            </T>
          </In>
        );
      })}
      <In at={cues[3]} y={720}>
        <Card accent={R} pad="20px 28px">
          <T en s={24} c={GREY} w={800}>
            IF NOT PAID WITHIN 180 DAYS
          </T>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 10}}>
            <Ico n="cross" s={44} c={R} sw={6} />
            <T en s={30} w={800}>
              Credit not yet taken: cannot be taken
            </T>
          </div>
          {f >= cues[4] && (
            <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 8, opacity: p5}}>
              <Ico n="alert" s={44} c={R} sw={5} />
              <T en s={30} w={800} style={{whiteSpace: 'normal'}}>
                Credit already taken: adjust in the next return
              </T>
            </div>
          )}
        </Card>
      </In>
      <Src y={1010} at={cues[4]}>
        Proviso: if an advance written agreement sets special payment terms, paying within that agreed period does not bar the credit.
      </Src>
      {st === 1 && <Sfx name="impact" at={cues[4]} volume={0.12} />}
    </>
  );
};

// ================= 4. numerical example =================
const Example: React.FC = () => {
  const {on, st, f, at} = useStep();
  const tA = on(4, 'भुक्तानी');
  const tB = on(4, 'समायोजन');
  if (st >= 4) {
    const rev = useCount(130000, tB, 26);
    return (
      <>
        <In at={-60} y={200}>
          <Kick>Same purchase · two outcomes</Kick>
          <T en s={26} c={GREY} w={700}>
            Purchase Rs. 10,00,000 · VAT Rs. 1,30,000 · Total Rs. 11,30,000
          </T>
        </In>
        <div style={{position: 'absolute', left: 60, top: 320, width: 890, display: 'flex', gap: 24, opacity: st === 5 ? 0.5 : 1}}>
          <In at={st === 4 ? 0 : -60} x={0} y={0} w={433} style={{position: 'relative'}}>
            <Card accent={G} pad="22px 22px" style={{minHeight: 400}}>
              <Pill c={G}>Scenario A</Pill>
              <T en s={32} w={800} style={{marginTop: 14, whiteSpace: 'normal'}}>
                Payment within 180 days
              </T>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20}}>
                <Ico n="check" s={52} c={G} sw={6} />
                <T en s={26} c={G} w={800} style={{whiteSpace: 'normal'}}>
                  Payment condition satisfied
                </T>
              </div>
              <T en s={24} c={GREY} w={700} style={{marginTop: 20}}>
                Input VAT Credit stays
              </T>
              <Num s={52} c={G}>
                Rs. 1,30,000
              </Num>
            </Card>
          </In>
          <In at={st === 4 ? tA : -60} x={0} y={0} w={433} style={{position: 'relative'}}>
            <Card accent={R} pad="22px 22px" style={{minHeight: 400}}>
              <Pill c={R}>Scenario B</Pill>
              <T en s={32} w={800} style={{marginTop: 14, whiteSpace: 'normal'}}>
                No payment within 180 days
              </T>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20}}>
                <Ico n="alert" s={52} c={R} sw={5} />
                <T en s={26} c={R} w={800} style={{whiteSpace: 'normal'}}>
                  Potential VAT Credit Reversal
                </T>
              </div>
              <T en s={24} c={GREY} w={700} style={{marginTop: 20}}>
                Added back to VAT liability
              </T>
              <Num s={52} c={R}>
                {st === 4 && f < tB ? '?' : `Rs. ${inr(st === 4 ? rev : 130000)}`}
              </Num>
            </Card>
          </In>
        </div>
        {st === 5 && (
          <In at={at('थप')} y={780}>
            <Card dark pad="24px 30px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <Ico n="alert" s={70} c="#F2C66D" sw={5} />
              <T en s={34} c={W} w={800} style={{whiteSpace: 'normal', flex: 1}}>
                Extra VAT cash-out of <span style={{color: '#FF8A80'}}>Rs. 1,30,000</span> even on a genuine purchase
              </T>
            </Card>
          </In>
        )}
        {st === 4 && <Sfx name="impact" at={tB} volume={0.14} />}
      </>
    );
  }
  const tot = useCount(1130000, on(2, 'एघार'), 26);
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Practical example</Kick>
      </In>
      <In at={-60} y={270}>
        <Card pad="16px 32px">
          <Row l="Purchase Value" v="Rs. 10,00,000" at={on(1, 'दस')} s={46} />
          <Row l="VAT @ 13%" v="Rs. 1,30,000" at={on(2, 'तेह्र')} s={46} />
          <Row l="Total Payable" v={`Rs. ${inr(st === 2 ? tot : 1130000)}`} at={on(2, 'एघार')} s={52} bold line={false} />
        </Card>
      </In>
      {st === 3 && (
        <In at={at('Input')} y={720}>
          <Card accent={G} pad="20px 28px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Badge n="check" c={G} bg={P.greenL} s={80} />
            <div style={{flex: 1}}>
              <T en s={26} c={GREY} w={800}>
                INPUT VAT CREDIT CLAIMED
              </T>
              <Num s={60} c={G}>
                Rs. 1,30,000
              </Num>
            </div>
          </Card>
        </In>
      )}
      <Src y={1010} at={0}>
        Illustrative example. 10,00,000 × 13% = 1,30,000.
      </Src>
    </>
  );
};

// ================= 5. working capital =================
const Wc: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 1) {
    return (
      <In at={at('सबैभन्दा')} y={240}>
        <Kick c={R}>Biggest practical challenge</Kick>
        <Num s={88} style={{marginTop: 10}}>
          Working
        </Num>
        <Num s={88}>Capital</Num>
        <div style={{marginTop: 20}}>
          <Pill c={GOLD}>Cash Flow · Funding Gap</Pill>
        </div>
      </In>
    );
  }
  const X0 = 210;
  const X1 = 920;
  const x = (d: number) => X0 + ((X1 - X0) * d) / 240;
  const tC = on(2, 'ग्राहकले');
  const tS = on(2, 'Supplier');
  const tG = on(2, 'साठी');
  const pc = st > 2 ? 1 : ramp(f, tC, tC + 30);
  const ps = st > 2 ? 1 : ramp(f, tS, tS + 30);
  const pg = st > 2 ? 1 : ramp(f, tG, tG + 16);
  const int = useCount(18575, on(3, 'अठार'), 30);
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Working capital gap · illustrative</Kick>
      </In>
      <svg width={1080} height={430} style={{position: 'absolute', left: 0, top: 260}}>
        {pg > 0 && <rect x={x(180)} y={40} width={(x(240) - x(180)) * pg} height={250} fill={R} opacity={0.12} rx={10} />}
        <text x={40} y={110} fill={NAVY} fontFamily="Inter" fontWeight={800} fontSize={24}>
          Supplier
        </text>
        <line x1={X0} x2={X0 + (x(180) - X0) * ps} y1={100} y2={100} stroke={NAVY} strokeWidth={16} strokeLinecap="round" />
        {ps > 0.98 && (
          <text x={x(180)} y={72} fill={NAVY} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="middle">
            Pay by Day 180
          </text>
        )}
        <text x={40} y={230} fill={GOLD} fontFamily="Inter" fontWeight={800} fontSize={24}>
          Customer
        </text>
        <line x1={X0} x2={X0 + (x(240) - X0) * pc} y1={220} y2={220} stroke={GOLD} strokeWidth={16} strokeLinecap="round" />
        {pc > 0.98 && (
          <text x={x(240) - 10} y={270} fill={GOLD} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="end">
            Collect on Day 240
          </text>
        )}
        {[0, 60, 120, 180, 240].map((d) => (
          <text key={d} x={x(d)} y={330} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={22} textAnchor="middle">
            Day {d}
          </text>
        ))}
        {pg > 0.5 && (
          <text x={(x(180) + x(240)) / 2} y={170} fill={R} fontFamily="Inter" fontWeight={800} fontSize={30} textAnchor="middle" opacity={pg}>
            60 days
          </text>
        )}
      </svg>
      {st >= 2 && f >= tG && (
        <In at={tG} y={640} x={560} w={390}>
          <Pill c={R} s={30}>
            60-Day Funding Gap
          </Pill>
        </In>
      )}
      {st >= 3 && (
        <In at={on(3, 'एघार')} y={720}>
          <Card pad="18px 30px">
            <Row l="Funding requirement" v="Rs. 11,30,000" at={on(3, 'एघार')} s={36} />
            <Row l="Annual interest rate (hypothetical)" v="10%" at={on(3, 'वार्षिक')} s={36} />
            <Row l="Funding period" v="60 days" at={on(3, 'साठी')} s={36} />
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 14, opacity: useIn(on(3, 'अठार') - 6)}}>
              <T en s={26} c={GREY} w={700}>
                11,30,000 × 10% × 60 ÷ 365 ≈
              </T>
              <Num s={60} c={R}>
                Rs. {inr(int)}
              </Num>
            </div>
          </Card>
        </In>
      )}
      {st === 4 && (
        <In at={at('Cost')} y={1120} dy={10}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Pill c={NAVY}>VAT Compliance</Pill>
            <Ico n="flow" s={44} c={GOLD} />
            <Pill c={R}>Cost of Funds</Pill>
          </div>
        </In>
      )}
      <Src y={1200} at={on(3, 'वार्षिक')}>
        Illustrative: 10% interest rate is hypothetical. Exact result Rs. 18,575.34.
      </Src>
    </>
  );
};

// ================= 6. partial payment & reclaim =================
const Partial: React.FC = () => {
  const {on, st, f, at} = useStep();
  const tH = on(1, 'पचास');
  const split = st > 1 ? 1 : ramp(f, tH, tH + 24);
  if (st === 3) {
    const tR = at('पुनः');
    return (
      <>
        <In at={0} y={200}>
          <Kick>Late payment · reclaim?</Kick>
        </In>
        <svg width={1080} height={400} style={{position: 'absolute', left: 0, top: 280}}>
          <line x1={120} x2={920} y1={160} y2={160} stroke={P.line} strokeWidth={10} strokeLinecap="round" />
          {[
            {x: 120, d: 'Day 0', t: 'Invoice', c: NAVY, a: 0},
            {x: 560, d: 'Day 180', t: 'VAT reversed', c: R, a: at('समायोजन')},
            {x: 860, d: 'Day 200', t: 'Supplier paid', c: G, a: at('भुक्तानी')},
          ].map((n) => {
            const p = ramp(f, n.a, n.a + 8);
            return (
              <g key={n.d} opacity={0.2 + 0.8 * p}>
                <circle cx={n.x} cy={160} r={18} fill={n.c} />
                <text x={n.x} y={110} fill={n.c} fontFamily="Inter" fontWeight={800} fontSize={30} textAnchor="middle">
                  {n.d}
                </text>
                <text x={n.x} y={225} fill={n.c} fontFamily="Inter" fontWeight={800} fontSize={24} textAnchor="middle">
                  {n.t}
                </text>
              </g>
            );
          })}
        </svg>
        <In at={tR - 4} y={640} center>
          <Card accent={AMB} pad="22px 40px" style={{textAlign: 'center'}}>
            <Num s={70} c={AMB}>
              VAT Reclaim?
            </Num>
            <T en s={26} c={GREY} w={700}>
              Can the reversed credit be taken again?
            </T>
          </Card>
        </In>
      </>
    );
  }
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Partial payment</Kick>
      </In>
      <In at={-60} y={270}>
        <Card pad="20px 28px">
          <Row l="Total Invoice" v="Rs. 11,30,000" at={-60} s={40} bold />
          <div style={{display: 'flex', height: 64, borderRadius: 14, overflow: 'hidden', margin: '18px 0 10px', background: P.line}}>
            <div style={{width: `${50 * split}%`, background: G}} />
            <div style={{width: `${50 * split}%`, background: R}} />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', opacity: split}}>
            <div>
              <T en s={24} c={GREY} w={700}>
                Payment made (50%)
              </T>
              <T en s={38} c={G} w={800}>
                Rs. 5,65,000
              </T>
            </div>
            <div style={{textAlign: 'right'}}>
              <T en s={24} c={GREY} w={700}>
                Outstanding
              </T>
              <T en s={38} c={R} w={800}>
                Rs. 5,65,000
              </T>
            </div>
          </div>
        </Card>
      </In>
      {st >= 2 && (
        <div style={{position: 'absolute', left: 60, top: 640, width: 890, display: 'flex', gap: 24}}>
          {[
            {t: 'Proportionate VAT Reversal?', v: 'Rs. 65,000', a: on(2, 'पैँसट्ठी'), s: '13% VAT share of the unpaid Rs. 5,65,000'},
            {t: 'Full VAT Reversal?', v: 'Rs. 1,30,000', a: on(2, 'पूरै'), s: 'Entire credit on the invoice'},
          ].map((o) => (
            <In key={o.t} at={o.a} x={0} y={0} w={433} style={{position: 'relative'}}>
              <Card accent={AMB} pad="20px 22px" style={{minHeight: 250}}>
                <T en s={28} w={800} style={{whiteSpace: 'normal'}}>
                  {o.t}
                </T>
                <Num s={60} c={AMB} style={{marginTop: 10}}>
                  {o.v}
                </Num>
                <T en s={20} c={GREY} w={600} style={{whiteSpace: 'normal', marginTop: 8}}>
                  {o.s}
                </T>
              </Card>
            </In>
          ))}
        </div>
      )}
      {st === 4 && (
        <In at={at('स्पष्टता') - 20} x={480} y={920} w={470}>
          <Card accent={AMB} pad="20px 24px" style={{background: P.amberL}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <Ico n="alert" s={48} c={AMB} sw={5} />
              <T en s={28} c={AMB} w={800} style={{whiteSpace: 'normal'}}>
                Implementation Clarification Required
              </T>
            </div>
            <T en s={22} c={GREY} w={600} style={{whiteSpace: 'normal', marginTop: 10}}>
              s.17(9) as published does not specify partial payment or reclaim after late payment.
            </T>
          </Card>
        </In>
      )}
    </>
  );
};

// ================= 7. existing invoices & retention =================
const Legacy: React.FC = () => {
  const {on, st, f} = useStep();
  const showB = st >= 3;
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 200, width: 890, display: 'flex', gap: 24}}>
        <In at={on(1, 'पुराना')} x={0} y={0} w={433} style={{position: 'relative', opacity: st >= 3 && st < 5 ? 0.55 : 1}}>
          <Card pad="22px 22px" style={{minHeight: 620}}>
            <Pill c={NAVY}>Case A · Existing Payables</Pill>
            <div style={{display: 'flex', justifyContent: 'center', margin: '22px 0'}}>
              <Badge n="invoice" s={110} />
            </div>
            {[
              {t: 'Invoice issued before amendment', a: on(2, 'हुनुअघि')},
              {t: 'Outstanding for 200 days', a: on(2, 'नाघिसकेका')},
              {t: 'Transitional treatment?', a: on(2, 'कसरी'), c: AMB},
            ].map((r) => (
              <div key={r.t} style={{display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', opacity: useIn(r.a)}}>
                <div style={{width: 12, height: 12, borderRadius: 6, background: r.c ?? NAVY, flex: 'none'}} />
                <T en s={26} w={800} c={r.c ?? NAVY} style={{whiteSpace: 'normal'}}>
                  {r.t}
                </T>
              </div>
            ))}
            {st >= 2 && (
              <T en s={19} c={GREY} w={600} style={{whiteSpace: 'normal', marginTop: 10, opacity: useIn(on(2, 'कसरी') + 10)}}>
                The ordinance is in force immediately (s.1(2)); the VAT amendment sets no transitional rule.
              </T>
            )}
          </Card>
        </In>
        {showB && (
          <In at={on(3, 'निर्माण')} x={0} y={0} w={433} style={{position: 'relative'}}>
            <Card pad="22px 22px" style={{minHeight: 620}}>
              <Pill c={GOLD}>Case B · Construction Retention</Pill>
              <div style={{display: 'flex', justifyContent: 'center', gap: 16, margin: '22px 0'}}>
                <Badge n="crane" c={GOLD} bg={P.goldL} s={110} />
                <Badge n="doc" s={110} />
              </div>
              <Row l="Contract" v="Rs. 1,00,00,000" at={on(3, 'करोड')} s={26} ls={22} />
              <Row l="Retention" v="5%" at={on(3, 'प्रतिशत')} s={26} ls={22} />
              <Row l="Amount" v="Rs. 5,00,000" c={GOLD} at={on(3, 'लाख')} s={30} ls={22} />
              <Row l="Release" v="After 1 year" at={on(3, 'वर्षसम्म')} s={26} ls={22} line={false} />
            </Card>
          </In>
        )}
      </div>
      {st >= 4 && (
        <In at={on(4, 'VAT')} y={860}>
          <Card accent={AMB} pad="18px 26px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Ico n="q" s={56} c={AMB} sw={5} />
            <T en s={30} w={800} style={{whiteSpace: 'normal', flex: 1}}>
              VAT credit adjustment on contractually withheld retention?
            </T>
          </Card>
        </In>
      )}
      {st === 5 && f > 0 && (
        <In at={on(5, 'कार्यान्वयन')} y={1040}>
          <Pill c={AMB}>Awaiting implementation guidance</Pill>
        </In>
      )}
    </>
  );
};

// ================= 8. other complications =================
const CASES = [
  {i: 'scale' as const, t: 'Disputed Invoice', d: 'Payment withheld due to a quality dispute', w: 'गुणस्तर'},
  {i: 'swap' as const, t: 'Intercompany Set-off', d: 'Payable Rs. 10 lakh · Receivable Rs. 10 lakh · Net settlement Rs. 0', w: 'दस'},
  {i: 'percent' as const, t: 'TDS Adjustment', d: 'Supplier paid net of applicable TDS', w: 'TDS'},
  {i: 'cal' as const, t: 'Long-term Credit Agreement', d: 'Contractual payment period: 270 days', w: 'दुई'},
];
const Cases: React.FC = () => {
  const {on, st, f} = useStep();
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Other practical complications</Kick>
      </In>
      <div style={{position: 'absolute', left: 60, top: 270, width: 890, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {CASES.map((c, i) => {
          const cur = st === i + 1;
          const ans = i === 3 && st >= 4;
          return (
            <In key={c.t} at={on(i + 1, c.w, 1, -6)} x={0} y={0} w={434} style={{position: 'relative'}}>
              <Card accent={cur ? (ans ? G : AMB) : undefined} pad="20px 22px" style={{minHeight: 400}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <Badge n={c.i} s={72} />
                  {!ans && (
                    <Num s={56} c={AMB}>
                      ?
                    </Num>
                  )}
                </div>
                <T en s={30} w={800} style={{marginTop: 12, whiteSpace: 'normal'}}>
                  {c.t}
                </T>
                <T en s={22} c={GREY} w={600} style={{marginTop: 6, whiteSpace: 'normal'}}>
                  {c.d}
                </T>
                {ans && (
                  <div style={{marginTop: 12, padding: '10px 12px', borderRadius: 12, background: P.greenL, opacity: useIn(on(4, 'Agreement'))}}>
                    <T en s={21} c={G} w={800} style={{whiteSpace: 'normal', lineHeight: 1.3}}>
                      s.17(9) proviso: an advance written agreement with special payment terms; paid within that period, credit is not barred.
                    </T>
                  </div>
                )}
              </Card>
            </In>
          );
        })}
      </div>
      {st === 5 && f > 0 && (
        <In at={on(5, 'व्यावहारिक')} y={1130}>
          <Pill c={AMB}>Open questions, not legal conclusions</Pill>
        </In>
      )}
    </>
  );
};

// ================= 9. service export + e-billing =================
const Export: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 4) {
    return (
      <>
        <In at={0} y={200}>
          <Kick>Electronic billing · VAT Act s.14क(2क)</Kick>
        </In>
        <In at={4} y={270}>
          <Card pad="0" style={{overflow: 'hidden'}}>
            <div style={{background: NAVY, padding: '12px 22px', display: 'flex', gap: 10, alignItems: 'center'}}>
              {[R, AMB, G].map((c) => (
                <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />
              ))}
              <T en s={22} c={W} w={700} style={{marginLeft: 12}}>
                IRD-listed billing software
              </T>
            </div>
            <div style={{padding: '18px 24px', display: 'flex', gap: 20}}>
              {['Head Office', 'Branch 2', 'Branch 3'].map((b, i) => (
                <div key={b} style={{flex: 1, border: `2px solid ${P.line}`, borderRadius: 14, padding: 14, opacity: ramp(f, 8 + i * 10, 18 + i * 10)}}>
                  <Ico n="invoice" s={48} c={i ? GOLD : NAVY} />
                  <T en s={24} w={800} style={{marginTop: 6}}>
                    {b}
                  </T>
                  <T en s={18} c={i ? GOLD : G} w={800}>
                    {i ? 'Written notice to IRD' : 'Approved once'}
                  </T>
                </div>
              ))}
            </div>
          </Card>
        </In>
        <In at={at('संशोधन')} y={640}>
          <Card accent={G} pad="18px 26px">
            <T en s={28} w={800} style={{whiteSpace: 'normal'}}>
              Once approved, extending the same software to other branches or upgrading its version needs only written notice to the Department.
            </T>
          </Card>
        </In>
      </>
    );
  }
  const tZ = on(2, 'शून्य');
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Service export · Schedule 2, item 2</Kick>
      </In>
      <svg width={1080} height={300} style={{position: 'absolute', left: 0, top: 260}}>
        <line x1={300} x2={300 + 480 * (st > 1 ? 1 : ramp(f, at('निर्यातसम्बन्धी'), at('निर्यातसम्बन्धी') + 30))} y1={130} y2={130} stroke={GOLD} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
      </svg>
      <In at={-60} x={60} y={280} w={300} center>
        <Badge n="laptop" s={130} />
        <T en s={26} w={800} style={{marginTop: 10, textAlign: 'center', whiteSpace: 'normal'}}>
          Nepal IT Company
        </T>
      </In>
      <In at={st > 1 ? -60 : at('निर्यातसम्बन्धी') + 24} x={650} y={280} w={300} center>
        <Badge n="globe" c={GOLD} bg={P.goldL} s={130} />
        <T en s={26} w={800} style={{marginTop: 10, textAlign: 'center', whiteSpace: 'normal'}}>
          International Client
        </T>
      </In>
      <In at={st > 1 ? -60 : at('परिवर्तन')} x={380} y={330} w={260} center>
        <Pill c={G}>Foreign currency</Pill>
      </In>
      {st >= 2 && (
        <In at={tZ - 6} y={560}>
          <Card accent={G} pad="20px 28px">
            <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
              <Num s={70} c={G}>
                0%
              </Num>
              <T en s={34} w={800}>
                Zero-rated VAT
              </T>
            </div>
            <T en s={24} c={GREY} w={700} style={{marginTop: 6}}>
              Subject to the conditions in the Act
            </T>
          </Card>
        </In>
      )}
      {st >= 2 && (
        <In at={on(2, 'प्रतिनिधि')} y={790}>
          <Card pad="16px 24px" style={{borderLeft: `8px solid ${NAVY}`}}>
            <T en s={20} c={GREY} w={800}>
              NEW SCHEDULE 2, ITEM 2 (GAZETTE TEXT)
            </T>
            <T s={32} w={800} style={{whiteSpace: 'normal', marginTop: 6}}>
              “नेपाल बाहिरको व्यक्तिलाई विदेशी मुद्रामा आपूर्ति गरेको सेवा।”
            </T>
            <T en s={22} c={GREY} w={600} style={{whiteSpace: 'normal', marginTop: 4}}>
              Service supplied to a person outside Nepal, in foreign currency
            </T>
          </Card>
        </In>
      )}
      {st === 3 && (
        <In at={at('Software')} y={1070} dy={10}>
          <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
            <Pill c={NAVY}>Software Export</Pill>
            <Pill c={NAVY}>IT Outsourcing</Pill>
            <Pill c={NAVY}>Other services</Pill>
          </div>
        </In>
      )}
    </>
  );
};

// ================= 10. benefits vs challenges =================
const Balance: React.FC = () => {
  const {on, st} = useStep();
  const ben = [
    {t: 'Transaction transparency', a: on(1, 'पारदर्शिता')},
    {t: 'Control of improper VAT claims', a: on(1, 'अनुचित')},
    {t: 'Timely supplier payments', a: on(1, 'समयमै')},
    {t: 'Improved payment discipline', a: on(1, 'संस्कार')},
  ];
  const ch = [
    {t: 'Working capital pressure', a: on(3, 'Working')},
    {t: 'Higher borrowing costs', a: on(3, 'बैंक')},
    {t: 'Increased compliance workload', a: on(3, 'Compliance')},
    {t: 'Long credit cycle complications', a: on(3, 'लामो')},
  ];
  const col = (title: string, c: string, cl: string, items: {t: string; a: number}[], at: number, i: 'check' | 'alert') => (
    <In at={at} x={0} y={0} w={433} style={{position: 'relative'}}>
      <Card pad="20px 20px" style={{minHeight: 640, borderTop: `8px solid ${c}`}}>
        <T en s={30} c={c} w={800}>
          {title}
        </T>
        {items.map((it) => (
          <div key={it.t} style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 18, padding: '12px 14px', borderRadius: 14, background: cl, opacity: useIn(it.a)}}>
            <Ico n={i} s={40} c={c} sw={5} />
            <T en s={24} w={800} style={{whiteSpace: 'normal', flex: 1}}>
              {it.t}
            </T>
          </div>
        ))}
      </Card>
    </In>
  );
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Potential impact · two sides</Kick>
      </In>
      <div style={{position: 'absolute', left: 60, top: 270, width: 890, display: 'flex', gap: 24}}>
        {col('Potential Benefits', G, P.greenL, ben, on(1, 'सरकारको'), 'check')}
        {st >= 3 && col('Potential Challenges', AMB, P.amberL, ch, on(3, 'तर'), 'alert')}
      </div>
      {st === 2 && (
        <In at={on(2, 'साना')} x={540} y={420} w={410}>
          <Card accent={G} pad="22px 22px">
            <Badge n="team" c={G} bg={P.greenL} s={84} />
            <T en s={30} w={800} style={{whiteSpace: 'normal', marginTop: 10}}>
              Small & medium suppliers may collect on time
            </T>
          </Card>
        </In>
      )}
      <Src y={950}>Potential effects as discussed in this analysis; not official statements of government objectives.</Src>
    </>
  );
};

// ================= 11. what businesses should do =================
const AGE = [
  {b: '0–90', t: 'Normal', c: G, v: 0.9},
  {b: '91–120', t: 'Monitor', c: NAVY, v: 0.55},
  {b: '121–150', t: 'Warning', c: AMB, v: 0.4},
  {b: '151–179', t: 'Priority', c: '#D9622B', v: 0.28},
  {b: '180+', t: 'VAT Review', c: R, v: 0.16},
];
const STEPS = ['Invoice-wise AP Ageing', '120 & 150 Day Alerts', 'Cash Flow Forecast', 'Supplier Credit Review', 'VAT Reconciliation', 'ERP Automation', 'Review Existing Payables'];
const Actions: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 1) {
    return (
      <In at={at('तयारी') - 4} y={260}>
        <Kick>CFO checklist</Kick>
        <Num s={80} style={{marginTop: 10}}>
          What should
        </Num>
        <Num s={80}>businesses do</Num>
        <Num s={80} c={GOLD}>
          now?
        </Num>
      </In>
    );
  }
  const n = Math.min(7, st - 1);
  return (
    <>
      <In at={-60} y={190}>
        <Card pad="16px 22px">
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <T en s={24} w={800}>
              Accounts Payable Ageing (days)
            </T>
            <T en s={18} c={GREY} w={700}>
              Illustrative data
            </T>
          </div>
          <div style={{display: 'flex', gap: 12, alignItems: 'flex-end', height: 150, marginTop: 10}}>
            {AGE.map((a, i) => {
              const p = st > 2 ? 1 : ramp(f, on(2, 'Accounts') + i * 5, on(2, 'Accounts') + 18 + i * 5);
              return (
                <div key={a.b} style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%'}}>
                  <div style={{height: `${a.v * 100 * p}%`, background: a.c, borderRadius: '8px 8px 0 0'}} />
                </div>
              );
            })}
          </div>
          <div style={{display: 'flex', gap: 12, marginTop: 6}}>
            {AGE.map((a) => (
              <div key={a.b} style={{flex: 1, textAlign: 'center'}}>
                <T en s={20} w={800}>
                  {a.b}
                </T>
                <T en s={17} c={a.c} w={800}>
                  {a.t}
                </T>
              </div>
            ))}
          </div>
        </Card>
      </In>
      {STEPS.slice(0, n).map((s, i) => {
        const cur = i === n - 1 && st <= 8;
        return (
          <In key={s} at={i === n - 1 && st <= 8 ? 0 : -60} y={520 + i * 92} dy={14}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 20px', borderRadius: 16, background: cur ? P.navyL : W, border: `2px solid ${cur ? NAVY + '44' : P.line}`}}>
              <Num s={34} c={GOLD}>
                {String(i + 1).padStart(2, '0')}
              </Num>
              <T en s={32} w={800} style={{flex: 1}}>
                {s}
              </T>
              <Ico n="check" s={40} c={cur ? GOLD : G} sw={6} />
            </div>
          </In>
        );
      })}
      {st === 9 && (
        <Src y={1170} at={0}>
          Thresholds (120, 150 days etc.) are recommended internal controls, not statutory requirements.
        </Src>
      )}
      {st >= 2 && st <= 8 && <Sfx name="tick" at={0} volume={0.1} />}
    </>
  );
};

// ================= 12. conclusion =================
const Concl: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 3) {
    return (
      <In at={at('कर') - 4} y={300}>
        <Card dark pad="40px 40px">
          <T en s={64} c={W} w={800} style={{whiteSpace: 'normal', lineHeight: 1.2}}>
            VAT Management is no longer just about <span style={{color: '#F2C66D'}}>tax.</span>
          </T>
        </Card>
      </In>
    );
  }
  if (st === 2) {
    const chain = [
      {t: 'Purchase', i: 'cart' as const},
      {t: 'Invoice', i: 'invoice' as const},
      {t: 'Payment', i: 'wallet' as const},
      {t: 'VAT Return', i: 'doc' as const},
    ];
    return (
      <>
        <In at={at('Finance')} y={220}>
          <Kick>Finance team · end-to-end</Kick>
          <T s={44} w={800} style={{marginTop: 6}}>
            खरिददेखि भुक्तानीसम्म
          </T>
        </In>
        <div style={{position: 'absolute', left: 60, top: 400, width: 890, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          {chain.map((c, i) => (
            <In key={c.t} at={at('खरिददेखि') + i * 10} x={0} y={0} w={190} style={{position: 'relative'}}>
              <Card pad="16px 8px" style={{textAlign: 'center'}}>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                  <Badge n={c.i} s={76} />
                </div>
                <T en s={24} w={800} style={{marginTop: 8}}>
                  {c.t}
                </T>
              </Card>
            </In>
          ))}
        </div>
      </>
    );
  }
  const items = [
    {t: 'VAT Compliance', c: NAVY, a: on(1, 'VAT'), x: 300, y: 200},
    {t: 'Working Capital', c: GOLD, a: on(1, 'Working'), x: 140, y: 480},
    {t: 'Cash Flow Management', c: G, a: on(1, 'Cash'), x: 460, y: 480},
  ];
  const cx = 300;
  const cy = 390;
  return (
    <>
      <svg width={1080} height={900} style={{position: 'absolute', left: 280, top: 160}}>
        {items.map((it) => {
          const p = ramp(f, it.a, it.a + 14);
          return <line key={it.t} x1={cx} y1={cy} x2={cx + (it.x - cx) * p} y2={cy + (it.y - cy) * p} stroke={it.c} strokeWidth={5} strokeDasharray="10 8" />;
        })}
      </svg>
      {items.map((it) => {
        const p = useIn(it.a);
        return (
          <div key={it.t} style={{position: 'absolute', left: 280 + it.x - 110, top: 160 + it.y - 110, width: 220, height: 220, borderRadius: 110, background: W, border: `5px solid ${it.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 16, opacity: p, transform: `scale(${0.7 + 0.3 * p})`, boxShadow: '0 12px 30px rgba(15,42,74,0.1)'}}>
            <T en s={28} c={it.c} w={800} style={{whiteSpace: 'normal'}}>
              {it.t}
            </T>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 280 + cx - 95, top: 160 + cy - 95, width: 190, height: 190, borderRadius: 95, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 14, opacity: useIn(on(1, 'जोडेको') - 6)}}>
        <T en s={26} c={W} w={800} style={{whiteSpace: 'normal'}}>
          Financial Management
        </T>
      </div>
    </>
  );
};

// ================= 13. disclaimer + CTA =================
const Cta: React.FC = () => {
  const {on, st, f} = useStep();
  const last = 70 + 18;
  const end = st === 3 ? ramp(f, last, last + 12) : 0;
  return (
    <>
      <In at={-60} x={st === 3 ? 500 : 60} y={210} w={st === 3 ? 450 : 890} center>
        <Img src={staticFile('brand/logo.png')} style={{width: 220, height: 220}} />
        <T en s={30} w={800} style={{marginTop: 12, textAlign: 'center', whiteSpace: 'normal'}}>
          Understand Finance.
        </T>
        <T en s={30} c={GOLD} w={800} style={{textAlign: 'center', whiteSpace: 'normal'}}>
          Make Better Decisions.
        </T>
      </In>
      {st >= 1 && (
        <In at={on(1, 'शैक्षिक', 1, -10)} x={st === 3 ? 500 : 60} y={st === 3 ? 600 : 620} w={st === 3 ? 450 : 890}>
          <Card pad="18px 24px" style={{borderLeft: `8px solid ${AMB}`}}>
            <T en s={20} c={AMB} w={800}>
              DISCLAIMER
            </T>
            <T en s={st === 3 ? 19 : 24} w={600} style={{whiteSpace: 'normal', lineHeight: 1.4, marginTop: 6}}>
              Educational and business analysis only. The practical questions raised are not final legal interpretations. Check the official law and Inland Revenue Department clarifications before any tax decision.
            </T>
          </Card>
        </In>
      )}
      {st >= 2 && (
        <In at={on(2, 'आधिकारिक', 1, -10)} x={st === 3 ? 500 : 60} y={st === 3 ? 900 : 940} w={st === 3 ? 450 : 890} dy={10}>
          <T en s={st === 3 ? 17 : 21} c={GREY} w={600} style={{whiteSpace: 'normal', lineHeight: 1.4}}>
            Source: {LAW}, “अर्थ सम्बन्धी केही नेपाल ऐनलाई संशोधन गर्ने अध्यादेश, २०८३”, s.2: VAT Act 2052 s.14क(2क), s.17(9), Schedule 2 item 2. Examples are illustrative.
          </T>
        </In>
      )}
      {st === 3 && (
        <>
          <In at={on(3, 'Follow', 1, -6)} x={500} y={1110} w={450}>
            <Pill c={NAVY} s={28}>
              Follow @growthgrantha
            </Pill>
          </In>
          <EndCard p={end} />
          <Sfx name="ding" at={last + 12} volume={0.16} />
        </>
      )}
    </>
  );
};

export const VAT_SCENES: Record<string, React.FC> = {
  'vt-hook': Hook,
  'vt-change': Change,
  'vt-rule': Rule,
  'vt-example': Example,
  'vt-wc': Wc,
  'vt-partial': Partial,
  'vt-legacy': Legacy,
  'vt-cases': Cases,
  'vt-export': Export,
  'vt-balance': Balance,
  'vt-actions': Actions,
  'vt-concl': Concl,
  'vt-cta': Cta,
};
