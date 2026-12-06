import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {useScene} from '../../lib/context';
import {useAt} from '../../components/story/kit';
import {Sfx} from '../../components/ui';
import {Burst, Ring} from '../../components/fx';
import {Logo} from '../../components/Logo';
import {EndCard} from '../../components/EndCard';
import {BRAND, FONT} from '../../theme';
import {Figure, P, blend} from '../../components/film/Figure';
import {FaceCU} from '../../components/film/FaceCU';
import {Desk, Laptop, Phone, WallClock, Calendar} from '../../components/film/Sets';
import {clamp01, k, mix, Particles, rp, Vignette, Grade, Sky} from '../../components/film/kit';
import {
  Beams,
  Card,
  Check,
  Disclaimer,
  dev,
  fv,
  GrowthChart,
  Hatch,
  HERO,
  HERO_FACE,
  heroAged,
  inr,
  KtmNight,
  lakh,
  N,
  NavyStage,
  Pop,
  RoadScape,
  rs,
  Showroom,
  Stat,
  SUVFront,
  SUVSide,
  Txt,
  usePop,
  WhiteStage,
} from './kit';

const EO = Easing.out(Easing.cubic);
const useDur = () => useScene().durationInFrames;

// ------------------------------------------------------------------ small icons
const CarIcon: React.FC<{s?: number; c?: string}> = ({s = 80, c = N.navy}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M14 62 L22 42 C24 36 28 34 34 34 L66 34 C72 34 76 36 78 42 L86 62 L86 74 L14 74 Z" fill={c} />
    <rect x="28" y="40" width="44" height="14" rx="3" fill="#FFF" opacity="0.5" />
    <circle cx="30" cy="76" r="9" fill="#111" />
    <circle cx="70" cy="76" r="9" fill="#111" />
  </svg>
);
const ChartIcon: React.FC<{s?: number; c?: string}> = ({s = 80, c = N.emerald}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="16" y="60" width="14" height="24" rx="3" fill={c} opacity="0.5" />
    <rect x="38" y="46" width="14" height="38" rx="3" fill={c} opacity="0.7" />
    <rect x="60" y="30" width="14" height="54" rx="3" fill={c} />
    <path d="M14 50 L40 32 L58 40 L86 14" stroke={N.gold} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M72 12 L88 12 L88 28" stroke={N.gold} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ShieldIcon: React.FC<{s?: number}> = ({s = 80}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 8 L86 22 L86 48 C86 70 70 86 50 94 C30 86 14 70 14 48 L14 22 Z" fill={N.emerald} />
    <path d="M32 50 L46 63 L70 38" stroke="#FFF" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Heart: React.FC<{s?: number; c?: string}> = ({s = 40, c = '#E8475F'}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 86 C20 64 8 48 8 32 C8 18 20 8 33 8 C41 8 47 12 50 18 C53 12 59 8 67 8 C80 8 92 18 92 32 C92 48 80 64 50 86 Z" fill={c} />
  </svg>
);
const KeyFob: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={160 * s} height={220 * s} viewBox="0 0 160 220">
    <circle cx="80" cy="30" r="22" fill="none" stroke="#C9D1DB" strokeWidth="8" />
    <rect x="40" y="50" width="80" height="150" rx="34" fill="#11161E" stroke="#3A4452" strokeWidth="4" />
    <circle cx="80" cy="100" r="14" fill="#2A3340" />
    <circle cx="80" cy="144" r="14" fill="#2A3340" />
    <path d="M74 100 L86 100 M80 94 L80 106" stroke="#C9D1DB" strokeWidth="3" />
  </svg>
);

// ================================================================== s01 hook
export const CvHook: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tAaj = at('आज');
  const t30 = at('३०');
  const tFut = at('भविष्यको');
  const tEk = at('एक');
  const tKasari = at('कसरी');
  const lights = rp(f, 3, 12, EO);
  const lit = 0.12 + 0.88 * rp(f, tAaj - 8, tAaj + 22);
  // camera: dramatic push in, then pull back to reveal, then the car recedes for the wealth number
  const camZ = k(f, [[0, 1.0], [tAaj - 6, 1.22], [tAaj + 24, 0.98], [tFut, 1.0], [tFut + 30, 0.72]]);
  const camY = k(f, [[0, 0], [tAaj - 6, -40], [tAaj + 24, 0], [tFut, 0], [tFut + 30, 380]]);
  const carDim = rp(f, tFut, tFut + 30) * 0.45;
  const tagP = usePop(t30);
  const morph = rp(f, tFut - 4, tFut + 26);
  const big = usePop(tEk, 12, 140);
  const q = rp(f, tKasari - 2, tKasari + 14, Easing.in(Easing.cubic));
  const flash = clamp01(1 - Math.abs(f - tKasari - 12) / 6);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translateY(${camY}px) scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Showroom lit={lit}>
          <div style={{position: 'absolute', left: 540 - 473, top: 1150 - 600, filter: `brightness(${1 - carDim})`}}>
            <SUVFront s={1.1} lights={lights} reveal={lit} />
          </div>
          {/* reflection */}
          <div style={{position: 'absolute', left: 540 - 473, top: 1150 + 6, transform: 'scaleY(-1)', transformOrigin: '50% 0', opacity: 0.18 * (1 - carDim), filter: 'blur(3px)', maskImage: 'linear-gradient(0deg, rgba(0,0,0,0) 40%, #000)', WebkitMaskImage: 'linear-gradient(180deg, #000 0%, rgba(0,0,0,0) 45%)'}}>
            <SUVFront s={1.1} lights={lights} reveal={lit} />
          </div>
        </Showroom>
        <Beams x={540} y={1150 - 600 + 315} s={1.1} o={lights * (0.55 - 0.35 * lit) * (1 - carDim)} />
      </AbsoluteFill>
      <Vignette o={0.75} />
      {/* frame-0 hook for muted viewers */}
      <div style={{position: 'absolute', left: 60, width: 960, top: 250, opacity: 1 - rp(f, t30 - 10, t30)}}>
        <Txt size={70} c="#FFFFFF" w={960} style={{textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>
          तपाईंको पहिलो गाडीले
        </Txt>
        <Txt size={84} c={N.goldLight} w={960} style={{textShadow: '0 0 30px rgba(243,207,122,0.4), 0 4px 20px rgba(0,0,0,0.9)'}}>
          पहिलो करोड खाइरहेको छ?
        </Txt>
      </div>
      {/* price tag -> investment graph */}
      {tagP > 0.01 && (
        <div style={{position: 'absolute', left: mix(560, 120, morph), top: mix(330, 1020, morph), transform: `scale(${(0.6 + 0.4 * tagP) * mix(1, 0.62, morph)}) rotate(${mix(-4 + Math.sin(f / 14) * 2, 0, morph)}deg)`, transformOrigin: '0 0', opacity: Math.min(1, tagP * 1.5)}}>
          <svg width={460} height={210} style={{overflow: 'visible'}}>
            <line x1={-40} y1={-200} x2={30} y2={60} stroke="#C9D1DB" strokeWidth="3" opacity={1 - morph} />
            <path d="M0 60 L60 0 L440 0 C452 0 460 8 460 20 L460 190 C460 202 452 210 440 210 L60 210 Z" fill="#FFFFFF" />
            <circle cx="46" cy="105" r="12" fill="#0B1F3A" />
            <text x="270" y="78" textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize="40" fill={N.muted}>
              मूल्य
            </text>
            <text x="270" y="158" textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="64" fill={N.navy}>
              {rs(3000000)}
            </text>
          </svg>
        </div>
      )}
      {morph > 0.01 && (
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
          <defs>
            <linearGradient id="hookLine" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor={N.emerald} />
              <stop offset="1" stopColor="#38E0A2" />
            </linearGradient>
          </defs>
          {(() => {
            const pts: string[] = [];
            const n = 60;
            const prog = rp(f, tFut + 4, tEk + 20);
            for (let i = 0; i <= n * prog; i++) {
              const t = i / n;
              pts.push(`${(330 + t * 600).toFixed(1)},${(1080 - (Math.pow(1.1, t * 15) - 1) / 3.18 * 520).toFixed(1)}`);
            }
            return pts.length > 1 ? (
              <>
                <polyline points={pts.join(' ')} fill="none" stroke="#38E0A2" strokeWidth="22" opacity="0.25" strokeLinecap="round" />
                <polyline points={pts.join(' ')} fill="none" stroke="url(#hookLine)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={pts[pts.length - 1].split(',')[0]} cy={pts[pts.length - 1].split(',')[1]} r="14" fill="#FFF" />
              </>
            ) : null;
          })()}
        </svg>
      )}
      {big > 0.01 && (
        <div style={{position: 'absolute', left: 0, width: 1080, top: 300, textAlign: 'center', transform: `scale(${0.7 + 0.3 * big})`, opacity: Math.min(1, big * 1.4) * (1 - q)}}>
          <Txt size={52} c="#CFE9DD" weight={700}>
            भविष्यको सम्पत्ति
          </Txt>
          <Txt size={150} c="#3BE3A4" style={{textShadow: '0 0 50px rgba(59,227,164,0.55), 0 6px 24px rgba(0,0,0,0.8)'}}>
            रु. {dev('1.25')} करोड?
          </Txt>
        </div>
      )}
      <Ring x={540} y={420} at={tEk + 2} c="#3BE3A4" size={700} />
      {/* कसरी? big question mark zoom */}
      {q > 0.001 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: `rgba(0,0,0,${0.6 * q})`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 900, color: N.goldLight, transform: `scale(${0.25 + q * 1.6})`, opacity: Math.min(1, q * 2), textShadow: '0 0 80px rgba(243,207,122,0.6)', lineHeight: 1}}>?</div>
        </AbsoluteFill>
      )}
      {flash > 0 && <AbsoluteFill style={{background: '#FFF', opacity: flash * 0.5}} />}
      <Sfx name="pop" at={t30} volume={0.2} />
      <Sfx name="rise" at={tFut} volume={0.18} />
    </AbsoluteFill>
  );
};

