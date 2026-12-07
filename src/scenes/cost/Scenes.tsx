import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {ramp} from '../../components/story/kit';
import {Sfx} from '../../components/ui';
import {EndCard} from '../../components/EndCard';
import {inr, useCount, useIn} from '../hdl/ink';
import {Badge, Card, DarkPanel, Ico, In, Kick, Num, P, Src, T, useStep} from './paper';

/**
 * "काठमाडौंमा ३० हजारको जागिर" (69 scenes on 19 boards, theme "paper").
 * Figures (checked in code): budget 8,000 + 7,500 + 3,900 + 1,716 + 1,500 + 1,000 + 2,800 + 2,500 = 28,916;
 * saving 1,084 (3.61 %); 5 y: income 18,00,000, expenses 17,34,960, net 65,040, 3-month EF 86,748 (short 21,708);
 * +5 %/y expenses: 28,916 / 30,362 / 31,880 / 33,474 / 35,148 -> 5 y 19,17,350, deficit 1,17,350;
 * required income for 20 % saving 28,916 / 0.8 = 36,145. NLSS IV: 1.31 L (Nepal) vs 2.63 L (KTM valley) per person.
 */

const {green: G, red: R, gold: GOLD, grey: GREY, ink: INK} = P;
const W = '#FFFFFF';

// ================= 1. hook =================
const Hook: React.FC = () => {
  const {on, f} = useStep();
  const t18 = on(1, '१८');
  const v = useCount(1800000, t18, 30);
  const tBank = on(2, 'एक');
  const morph = ramp(f, tBank - 10, tBank + 6);
  const bank = useCount(87000, tBank, 26, 1800000);
  return (
    <>
      <In at={on(1, '३०')} y={220}>
        <Kick>Monthly Salary · Kathmandu</Kick>
        <Num s={74} style={{marginTop: 10}}>
          Rs. 30,000 × 12 × 5
        </Num>
      </In>
      <In at={t18 - 4} y={380}>
        <Card accent={morph > 0.5 ? R : G} pad="26px 34px">
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Badge n={morph > 0.5 ? 'bank' : 'wallet'} c={morph > 0.5 ? R : G} bg={morph > 0.5 ? P.redL : P.greenL} s={74} />
            <Kick c={GREY}>{morph > 0.5 ? 'Bank balance after 5 years' : '5-Year Earnings'}</Kick>
          </div>
          <Num s={118} c={morph > 0.5 ? R : G} style={{marginTop: 10}}>
            {morph > 0.5 ? (f >= tBank + 26 ? '< Rs. 1,00,000' : `Rs. ${inr(bank)}`) : `Rs. ${inr(v)}`}
          </Num>
        </Card>
      </In>
      {t18 < 1e8 && <Sfx name="cash" at={t18} volume={0.16} />}
    </>
  );
};

// ================= 2. deficit (dark) =================
const Deficit: React.FC = () => {
  const {at, f} = useStep();
  const tI = at('Inflation');
  const tD = at('Financial');
  const fall = ramp(f, tI, tD + 10);
  const pts = Array.from({length: 30}, (_, i) => {
    const x = 90 + i * 30;
    const y = 520 + Math.sin(i * 1.3) * 18 - (i < 10 ? i * 6 : 60 - (i - 10) * 16);
    return [x, y] as const;
  });
  const n = Math.max(2, Math.round(pts.length * fall));
  const d = pts.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return (
    <DarkPanel>
      <In at={tI - 4} y={230}>
        <Kick c="#9CA3AF">Inflation · महँगी</Kick>
      </In>
      <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={d} fill="none" stroke={R} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        {n > 2 && <circle cx={pts[n - 1][0]} cy={pts[n - 1][1]} r={12} fill={R} />}
      </svg>
      <In at={tD} y={880} center>
        <Num s={104} c={R}>
          Rs. 1 LAKH+
        </Num>
        <Num s={104} c={R}>
          DEFICIT?
        </Num>
      </In>
      <Sfx name="impact" at={tD} volume={0.2} />
    </DarkPanel>
  );
};

// ================= 3. how =================
const How: React.FC = () => {
  const {at} = useStep();
  const tiles: {n: 'doc' | 'calc' | 'chart'; t: string; a: number}[] = [
    {n: 'doc', t: 'Official Data', a: at('वास्तविक')},
    {n: 'calc', t: 'Calculation', a: at('Calculation')},
    {n: 'chart', t: 'Analysis', a: at('बुझौं')},
  ];
  return (
    <>
      <In at={0} y={220} center>
        <T s={110} w={800}>
          कसरी?
        </T>
      </In>
      <div style={{position: 'absolute', left: 60, top: 470, width: 890, display: 'flex', justifyContent: 'space-between'}}>
        {tiles.map((t) => (
          <In key={t.t} at={t.a} x={0} y={0} w={280} style={{position: 'relative'}}>
            <Card pad="24px 10px" style={{textAlign: 'center'}}>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <Badge n={t.n} c={G} bg={P.greenL} />
              </div>
              <T en s={28} w={800} style={{marginTop: 12}}>
                {t.t}
              </T>
            </Card>
          </In>
        ))}
      </div>
    </>
  );
};

