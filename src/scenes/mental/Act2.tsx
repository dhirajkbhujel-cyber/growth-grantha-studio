import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {Person} from '../../components/people/Person';
import {CAST} from '../../components/people/characters';
import {At, Head, Hi, ramp, Sparkles, Tag, useAt, useShake} from '../../components/story/kit';
import {Jar, npr} from '../../components/story/props';
import {Calculator, CashStack, Grocery, Icon, LoanDoc, Note, Scale, Wallet} from '../../components/story/finance-props';
import {Coin} from '../../components/charts';
import {Ring} from '../../components/fx';
import {Sfx, useCountUp} from '../../components/ui';
import {devDigits, groupNepali} from '../../lib/format';
import {FONT, LC} from '../../theme';

const R = CAST.rameshLight;
const nn = (n: number) => devDigits(groupNepali(Math.round(n)));

// ---- verified interest figures (illustrative, simple annual interest on 1 lakh)
const P = 100000;
const DEP = P * 0.05; // 5,000
const LOAN = P * 0.15; // 15,000
const GAP = LOAN - DEP; // 10,000

// =====================================================================================
// S5 FINANCIAL X-RAY: same 1 lakh -> +5,000 earned vs -15,000 paid
// =====================================================================================
export const MaXray: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t5 = at('५');
  const tGive = at('दिन्छ');
  const tOne = at('एक');
  const tYear = at('वर्षको');
  const tBut = at('तर');
  const t15 = at('१५');
  const tPay = at('तिर्छन्');
  const earn = useCountUp(DEP, t5 - 2, 26);
  const pay = useCountUp(LOAN, t15 - 2, 30);
  const unit = 90; // bar px per 5,000

  const col = (x: number, title: string, c: string, soft: string, sign: '+' | '−', val: number, calc: string, tCalc: number, bar: number, coinsAt: number, up: boolean) => (
    <div style={{position: 'absolute', left: x, top: 330, width: 450, height: 1160}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 36, background: soft}} />
      <div style={{position: 'absolute', top: 24, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 44, color: c}}>{title}</div>
      <div style={{position: 'absolute', left: 115, top: 110}}>
        <CashStack w={220} n={6} label={npr(P)} tint={up ? '#3FB67F' : '#7DCB9F'} />
      </div>
      {/* coins: rise out (earned) or fall in (paid) */}
      {f > coinsAt &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const t = ((f - coinsAt + i * 7) % 42) / 42;
          if (!up && f - coinsAt > 90) return null;
          if (up && f - coinsAt > 70) return null;
          const cy = up ? 470 - t * 130 : 360 + t * 110;
          return (
            <div key={i} style={{position: 'absolute', left: 150 + (i % 3) * 60, top: cy, opacity: Math.sin(t * Math.PI)}}>
              <svg width="54" height="54" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="19" fill={up ? LC.emerald : LC.red} />
                <text x="20" y="27" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="18" fill="#FFF">
                  रु
                </text>
              </svg>
            </div>
          );
        })}
      <div style={{position: 'absolute', top: 590, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 68, color: c, opacity: f >= coinsAt - 2 ? 1 : 0}}>
        {sign} रु. {nn(val)}
      </div>
      <div style={{position: 'absolute', top: 690, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, color: LC.ink, opacity: ramp(f, tCalc, tCalc + 8)}}>{calc}</div>
      {/* proportional bar */}
      <div style={{position: 'absolute', left: 145, bottom: 50, width: 160, height: bar, borderRadius: 16, background: `linear-gradient(180deg, ${c}, ${c}CC)`, boxShadow: '0 12px 24px rgba(0,0,0,0.12)'}} />
    </div>
  );

  return (
    <AbsoluteFill>
      <LightBackground />
      <Head at={0} y={190} size={72}>
        उही <Hi>रु. १ लाख</Hi>, दुई हिसाब
      </Head>
      {col(50, 'Bank Deposit 5%', LC.emerald, 'rgba(14,159,110,0.08)', '+', earn, `१,००,००० × ५% = ${nn(DEP)}`, t5 + 6, unit * (earn / DEP), t5 - 2, true)}
      {col(540, 'Loan 15%', LC.red, 'rgba(229,72,77,0.07)', '−', pay, `१,००,००० × १५% = ${nn(LOAN)}`, t15 + 8, unit * (pay / DEP), t15 - 2, false)}
      <Ring x={325} y={500} at={tOne} c={LC.gold} size={420} />
      <Ring x={815} y={500} at={tOne + 4} c={LC.gold} size={420} />
      <At at={tYear} x={540} y={312}>
        <Tag bg={LC.gold} fg={LC.ink} size={40}>
          १ वर्षमा
        </Tag>
      </At>
      <At at={tGive} x={275} y={1110}>
        <Tag bg={LC.emerald} size={36}>
          Interest Earned
        </Tag>
      </At>
      <At at={tPay - 4} x={765} y={1110}>
        <Tag bg={LC.red} size={36}>
          Interest Paid
        </Tag>
      </At>
      <At at={tPay + 10} x={765} y={1320}>
        <Tag bg={LC.ink} size={44}>
          ३ गुणा!
        </Tag>
      </At>
      <Sfx name="coin" at={t5} volume={0.28} />
      <Sfx name="coin" at={t5 + 12} volume={0.2} />
      <Sfx name="tick" at={t5 + 6} volume={0.25} />
      <Sfx name="pay" at={t15} volume={0.28} />
      <Sfx name="pay" at={t15 + 14} volume={0.22} />
      <Sfx name="tick" at={t15 + 8} volume={0.25} />
      <Sfx name="pop" at={tBut} volume={0.15} />
      <Sfx name="pop" at={tYear} volume={0.15} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S6 SURPRISE REVEAL: 15,000 - 5,000 = 10,000 extra every year
// =====================================================================================
export const MaReveal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t10 = at('१०');
  const tExtra = at('अतिरिक्त');
  const tLoad = at('भार');
  const merge = ramp(f, 2, t10 - 4);
  const big = ramp(f, t10 - 2, t10 + 8);
  const shake = useShake(t10, 18, 16);

  return (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      {/* the two interest chips slide to the centre */}
      <div style={{position: 'absolute', left: interpolate(merge, [0, 1], [60, 170]), top: interpolate(merge, [0, 1], [520, 300])}}>
        <Tag bg={LC.red} size={64}>
          − {nn(LOAN)}
        </Tag>
      </div>
      <div style={{position: 'absolute', left: interpolate(merge, [0, 1], [640, 610]), top: interpolate(merge, [0, 1], [520, 300])}}>
        <Tag bg={LC.emerald} size={64}>
          + {nn(DEP)}
        </Tag>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, color: LC.ink, opacity: merge}}>
        १५,००० − ५,०००
      </div>
      {f >= t10 - 2 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 190, color: LC.red, transform: `translateX(${shake}px) scale(${0.6 + 0.4 * big})`, textShadow: '0 18px 40px rgba(229,72,77,0.35), 0 0 0 #fff'}}>
          रु. {nn(GAP)}
        </div>
      )}
      <Ring x={540} y={620} at={t10} c={LC.red} size={900} />
      <At at={tExtra - 2} x={540} y={810}>
        <Tag bg={LC.redSoft} fg={LC.red} size={50} style={{boxShadow: 'none', border: `3px solid ${LC.red}`}}>
          अतिरिक्त वार्षिक ब्याज भार!
        </Tag>
      </At>
      {/* what 10,000 could buy */}
      {(['rice', 'gas', 'veg', 'bag'] as const).map((k, i) => (
        <At key={k} at={tExtra + 6 + i * 5} x={180 + i * 240} y={1000}>
          <div style={{opacity: f > tLoad + 10 ? 0.55 : 1}}>
            <Grocery kind={k} s={160} />
          </div>
        </At>
      ))}
      <div style={{position: 'absolute', left: 300, top: 1100, width: 480, height: 10, background: LC.red, borderRadius: 5, transform: `scaleX(${ramp(f, tLoad, tLoad + 12)})`, opacity: 0.8}} />
      {/* wallet losing money */}
      <div style={{position: 'absolute', left: 560, top: 1220}}>
        <Wallet w={180} open={ramp(f, t10, t10 + 10)} />
      </div>
      {f > t10 &&
        [0, 1, 2].map((i) => {
          const t = Math.min(1, (f - t10 - i * 5) / 30);
          if (t <= 0 || t >= 1) return null;
          return (
            <div key={i} style={{position: 'absolute', left: 600 + i * 50 + t * 120, top: 1180 - t * 260, opacity: 1 - t, transform: `rotate(${t * 40}deg)`}}>
              <Note w={120} />
            </div>
          );
        })}
      <Person look={R} x={320} y={1460} size={460} seed={27} poses={[{at: 0, pose: 'idle'}, {at: t10, pose: 'shocked'}]} exprs={[{at: 0, expr: 'neutral'}, {at: t10, expr: 'shocked'}]} />
      <div style={{position: 'absolute', left: 70, top: 1475, width: 940, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: LC.muted, lineHeight: 1.25, textAlign: 'center'}}>
        *Illustrative annual interest calculation assuming unchanged principal balances, excluding taxes, fees and penalties.
      </div>
      <Sfx name="whoosh" at={2} volume={0.18} />
      <Sfx name="impact" at={t10} volume={0.5} />
      <Sfx name="pay" at={t10 + 6} volume={0.2} />
      <Sfx name="pop" at={tExtra + 6} volume={0.18} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S7 MENTAL ACCOUNTING: same money, different mental compartments
