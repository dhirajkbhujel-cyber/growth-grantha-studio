import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {Person} from '../../components/people/Person';
import {CAST} from '../../components/people/characters';
import {At, Head, Hi, ramp, Sparkles, Tag, useAt, useSpring, Wipe, Zoom} from '../../components/story/kit';
import {Bike, Desk, HandPhone, npr, PhoneBox, Season} from '../../components/story/props';
import {Coin} from '../../components/charts';
import {Burst, Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {devDigits} from '../../lib/format';
import {sipFutureValue} from '../../lib/format';
import {FONT, LC} from '../../theme';

const chip = (text: string, c = LC.red) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#FFF', borderRadius: 22, padding: '10px 26px 4px 14px', boxShadow: LC.shadow, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: LC.ink, whiteSpace: 'nowrap'}}>
    <div style={{width: 46, height: 46, borderRadius: 14, background: c, color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, marginTop: -6}}>−</div>
    {text}
  </div>
);

// =====================================================================================
// S4 DECISIONS: Ramesh upgrades lifestyle | Suresh invests 30k every month
// =====================================================================================
export const LiDecisions: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tBike = at('बाइक');
  const tPhone = at('फोन');
  const tLife = at('Lifestyle');
  const tBut = at('तर');
  const tSu = at('सुरेशले');
  const t30 = at('३०');
  const tInv = at('Invest');

  const bikeX = interpolate(f, [tBike - 12, tBike + 8], [1200, 520], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const boxP = ramp(f, tPhone, tPhone + 26);
  const gotPhone = f >= tPhone + 28;

  const showroom = (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      {/* showroom: floor + spotlights */}
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: 'linear-gradient(180deg,#ECE7DD,#E2DBCD)'}} />
      {[300, 760].map((x, i) => (
        <div key={i} style={{position: 'absolute', left: x - 260, top: 520, width: 520, height: 900, background: 'linear-gradient(180deg, rgba(253,230,138,0.0), rgba(253,230,138,0.28))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)'}} />
      ))}
      <div style={{position: 'absolute', left: 560, top: 1370, width: 440, height: 40, borderRadius: '50%', background: 'rgba(19,36,26,0.12)'}} />
      <Head at={tLife - 2} y={210} size={92} c={LC.blue}>
        Lifestyle <Hi c={LC.goldDeep}>Upgrade</Hi>
      </Head>
      <Head at={0} out={tLife - 4} y={230} size={78}>
        <Hi c={LC.blue}>रमेश</Hi>: नयाँ बाइक, नयाँ फोन
      </Head>
      {/* payments leaving his account */}
      {[
        {t: tBike + 14, txt: 'बाइक EMI'},
        {t: tPhone + 20, txt: 'नयाँ फोन'},
        {t: tLife + 6, txt: 'Shopping, Party'},
      ].map((c, i) => (
        <At key={i} at={c.t} x={70} y={420 + i * 100} from="left" anchor="left">
          {chip(c.txt)}
        </At>
      ))}
      <div style={{position: 'absolute', left: bikeX, top: 1104}}>
        <Bike w={440} c={LC.red} spin={f < tBike + 8 ? f * 25 : 0} />
      </div>
      {!gotPhone && f >= tPhone - 4 && (
        <At at={tPhone - 4} x={790} y={760}>
          <PhoneBox w={220} p={boxP} />
        </At>
      )}
      <Sparkles x={790} y={760} r={150} at={tPhone + 14} />
      <Person
        look={CAST.ramesh}
        x={290}
        y={1400}
        size={580}
        seed={5}
        poses={[
          {at: 0, pose: 'idle'},
          {at: tBike + 6, pose: 'thumbsUp'},
          {at: tPhone + 26, pose: 'phone'},
          {at: tLife, pose: 'celebrate'},
        ]}
        exprs={[
          {at: 0, expr: 'smile'},
          {at: tBike + 6, expr: 'excited'},
          {at: tPhone + 26, expr: 'happy'},
          {at: tLife, expr: 'excited'},
        ]}
        rightItem={gotPhone && f < tLife ? <HandPhone glow /> : null}
      />
    </AbsoluteFill>
  );

  // Suresh invests
  const bars = [0, 1, 2, 3, 4];
  const press = interpolate(f - tInv, [0, 4, 10], [1, 0.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const screen = (
    <div style={{fontFamily: FONT, padding: '14px 20px', color: LC.ink}}>
      <div style={{fontSize: 24, fontWeight: 700, color: LC.muted}}>SIP · हरेक महिना</div>
      <div style={{fontSize: 46, fontWeight: 800, color: LC.emeraldDeep, lineHeight: 1.3}}>{npr(Math.round(30000 * ramp(f, t30 - 4, t30 + 12)))}</div>
      <div style={{marginTop: 8, display: 'inline-block', background: LC.emerald, color: '#FFF', fontSize: 30, fontWeight: 800, padding: '6px 26px 0', borderRadius: 14, transform: `scale(${press})`}}>
        Invest ✓
      </div>
    </div>
  );
  const investing = (
    <AbsoluteFill>
      <LightBackground tint="emerald" />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: 'linear-gradient(180deg,#E3EFE7,#D7E7DC)'}} />
      <Head at={tSu} y={210} size={82}>
        <Hi>सुरेश</Hi>: हरेक महिना
      </Head>
      <Head at={t30} y={318} size={82} c={LC.emeraldDeep}>
        {npr(30000)} Invest
      </Head>
      {/* growing green bars */}
      <div style={{position: 'absolute', left: 560, top: 520, width: 420, height: 380, borderRadius: 30, background: '#FFF', boxShadow: LC.shadow}}>
        {bars.map((i) => {
          const g = ramp(f, tInv + i * 7, tInv + i * 7 + 16);
          const h = (60 + i * 55) * g;
          return <div key={i} style={{position: 'absolute', left: 40 + i * 72, bottom: 40, width: 50, height: h, borderRadius: 10, background: i === 4 ? `linear-gradient(180deg, ${LC.gold}, ${LC.goldDeep})` : `linear-gradient(180deg, #34C38F, ${LC.emerald})`}} />;
        })}
        <svg width="420" height="380" style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M60 300 L132 260 L204 210 L276 150 L348 80" stroke={LC.goldDeep} strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="420" strokeDashoffset={420 * (1 - ramp(f, tInv + 6, tInv + 40))} />
        </svg>
      </div>
      {/* coins flying from laptop into the chart */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const t0 = tInv + i * 6;
        const p = ramp(f, t0, t0 + 18);
        if (f < t0 || p >= 1) return null;
        return (
          <div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [640, 700 + i * 50]), top: interpolate(p, [0, 0.5, 1], [1080, 800, 860 - i * 20]), transform: `scaleX(${Math.abs(Math.cos(f / 3 + i))})`}}>
            <Coin size={52} />
          </div>
        );
      })}
      <Person
        look={CAST.suresh}
        x={300}
        y={1420}
        size={580}
        seed={6}
        poses={[
          {at: 0, pose: 'thinking'},
          {at: t30 - 6, pose: 'point'},
          {at: tInv + 20, pose: 'thumbsUp'},
        ]}
        exprs={[
          {at: 0, expr: 'thinking'},
          {at: t30 - 6, expr: 'confident'},
          {at: tInv + 20, expr: 'happy'},
        ]}
      />
      <div style={{position: 'absolute', left: 330, top: 1150}}>
        <Desk w={620} screen={screen} />
      </div>
    </AbsoluteFill>
  );

  return (
    <AbsoluteFill>
      <Wipe at={tBut - 2} dur={16} a={showroom} b={investing} />
      <Sfx name="engine" at={tBike - 12} volume={0.35} />
      <Sfx name="pay" at={tBike + 14} volume={0.25} />
      <Sfx name="pop" at={tPhone + 10} volume={0.3} />
      <Sfx name="pay" at={tPhone + 20} volume={0.25} />
      <Sfx name="pay" at={tLife + 6} volume={0.25} />
      <Sfx name="whoosh" at={tBut - 2} volume={0.25} />
      <Sfx name="coin" at={tInv} volume={0.3} />
      <Sfx name="coin" at={tInv + 14} volume={0.22} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S5 REVEAL: 30k/month x 20 years @12% -> 2.97 crore
// =====================================================================================
const MONTHLY = 30000;
const RATE = 0.12;
const YEARS = 20;
const FINAL = sipFutureValue(MONTHLY, RATE, YEARS); // 2,96,77,661
const CONTRIB = MONTHLY * 12 * YEARS; // 72,00,000

export const LiReveal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t12 = at('१२');
  const t20 = at('२०');
  const tInv = at('Investment');
  const tKarib = at('करिब');
  const tCr = at('करोड');

  const p = ramp(f, t12 + 4, tCr - 2, (x) => x);
  const year = p * YEARS;
  // chart box
  const X0 = 150;
  const X1 = 960;
  const Y0 = 1130;
  const Y1 = 720;
  const maxV = 3.1e7;
  const px = (y: number) => X0 + ((X1 - X0) * y) / YEARS;
  const py = (v: number) => Y0 - ((Y0 - Y1) * v) / maxV;
  const N = 80;
  const pts: string[] = [];
  const cpts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const y = (year * i) / N;
    pts.push(`${px(y).toFixed(1)},${py(sipFutureValue(MONTHLY, RATE, y)).toFixed(1)}`);
    cpts.push(`${px(y).toFixed(1)},${py(MONTHLY * 12 * y).toFixed(1)}`);
  }
  const cur = sipFutureValue(MONTHLY, RATE, year);
  const tipX = px(year);
  const tipY = py(cur);
  const area = `M${pts.join(' L')} L${cpts.slice().reverse().join(' L')} Z`;
  const reveal = useSpring(tCr - 2, 11, 150);
  const coins = Math.round(2 + 8 * (cur / FINAL));
  const lbl = (v: number) => (v >= 1e7 ? `${devDigits((v / 1e7).toFixed(2))} करोड` : `${devDigits((v / 1e5).toFixed(1))} लाख`);

  return (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      <Head at={0} y={200} size={74}>
        {npr(MONTHLY)}/महिना × <Hi>२० वर्ष</Hi>
      </Head>
      <At at={t12 - 4} x={540} y={350}>
        <Tag bg={LC.goldSoft} fg={LC.goldDeep} size={42} style={{boxShadow: 'none', border: `2px solid ${LC.gold}`}}>
          १२% वार्षिक औसत प्रतिफल (मानिएको)
        </Tag>
      </At>

      <Zoom s={1 + 0.04 * p} cx={540} cy={900}>
        {/* chart card */}
        <div style={{position: 'absolute', left: 70, top: 450, width: 940, height: 760, borderRadius: 36, background: '#FFF', boxShadow: LC.shadow}} />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id="gainG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={LC.gold} stopOpacity="0.55" />
              <stop offset="1" stopColor={LC.gold} stopOpacity="0.12" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={X0} x2={X1} y1={py(k * 1e7)} y2={py(k * 1e7)} stroke="rgba(19,36,26,0.08)" strokeWidth="2" />
              <text x={X0 - 14} y={py(k * 1e7) + 10} textAnchor="end" fontFamily={FONT} fontSize="28" fontWeight="700" fill={LC.muted}>
                {k === 0 ? '०' : `${devDigits(k)} क`}
              </text>
            </g>
          ))}
          {[0, 5, 10, 15, 20].map((y) => (
            <text key={y} x={px(y)} y={Y0 + 44} textAnchor="middle" fontFamily={FONT} fontSize="28" fontWeight="700" fill={LC.muted}>
              {devDigits(y)} व.
            </text>
          ))}
          {year > 0.05 && (
            <>
              <path d={area} fill="url(#gainG)" />
              <polyline points={cpts.join(' ')} fill="none" stroke="#8A9A90" strokeWidth="6" strokeDasharray="14 12" />
              <polyline points={pts.join(' ')} fill="none" stroke={LC.emerald} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" style={{filter: 'drop-shadow(0 6px 10px rgba(14,159,110,0.35))'}} />
              <circle cx={tipX} cy={tipY} r={16 + Math.sin(f / 4) * 3} fill={LC.gold} stroke="#FFF" strokeWidth="6" />
            </>
          )}
        </svg>
        {year > 0.3 && (
          <div style={{position: 'absolute', left: Math.min(tipX - 120, 780), top: tipY - 92, width: 240, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 42, color: LC.emeraldDeep, textShadow: '0 0 12px #FFF, 0 0 12px #FFF'}}>
            {lbl(cur)}
          </div>
        )}
        {/* year counter + season */}
        <div style={{position: 'absolute', left: 120, top: 490, display: 'flex', alignItems: 'center', gap: 14, background: LC.emeraldSoft, borderRadius: 26, padding: '8px 22px 0 14px', fontFamily: FONT, fontWeight: 800, color: LC.emeraldDeep}}>
          <Season i={Math.floor(year * 4)} size={70} />
          <span style={{fontSize: 52}}>वर्ष {devDigits(Math.max(1, Math.ceil(year)))}</span>
        </div>
      </Zoom>

      {/* coin stack */}
      <div style={{position: 'absolute', left: 120, top: 1250, width: 100, height: 200}}>
        {new Array(coins).fill(0).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: (i % 2) * 6, bottom: i * 14, width: 88, height: 26, borderRadius: '50%', background: 'linear-gradient(180deg,#FFE58A,#E3A008)', border: '3px solid #B7860B'}} />
        ))}
      </div>
      <At at={tInv} x={260} y={1290} from="left" anchor="left">
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 48, color: LC.ink, whiteSpace: 'nowrap'}}>
          जम्मा लगानी: <span style={{color: LC.muted}}>रु. ७२ लाख</span>
        </div>
      </At>
      <At at={tKarib - 2} x={260} y={1370} from="left" anchor="left">
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 48, color: LC.ink, whiteSpace: 'nowrap'}}>
          अनुमानित प्रतिफल: <span style={{color: LC.emerald}}>~रु. २.२५ करोड</span>
        </div>
      </At>

      {/* golden reveal */}
      {f >= tCr - 2 && (
        <div style={{position: 'absolute', left: 540, top: 860, transform: `translate(-50%,-50%) scale(${reveal})`}}>
          <div style={{background: `linear-gradient(135deg, #FFE58A, ${LC.gold} 55%, ${LC.goldDeep})`, borderRadius: 40, padding: '26px 60px 12px', boxShadow: '0 30px 70px rgba(168,107,0,0.45)', textAlign: 'center', fontFamily: FONT, color: LC.ink, whiteSpace: 'nowrap'}}>
            <div style={{fontSize: 40, fontWeight: 700}}>२० वर्षपछि करिब</div>
            <div style={{fontSize: 124, fontWeight: 800, lineHeight: 1.1}}>रु. २.९७ करोड!</div>
          </div>
        </div>
      )}
      <Ring x={540} y={860} at={tCr} size={900} />
      <Burst x={540} y={860} at={tCr} count={22} seed="cr" />
      <div style={{position: 'absolute', left: 260, top: 1420, width: 740, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: LC.muted, lineHeight: 1.25, opacity: ramp(f, t20, t20 + 10)}}>
        *Hypothetical return, not guaranteed. Monthly compounding and end-of-month contributions assumed.
      </div>
      {[0, 4, 8, 12, 16].map((y) => (
        <Sfx key={y} name="tick" at={Math.round(t12 + 4 + ((tCr - t12 - 6) * y) / YEARS)} volume={0.18} />
      ))}
      <Sfx name="pop" at={tInv} volume={0.25} />
      <Sfx name="pop" at={tKarib - 2} volume={0.25} />
      <Sfx name="ding" at={tCr} volume={0.4} />
      <Sfx name="cash" at={tCr + 2} volume={0.3} />
    </AbsoluteFill>
  );
};
// keep the figures honest: CONTRIB 72,00,000; FINAL 2,96,77,661; gain 2,24,77,661
void CONTRIB;
void FINAL;