// ================= 4. government data =================
const NepalMap: React.FC<{hl: number}> = ({hl}) => (
  <svg width={380} height={200} viewBox="0 0 380 200">
    <path d="M10 70 L60 40 L120 48 L170 60 L215 78 L260 92 L300 104 L340 112 L372 128 L360 160 L300 170 L240 172 L180 160 L120 140 L70 120 L30 108 Z" fill="#E9E5DC" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={232} cy={120} r={10 + 10 * hl} fill={R} opacity={0.18 * hl} />
    <circle cx={232} cy={120} r={8} fill={hl > 0 ? R : GREY} />
    {hl > 0 && (
      <text x={232} y={98} fill={R} fontFamily="Inter" fontWeight={800} fontSize={20} textAnchor="middle" opacity={hl}>
        Kathmandu Valley
      </text>
    )}
  </svg>
);
const Gov: React.FC = () => {
  const {on, f, st} = useStep();
  const t1 = on(1, 'करिब');
  const t2 = on(2, 'काठमाडौं');
  const t3 = on(3, 'दुई');
  const t4 = on(4, 'झन्डै');
  const H = 520;
  const b1 = ramp(f, t1, t1 + 24) * (131 / 263) * H;
  const b2 = ramp(f, t3, t3 + 30) * H;
  const Y0 = 1110;
  return (
    <>
      <In at={on(1, 'Nepal')} y={200}>
        <Card pad="18px 26px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Badge n="doc" c={INK} s={70} />
          <div>
            <T en s={24} c={GREY} w={700}>
              National Statistics Office, Nepal
            </T>
            <T en s={32} w={800}>
              Nepal Living Standards Survey IV · 2022/23
            </T>
          </div>
        </Card>
      </In>
      <In at={on(1, 'Annual')} y={350}>
        <Kick c={GREY}>Annual consumption per person</Kick>
      </In>
      <In at={t2} x={560} y={420} w={390}>
        <NepalMap hl={st >= 2 ? useIn(t2) : 0} />
      </In>
      <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={80} x2={560} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        <rect x={120} y={Y0 - b1} width={150} height={b1} rx={10} fill={GREY} />
        <rect x={340} y={Y0 - b2} width={150} height={b2} rx={10} fill={R} />
        {b1 > 5 && (
          <>
            <text x={195} y={Y0 - b1 - 50} fill={INK} fontFamily="Inter" fontWeight={800} fontSize={40} textAnchor="middle">
              1.31 L
            </text>
            <text x={195} y={Y0 + 42} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={26} textAnchor="middle">
              Nepal
            </text>
          </>
        )}
        {b2 > 5 && (
          <>
            <text x={415} y={Y0 - b2 - 18} fill={R} fontFamily="Inter" fontWeight={800} fontSize={44} textAnchor="middle">
              2.63 L
            </text>
            <text x={415} y={Y0 + 42} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={26} textAnchor="middle">
              Kathmandu
            </text>
          </>
        )}
      </svg>
      {b1 > 5 && (
        <div style={{position: 'absolute', left: 120, top: Y0 - b1 - 38, opacity: 0.7}}>
          <T en s={20} c={GREY} w={600}>
            Rs. 1,30,853 / yr
          </T>
        </div>
      )}
      <In at={t4} x={600} y={780} w={350}>
        <Card accent={R} pad="16px 22px" style={{textAlign: 'center'}}>
          <Num s={84} c={R}>
            ≈ 2×
          </Num>
          <T en s={26} c={GREY} w={700}>
            Higher than Nepal avg.
          </T>
        </Card>
      </In>
      {t3 < 1e8 && t3 > 0 && <Sfx name="rise" at={t3} volume={0.14} />}
      <Src y={1180}>Nominal annual consumption per person. Source: NSO, Nepal Living Standards Survey IV (2022/23).</Src>
    </>
  );
};

// ================= 5. timeline 2022/23 -> 2026 =================
const Timeline: React.FC = () => {
  const {at, f} = useStep();
  const p = ramp(f, 4, at('वर्षअघिको') + 20);
  return (
    <>
      <In at={0} y={240}>
        <Kick c={GREY}>The data is from</Kick>
      </In>
      <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 300}}>
        <line x1={120} x2={120 + 780 * p} y1={200} y2={200} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <circle cx={120} cy={200} r={16} fill={GREY} />
        <text x={120} y={150} fill={GREY} fontFamily="Inter" fontWeight={800} fontSize={44} textAnchor="middle">
          2022/23
        </text>
        <text x={120} y={260} fill={GREY} fontFamily="Inter" fontWeight={600} fontSize={26} textAnchor="middle">
          Survey
        </text>
        {p > 0.98 && (
          <>
            <circle cx={900} cy={200} r={20} fill={R} />
            <text x={900} y={150} fill={R} fontFamily="Inter" fontWeight={800} fontSize={54} textAnchor="middle">
              2026
            </text>
            <text x={900} y={260} fill={R} fontFamily="Inter" fontWeight={700} fontSize={26} textAnchor="middle">
              Today
            </text>
          </>
        )}
      </svg>
      <In at={at('तथ्यांक')} y={680} center>
        <Card pad="18px 30px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Ico n="up" s={54} c={R} />
          <T s={40} w={800}>
            मूल्य अझै बढिसकेको छ
          </T>
        </Card>
      </In>
    </>
  );
};

// ================= 6. intro: young worker in Kathmandu =================
const Intro: React.FC = () => {
  const {at, f} = useStep();
  const tK = at('काठमाडौं');
  const walk = ramp(f, tK - 6, tK + 30);
  return (
    <>
      <svg width={1080} height={520} style={{position: 'absolute', left: 0, top: 200}}>
        <g transform="translate(70 140) scale(2.2)" opacity={0.9}>
          <path d="M4 52l18-26 10 12 8-10 20 24z" fill="#DCE9DF" stroke={G} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
        <text x={140} y={300} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={24} textAnchor="middle">
          Village
        </text>
        <line x1={230} x2={230 + 420 * walk} y1={230} y2={230} stroke={GOLD} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" />
        <g transform={`translate(${200 + 420 * walk} 170)`}>
          <circle cx={30} cy={16} r={14} fill={INK} />
          <path d="M14 70c2-24 8-36 16-36s14 12 16 36z" fill={INK} />
        </g>
        <g transform="translate(700 40) scale(3.4)" opacity={walk}>
          <path d="M6 56h52M10 56V28h12v28M22 56V14h14v42M36 56V32h10v24M46 56V22h8v34" fill="none" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
        </g>
        <text x={820} y={300} fill={INK} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="middle" opacity={walk}>
          Kathmandu
        </text>
      </svg>
      <div style={{position: 'absolute', left: 520, top: 560, display: 'flex', gap: 20}}>
        <In at={at('कोठा')} x={0} y={0} w={130} style={{position: 'relative'}}>
          <Badge n="home" c={INK} s={110} />
        </In>
        <In at={at('जागिर')} x={0} y={0} w={130} style={{position: 'relative'}}>
          <Badge n="bag" c={INK} s={110} />
        </In>
        <In at={at('युवाको')} x={0} y={0} w={130} style={{position: 'relative'}}>
          <Badge n="user" c={INK} s={110} />
        </In>
      </div>
      <In at={at('Cost')} y={720} x={500} w={450}>
        <Kick c={G}>Monthly Cost of Living</Kick>
        <T en s={26} c={GREY} w={600} style={{marginTop: 6, whiteSpace: 'normal'}}>
          Illustrative single-person budget
        </T>
      </In>
    </>
  );
};