// =====================================================================================
const BOXES: {label: string; icon: React.ComponentProps<typeof Icon>['name']; x: number; y: number; c: string}[] = [
  {label: 'Home Fund', icon: 'home', x: 290, y: 600, c: LC.emerald},
  {label: 'Emergency Fund', icon: 'umbrella', x: 780, y: 600, c: LC.blue},
  {label: 'Salary', icon: 'salary', x: 230, y: 900, c: LC.goldDeep},
  {label: 'Personal Expenses', icon: 'cart', x: 820, y: 900, c: LC.red},
  {label: 'Investment Fund', icon: 'chart', x: 540, y: 1190, c: LC.emeraldDeep},
];
export const MaConcept: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tMoney = at('पैसालाई');
  const tMind = at('मानसिक');
  const tDecide = at('निर्णय');
  const tMA = at('Mental');
  const link = ramp(f, tDecide, tDecide + 30);
  const CX = 540;
  const CY = 900;
  return (
    <AbsoluteFill>
      <LightBackground tint="emerald" />
      <Head at={0} out={tMA - 4} y={200} size={74}>
        एउटै पैसा, <Hi>फरक खाता</Hi>
      </Head>
      <Head at={tMA} x={40} w={880} y={190} size={78} c={LC.emeraldDeep}>
        MENTAL ACCOUNTING
      </Head>
      <At at={tMA + 8} x={540} y={330}>
        <Tag bg={LC.gold} fg={LC.ink} size={42}>
          Behavioral Finance
        </Tag>
      </At>
      {/* the mind */}
      <div style={{position: 'absolute', left: CX - 470, top: CY - 470, width: 940, height: 940, borderRadius: '50%', border: '4px dashed rgba(14,159,110,0.3)', background: 'radial-gradient(circle, rgba(213,242,228,0.55), rgba(255,255,255,0))', transform: `rotate(${f * 0.2}deg)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {BOXES.map((b, i) => (
          <line key={i} x1={CX} y1={CY} x2={b.x} y2={b.y} stroke={LC.gold} strokeWidth="6" strokeDasharray="14 10" pathLength={1} strokeDashoffset={0} opacity={link} style={{strokeDasharray: `${link} 1`}} />
        ))}
      </svg>
      {BOXES.map((b, i) => {
        const t0 = tMoney + i * 10;
        const noteT = ramp(f, tMind + i * 8, tMind + i * 8 + 16);
        return (
          <React.Fragment key={b.label}>
            <At at={t0} x={b.x} y={b.y}>
              <div style={{width: 270, height: 150, borderRadius: 26, whiteSpace: 'nowrap', background: '#FFF', boxShadow: LC.shadow, border: `4px solid ${b.c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 27, color: b.c, gap: 4}}>
                <Icon name={b.icon} s={62} c={b.c} />
                {b.label}
              </div>
            </At>
            {noteT > 0 && noteT < 1 && (
              <div style={{position: 'absolute', left: interpolate(noteT, [0, 1], [CX - 60, b.x - 60]), top: interpolate(noteT, [0, 1], [CY - 30, b.y - 30]), transform: `scale(${1 - noteT * 0.3})`}}>
                <Note w={120} />
              </div>
            )}
          </React.Fragment>
        );
      })}
      <At at={tDecide - 4} x={CX} y={CY}>
        <div style={{transform: 'scale(0.55)'}}>
          <Calculator w={300} display="= ?" />
        </div>
      </At>
      <Sparkles x={CX} y={CY} r={220} at={tDecide + 20} />
      {BOXES.map((_, i) => (
        <Sfx key={i} name="pop" at={tMoney + i * 10} volume={0.14} />
      ))}
      <Sfx name="rise" at={tDecide} volume={0.18} />
      <Sfx name="ding" at={tMA} volume={0.28} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S8 PRACTICAL SOLUTION: separate by purpose is fine, but compare before you borrow
