import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {EndCard} from '../../components/EndCard';
import {Person} from '../../components/people/Person';
import {CAST} from '../../components/people/characters';
import {At, Head, Hi, ramp, Sparkles, Tag, useAt} from '../../components/story/kit';
import {Bill, ChartIcon, Jar} from '../../components/story/props';
import {Calculator, Icon, Note, Shield} from '../../components/story/finance-props';
import {Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {FONT, LC} from '../../theme';

const R = CAST.rameshLight;

// =====================================================================================
// S9 SAFETY: emergency fund, future needs, withdrawal costs
// =====================================================================================
export const MaSafety: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tE = at('Emergency');
  const tF = at('भविष्यको');
  const tW = at('शुल्क');
  const tThink = at('विचार');
  const shields = [
    {t: tE, label: 'Emergency Fund', c: LC.blue, x: 250, y: 470, icons: ['medical', 'home'] as const},
    {t: tF, label: 'Future Needs', c: LC.emerald, x: 790, y: 470, icons: ['home', 'edu', 'family'] as const},
    {t: tW - 8, label: 'Withdrawal Costs', c: LC.red, x: 520, y: 900, icons: ['bank', 'tax', 'penalty'] as const},
  ];
  return (
    <AbsoluteFill>
      <LightBackground tint="emerald" />
      <Head at={0} y={190} size={70}>
        बचत तोड्नुअघि <Hi c={LC.goldDeep}>सोच्नुहोस्</Hi>
      </Head>
      {shields.map((s) => (
        <React.Fragment key={s.label}>
          <At at={s.t} x={s.x} y={s.y}>
            <Shield w={250} c={s.c} label={s.label} glow={ramp(f, s.t, s.t + 10) * (1 - ramp(f, s.t + 20, s.t + 40))} icon={<Icon name={s.icons[0]} s={90} c="#FFF" />} />
          </At>
          {s.icons.map((ic, j) => (
            <At key={ic} at={s.t + 8 + j * 5} x={s.x - (s.icons.length - 1) * 50 + j * 100} y={s.y + 240}>
              <div style={{width: 84, height: 84, borderRadius: 42, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${s.c}`}}>
                <Icon name={ic} s={54} c={s.c} />
              </div>
            </At>
          ))}
        </React.Fragment>
      ))}
      <Person look={R} x={540} y={1560} size={400} seed={29} poses={[{at: 0, pose: 'thinking'}, {at: tThink, pose: 'thumbsUp'}]} exprs={[{at: 0, expr: 'thinking'}, {at: tThink, expr: 'confident'}]} />
      <Sparkles x={540} y={1250} r={200} at={tThink + 4} />
      {shields.map((s) => (
        <Sfx key={s.label} name="ding" at={s.t + 2} volume={0.2} />
      ))}
      <Sfx name="pop" at={tThink} volume={0.18} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S10 LESSON: Financial intelligence (scattered bills -> organised plan). Avatar rises at 'आफ्नै'.
// =====================================================================================
export const MaLesson: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tFI = at('Financial');
  const tNot = at('होइन');
  const tOwn = at('आफ्नै');
  const tUse = at('उपयोग');
  const org = ramp(f, tFI + 6, tFI + 34);
  // scattered -> grid
  const items = [
    {x0: 160, y0: 1180, r0: -24, x1: 230, y1: 600},
    {x0: 820, y0: 1250, r0: 30, x1: 430, y1: 600},
    {x0: 300, y0: 1420, r0: 12, x1: 650, y1: 600},
    {x0: 760, y0: 1460, r0: -16, x1: 850, y1: 600},
  ];
  return (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      <Head at={tFI - 2} y={200} size={84} c={LC.emeraldDeep}>
        FINANCIAL INTELLIGENCE
      </Head>
      <At at={tNot - 4} x={540} y={370}>
        <Tag bg={LC.ink} size={42}>
          Earn. Save. Calculate. Decide.
        </Tag>
      </At>
      {items.map((it, i) => (
        <div key={i} style={{position: 'absolute', left: interpolate(org, [0, 1], [it.x0, it.x1]) - 70, top: interpolate(org, [0, 1], [it.y0, it.y1]) - 70, transform: `rotate(${interpolate(org, [0, 1], [it.r0, 0])}deg)`}}>
          {i === 0 && <Note w={140} />}
          {i === 1 && <Bill size={140} title="बिल" />}
          {i === 2 && <Jar w={120} fill={0.6} c={LC.emerald} />}
          {i === 3 && <ChartIcon size={140} />}
        </div>
      ))}
      {['Earn', 'Save', 'Calculate', 'Decide'].map((w, i) => (
        <At key={w} at={tFI + 30 + i * 6} x={230 + i * 207} y={720}>
          <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: [LC.goldDeep, LC.emerald, LC.blue, LC.emeraldDeep][i]}}>{w}</span>
        </At>
      ))}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M230 790 L850 790" stroke={LC.gold} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${ramp(f, tFI + 30, tFI + 56) * 620} 999`} />
      </svg>
      <Ring x={540} y={600} at={tUse} c={LC.gold} size={700} />
      <Person look={R} x={540} y={1440} size={420} seed={30} poses={[{at: 0, pose: 'shocked'}, {at: tFI + 20, pose: 'thinking'}, {at: tNot, pose: 'present'}, {at: tOwn, pose: 'thumbsUp'}]} exprs={[{at: 0, expr: 'surprised'}, {at: tFI + 20, expr: 'thinking'}, {at: tNot, expr: 'happy'}, {at: tOwn, expr: 'confident'}]} />
      <At at={tOwn} x={800} y={1080}>
        <Tag bg={LC.emerald} size={36}>
          सही उपयोग ✓
        </Tag>
      </At>
      <Sfx name="whoosh" at={tFI + 6} volume={0.15} />
      <Sfx name="ding" at={tFI + 34} volume={0.2} />
      <Sfx name="pop" at={tNot - 4} volume={0.16} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S11 ENDING: name your money, but decide by the numbers. Avatar presents at the bottom.
// =====================================================================================
export const MaEnding: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tName = at('नाम');
  const tBut = at('तर');
  const tDecide = at('निर्णय');
  const tCalc = at('हिसाब');
  const tLast = at('हेर्नुहोस्', 1, {end: true});
  const merge = ramp(f, tBut, tBut + 20);
  const brand = ramp(f, tLast + 26, tLast + 42);
  const jars = [
    {l: 'घर', c: LC.emerald},
    {l: 'Emergency', c: LC.blue},
    {l: 'खर्च', c: LC.red},
  ];
  return (
    <AbsoluteFill>
      <LightBackground tint="emerald" />
      {/* labelled jars (name your money) merge into one calculator */}
      {jars.map((j, i) => (
        <div key={j.l} style={{position: 'absolute', left: interpolate(merge, [0, 1], [150 + i * 300, 480]), top: interpolate(merge, [0, 1], [430, 520]), opacity: 1 - merge, transform: `scale(${1 - merge * 0.5})`}}>
          <At at={tName - 6 + i * 4} x={60} y={130}>
            <Jar w={170} fill={0.55} c={j.c} label={j.l} />
          </At>
        </div>
      ))}
      <At at={tBut + 8} x={540} y={600}>
        <Calculator w={260} display={f > tCalc ? '5% < 15%' : '= ?'} press={ramp(f, tCalc, tCalc + 3) * (1 - ramp(f, tCalc + 4, tCalc + 7))} />
      </At>
      <Head at={0} out={tDecide - 4} y={200} size={78}>
        पैसालाई <Hi>नाम</Hi> दिनुहोस्
      </Head>
      <Head at={tDecide - 2} y={180} size={70}>
        निर्णय गर्दा नाम होइन,
      </Head>
      <Head at={tCalc - 2} y={270} size={96} c={LC.emeraldDeep}>
        हिसाब हेर्नुहोस्!
      </Head>
      <Sparkles x={540} y={600} r={240} at={tCalc + 2} />
      <At at={tLast + 4} x={540} y={830}>
        <Tag bg={LC.gold} fg={LC.ink} size={46}>
          GROWTH GRANTHA
        </Tag>
      </At>
      <Person look={R} x={540} y={1440} size={400} seed={31} poses={[{at: 0, pose: 'present'}, {at: tBut, pose: 'thinking'}, {at: tCalc, pose: 'thumbsUp'}]} exprs={[{at: 0, expr: 'smile'}, {at: tBut, expr: 'thinking'}, {at: tCalc, expr: 'confident'}]} />
      <EndCard p={brand} />
      <Sfx name="pop" at={tName} volume={0.16} />
      <Sfx name="whoosh" at={tBut} volume={0.15} />
      <Sfx name="ding" at={tCalc} volume={0.28} />
      <Sfx name="ding" at={tLast + 28} volume={0.3} />
    </AbsoluteFill>
  );
};