// ================= 7. budget list + total =================
const ITEMS: {n: React.ComponentProps<typeof Ico>['n']; l: string; calc?: string; v: number; w: string}[] = [
  {n: 'home', l: 'Room Rent', v: 8000, w: '८'},
  {n: 'food', l: 'Breakfast & Dinner', calc: '250 × 30 days', v: 7500, w: '७'},
  {n: 'lunch', l: 'Office Lunch', calc: '150 × 26 days', v: 3900, w: '३'},
  {n: 'bus', l: 'Transportation', calc: '66 × 26 days', v: 1716, w: '१७'},
  {n: 'bolt', l: 'Utilities (gas, power, water)', v: 1500, w: '१५'},
  {n: 'wifi', l: 'Internet & Mobile', v: 1000, w: 'एक'},
  {n: 'health', l: 'Health, Clothing, Care', v: 2800, w: '२'},
  {n: 'gift', l: 'Social & Unexpected', v: 2500, w: '२'},
];
const Budget: React.FC = () => {
  const {on, st, f} = useStep();
  const ts = ITEMS.map((it, i) => on(i + 1, it.w));
  const shown = ITEMS.reduce((a, it, i) => a + (f >= ts[i] ? it.v : 0), 0);
  const prev = ITEMS.reduce((a, it, i) => a + (i < st - 1 ? it.v : 0), 0);
  const tot = useCount(shown, ts[st - 1], 16, prev);
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Monthly Cost of Living</Kick>
        <T en s={24} c={GREY} w={600}>
          Illustrative single-person budget
        </T>
      </In>
      <In at={-60} x={560} y={190} w={390}>
        <Card accent={INK} pad="12px 22px" style={{textAlign: 'right'}}>
          <T en s={20} c={GREY} w={800}>
            RUNNING TOTAL
          </T>
          <Num s={58}>Rs. {inr(tot)}</Num>
        </Card>
      </In>
      {ITEMS.map((it, i) => {
        const p = useIn(ts[i]);
        if (p <= 0.001) return null;
        const cur = i === st - 1;
        return (
          <div
            key={it.l}
            style={{
              position: 'absolute',
              left: 60,
              top: 340 + i * 96,
              width: 890,
              height: 84,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              padding: '0 20px',
              borderRadius: 18,
              background: cur ? P.card : 'transparent',
              boxShadow: cur ? '0 10px 26px rgba(20,22,26,0.08)' : 'none',
              opacity: Math.min(1, p * 1.3) * (cur ? 1 : 0.85),
              transform: `translateX(${(1 - p) * 40}px)`,
            }}
          >
            <Badge n={it.n} s={60} />
            <div style={{flex: 1}}>
              <T en s={30} w={800}>
                {it.l}
              </T>
              {it.calc && (
                <T en s={20} c={GREY} w={600}>
                  Rs. {it.calc}
                </T>
              )}
            </div>
            <T en s={38} w={800} c={cur ? R : INK}>
              Rs. {inr(it.v)}
            </T>
          </div>
        );
      })}
      {st <= 8 && ts[st - 1] > 0 && <Sfx name="tick" at={ts[st - 1]} volume={0.12} />}
    </>
  );
};

const DONUT = [
  {l: 'Room Rent', v: 8000, c: INK},
  {l: 'Food & Lunch', v: 11400, c: R},
  {l: 'Transportation', v: 1716, c: GOLD},
  {l: 'Utilities & Internet', v: 2500, c: G},
  {l: 'Health, Social, Other', v: 5300, c: '#9AA3AE'},
];
const Total: React.FC = () => {
  const {at, f} = useStep();
  const t = at('२८');
  const p = ramp(f, 6, 50);
  const tot = useCount(28916, t, 26);
  const R0 = 190;
  const C = 2 * Math.PI * R0;
  let acc = 0;
  return (
    <>
      <In at={0} y={200}>
        <Kick>Total Monthly Expenses</Kick>
      </In>
      <svg width={1080} height={760} style={{position: 'absolute', left: 0, top: 260}}>
        <g transform="translate(300 330) rotate(-90)">
          {DONUT.map((d) => {
            const len = (d.v / 28916) * C;
            const el = <circle key={d.l} r={R0} fill="none" stroke={d.c} strokeWidth={70} strokeDasharray={`${Math.max(0, len * p - 4)} ${C}`} strokeDashoffset={-acc * p} />;
            acc += len;
            return el;
          })}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 300 - 140, top: 260 + 330 - 60, width: 280, textAlign: 'center'}}>
        <T en s={20} c={GREY} w={800}>
          PER MONTH
        </T>
        <Num s={44}>Rs. {inr(f >= t ? tot : 0)}</Num>
      </div>
      <div style={{position: 'absolute', left: 560, top: 360, width: 400}}>
        {DONUT.map((d, i) => (
          <div key={d.l} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, opacity: ramp(f, 10 + i * 8, 22 + i * 8)}}>
            <div style={{width: 24, height: 24, borderRadius: 6, background: d.c}} />
            <div style={{flex: 1}}>
              <T en s={24} c={GREY} w={700}>
                {d.l}
              </T>
              <T en s={32} w={800}>
                Rs. {inr(d.v)} · {((d.v / 28916) * 100).toFixed(0)}%
              </T>
            </div>
          </div>
        ))}
      </div>
      <In at={t} y={900} center>
        <Card accent={R} pad="16px 40px" style={{textAlign: 'center'}}>
          <Num s={110} c={R}>
            Rs. 28,916
          </Num>
        </Card>
      </In>
      <Src y={1120}>Illustrative market-based budget, not an official survey result.</Src>
    </>
  );
};

// ================= 8. reality =================
const Reality: React.FC = () => {
  const {at} = useStep();
  return (
    <In at={at('Interesting')} y={300} center>
      <Badge n="eye" c={GOLD} bg={P.goldL} s={130} />
      <Num s={70} style={{marginTop: 26}}>
        Interesting
      </Num>
      <Num s={70} c={GOLD}>
        Financial Reality
      </Num>
    </In>
  );
};