// ================================================================== s02 years of hard work
export const CvWork: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t30 = at('३०');
  const tYears = at('वर्षौँको');
  const tLakh = at('लाख');
  const tJamma = at('जम्मा');
  const cu = rp(f, tJamma - 12, tJamma + 2);
  const steps = [
    {t: tYears + 4, v: 500000},
    {t: tYears + 22, v: 1000000},
    {t: tYears + 40, v: 2000000},
    {t: tLakh - 2, v: 3000000},
  ];
  let bal = 0;
  steps.forEach((s, i) => {
    const prev = i ? steps[i - 1].v : 0;
    bal = f >= s.t ? mix(prev, s.v, rp(f, s.t, s.t + 10, EO)) : bal;
  });
  const cardP = usePop(tYears);
  const clockSpeed = f > tYears ? 14 : 1;
  const montage = f > tYears ? Math.floor((f - tYears) / 22) % 2 : -1;
  return (
    <AbsoluteFill style={{background: '#071022'}}>
      <AbsoluteFill style={{transform: `scale(${1 + cu * 0.15})`, filter: cu > 0.01 ? `blur(${cu * 8}px)` : undefined, opacity: 1 - cu * 0.6}}>
        {/* office interior */}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #0E1A30, #0A1324)'}} />
        <div style={{position: 'absolute', left: 60, top: 230, width: 960, height: 700, borderRadius: 8, overflow: 'hidden', border: '16px solid #1A2438'}}>
          <div style={{position: 'absolute', left: -60, top: -230, width: 1080, height: 1920}}>
            <KtmNight y={230} h={700} />
          </div>
          <div style={{position: 'absolute', left: 472, top: 0, width: 16, height: 700, background: '#1A2438'}} />
        </div>
        <WallClock x={900} y={1030} r={60} speed={clockSpeed} />
        <div style={{position: 'absolute', left: 0, top: 1360, width: 1080, height: 600, background: 'linear-gradient(180deg, #121B2C, #070C16)'}} />
        <Desk x={600} y={1150} w={700} />
        <Laptop x={640} y={1150} s={1.3} glow={1.2} />
        {/* desk lamp pool */}
        <AbsoluteFill style={{background: 'radial-gradient(circle at 56% 60%, rgba(255,210,140,0.22), rgba(0,0,0,0) 35%)'}} />
        <Figure look={HERO} pose={blend(P.type, {...P.type, a1: 40, e1: 74}, (Math.sin(f / 3) + 1) / 2)} x={420} y={1230} h={560} facing={1} face={{smile: 0.1}} t={f} />
        {/* chair */}
        <svg style={{position: 'absolute', left: 290, top: 1040}} width={200} height={420}>
          <rect x="20" y="0" width="30" height="220" rx="12" fill="#1C2433" />
          <rect x="20" y="200" width="170" height="30" rx="10" fill="#1C2433" />
          <rect x="95" y="230" width="14" height="140" fill="#2A3344" />
          <rect x="40" y="366" width="130" height="12" rx="6" fill="#2A3344" />
        </svg>
        {/* montage overlays: salary notification / calendar / savings */}
        {montage === 0 && (
          <Phone x={830} y={700} s={1.1} buzz={1} glow={1}>
            <div style={{margin: '60px 14px', background: 'rgba(255,255,255,0.95)', borderRadius: 18, padding: '14px 14px 8px', fontFamily: FONT}}>
              <div style={{fontSize: 22, color: N.muted, fontWeight: 600}}>बैंक</div>
              <div style={{fontSize: 30, color: N.emeraldDeep, fontWeight: 800, lineHeight: 1.15}}>तलब जम्मा भयो</div>
            </div>
          </Phone>
        )}
        {montage === 1 && <Calendar x={830} y={640} s={1.2} page={Math.floor((f - tYears) / 3)} />}
      </AbsoluteFill>
      <Grade cold={0.3} />
      <Vignette o={0.6} />
      <Pop at={t30} x={540} y={1450} out={tYears - 4}>
        <div style={{background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 40, padding: '10px 40px 2px'}}>
          <Txt size={56} c="#FFFFFF">
            उमेर: <span style={{color: N.goldLight}}>{dev(30)} वर्ष</span>
          </Txt>
        </div>
      </Pop>
      {/* close-up: satisfied but thoughtful */}
      {cu > 0.01 && (
        <AbsoluteFill style={{opacity: cu}}>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 40%, #2A3A58, #0A1222 70%)'}} />
          <FaceCU x={540} y={760} s={1.25} joy={0.35} lookX={-0.35} lookY={-0.15} who={HERO_FACE} warm={0.6} />
          <Vignette o={0.7} />
        </AbsoluteFill>
      )}
      {/* savings balance */}
      {cardP > 0.01 && (
        <div style={{position: 'absolute', left: 540, top: mix(1300, 1330, cu), transform: `translate(-50%, -50%) scale(${(0.7 + 0.3 * cardP) * mix(1, 0.9, cu)})`, opacity: Math.min(1, cardP * 1.5)}}>
          <div style={{width: 760, borderRadius: 32, padding: '22px 40px 26px', background: 'linear-gradient(145deg, rgba(255,255,255,0.97), rgba(240,246,252,0.95))', boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
            <Txt size={34} c={N.muted} weight={700}>
              बचत खाता (Savings)
            </Txt>
            <Txt size={96} c={bal >= 3000000 ? N.emeraldDeep : N.navy}>
              रु. {lakh(bal, bal % 1e5 < 1 ? 0 : 1)} लाख
            </Txt>
            <div style={{height: 16, borderRadius: 8, background: N.navySoft, overflow: 'hidden', marginTop: 8}}>
              <div style={{width: `${(bal / 3000000) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${N.emerald}, #38E0A2)`}} />
            </div>
          </div>
        </div>
      )}
      {steps.map((s, i) => (
        <Sfx key={i} name="coin" at={s.t} volume={0.14} />
      ))}
    </AbsoluteFill>
  );
};

// ================================================================== s03 two options + option 1
export const CvOptions: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tTwo = at('दुईवटा');
  const tFirst = at('पहिलो');
  const t30 = at('३०');
  const tCar = at('गाडी');
  const toB = rp(f, tFirst - 6, tFirst + 8);
  const split = usePop(tTwo);
  const drive = rp(f, tCar - 8, tCar + 4);
  const keyT = rp(f, tFirst + 2, tFirst + 20, EO);
  const txn = usePop(t30 - 2);
  const balance = 3000000 * (1 - rp(f, t30 + 6, t30 + 24));
  return (
    <AbsoluteFill>
      {/* A: crossroads on white */}
      <AbsoluteFill style={{opacity: 1 - toB}}>
        <WhiteStage>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <defs>
              <linearGradient id="roadA" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#CBD5E1" />
                <stop offset="1" stopColor="#E2E8F0" />
              </linearGradient>
            </defs>
            <path d="M420 1920 L660 1920 L580 1180 L500 1180 Z" fill="url(#roadA)" />
            <path d="M500 1190 L580 1190 L380 760 L250 760 Z" fill="url(#roadA)" opacity={0.9} />
            <path d="M500 1190 L580 1190 L830 760 L700 760 Z" fill="url(#roadA)" opacity={0.9} />
            <path d="M540 1900 L540 1220" stroke="#FFF" strokeWidth="8" strokeDasharray="40 40" />
          </svg>
          <Figure look={HERO} pose={P.stand} x={540} y={1330} h={300} facing={1} face={{}} shadow />
          <Pop at={tTwo - 4} x={300} y={600}>
            <Card w={420} style={{padding: '24px 20px 16px', textAlign: 'center', transform: `translateX(${-20 * split}px)`}} accent={N.navy}>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <CarIcon s={120} />
              </div>
              <Txt size={34} c={N.muted} weight={700}>
                विकल्प १
              </Txt>
              <Txt size={54} c={N.navy}>
                गाडी किन्ने
              </Txt>
            </Card>
          </Pop>
          <Pop at={tTwo + 4} x={780} y={600}>
            <Card w={420} style={{padding: '24px 20px 16px', textAlign: 'center', transform: `translateX(${20 * split}px)`}} accent={N.emerald}>
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <ChartIcon s={120} />
              </div>
              <Txt size={34} c={N.muted} weight={700}>
                विकल्प २
              </Txt>
              <Txt size={54} c={N.emeraldDeep}>
                लगानी गर्ने
              </Txt>
            </Card>
          </Pop>
          <Pop at={2} x={540} y={300}>
            <Txt size={72} c={N.navy}>
              ३० लाख, <span style={{color: N.gold}}>दुई बाटो</span>
            </Txt>
          </Pop>
        </WhiteStage>
      </AbsoluteFill>
      {/* B: option 1 - keys, transaction, the drive */}
      {toB > 0.001 && (
        <AbsoluteFill style={{opacity: toB, clipPath: `inset(0 ${(1 - toB) * 50}% 0 0)`}}>
          <AbsoluteFill style={{opacity: 1 - drive}}>
            <Showroom lit={1}>
              <div style={{position: 'absolute', left: 540 - 430, top: 1150 - 560, transform: `scale(${1 + rp(f, tFirst, tCar) * 0.06})`}}>
                <SUVFront s={1.0} lights={1} paint="#3A0E14" />
              </div>
            </Showroom>
            {/* key handover */}
            <div style={{position: 'absolute', left: mix(820, 470, keyT), top: mix(640, 720, keyT), transform: `rotate(${mix(20, -8, keyT)}deg)`, opacity: 1 - rp(f, t30 + 30, t30 + 40)}}>
              <KeyFob s={1.2} />
            </div>
            <svg style={{position: 'absolute', left: mix(880, 520, keyT), top: mix(760, 840, keyT), opacity: 1 - rp(f, t30 + 30, t30 + 40)}} width={260} height={160}>
              <path d="M10 60 C40 30 120 30 160 50 L240 60 L240 120 L120 130 C70 130 30 110 10 90 Z" fill="#C68B5E" />
              <path d="M200 40 L260 40 L260 140 L200 140 Z" fill="#1E2A3E" />
            </svg>
          </AbsoluteFill>
          {drive > 0.001 && (
            <AbsoluteFill style={{opacity: drive}}>
              <RoadScape y={1180} speed={34} mood="city" snow={false} />
              <div style={{position: 'absolute', left: 70, top: 830}}>
                <SUVSide s={1.0} paint="#5A121C" rot={f * 18} driver={1} />
              </div>
              {/* speed streaks + reflections */}
              {Array.from({length: 10}).map((_, i) => (
                <div key={i} style={{position: 'absolute', left: ((random(`sk${i}`) * 1400 - f * 60) % 1400 + 1400) % 1400 - 200, top: 860 + random(`sy${i}`) * 300, width: 220, height: 3, background: 'rgba(255,255,255,0.35)'}} />
              ))}
            </AbsoluteFill>
          )}
          <Vignette o={0.55} />
          {/* transaction */}
          {txn > 0.01 && (
            <div style={{position: 'absolute', left: 540, top: mix(380, 300, drive), transform: `translate(-50%, -50%) scale(${(0.7 + 0.3 * txn) * mix(1, 0.8, drive)})`, opacity: Math.min(1, txn * 1.5)}}>
              <div style={{width: 820, borderRadius: 30, background: 'rgba(255,255,255,0.97)', boxShadow: '0 30px 70px rgba(0,0,0,0.5)', padding: '22px 40px 20px', display: 'flex', alignItems: 'center', gap: 30}}>
                <CarIcon s={110} c={N.navy} />
                <div style={{flex: 1}}>
                  <Txt size={32} c={N.muted} weight={700} align="left">
                    Car Purchase
                  </Txt>
                  <Txt size={70} c={N.navy} align="left">
                    रु. ३० लाख
                  </Txt>
                  <Txt size={30} c={N.red} weight={700} align="left">
                    खाता बाँकी: {rs(balance)}
                  </Txt>
                </div>
                <Check p={rp(f, t30 + 22, t30 + 36)} s={90} c={N.navy} />
              </div>
            </div>
          )}
          <Sfx name="pay" at={t30 + 4} volume={0.18} />
        </AbsoluteFill>
      )}
      <Sfx name="pop" at={tTwo} volume={0.14} />
    </AbsoluteFill>
  );
};