// =====================================================================================
// S6 CONTRAST: Lifestyle upgrade vs Future upgrade (split screen)
// =====================================================================================
export const LiContrast: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tToday = at('आजको');
  const tSu = at('सुरेशले');
  const tFut = at('भविष्य');
  const age = ramp(f, 10, tSu + 40, (x) => x);
  const yrs = Math.max(1, Math.min(5, Math.ceil(age * 5)));
  const focusR = ramp(f, tSu - 4, tSu + 8);

  const gauge = (label: string, v: number, c: string) => (
    <div style={{width: 420, fontFamily: FONT}}>
      <div style={{fontSize: 36, fontWeight: 800, color: LC.ink, marginBottom: 6}}>{label}</div>
      <div style={{height: 30, borderRadius: 15, background: 'rgba(19,36,26,0.08)', overflow: 'hidden'}}>
        <div style={{width: `${v * 100}%`, height: '100%', borderRadius: 15, background: c}} />
      </div>
    </div>
  );

  return (
    <AbsoluteFill>
      <LightBackground />
      <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, background: 'rgba(47,111,214,0.08)'}} />
      <div style={{position: 'absolute', left: 540, top: 0, width: 540, height: 1920, background: 'rgba(14,159,110,0.09)'}} />
      <div style={{position: 'absolute', left: 535, top: 380, width: 10, height: 1100, background: '#FFF', borderRadius: 5}} />

      <Head at={0} x={20} w={500} y={200} size={66} c={LC.blue}>
        Lifestyle
        <br />
        Upgrade
      </Head>
      <Head at={tSu - 4} x={560} w={500} y={200} size={66} c={LC.emeraldDeep}>
        Future
        <br />
        Upgrade
      </Head>
      <At at={tSu - 4} x={540} y={282}>
        <div style={{width: 96, height: 96, borderRadius: 48, background: LC.ink, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>vs</div>
      </At>
      <At at={6} x={540} y={430}>
        <Tag bg="#FFF" fg={LC.ink} size={40}>
          +{devDigits(yrs)} वर्ष
        </Tag>
      </At>

      {/* LEFT: Ramesh, things lose value */}
      <div style={{position: 'absolute', left: 60, top: 510}}>{gauge('बाइक+फोनको मूल्य', 1 - age * 0.7, `linear-gradient(90deg, ${LC.red}, #F59E8B)`)}</div>
      <At at={tToday} x={270} y={650}>
        <Tag bg={LC.blue} size={36}>
          आजको जीवन
        </Tag>
      </At>
      <div style={{position: 'absolute', left: 10, top: 1180}}>
        <Bike w={330} c={LC.red} dim={age} />
      </div>
      <Person
        look={CAST.ramesh}
        x={340}
        y={1400}
        size={520}
        seed={7}
        poses={[{at: 0, pose: 'phone'}, {at: tSu + 20, pose: 'thinking'}]}
        exprs={[
          {at: 0, expr: 'smile'},
          {at: tSu, expr: 'neutral'},
          {at: tSu + 20, expr: 'thinking'},
        ]}
        rightItem={f < tSu + 20 ? <HandPhone glow={age < 0.5} /> : null}
      />

      {/* RIGHT: Suresh, portfolio grows */}
      <div style={{position: 'absolute', left: 600, top: 510}}>{gauge('लगानीको मूल्य', 0.2 + age * 0.8, `linear-gradient(90deg, ${LC.emerald}, ${LC.gold})`)}</div>
      <At at={tFut} x={810} y={650}>
        <Tag bg={LC.emerald} size={36}>
          भविष्य
        </Tag>
      </At>
      <div style={{position: 'absolute', left: 610, top: 740, width: 400, height: 240}}>
        {[0, 1, 2, 3, 4].map((i) => {
          const h = (40 + i * 40) * Math.min(1, 0.2 + age);
          return <div key={i} style={{position: 'absolute', left: 30 + i * 72, bottom: 0, width: 46, height: h, borderRadius: 10, background: i === 4 ? LC.gold : LC.emerald}} />;
        })}
      </div>
      <Person
        look={CAST.suresh}
        x={800}
        y={1400}
        size={520}
        seed={8}
        poses={[{at: 0, pose: 'idle'}, {at: tFut, pose: 'thumbsUp'}]}
        exprs={[
          {at: 0, expr: 'confident'},
          {at: tFut, expr: 'peaceful'},
        ]}
      />
      <Sparkles x={800} y={860} r={180} at={tFut} />
      {/* focus: dim the half that is not being talked about */}
      <div style={{position: 'absolute', left: 0, top: 380, width: 535, height: 1100, background: '#FFFFFF', opacity: focusR * 0.45}} />
      <div style={{position: 'absolute', left: 545, top: 380, width: 535, height: 1100, background: '#FFFFFF', opacity: (1 - focusR) * 0.45}} />
      <Sfx name="whoosh" at={tSu - 4} volume={0.2} />
      <Sfx name="ding" at={tFut} volume={0.25} />
    </AbsoluteFill>
  );
};