// ================= 9. minimum wage =================
const Wage: React.FC = () => {
  const {on, st, f} = useStep();
  const tQ = on(1, 'Minimum');
  const tW = on(2, '१९');
  const wage = useCount(19550, tW, 24);
  const t150 = on(4, '१५०');
  const left = useCount(150, t150, 20, 19550);
  if (st === 5) {
    const {at} = {at: useStep().at};
    const icons: {n: 'bus' | 'phone' | 'pill' | 'bolt'; t: string; a: number}[] = [
      {n: 'bus', t: 'Transport', a: at('अफिस')},
      {n: 'phone', t: 'Mobile Recharge', a: at('मोबाइल')},
      {n: 'pill', t: 'Medicine', a: at('औषधि')},
      {n: 'bolt', t: 'Electricity', a: at('बिजुलीको')},
    ];
    return (
      <>
        <In at={-60} y={230} center>
          <T en s={26} c={GREY} w={800}>
            LEFT AFTER RENT & FOOD
          </T>
          <Num s={150} c={R}>
            Rs. 150
          </Num>
        </In>
        <div style={{position: 'absolute', left: 60, top: 470, width: 890, display: 'flex', flexWrap: 'wrap', gap: 20}}>
          {icons.map((ic) => (
            <In key={ic.t} at={ic.a} x={0} y={0} w={435} style={{position: 'relative'}}>
              <Card pad="16px 20px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Badge n={ic.n} s={70} />
                <T en s={30} w={800} style={{flex: 1}}>
                  {ic.t}
                </T>
                <T en s={50} w={800} c={R}>
                  ?
                </T>
              </Card>
            </In>
          ))}
        </div>
      </>
    );
  }
  return (
    <>
      <In at={tQ} y={210}>
        <Card pad="20px 30px">
          <Kick c={GREY}>Minimum Monthly Wage · 2082 BS</Kick>
          <Num s={st >= 2 ? 110 : 90} c={st >= 2 ? G : INK} style={{marginTop: 6}}>
            {f >= tW ? `Rs. ${inr(wage)}` : '?'}
          </Num>
          {st >= 2 && (
            <T en s={22} c={GREY} w={600} style={{opacity: useIn(tW + 10)}}>
              Statutory minimum (gross), Government of Nepal, effective Shrawan 2082
            </T>
          )}
        </Card>
      </In>
      {st >= 3 && st < 4 && (
        <In at={on(3, 'Room')} y={560}>
          <Card pad="12px 30px">
            {[
              {l: 'Room Rent', v: 'Rs. 8,000', a: on(3, 'Room')},
              {l: 'Food & Lunch', v: 'Rs. 11,400', a: on(3, 'Food')},
            ].map((r) => (
              <div key={r.l} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: `2px solid ${P.line}`, opacity: useIn(r.a)}}>
                <T en s={32} c={GREY} w={700}>
                  {r.l}
                </T>
                <T en s={40} w={800}>
                  {r.v}
                </T>
              </div>
            ))}
            <div style={{display: 'flex', justifyContent: 'space-between', padding: '14px 0', opacity: useIn(on(3, '१९'))}}>
              <T en s={32} w={800}>
                Total
              </T>
              <T en s={48} w={800} c={R}>
                Rs. 19,400
              </T>
            </div>
          </Card>
        </In>
      )}
      {st >= 4 && (
        <In at={on(4, 'तलबबाट')} y={560}>
          <Card accent={R} pad="16px 30px">
            {[
              ['Minimum wage', 'Rs. 19,550', INK],
              ['− Room rent', 'Rs. 8,000', GREY],
              ['− Food & lunch', 'Rs. 11,400', GREY],
            ].map(([l, v, c]) => (
              <div key={l} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0'}}>
                <T en s={30} c={GREY} w={700}>
                  {l}
                </T>
                <T en s={36} w={800} c={c}>
                  {v}
                </T>
              </div>
            ))}
            <div style={{height: 2, background: P.line, margin: '8px 0'}} />
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <T en s={30} w={800}>
                Left
              </T>
              <Num s={f >= t150 ? 120 : 60} c={R}>
                Rs. {inr(f >= t150 ? left : 19550)}
              </Num>
            </div>
          </Card>
        </In>
      )}
      {st === 2 && <Sfx name="ding" at={tW} volume={0.14} />}
      {st === 4 && <Sfx name="impact" at={t150} volume={0.16} />}
    </>
  );
};

// ================= 10. salary trap =================
const Salary: React.FC = () => {
  const {on, f, st} = useStep();
  const tN = on(1, 'Salary');
  const t96 = on(2, '९६');
  const bar = ramp(f, t96, t96 + 30);
  const tS = on(3, 'एक');
  const sav = useCount(1084, tS, 24, 30000);
  const tR = on(4, '३.६');
  const donutP = ramp(f, tR - 4, tR + 20);
  const C = 2 * Math.PI * 90;
  return (
    <>
      <In at={tN - 6} y={210}>
        <Card pad="18px 26px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Badge n="bell" c={G} bg={P.greenL} s={76} />
          <div>
            <T en s={24} c={GREY} w={700}>
              Monthly take-home salary
            </T>
            <T en s={46} w={800}>
              Salary Credited: <span style={{color: G}}>Rs. 30,000</span>
            </T>
          </div>
        </Card>
      </In>
      <In at={t96 - 4} y={420}>
        <Kick c={GREY}>Where the salary goes</Kick>
        <div style={{display: 'flex', height: 80, borderRadius: 16, overflow: 'hidden', marginTop: 12, background: '#ECE8E0'}}>
          <div style={{width: `${96.39 * bar}%`, background: R, display: 'flex', alignItems: 'center', paddingLeft: 20}}>
            {bar > 0.5 && (
              <T en s={34} c={W} w={800}>
                Expenses 96.39%
              </T>
            )}
          </div>
          <div style={{width: `${3.61 * bar}%`, background: G}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 8, opacity: bar}}>
          <T en s={28} c={G} w={800}>
            Savings 3.61% ▲
          </T>
        </div>
      </In>
      <In at={tS - 4} y={680} w={st >= 4 ? 520 : 890}>
        <Card accent={G} pad="18px 28px">
          <T en s={30} c={GREY} w={700}>
            Rs. 30,000 − Rs. 28,916 =
          </T>
          <Num s={st >= 4 ? 80 : 100} c={G}>
            Rs. {inr(f >= tS ? sav : 30000)}
          </Num>
          <T en s={24} c={GREY} w={700}>
            Monthly saving
          </T>
        </Card>
      </In>
      {st >= 4 && (
        <In at={tR - 4} x={620} y={640} w={330}>
          <svg width={330} height={330} viewBox="-165 -165 330 330">
            <circle r={90} fill="none" stroke={R} strokeWidth={46} />
            <circle r={90} fill="none" stroke={G} strokeWidth={50} strokeDasharray={`${0.0361 * C * donutP} ${C}`} transform="rotate(-90)" />
            <text y={14} fill={G} fontFamily="Inter" fontWeight={800} fontSize={34} textAnchor="middle">
              3.61%
            </text>
          </svg>
          <T en s={28} w={800} style={{textAlign: 'center'}}>
            Saving Rate
          </T>
        </In>
      )}
    </>
  );
};