// =====================================================================================
export const MaSolution: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tGood = at('राम्रो');
  const tBut = at('तर');
  const tCostly = at('महँगो');
  const tGain = at('फाइदाजनक');
  const tCalc = at('Calculate');
  const swap = ramp(f, tBut - 4, tBut + 8);
  const tilt = f < tCalc ? Math.sin((f - tBut) / 7) * 0.6 * (1 - ramp(f, tGain, tCalc)) : 0;

  const jars = [
    {l: 'घर', c: LC.emerald},
    {l: 'Emergency', c: LC.blue},
    {l: 'भ्रमण', c: LC.gold},
  ];
  return (
    <AbsoluteFill>
      <LightBackground />
      {/* A: separating savings by purpose is good */}
      <AbsoluteFill style={{opacity: 1 - swap}}>
        <Head at={0} y={220} size={76}>
          उद्देश्यअनुसार बचत = <Hi>राम्रो ✓</Hi>
        </Head>
        {jars.map((j, i) => (
          <At key={j.l} at={4 + i * 6} x={220 + i * 320} y={760}>
            <Jar w={200} fill={0.4 + i * 0.12} c={j.c} label={j.l} />
          </At>
        ))}
        <At at={tGood} x={540} y={1120}>
          <Tag bg={LC.emerald} size={52}>
            Purpose-wise Saving ✓
          </Tag>
        </At>
      </AbsoluteFill>
      {/* B: compare before you borrow */}
      {swap > 0 && (
        <AbsoluteFill style={{opacity: swap}}>
          <Head at={tBut} y={190} size={78} c={LC.emeraldDeep}>
            Compare Before You Borrow
          </Head>
          {/* crossroads */}
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M470 1920 L500 1250 L200 1000 L120 1000 L420 1250 L380 1920 Z" fill="#DCE8DF" />
            <path d="M610 1920 L580 1250 L880 1000 L960 1000 L660 1250 L700 1920 Z" fill="#F3DEDE" />
          </svg>
          <At at={tBut + 4} x={200} y={950}>
            <Tag bg={LC.emerald} size={36}>
              बचत प्रयोग
            </Tag>
          </At>
          <At at={tBut + 8} x={870} y={950}>
            <Tag bg={LC.red} size={36}>
              ऋण १५%
            </Tag>
          </At>
          <div style={{position: 'absolute', left: 230, top: 330}}>
            <Scale w={620} tilt={tilt} left={<Jar w={110} fill={0.7} />} right={<LoanDoc w={110} amount="१ लाख" />} />
          </div>
          {[
            {t: tBut + 10, l: 'Interest Cost', c: LC.red},
            {t: tCostly, l: 'Liquidity', c: LC.blue},
            {t: tGain, l: 'Financial Needs', c: LC.emerald},
          ].map((c, i) => (
            <At key={c.l} at={c.t} x={210 + i * 330} y={1100}>
              <Tag bg="#FFF" fg={c.c} size={36} style={{border: `3px solid ${c.c}`}}>
                {c.l}
              </Tag>
            </At>
          ))}
          <Person look={R} x={540} y={1470} size={380} seed={28} poses={[{at: 0, pose: 'thinking'}, {at: tCalc, pose: 'phone'}]} exprs={[{at: 0, expr: 'thinking'}, {at: tCalc, expr: 'confident'}]} />
          {f >= tCalc - 2 && (
            <At at={tCalc - 2} x={760} y={1270}>
              <div style={{transform: 'scale(0.42)'}}>
                <Calculator w={300} display="5% vs 15%" press={ramp(f, tCalc + 6, tCalc + 9)} />
              </div>
            </At>
          )}
        </AbsoluteFill>
      )}
      <Sfx name="ding" at={tGood} volume={0.22} />
      <Sfx name="whoosh" at={tBut - 4} volume={0.15} />
      <Sfx name="tick" at={tCostly} volume={0.2} />
      <Sfx name="tick" at={tGain} volume={0.2} />
      <Sfx name="tick" at={tCalc + 6} volume={0.3} />
      <Sfx name="rise" at={tCalc} volume={0.15} />
    </AbsoluteFill>
  );
};
void Coin;