// ================================================================== s04 option 2: invest
export const CvInvest: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tMoney = at('पैसा');
  const t10 = at('१०');
  const tRet = at('प्रतिफल');
  const tInv = at('लगानीमा');
  const fly = rp(f, tMoney - 4, tMoney + 18, EO);
  const line = rp(f, tMoney + 14, tInv + 10);
  return (
    <WhiteStage>
      <Pop at={0} x={540} y={250}>
        <Txt size={46} c={N.muted} weight={700}>
          विकल्प २
        </Txt>
        <Txt size={78} c={N.emeraldDeep}>
          लगानी गर्ने
        </Txt>
      </Pop>
      {/* portfolio card with live mini chart */}
      <Pop at={4} x={540} y={640}>
        <Card w={900} h={400} accent={N.emerald}>
          <div style={{position: 'absolute', left: 36, top: 26}}>
            <Txt size={32} c={N.muted} weight={700} align="left">
              Investment Portfolio
            </Txt>
          </div>
          <svg style={{position: 'absolute', left: 40, top: 90}} width={820} height={280}>
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1={0} x2={820} y1={40 + i * 70} y2={40 + i * 70} stroke={N.line} strokeWidth="2" />
            ))}
            {(() => {
              const pts: string[] = [];
              for (let i = 0; i <= 80 * line; i++) {
                const t = i / 80;
                const wig = Math.sin(t * 40) * 8 * (1 - t * 0.3) + Math.sin(t * 17) * 6;
                pts.push(`${(t * 800).toFixed(1)},${(250 - ((Math.pow(1.1, t * 15) - 1) / 3.18) * 210 + wig).toFixed(1)}`);
              }
              return pts.length > 1 ? (
                <>
                  <polygon points={`0,260 ${pts.join(' ')} ${pts[pts.length - 1].split(',')[0]},260`} fill={N.emerald} opacity="0.12" />
                  <polyline points={pts.join(' ')} fill="none" stroke={N.emerald} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
                </>
              ) : null;
            })()}
          </svg>
        </Card>
      </Pop>
      {/* the same 30 lakh flies into the portfolio */}
      {f >= tMoney - 4 && fly < 1 && (
        <div style={{position: 'absolute', left: mix(540, 540, fly), top: mix(1500, 700, fly), transform: `translate(-50%, -50%) scale(${mix(1.2, 0.3, fly)})`, opacity: 1 - rp(f, tMoney + 12, tMoney + 18)}}>
          <div style={{background: N.gold, color: '#FFF', borderRadius: 30, padding: '14px 40px 4px', fontFamily: FONT, fontWeight: 800, fontSize: 64, boxShadow: '0 16px 40px rgba(201,151,28,0.4)'}}>रु. ३० लाख</div>
        </div>
      )}
      <Burst x={540} y={700} at={tMoney + 16} count={14} />
      <Pop at={tMoney + 10} x={540} y={960}>
        <Stat en="Initial investment" np="प्रारम्भिक लगानी" value="रु. ३० लाख" c={N.navy} />
      </Pop>
      <Pop at={t10} x={540} y={1110}>
        <Stat en="Assumed annual return" np="अनुमानित वार्षिक प्रतिफल" value="१०%" c={N.emerald} />
      </Pop>
      <Pop at={tInv} x={540} y={1260}>
        <Stat en="Investment period" np="लगानी अवधि" value="१५ वर्ष" c={N.gold} />
      </Pop>
      <Pop at={tRet} x={540} y={1400}>
        <div style={{background: N.goldSoft, border: `2px solid ${N.gold}55`, borderRadius: 24, padding: '8px 28px 2px'}}>
          <Txt size={32} c="#7A5A00" weight={700}>
            *काल्पनिक प्रतिफल, सुनिश्चित होइन।
          </Txt>
        </div>
      </Pop>
      <Sfx name="coin" at={tMoney + 14} volume={0.16} />
      <Sfx name="pop" at={t10} volume={0.14} />
      <Sfx name="pop" at={tInv} volume={0.14} />
    </WhiteStage>
  );
};