// ================= 11. five years =================
const Five: React.FC = () => {
  const {on, f, st} = useStep();
  const tE = on(2, 'Total');
  const tX = on(3, '१७');
  const tQ = on(4, 'Net');
  const tN = on(5, '६५');
  const net = useCount(65040, tN, 24);
  const H = 470;
  const Y0 = 1060;
  const yearsP = ramp(f, tE - 6, tE + 60);
  const inc = st >= 3 ? H : 0;
  const exp = ramp(f, tX, tX + 30) * H * (1734960 / 1800000);
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Long-term Impact · 5 Years</Kick>
      </In>
      {st <= 2 && (
        <>
          <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={80} x2={960} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
            {[1, 2, 3, 4, 5].map((y) => {
              const p = ramp(yearsP * 5, y - 1, y);
              const h = (H * y) / 5;
              const x = 110 + (y - 1) * 170;
              return (
                <g key={y} opacity={st === 1 ? 0.25 : 1}>
                  <rect x={x} y={Y0 - (st === 1 ? h : h * p)} width={120} height={st === 1 ? h : h * p} rx={8} fill={st === 1 ? '#D8D3C8' : G} />
                  <text x={x + 60} y={Y0 + 40} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={26} textAnchor="middle">
                    Year {y}
                  </text>
                  {st === 2 && p > 0.5 && (
                    <text x={x + 60} y={Y0 - h - 14} fill={INK} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="middle">
                      {['3.6L', '7.2L', '10.8L', '14.4L', '18L'][y - 1]}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          {st === 2 && (
            <In at={on(2, '१८')} y={300}>
              <T en s={30} c={GREY} w={700}>
                Total Earnings
              </T>
              <Num s={90} c={G}>
                Rs. 18,00,000
              </Num>
            </In>
          )}
        </>
      )}
      {st >= 3 && st <= 5 && (
        <>
          <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={120} x2={900} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
            <rect x={200} y={Y0 - inc} width={200} height={inc} rx={10} fill={G} />
            <rect x={600} y={Y0 - exp} width={200} height={exp} rx={10} fill={R} />
            <text x={300} y={Y0 + 42} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={28} textAnchor="middle">
              Earnings
            </text>
            <text x={700} y={Y0 + 42} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={28} textAnchor="middle">
              Expenses
            </text>
            <text x={300} y={Y0 - inc - 18} fill={G} fontFamily="Inter" fontWeight={800} fontSize={38} textAnchor="middle">
              18,00,000
            </text>
            {exp > 10 && (
              <text x={700} y={Y0 - exp - 18} fill={R} fontFamily="Inter" fontWeight={800} fontSize={38} textAnchor="middle">
                17,34,960
              </text>
            )}
          </svg>
          {st >= 4 && (
            <In at={tQ} x={420} y={430} w={160} center>
              <Num s={st >= 5 ? 0.1 : 130} c={GOLD}>
                {st >= 5 ? '' : '?'}
              </Num>
            </In>
          )}
          {st >= 5 && (
            <In at={tN - 4} y={270} center>
              <T en s={28} c={GREY} w={800}>
                NET SAVINGS (5 YEARS)
              </T>
              <Num s={100} c={G}>
                Rs. {inr(net)}
              </Num>
            </In>
          )}
        </>
      )}
      {st === 6 && (
        <In at={-60} y={270}>
          <T en s={28} c={GREY} w={800}>
            NET SAVINGS (5 YEARS)
          </T>
          <Num s={84} c={G}>
            Rs. 65,040
          </Num>
          <Card pad="20px 28px" style={{marginTop: 30}}>
            {[
              {l: 'Five-year savings', v: 65040, c: G, a: 0},
              {l: '3-month emergency fund', v: 86748, c: INK, a: 20},
            ].map((r) => (
              <div key={r.l} style={{marginBottom: 18}}>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <T en s={28} c={GREY} w={700}>
                    {r.l}
                  </T>
                  <T en s={34} w={800} c={r.c}>
                    Rs. {inr(r.v)}
                  </T>
                </div>
                <div style={{height: 40, width: `${(r.v / 86748) * 100 * ramp(f, r.a, r.a + 24)}%`, background: r.c, borderRadius: 8, marginTop: 8}} />
              </div>
            ))}
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', opacity: ramp(f, 50, 64)}}>
              <T en s={28} w={800}>
                Shortfall
              </T>
              <Num s={64} c={R}>
                Rs. 21,708
              </Num>
            </div>
          </Card>
          <T en s={22} c={GREY} w={500} style={{marginTop: 12}}>
            Emergency fund = 3 × Rs. 28,916 monthly expenses.
          </T>
        </In>
      )}
      {st === 5 && <Sfx name="impact" at={tN} volume={0.14} />}
    </>
  );
};

// ================= 12. inflation =================
const EXP = [28916, 30361.8, 31879.89, 33473.88, 35147.58];
const Infl: React.FC = () => {
  const {on, f, st, at} = useStep();
  if (st === 1) {
    const tags: {n: 'home' | 'cart' | 'bus'; t: string; a: number}[] = [
      {n: 'home', t: 'Rent', a: 6},
      {n: 'cart', t: 'Groceries', a: at('Cost')},
      {n: 'bus', t: 'Transport', a: at('Living')},
    ];
    return (
      <div style={{position: 'absolute', left: 60, top: 260, width: 890, display: 'flex', justifyContent: 'space-between'}}>
        {tags.map((t) => (
          <In key={t.t} at={t.a} x={0} y={0} w={280} style={{position: 'relative'}}>
            <Card pad="22px 10px" style={{textAlign: 'center'}}>
              <div style={{display: 'flex', justifyContent: 'center', gap: 6}}>
                <Badge n={t.n} s={80} />
              </div>
              <T en s={28} w={800} style={{marginTop: 10}}>
                {t.t}
              </T>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 4, transform: `translateY(${-8 * Math.sin(f / 6)}px)`}}>
                <Ico n="up" s={56} c={R} />
              </div>
            </Card>
          </In>
        ))}
      </div>
    );
  }
  if (st === 2) {
    return (
      <DarkPanel>
        <In at={at('Inflation')} y={560} center>
          <Num s={110} c={W}>
            THE INFLATION
          </Num>
          <Num s={130} c={R}>
            TRAP
          </Num>
        </In>
      </DarkPanel>
    );
  }
  if (st === 9 || st === 10) {
    const t = at(st === 9 ? 'Upgrade' : 'Purchasing');
    if (st === 9) {
      return (
        <>
          <In at={4} y={220}>
            <Kick c={GREY}>Year 1 → Year 5</Kick>
          </In>
          <div style={{position: 'absolute', left: 60, top: 300, width: 890, display: 'flex', justifyContent: 'space-between'}}>
            {[
              {n: 'home' as const, t: 'Same room'},
              {n: 'bus' as const, t: 'Same bus'},
              {n: 'food' as const, t: 'Same meals'},
            ].map((x, i) => (
              <In key={x.t} at={4 + i * 8} x={0} y={0} w={280} style={{position: 'relative'}}>
                <Card pad="20px 10px" style={{textAlign: 'center'}}>
                  <div style={{display: 'flex', justifyContent: 'center'}}>
                    <Badge n={x.n} s={80} />
                  </div>
                  <T en s={28} w={800} style={{marginTop: 10}}>
                    {x.t}
                  </T>
                </Card>
              </In>
            ))}
          </div>
          <In at={t} y={620} center>
            <Num s={64} c={GREY}>
              Lifestyle upgrade: none
            </Num>
          </In>
        </>
      );
    }
    const pp = [100, 95.24, 90.7, 86.38, 82.27];
    return (
      <>
        <In at={0} y={210}>
          <Kick c={R}>Purchasing Power of Rs. 30,000</Kick>
          <T en s={24} c={GREY} w={600}>
            Share of the Year-1 lifestyle the same salary buys (expenses +5% a year)
          </T>
        </In>
        {pp.map((v, i) => {
          const p = ramp(f, 6 + i * 6, 24 + i * 6);
          return (
            <div key={i} style={{position: 'absolute', left: 60, top: 340 + i * 130, width: 890}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <T en s={28} w={800}>
                  Year {i + 1}
                </T>
                <T en s={32} w={800} c={i ? R : G}>
                  {v.toFixed(1)}%
                </T>
              </div>
              <div style={{height: 44, marginTop: 8, borderRadius: 10, background: '#ECE8E0'}}>
                <div style={{width: `${v * p}%`, height: '100%', borderRadius: 10, background: i ? R : G, opacity: 0.85}} />
              </div>
            </div>
          );
        })}
        <Src y={1020}>30,000 ÷ (28,916 × 1.05^(n−1)) relative to Year 1. Hypothetical scenario, not an inflation forecast.</Src>
      </>
    );
  }
  // steps 3-8: assumptions + line chart
  const yr = Math.min(5, Math.max(0, st - 3)); // years revealed
  const tY = on(st, st === 8 ? '३५' : st === 4 ? '२९' : st === 5 ? '३०' : st === 6 ? '३२' : '३३');
  const X0 = 150;
  const X1 = 900;
  const Y0 = 1080;
  const vmin = 27000;
  const vmax = 36000;
  const y = (v: number) => Y0 - ((v - vmin) / (vmax - vmin)) * 520;
  const x = (i: number) => X0 + ((X1 - X0) * i) / 4;
  const grow = st >= 4 ? ramp(f, tY - 6, tY + 14) : 0;
  const n = st >= 4 ? yr - 1 + grow : 0; // fractional index of line head
  const k = Math.floor(n);
  const pts = EXP.slice(0, k + 1).map((v, i) => [x(i), y(v)] as const);
  if (n > k && k < 4) pts.push([x(k) + (x(k + 1) - x(k)) * (n - k), y(EXP[k] + (EXP[k + 1] - EXP[k]) * (n - k))]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const gap = pts.filter((p) => p[1] < y(30000));
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 200, width: 890, display: 'flex', gap: 20}}>
        <In at={on(3, 'Salary')} x={0} y={0} w={435} style={{position: 'relative'}}>
          <Card pad="12px 20px">
            <T en s={22} c={GREY} w={700}>
              Annual Salary Growth
            </T>
            <Num s={60}>0%</Num>
          </Card>
        </In>
        <In at={on(3, '५')} x={0} y={0} w={435} style={{position: 'relative'}}>
          <Card accent={R} pad="12px 20px">
            <T en s={22} c={GREY} w={700}>
              Annual Expense Growth
            </T>
            <Num s={60} c={R}>
              5%
            </Num>
          </Card>
        </In>
      </div>
      <In at={on(3, 'बढ्छ')} y={370} dy={0}>
        <T en s={22} c={GREY} w={500}>
          Hypothetical scenario, not an inflation forecast.
        </T>
      </In>
      {st >= 4 && (
        <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0}}>
          {[28000, 30000, 32000, 34000, 36000].map((g) => (
            <g key={g}>
              <line x1={X0} x2={X1} y1={y(g)} y2={y(g)} stroke="rgba(20,22,26,0.07)" strokeWidth={2} />
              <text x={X0 - 14} y={y(g) + 8} fill={GREY} fontFamily="Inter" fontWeight={600} fontSize={22} textAnchor="end">
                {g / 1000}k
              </text>
            </g>
          ))}
          {gap.length > 0 && (
            <path
              d={`M${x(1) - (x(1) - x(0)) * ((EXP[1] - 30000) / (EXP[1] - EXP[0]))} ${y(30000)} ${gap.map((p) => `L${p[0]} ${p[1]}`).join(' ')} L${gap[gap.length - 1][0]} ${y(30000)} Z`}
              fill={R}
              opacity={0.15}
            />
          )}
          <line x1={X0} x2={X1} y1={y(30000)} y2={y(30000)} stroke={G} strokeWidth={6} />
          <text x={X1} y={y(30000) + 40} fill={G} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="end">
            Salary Rs. 30,000
          </text>
          <path d={d} fill="none" stroke={R} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          {pts.map((p, i) =>
            i < yr ? (
              <g key={i}>
                <circle cx={p[0]} cy={p[1]} r={9} fill={R} />
                <text x={p[0]} y={p[1] - 22} fill={R} fontFamily="Inter" fontWeight={800} fontSize={26} textAnchor="middle">
                  {inr(EXP[i])}
                </text>
              </g>
            ) : null,
          )}
          {[0, 1, 2, 3, 4].map((i) => (
            <text key={i} x={x(i)} y={Y0 + 40} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={24} textAnchor="middle">
              Year {i + 1}
            </text>
          ))}
        </svg>
      )}
    </>
  );
};