// ================================================================== compound chart scene (shared)
const CompoundScene: React.FC<{p0: number; yMax: number; startF: number; crossF: number | null; endF: number; final: number; car?: boolean; formula?: boolean; aging?: boolean}> = ({p0, yMax, startF, crossF, endF, final, car, formula, aging}) => {
  const f = useCurrentFrame();
  // years shown: linear in time; when crossF is given, 1 crore is crossed exactly on that frame
  const crossYear = Math.log(1e7 / p0) / Math.log(1.1);
  const year =
    crossF !== null
      ? f < crossF
        ? interpolate(f, [startF, crossF], [0, crossYear], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
        : interpolate(f, [crossF, endF], [crossYear, 15], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : interpolate(f, [startF, endF], [0, 15], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const done = f >= endF;
  const val = done ? final : fv(p0, year);
  const crore = val >= 1e7;
  const glow = done ? 0.6 + 0.4 * Math.sin((f - endF) / 6) : crore ? 0.4 : 0;
  const goldP = rp(f, endF, endF + 12);
  return (
    <WhiteStage>
      {/* counter */}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 190, textAlign: 'center'}}>
        <Txt size={36} c={N.muted} weight={700}>
          {aging ? 'तपाईंको लगानी (रु. ३० लाख)' : 'बाँकी लगानी (रु. १८ लाख)'}
        </Txt>
        <div style={{display: 'inline-block', marginTop: 6, borderRadius: 30, padding: '6px 40px 0', background: goldP > 0 ? `rgba(251,241,214,${goldP})` : 'transparent', boxShadow: goldP > 0 ? `0 0 ${60 * goldP}px rgba(201,151,28,${0.45 * goldP})` : undefined}}>
          <Txt size={104} c={done ? N.gold : crore ? N.emeraldDeep : N.navy} style={{fontVariantNumeric: 'tabular-nums'}}>
            {rs(val)}
          </Txt>
        </div>
      </div>
      <Pop at={startF - 6} x={540} y={760}>
        <Card w={980} h={720}>
          <div style={{position: 'absolute', left: 10, top: 20}}>
            <GrowthChart p0={p0} year={year} w={960} h={690} yMax={yMax} glow={glow} />
          </div>
          {crossF !== null && (
            <svg style={{position: 'absolute', left: 0, top: 0}} width={980} height={720}>
              <line x1={80} x2={950} y1={90 + 560 - (100 / yMax) * 560} y2={90 + 560 - (100 / yMax) * 560} stroke={N.gold} strokeWidth="3" strokeDasharray="12 10" opacity={0.8} />
              <text x={100} y={90 + 560 - (100 / yMax) * 560 - 14} fontFamily={FONT} fontWeight={800} fontSize="28" fill={N.gold}>
                १ करोड
              </text>
            </svg>
          )}
        </Card>
      </Pop>
      {/* calendar + age */}
      <div style={{position: 'absolute', left: 50, top: 1150, width: 980, display: 'flex', gap: 24, alignItems: 'center', justifyContent: 'center'}}>
        {aging && (
          <div style={{width: 170, height: 170, borderRadius: '50%', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #DCE6F2, #B8C8DC)', border: `5px solid ${N.navy}`}}>
            <FaceCU x={85} y={120} s={0.3} joy={0.2 + (year / 15) * 0.5} who={heroAged(year / 15)} />
          </div>
        )}
        <Card w={300} style={{padding: '14px 10px 6px', textAlign: 'center'}} accent={N.navy}>
          <Txt size={28} c={N.muted} weight={700}>
            वर्ष
          </Txt>
          <Txt size={64} c={N.navy}>
            {dev(Math.min(15, Math.floor(year + 0.001)))} / {dev(15)}
          </Txt>
        </Card>
        {aging ? (
          <Card w={300} style={{padding: '14px 10px 6px', textAlign: 'center'}} accent={N.gold}>
            <Txt size={28} c={N.muted} weight={700}>
              उमेर
            </Txt>
            <Txt size={64} c={N.gold}>
              {dev(30 + Math.min(15, Math.floor(year + 0.001)))} वर्ष
            </Txt>
          </Card>
        ) : car ? (
          <Card w={380} h={150} style={{overflow: 'hidden'}} accent={N.navy}>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #DCEBF7, #F4F8FB)'}} />
            <div style={{position: 'absolute', left: 0, top: 112, width: 380, height: 40, background: '#3A3E44'}} />
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{position: 'absolute', left: ((i * 120 - f * 14) % 480 + 480) % 480 - 60, top: 130, width: 50, height: 5, background: '#FFF'}} />
            ))}
            <div style={{position: 'absolute', left: 80, top: 30}}>
              <Hatch s={0.36} rot={f * 20} />
            </div>
            <div style={{position: 'absolute', right: 12, top: 6}}>
              <Txt size={24} c={N.navy} weight={700}>
                रु. १२ लाखको गाडी
              </Txt>
            </div>
          </Card>
        ) : null}
      </div>
      {formula && (
        <Pop at={endF + 6} x={540} y={1372}>
          <div style={{background: N.navy, borderRadius: 22, padding: '12px 30px 8px', fontFamily: "'Mukta', serif", fontWeight: 700, fontSize: 38, color: '#FFF', whiteSpace: 'nowrap'}}>
            FV = 30,00,000 × (1.10)<sup style={{fontSize: 28}}>15</sup> = <span style={{color: N.goldLight}}>{inr(final)}</span>
          </div>
        </Pop>
      )}
      <Disclaimer y={formula ? 1428 : 1420} />
      {crossF !== null && <Sfx name="ding" at={crossF} volume={0.3} />}
      {crossF !== null && <Burst x={540} y={260} at={crossF} count={18} />}
      <Ring x={540} y={260} at={endF} c="gold" size={600} />
      <Sfx name="cash" at={endF} volume={0.2} />
    </WhiteStage>
  );
};

export const CvCompound: React.FC = () => {
  const at = useAt();
  return <CompoundScene p0={3000000} yMax={130} startF={at('१५') - 10} crossF={at('करोड')} endF={at('२५') + 4} final={12531745} formula aging />;
};

// ================================================================== s06 depreciation
export const CvDepreciate: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tVal = at('मूल्य');
  const tTime = at('समयसँगै');
  const tDown = at('घट्दै');
  const dur = useDur();
  const time = rp(f, tTime - 10, dur - 10, Easing.inOut(Easing.quad));
  const yrs = Math.floor(time * 15);
  // day/night cycling (passage of time)
  const cyc = (time * 15) % 1;
  const night = clamp01(Math.sin(cyc * Math.PI * 2) * 1.4 - 0.2) * clamp01(time * 8);
  const graph = rp(f, tVal - 4, dur - 6);
  return (
    <WhiteStage>
      {/* environment */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 880, overflow: 'hidden'}}>
        <Sky mood="day" to="night" t={night} h={880} />
        <div style={{position: 'absolute', left: 0, top: 640, width: 1080, height: 240, background: `linear-gradient(180deg, ${night > 0.5 ? '#1E242C' : '#5C636C'}, #2A2E34)`}} />
        <svg style={{position: 'absolute', left: 0, top: 360}} width={1080} height={300}>
          {Array.from({length: 9}).map((_, i) => (
            <rect key={i} x={i * 125} y={120 - (i % 3) * 40} width={110} height={180 + (i % 3) * 40} fill={night > 0.5 ? '#1A2232' : '#8C97A6'} />
          ))}
        </svg>
        {time > 0.3 && time < 0.65 && <Particles kind="leaf" n={24} seed="dl" wind={1.4} area={[0, 0, 1080, 880]} />}
        <div style={{position: 'absolute', left: 70, top: 420}}>
          <SUVSide s={1.0} paint="#1F2A3C" wear={time} />
        </div>
        <AbsoluteFill style={{background: `rgba(10,16,30,${night * 0.35})`}} />
        <div style={{position: 'absolute', left: 40, top: 180, background: 'rgba(11,31,58,0.85)', borderRadius: 20, padding: '8px 26px 2px'}}>
          <Txt size={40} c="#FFF">
            {yrs === 0 ? 'नयाँ गाडी' : `${dev(yrs)} वर्षपछि`}
          </Txt>
        </div>
      </div>
      <Pop at={tDown - 2} x={540} y={950}>
        <div style={{background: N.red, borderRadius: 26, padding: '10px 36px 2px', boxShadow: '0 16px 40px rgba(214,69,69,0.35)'}}>
          <Txt size={60} c="#FFF">
            Depreciation — मूल्यह्रास
          </Txt>
        </div>
      </Pop>
      <Pop at={tVal - 6} x={540} y={1240}>
        <Card w={960} h={420}>
          <svg width={960} height={420}>
            <line x1={70} x2={920} y1={360} y2={360} stroke={N.line} strokeWidth="3" />
            <line x1={70} x2={70} y1={40} y2={360} stroke={N.line} strokeWidth="3" />
            {(() => {
              const up: string[] = [];
              const dn: string[] = [];
              for (let i = 0; i <= 60 * graph; i++) {
                const t = i / 60;
                up.push(`${70 + t * 830},${340 - ((Math.pow(1.1, t * 15) - 1) / 3.18) * 280}`);
                dn.push(`${70 + t * 830},${110 + (1 - Math.pow(0.85, t * 15)) * 200}`);
              }
              return up.length > 1 ? (
                <>
                  <polyline points={up.join(' ')} fill="none" stroke={N.emerald} strokeWidth="6" strokeDasharray="14 10" opacity="0.7" />
                  <polyline points={dn.join(' ')} fill="none" stroke={N.red} strokeWidth="9" strokeLinecap="round" />
                </>
              ) : null;
            })()}
            <text x={100} y={80} fontFamily={FONT} fontWeight={800} fontSize="34" fill={N.red}>
              गाडीको मूल्य ↓
            </text>
            <text x={900} y={80} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize="34" fill={N.emerald} opacity={clamp01(graph * 3)}>
              लगानी ↑
            </text>
            <text x={495} y={400} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize="26" fill={N.muted}>
              समय →
            </text>
          </svg>
        </Card>
      </Pop>
      <Disclaimer y={1475} text="*सांकेतिक चित्र: वास्तविक मूल्य गाडी, प्रयोग र बजार अनुसार फरक हुन्छ।" />
      <Sfx name="whoosh" at={tTime} volume={0.12} />
      <Sfx name="impact" at={tDown} volume={0.16} />
    </WhiteStage>
  );
};