// ================= 13. cash flow (dark) =================
const Cash: React.FC = () => {
  const {on, f, st} = useStep();
  const tI = on(2, '१८');
  const tD = on(2, 'उल्टै');
  const exp = useCount(1917350, on(2, 'कमाएर'), 30);
  const def = useCount(117350, tD, 26);
  return (
    <DarkPanel at={st === 1 ? 0 : -20}>
      <In at={-60} y={230}>
        <Kick c="#9CA3AF">5-Year Cash Flow Analysis</Kick>
        <T en s={24} c="#9CA3AF" w={600}>
          Salary flat at Rs. 30,000 · expenses +5% a year
        </T>
      </In>
      <In at={st === 1 ? 10 : -60} y={380}>
        <Card dark pad="12px 30px">
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: '2px solid #2C3038'}}>
            <T en s={30} c="#9CA3AF" w={700}>
              Five-Year Income
            </T>
            <T en s={42} c={W} w={800}>
              {st >= 2 && f >= tI ? 'Rs. 18,00,000' : st >= 2 ? '' : '?'}
            </T>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '14px 0'}}>
            <T en s={30} c="#9CA3AF" w={700}>
              Five-Year Expenses
            </T>
            <T en s={42} c={W} w={800}>
              {st >= 2 ? `≈ Rs. ${inr(exp)}` : '?'}
            </T>
          </div>
        </Card>
      </In>
      {st >= 2 && (
        <In at={tD - 4} y={720} center>
          <T en s={30} c="#9CA3AF" w={800}>
            CUMULATIVE DEFICIT
          </T>
          <Num s={140} c={R}>
            − Rs. {inr(def)}
          </Num>
        </In>
      )}
      {st >= 2 && <Sfx name="impact" at={tD} volume={0.18} />}
      <Src dark y={1060}>
        Full-precision total: 12 × (28,916 + 30,362 + 31,880 + 33,474 + 35,148) ≈ Rs. 19,17,350.
      </Src>
    </DarkPanel>
  );
};

// ================= 14. life left out =================
const LIFE: {n: 'send' | 'bike' | 'grad' | 'heart' | 'ring'; t: string; w: string}[] = [
  {n: 'send', t: 'Money sent home', w: 'पैसा'},
  {n: 'bike', t: 'A bike', w: 'बाइक'},
  {n: 'grad', t: 'Higher education', w: 'उच्च'},
  {n: 'heart', t: "Parents' treatment", w: 'बुबाआमाको'},
  {n: 'ring', t: 'Wedding', w: 'बिहे'},
];
const Life: React.FC = () => {
  const {on} = useStep();
  return (
    <>
      <In at={-60} y={200}>
        <Kick c={R}>Not even in this calculation</Kick>
      </In>
      {LIFE.map((it, i) => {
        const a = on(i + 1, it.w);
        const p = useIn(a);
        if (p <= 0.001) return null;
        return (
          <div key={it.t} style={{position: 'absolute', left: 60, top: 290 + i * 160, width: 890, opacity: Math.min(1, p * 1.3), transform: `translateX(${(1 - p) * 40}px)`}}>
            <Card pad="16px 26px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{opacity: 0.55}}>
                <Badge n={it.n} s={90} />
              </div>
              <T en s={40} w={800} c={GREY} style={{flex: 1}}>
                {it.t}
              </T>
              <Ico n="cross" s={60} c={R} sw={6} />
            </Card>
          </div>
        );
      })}
    </>
  );
};