// ================================================================== s07 the practical alternative (split)
export const CvSplit: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSee = at('हेरौँ');
  const t30 = at('३०');
  const t12 = at('१२');
  const tRest = at('बाँकी');
  const t18 = at('१८');
  const tIf = at('भने');
  const bright = rp(f, tSee - 10, t30 - 2);
  const splitP = rp(f, t12 - 6, t12 + 12, EO);
  const bar = rp(f, tRest - 2, tRest + 22, EO);
  const family = rp(f, tIf - 30, tIf - 14);
  const pr = usePop(t30);
  return (
    <AbsoluteFill>
      {/* reconsidering */}
      <AbsoluteFill style={{opacity: 1 - bright}}>
        <NavyStage>
          <FaceCU x={540} y={820} s={1.2} lookX={0.45} lookY={-0.6} joy={rp(f, 20, tSee) * 0.35} who={HERO_FACE} warm={rp(f, 10, tSee) * 0.8} />
          <AbsoluteFill style={{background: `radial-gradient(circle at 85% 15%, rgba(255,240,200,${0.4 * rp(f, 10, tSee)}), rgba(0,0,0,0) 50%)`}} />
          <Vignette o={0.6} />
        </NavyStage>
      </AbsoluteFill>
      {bright > 0.001 && (
        <AbsoluteFill style={{opacity: bright}}>
          <WhiteStage>
            {/* total */}
            {pr > 0.01 && (
              <div style={{position: 'absolute', left: 540, top: mix(620, 330, splitP), transform: `translate(-50%, -50%) scale(${(0.6 + 0.4 * pr) * mix(1.25, 0.8, splitP)})`}}>
                <div style={{background: N.navy, borderRadius: 36, padding: '16px 56px 6px', boxShadow: N.shadow}}>
                  <Txt size={96} c="#FFF">
                    रु. ३० लाख
                  </Txt>
                </div>
              </div>
            )}
            {splitP > 0.01 && (
              <svg style={{position: 'absolute', left: 0, top: 0, opacity: splitP}} width={1080} height={1920}>
                <path d="M540 400 C540 470 300 470 290 560" stroke={N.navy} strokeWidth="6" fill="none" strokeDasharray="12 10" />
                <path d="M540 400 C540 470 780 470 790 560" stroke={N.emerald} strokeWidth="6" fill="none" strokeDasharray="12 10" />
              </svg>
            )}
            <Pop at={t12 + 4} x={290} y={790}>
              <Card w={460} h={400} accent={N.navy} style={{textAlign: 'center'}}>
                <div style={{marginTop: 30, display: 'flex', justifyContent: 'center'}}>
                  <Hatch s={0.62} rot={0} />
                </div>
                <Txt size={30} c={N.muted} weight={700}>
                  Car Purchase
                </Txt>
                <Txt size={62} c={N.navy}>
                  रु. १२ लाख
                </Txt>
                <Txt size={44} c={N.navy} weight={700}>
                  ४०%
                </Txt>
              </Card>
            </Pop>
            <Pop at={t18} x={790} y={790}>
              <Card w={460} h={400} accent={N.emerald} style={{textAlign: 'center'}}>
                <div style={{marginTop: 22, display: 'flex', justifyContent: 'center'}}>
                  <ChartIcon s={170} />
                </div>
                <Txt size={30} c={N.muted} weight={700}>
                  Investment
                </Txt>
                <Txt size={62} c={N.emeraldDeep}>
                  रु. १८ लाख
                </Txt>
                <Txt size={44} c={N.emeraldDeep} weight={700}>
                  ६०%
                </Txt>
              </Card>
            </Pop>
            {/* 40:60 allocation bar */}
            {bar > 0.001 && (
              <div style={{position: 'absolute', left: 80, top: 1040, width: 920}}>
                <div style={{display: 'flex', height: 70, borderRadius: 35, overflow: 'hidden', boxShadow: N.shadow, background: N.navySoft}}>
                  <div style={{width: `${40 * bar}%`, background: N.navy, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <Txt size={36} c="#FFF">
                      ४०%
                    </Txt>
                  </div>
                  <div style={{width: `${60 * clamp01(bar * 1.4 - 0.4)}%`, background: `linear-gradient(90deg, ${N.emerald}, #2BC48A)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <Txt size={36} c="#FFF">
                      ६०%
                    </Txt>
                  </div>
                </div>
              </div>
            )}
            {/* family drive */}
            {family > 0.001 && (
              <div style={{position: 'absolute', left: 60, top: 1170, width: 960, height: 300, borderRadius: 30, overflow: 'hidden', opacity: family, transform: `translateY(${(1 - family) * 40}px)`, boxShadow: N.shadow}}>
                <div style={{position: 'absolute', left: -60, top: 0, width: 1080, height: 1920}}>
                  <RoadScape y={230} speed={16} mood="day" />
                </div>
                <div style={{position: 'absolute', left: 260, top: 92}}>
                  <Hatch s={0.6} rot={f * 16} family />
                </div>
              </div>
            )}
          </WhiteStage>
        </AbsoluteFill>
      )}
      <Sfx name="pop" at={t30} volume={0.16} />
      <Sfx name="whoosh" at={t12} volume={0.12} />
      <Sfx name="pop" at={t18} volume={0.16} />
      <Sfx name="rise" at={tRest} volume={0.12} />
    </AbsoluteFill>
  );
};

// ================================================================== s08 the 18 lakh grows
export const CvGrowth18: React.FC = () => {
  const at = useAt();
  return <CompoundScene p0={1800000} yMax={80} startF={at('काल्पनिक')} crossF={null} endF={at('७५') + 4} final={7519047} car />;
};

// ================================================================== s09 comfort today + wealth tomorrow
export const CvBoth: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tComf = at('सुविधा');
  const tFut = at('भविष्यका');
  const tWealth = at('सम्पत्ति');
  const grow = rp(f, tFut, tFut + 70);
  return (
    <WhiteStage>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 860, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -400, width: 1080, height: 1920}}>
          <RoadScape y={1100} speed={14} mood="gold" />
        </div>
        <div style={{position: 'absolute', left: 220, top: 520}}>
          <Hatch s={0.95} rot={f * 16} family />
        </div>
        <Grade warm={0.6} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,255,255,0) 75%, #FFFFFF 100%)'}} />
      </div>
      <Pop at={tFut - 6} x={540} y={1010}>
        <Card w={900} h={250} accent={N.emerald}>
          <div style={{position: 'absolute', left: 30, top: 20}}>
            <Txt size={30} c={N.muted} weight={700} align="left">
              भविष्यको लगानी
            </Txt>
            <Txt size={56} c={N.emeraldDeep} align="left">
              {rs(fv(1800000, grow * 15))}
            </Txt>
          </div>
          <svg style={{position: 'absolute', left: 470, top: 30}} width={400} height={200}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const h = 30 + Math.pow(1.1, i * 2.5) * 22;
              const p = clamp01(grow * 7 - i);
              return <rect key={i} x={i * 56} y={190 - h * p} width={40} height={h * p} rx={8} fill={i === 6 ? N.gold : N.emerald} opacity={0.5 + i * 0.08} />;
            })}
          </svg>
        </Card>
      </Pop>
      <Pop at={tComf - 2} x={540} y={1250}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, width: 760}}>
          <Check p={rp(f, tComf, tComf + 14)} s={96} />
          <Txt size={64} c={N.navy} align="left">
            आजको सुविधा
          </Txt>
        </div>
      </Pop>
      <Pop at={tWealth - 2} x={540} y={1380}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, width: 760}}>
          <Check p={rp(f, tWealth, tWealth + 14)} s={96} c={N.gold} />
          <Txt size={64} c={N.navy} align="left">
            भविष्यको सम्पत्ति
          </Txt>
        </div>
      </Pop>
      <Sfx name="ding" at={tComf + 4} volume={0.16} />
      <Sfx name="ding" at={tWealth + 4} volume={0.18} />
    </WhiteStage>
  );
};

// ================================================================== s10 Opportunity Cost!
const Definition: React.FC<{p: number; y: number}> = ({p, y}) => (
  <div style={{position: 'absolute', left: 70, width: 940, top: y, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
    <div style={{background: 'rgba(255,255,255,0.96)', borderRadius: 28, padding: '20px 34px 12px', borderLeft: `12px solid ${N.gold}`, boxShadow: '0 20px 50px rgba(0,0,0,0.35)'}}>
      <Txt size={50} c={N.navy} w={860}>
        एउटा विकल्प रोज्दा त्याग्नुपर्ने अर्को विकल्पको लाभ।
      </Txt>
    </div>
  </div>
);

export const CvOc: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tOpp = at('Opportunity');
  const tCost = at('Cost');
  const word = 'OPPORTUNITY';
  const flow = rp(f, 4, 40);
  return (
    <NavyStage>
      <Particles kind="gold" n={30} seed="oc" />
      {/* money flow: one source, two destinations */}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        <path d="M540 1000 C540 1120 260 1100 250 1240" stroke="#5A6E8E" strokeWidth="5" fill="none" strokeDasharray="10 12" />
        <path d="M540 1000 C540 1120 820 1100 830 1240" stroke={N.emerald} strokeWidth="5" fill="none" strokeDasharray="10 12" />
        {Array.from({length: 8}).map((_, i) => {
          const t = ((f / 30 + i / 8) % 1) * flow;
          const side = i % 2 ? 1 : -1;
          const x = 540 + side * (290 * t);
          const y = 1000 + 240 * t - Math.sin(t * Math.PI) * 30;
          return <circle key={i} cx={x} cy={y} r={12} fill={N.goldLight} opacity={flow * (1 - t * 0.3)} />;
        })}
      </svg>
      <Pop at={10} x={250} y={1320}>
        <div style={{textAlign: 'center'}}>
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <CarIcon s={120} c="#9FB3D1" />
          </div>
          <Txt size={40} c="#C9D6EA">
            उपभोग
          </Txt>
        </div>
      </Pop>
      <Pop at={16} x={830} y={1320}>
        <div style={{textAlign: 'center'}}>
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <ChartIcon s={120} c="#2BD49A" />
          </div>
          <Txt size={40} c="#9FF0CF">
            लगानी वृद्धि
          </Txt>
        </div>
      </Pop>
      {/* typography */}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 440, textAlign: 'center'}}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          {word.split('').map((ch, i) => {
            const p = clamp01((f - tOpp + 6 - i * 1.5) / 8);
            return (
              <span key={i} style={{fontFamily: 'Mukta, sans-serif', fontWeight: 800, fontSize: 112, color: '#FFF', opacity: p, transform: `translateY(${(1 - p) * 40}px)`, display: 'inline-block', filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, letterSpacing: 4}}>
                {ch}
              </span>
            );
          })}
        </div>
        <div style={{fontFamily: 'Mukta, sans-serif', fontWeight: 800, fontSize: 230, lineHeight: 1, color: N.goldLight, letterSpacing: 18, opacity: clamp01((f - tCost + 8) / 8), transform: `scale(${1.3 - 0.3 * clamp01((f - tCost + 8) / 8)})`, textShadow: '0 0 60px rgba(243,207,122,0.5)'}}>COST</div>
      </div>
      <Definition p={rp(f, 22, 34)} y={1530} />
      <Sfx name="impact" at={tCost - 6} volume={0.22} />
    </NavyStage>
  );
};

// ================================================================== s11 buying a car is not wrong
export const CvNotWrong: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tNo1 = at('होइन');
  const tNo2 = at('होइन', 2);
  return (
    <AbsoluteFill>
      <RoadScape y={1260} speed={20} mood="day" />
      <div style={{position: 'absolute', left: 60, top: 960}}>
        <SUVSide s={1.0} paint="#2C3E5A" rot={f * 18} driver={1} family />
      </div>
      <Particles kind="dust" n={20} seed="nw" />
      <Grade warm={0.35} />
      <Definition p={1 - rp(f, 36, 48)} y={300} />
      <Pop at={tNo1 - 2} x={540} y={380}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(255,255,255,0.94)', borderRadius: 40, padding: '10px 34px 10px 14px', boxShadow: N.shadow}}>
          <Check p={rp(f, tNo1, tNo1 + 12)} s={70} />
          <Txt size={50} c={N.navy}>
            गाडी किन्नु गलत होइन
          </Txt>
        </div>
      </Pop>
      <Pop at={tNo2 - 2} x={540} y={500}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(255,255,255,0.94)', borderRadius: 40, padding: '10px 34px 10px 14px', boxShadow: N.shadow}}>
          <Check p={rp(f, tNo2, tNo2 + 12)} s={70} c={N.gold} />
          <Txt size={50} c={N.navy}>
            जीवनको आनन्द पनि
          </Txt>
        </div>
      </Pop>
      <Sfx name="pop" at={tNo1} volume={0.14} />
      <Sfx name="pop" at={tNo2} volume={0.14} />
    </AbsoluteFill>
  );
};

// ================================================================== s12 show-off vs financial freedom
export const CvShowoff: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSucc = at('सफलता');
  const tSpend = at('खर्च');
  const tTomorrow = at('भोलिको');
  const tFree = at('स्वतन्त्रता');
  const tSnatch = at('खोस्न');
  const toB = rp(f, tSpend - 8, tSpend + 4);
  const toC = rp(f, tTomorrow - 8, tTomorrow + 6);
  const likes = Math.floor(interpolate(f, [tSucc - 10, tSpend], [12, 1480], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)}));
  const grow = rp(f, tTomorrow, tSnatch + 20);
  return (
    <AbsoluteFill style={{background: '#0A1222'}}>
      {/* A: proud social post */}
      <AbsoluteFill style={{opacity: 1 - toB}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1C2E52, #070D1A 70%)'}} />
        <Phone x={540} y={860} s={2.6} glow={0.8}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 196 * 1.0, height: 408, background: '#FFF', transform: 'scale(2.6)', transformOrigin: '0 0'}}>
            <div style={{height: 24}} />
            <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '12px 12px 6px'}}>
              <div style={{width: 30, height: 30, borderRadius: 15, background: '#C68B5E'}} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 18, color: N.ink}}>नयाँ गाडी! #success</div>
            </div>
            <div style={{position: 'relative', height: 190, background: 'linear-gradient(180deg, #2A3A5A, #10182A)', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 150, width: 196, height: 40, background: '#1A2030'}} />
              <div style={{position: 'absolute', left: 4, top: 104}}>
                <SUVSide s={0.2} paint="#5A121C" />
              </div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px'}}>
              <Heart s={26} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 20, color: N.ink}}>{dev(inr(likes))} likes</div>
            </div>
            {['वाह! कति राम्रो गाडी', 'बधाई छ!', 'सफलता!'].map((c, i) => (
              <div key={c} style={{fontFamily: FONT, fontWeight: 600, fontSize: 15, color: N.muted, padding: '2px 12px', opacity: clamp01((f - tSucc - i * 10) / 6)}}>
                {c}
              </div>
            ))}
          </div>
        </Phone>
        {Array.from({length: 10}).map((_, i) => {
          const st = tSucc - 6 + i * 5;
          const t = clamp01((f - st) / 40);
          if (t <= 0 || t >= 1) return null;
          return (
            <div key={i} style={{position: 'absolute', left: 700 + Math.sin(i * 2.3) * 120, top: 1200 - t * 600, opacity: 1 - t, transform: `scale(${0.8 + random(`h${i}`) * 0.8})`}}>
              <Heart s={60} />
            </div>
          );
        })}
      </AbsoluteFill>
      {/* B: the same person, worried about commitments */}
      {toB > 0.001 && (
        <AbsoluteFill style={{opacity: toB * (1 - toC)}}>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #1B2236, #05080F 70%)'}} />
          <FaceCU x={540} y={760} s={1.15} fear={0.4} lookY={0.4} lookX={-0.2} sweat={0.5} who={HERO_FACE} cold={0.6} />
          <Vignette o={0.7} />
          {['गाडी कर्जाको किस्ता (EMI)', 'इन्धन र मर्मत खर्च', 'बचत: शून्यको नजिक'].map((t, i) => (
            <Pop key={t} at={tSpend + 2 + i * 8} x={540} y={1180 + i * 105}>
              <div style={{width: 760, background: 'rgba(255,255,255,0.95)', borderRadius: 22, padding: '10px 24px 4px', borderLeft: `10px solid ${N.red}`}}>
                <Txt size={40} c={N.ink} align="left">
                  {t}
                </Txt>
              </div>
            </Pop>
          ))}
        </AbsoluteFill>
      )}
      {/* C: responsible planning, long-term security */}
      {toC > 0.001 && (
        <AbsoluteFill style={{opacity: toC}}>
          <WhiteStage>
            <Pop at={tTomorrow} x={540} y={300}>
              <Txt size={70} c={N.navy}>
                भोलिको <span style={{color: N.emerald}}>आर्थिक स्वतन्त्रता</span>
              </Txt>
            </Pop>
            <Pop at={tTomorrow + 4} x={540} y={680}>
              <Card w={900} h={500} accent={N.emerald}>
                <svg style={{position: 'absolute', left: 40, top: 40}} width={820} height={420}>
                  {(() => {
                    const pts: string[] = [];
                    for (let i = 0; i <= 80 * grow; i++) {
                      const t = i / 80;
                      pts.push(`${t * 800},${400 - ((Math.pow(1.1, t * 15) - 1) / 3.18) * 360}`);
                    }
                    return pts.length > 1 ? (
                      <>
                        <polygon points={`0,410 ${pts.join(' ')} ${pts[pts.length - 1].split(',')[0]},410`} fill={N.emerald} opacity="0.12" />
                        <polyline points={pts.join(' ')} fill="none" stroke={N.emerald} strokeWidth="9" strokeLinecap="round" />
                      </>
                    ) : null;
                  })()}
                </svg>
                <div style={{position: 'absolute', left: 50, top: 40, opacity: rp(f, tFree - 4, tFree + 8)}}>
                  <ShieldIcon s={140} />
                </div>
              </Card>
            </Pop>
            <div style={{position: 'absolute', left: 60, top: 1010, width: 960, display: 'flex', gap: 20}}>
              <Pop at={tFree + 2} x={230} y={90}>
                <Card w={440} style={{padding: '20px 16px 12px', textAlign: 'center', background: '#F3F4F6'}}>
                  <div style={{display: 'flex', justifyContent: 'center'}}>
                    <Heart s={70} c="#9CA3AF" />
                  </div>
                  <Txt size={44} c={N.muted}>
                    क्षणिक वाहवाही
                  </Txt>
                </Card>
              </Pop>
              <Pop at={tFree + 10} x={730} y={90}>
                <Card w={440} style={{padding: '20px 16px 12px', textAlign: 'center'}} accent={N.emerald}>
                  <div style={{display: 'flex', justifyContent: 'center'}}>
                    <ShieldIcon s={70} />
                  </div>
                  <Txt size={44} c={N.emeraldDeep}>
                    दीर्घकालीन सुरक्षा
                  </Txt>
                </Card>
              </Pop>
            </div>
          </WhiteStage>
        </AbsoluteFill>
      )}
      <Sfx name="notify" at={tSucc} volume={0.14} />
      <Sfx name="notify" at={tSpend + 2} volume={0.14} />
      <Sfx name="notify" at={tSpend + 10} volume={0.12} />
      <Sfx name="rise" at={tTomorrow} volume={0.12} />
      <Sfx name="ding" at={tFree + 4} volume={0.16} />
    </AbsoluteFill>
  );
};

// ================================================================== s13 ending
export const CvEnding: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const dur = useDur();
  const tRich = at('धनी');
  const tAnd = at('र');
  const tReal = at('वास्तवमै');
  const tSame = at('एउटै');
  const tEnd = at('होइन', 1, {end: true});
  const carOut = rp(f, 10, 50);
  const brandIn = rp(f, tEnd + 10, tEnd + 26);
  const endCard = rp(f, dur - 52, dur - 38);
  const hl = rp(f, tReal + 4, tReal + 30);
  const line = (txt: React.ReactNode, a: number, y: number, size = 104) => {
    const p = clamp01((f - a + 2) / 14);
    return (
      <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined}}>
        <Txt size={size} c="#FFFFFF" style={{textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>
          {txt}
        </Txt>
      </div>
    );
  };
  return (
    <NavyStage>
      {carOut < 1 && (
        <AbsoluteFill style={{opacity: 1 - carOut, transform: `scale(${1 + f * 0.0015})`}}>
          <Showroom lit={0.7}>
            <div style={{position: 'absolute', left: 540 - 473, top: 1150 - 600}}>
              <SUVFront s={1.1} lights={1} />
            </div>
          </Showroom>
        </AbsoluteFill>
      )}
      <Particles kind="gold" n={24} seed="end" o={0.6} />
      {line('धनी देखिनु', tRich, 560)}
      {line('र', tAnd, 720, 80)}
      {(() => {
        const p = clamp01((f - tReal + 2) / 14);
        return (
          <div style={{position: 'absolute', left: 0, width: 1080, top: 820, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${1 + 0.04 * hl})`}}>
            <span style={{position: 'relative', display: 'inline-block'}}>
              <Txt size={118} c={N.goldLight} style={{textShadow: `0 0 ${40 * hl}px rgba(243,207,122,0.6), 0 6px 30px rgba(0,0,0,0.6)`}}>
                वास्तवमै धनी हुनु
              </Txt>
              <div style={{position: 'absolute', left: 0, bottom: 4, height: 8, borderRadius: 4, width: `${hl * 100}%`, background: `linear-gradient(90deg, ${N.gold}, ${N.goldLight})`}} />
            </span>
          </div>
        );
      })()}
      {line('एउटै कुरा होइन।', tSame, 1010)}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1240, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: brandIn, transform: `translateY(${(1 - brandIn) * 20}px)`}}>
        <Logo size={150} />
        <Txt size={44} c="#E6ECF5" weight={700} style={{marginTop: 14}}>
          {BRAND.taglineA} <span style={{color: N.goldLight}}>{BRAND.taglineB}</span>
        </Txt>
      </div>
      <EndCard p={endCard} />
      <Sfx name="pop" at={tReal} volume={0.1} />
    </NavyStage>
  );
};