// ================= 15. society asks =================
const Society: React.FC = () => {
  const {on, at} = useStep();
  return (
    <>
      <In at={on(1, 'समाजले')} y={240} center>
        <Badge n="chat" c={GREY} s={110} />
      </In>
      <In at={on(2, 'यत्रो', 1, -4)} y={400} center>
        <Card pad="34px 40px" style={{textAlign: 'center'}}>
          <T s={60} w={800} style={{whiteSpace: 'normal', lineHeight: 1.45}}>
            “यत्रो वर्ष काठमाडौं बसेर
          </T>
          <T s={60} w={800} c={R} style={{whiteSpace: 'normal', lineHeight: 1.45}}>
            के कमाइस्?”
          </T>
        </Card>
      </In>
      {void at}
    </>
  );
};

// ================= 16. lesson =================
const Lesson: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st <= 2) {
    const icons: {n: 'plan' | 'chart' | 'wallet'; t: string; a: number}[] = [
      {n: 'plan', t: 'Budgeting', a: on(1, 'Financial')},
      {n: 'chart', t: 'Expense Tracking', a: on(1, 'Discipline')},
      {n: 'wallet', t: 'Saving', a: on(1, 'पैसा')},
    ];
    return (
      <>
        <div style={{position: 'absolute', left: 60, top: 240, width: 890, display: 'flex', justifyContent: 'space-between'}}>
          {icons.map((ic) => (
            <In key={ic.t} at={ic.a} x={0} y={0} w={280} style={{position: 'relative'}}>
              <Card pad="22px 10px" style={{textAlign: 'center'}}>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                  <Badge n={ic.n} c={G} bg={P.greenL} s={84} />
                </div>
                <T en s={26} w={800} style={{marginTop: 10}}>
                  {ic.t}
                </T>
              </Card>
            </In>
          ))}
        </div>
        {st === 2 && (
          <In at={at('महत्त्वपूर्ण')} y={560} center>
            <Card accent={G} pad="18px 34px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <Ico n="check" s={60} c={G} sw={6} />
              <T en s={46} w={800}>
                Financial Discipline matters
              </T>
            </Card>
          </In>
        )}
      </>
    );
  }
  const tE = at('Earning');
  const hl = ramp(f, tE - 4, tE + 12);
  return (
    <div style={{position: 'absolute', left: 60, top: 300, width: 890, display: 'flex', gap: 24}}>
      {[
        {t: 'Spending Habit', n: 'cart' as const, a: at('Spending'), on: 1 - hl * 0.6, c: GREY},
        {t: 'Earning Capacity', n: 'growth' as const, a: tE, on: 1, c: G},
      ].map((x, i) => (
        <In key={x.t} at={x.a} x={0} y={0} w={433} style={{position: 'relative', opacity: x.on}}>
          <Card accent={i && hl > 0.5 ? G : undefined} pad="36px 10px" style={{textAlign: 'center', transform: `scale(${i ? 1 + 0.06 * hl : 1})`}}>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <Badge n={x.n} c={x.c} bg={i ? P.greenL : '#EFECE5'} s={110} />
            </div>
            <T en s={40} w={800} c={i && hl > 0.5 ? G : INK} style={{marginTop: 16}}>
              {x.t}
            </T>
            {!i && hl > 0.5 && (
              <T en s={26} w={700} c={GREY}>
                not always the problem
              </T>
            )}
          </Card>
        </In>
      ))}
    </div>
  );
};

// ================= 17. how much is enough =================
const Need: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 1) {
    return (
      <In at={at('कति')} y={300} center>
        <Badge n="q" c={GOLD} bg={P.goldL} s={130} />
        <Num s={70} style={{marginTop: 20}}>
          How much is enough?
        </Num>
        <T s={40} c={GREY} w={700} style={{marginTop: 8}}>
          काठमाडौंमा अगाडि बढ्न कति कमाउनुपर्छ?
        </T>
      </In>
    );
  }
  const rungs = [
    {v: 'Rs. 28,916', t: 'Basic Survival', c: GREY, a: on(2, '२९')},
    {v: 'Rs. 36,145', t: '20% Savings', c: G, a: on(3, '३६')},
    {v: 'Rs. 40,000–50,000', t: 'Greater Financial Flexibility', c: GOLD, a: on(4, '४०')},
  ];
  return (
    <>
      <In at={-60} y={200}>
        <Kick>Monthly take-home income needed</Kick>
      </In>
      {st === 3 && (
        <In at={on(3, 'Saving')} y={280}>
          <Card pad="18px 28px">
            <T en s={26} c={GREY} w={700}>
              Required Income = Monthly Expenses ÷ 80%
            </T>
            <T en s={46} w={800} style={{marginTop: 6}}>
              Rs. 28,916 ÷ 0.80 = <span style={{color: G}}>Rs. {inr(useCount(36145, on(3, '३६'), 24))}</span>
            </T>
          </Card>
        </In>
      )}
      {rungs.map((r, i) => {
        const p = useIn(r.a);
        if (p <= 0.001) return null;
        const yy = 940 - i * 180;
        return (
          <div key={r.t} style={{position: 'absolute', left: 60 + i * 60, top: yy, width: 890 - i * 60, opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * 30}px)`}}>
            <Card accent={r.c} pad="16px 26px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `12px solid ${r.c}`}}>
              <T en s={30} w={800} c={GREY}>
                {r.t}
              </T>
              <T en s={42} w={800} c={r.c === GREY ? INK : r.c}>
                {r.v}
              </T>
            </Card>
          </div>
        );
      })}
      <Src y={1180}>Estimates based on the illustrative budget above, not official thresholds.</Src>
    </>
  );
};

// ================= 18. ending =================
const PILLARS: {n: 'growth' | 'skill' | 'career' | 'plan'; t: string; w: string}[] = [
  {n: 'growth', t: 'Income Growth', w: 'Income'},
  {n: 'skill', t: 'Skill Development', w: 'Skill'},
  {n: 'career', t: 'Career Growth', w: 'Career'},
  {n: 'plan', t: 'Financial Planning', w: 'Financial'},
];
const End: React.FC = () => {
  const {on, st, f, at} = useStep();
  if (st === 1) {
    return (
      <In at={at('Personal')} y={280} center>
        <Num s={72}>Personal Finance</Num>
        <Num s={72} c={R} style={{marginTop: 6}}>
          ≠ only cutting costs
        </Num>
      </In>
    );
  }
  if (st === 2) {
    return (
      <div style={{position: 'absolute', left: 60, top: 260, width: 890, display: 'flex', flexWrap: 'wrap', gap: 24}}>
        {PILLARS.map((p) => (
          <In key={p.t} at={on(2, p.w)} x={0} y={0} w={433} style={{position: 'relative'}}>
            <Card pad="26px 10px" style={{textAlign: 'center'}}>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <Badge n={p.n} c={G} bg={P.greenL} s={100} />
              </div>
              <T en s={32} w={800} style={{marginTop: 12}}>
                {p.t}
              </T>
            </Card>
          </In>
        ))}
      </div>
    );
  }
  if (st === 3) {
    return (
      <>
        <In at={at('जागिरले')} y={240}>
          <Card pad="16px 26px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Badge n="wallet" c={G} bg={P.greenL} s={70} />
            <T en s={40} w={800}>
              Salary Rs. 30,000 → this month
            </T>
          </Card>
        </In>
        <div style={{position: 'absolute', left: 60, top: 420, width: 890, display: 'flex', gap: 18}}>
          {(['home', 'food', 'bus', 'bolt'] as const).map((n, i) => (
            <In key={n} at={at('आज') + i * 5} x={0} y={0} w={205} style={{position: 'relative'}}>
              <Card pad="14px 10px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                <Badge n={n} s={70} />
                <Ico n="check" s={40} c={G} sw={6} />
              </Card>
            </In>
          ))}
        </div>
      </>
    );
  }
  if (st === 4) {
    const grow = ramp(f, at('भविष्य'), at('भविष्य') + 40);
    return (
      <>
        <In at={at('Income')} y={260} center>
          <Num s={56}>
            <span style={{color: G}}>INCOME</span> − <span style={{color: R}}>EXPENSES</span>
          </Num>
          <Num s={56} c={GOLD} style={{marginTop: 8}}>
            = FINANCIAL SURPLUS
          </Num>
        </In>
        <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 480}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const h = (40 + i * 70) * grow;
            return <rect key={i} x={170 + i * 150} y={560 - h} width={100} height={h} rx={10} fill={GOLD} opacity={0.4 + i * 0.15} />;
          })}
          <text x={900} y={600} fill={GREY} fontFamily="Inter" fontWeight={700} fontSize={26} textAnchor="end" opacity={grow}>
            Savings → Future goals
          </text>
        </svg>
      </>
    );
  }
  if (st === 5) {
    const p = ramp(f, at('बाँच्न'), at('भविष्य') + 30);
    return (
      <>
        <svg width={1080} height={900} style={{position: 'absolute', left: 0, top: 220}}>
          <line x1={120} x2={120 + 760 * p} y1={560} y2={560} stroke={GREY} strokeWidth={8} strokeLinecap="round" />
          <path d={`M120 560 Q ${400} ${540} ${120 + 760 * p} ${560 - 420 * p * p}`} fill="none" stroke={G} strokeWidth={8} strokeLinecap="round" />
        </svg>
        <In at={at('बाँच्न')} x={560} y={790} w={390}>
          <Num s={50} c={GREY} style={{textAlign: 'right'}}>
            SURVIVAL
          </Num>
        </In>
        <In at={at('भविष्य')} x={560} y={270} w={390}>
          <Num s={50} c={G} style={{textAlign: 'right'}}>
            FINANCIAL GROWTH
          </Num>
        </In>
        <In at={at('फरक')} x={60} y={250} w={300}>
          <Num s={70} c={INK}>
            vs
          </Num>
        </In>
      </>
    );
  }
  return (
    <In at={at('Survival')} y={300} center>
      <Num s={92} c={GREY}>
        Survival
      </Num>
      <Num s={110} c={R}>
        ≠
      </Num>
      <Num s={92} c={G}>
        Financial Growth
      </Num>
    </In>
  );
};

// ================= 19. poll + CTA =================
const Poll: React.FC = () => {
  const {on, st, f} = useStep();
  const end = st === 2 ? ramp(f, 85, 97) : 0;
  const opts = [
    {t: 'Rs. 30,000?', w: 'सामान्य'},
    {t: 'Rs. 40,000?', w: 'भविष्यका'},
    {t: 'Rs. 50,000?', w: 'बचत'},
    {t: 'Rs. 60,000+?', w: 'कति'},
  ];
  return (
    <>
      <In at={on(1, 'विचारमा')} y={200}>
        <Kick c={GOLD}>Your opinion</Kick>
        <T s={40} w={800} style={{whiteSpace: 'normal', marginTop: 6}}>
          काठमाडौंमा सामान्य जीवन + केही बचत: महिनाको कति?
        </T>
      </In>
      <div style={{position: 'absolute', left: 60, top: 380, width: 890, display: 'flex', flexWrap: 'wrap', gap: 20}}>
        {opts.map((o) => (
          <In key={o.t} at={on(1, o.w)} x={0} y={0} w={435} style={{position: 'relative'}}>
            <Card pad="18px 10px" style={{textAlign: 'center'}}>
              <Num s={50}>{o.t}</Num>
            </Card>
          </In>
        ))}
      </div>
      {st === 2 && (
        <>
          <In at={on(2, 'Comment', 1, -4)} y={640} x={500} w={450}>
            <Card accent={G} pad="18px 22px" style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Badge n="chat" c={G} bg={P.greenL} s={70} />
              <T s={34} w={800} style={{whiteSpace: 'normal'}}>
                Comment मा लेख्नुहोस्
              </T>
            </Card>
          </In>
          <In at={on(2, 'अनुभव')} x={500} y={800} w={450}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Img src={staticFile('brand/logo.png')} style={{width: 70, height: 70}} />
              <div>
                <T en s={32} w={800}>
                  Growth Grantha
                </T>
                <T s={22} c={GREY} w={600}>
                  वित्तीय निर्णय, बुझेर गरौं।
                </T>
              </div>
            </div>
          </In>
          <Src y={920} x={500} w={450} at={on(2, 'अनुभव')}>
            Sources: NSO, Nepal Living Standards Survey IV (2022/23); Govt. of Nepal minimum remuneration revision, 2082 BS. Monthly budget is illustrative; 5% expense growth is hypothetical.
          </Src>
          <EndCard p={end} />
          <Sfx name="ding" at={97} volume={0.16} />
        </>
      )}
    </>
  );
};

void interpolate;

export const COST_SCENES: Record<string, React.FC> = {
  'cl-hook': Hook,
  'cl-deficit': Deficit,
  'cl-how': How,
  'cl-gov': Gov,
  'cl-timeline': Timeline,
  'cl-intro': Intro,
  'cl-budget': Budget,
  'cl-total': Total,
  'cl-reality': Reality,
  'cl-wage': Wage,
  'cl-salary': Salary,
  'cl-five': Five,
  'cl-infl': Infl,
  'cl-cash': Cash,
  'cl-life': Life,
  'cl-society': Society,
  'cl-lesson': Lesson,
  'cl-need': Need,
  'cl-end': End,
  'cl-poll': Poll,
};
