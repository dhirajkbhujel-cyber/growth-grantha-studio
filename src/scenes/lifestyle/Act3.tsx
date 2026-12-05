import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {Person} from '../../components/people/Person';
import {CAST} from '../../components/people/characters';
import {At, Head, Hi, ramp, Sparkles, Tag, useAt, useSpring, Zoom} from '../../components/story/kit';
import {Bag, ChartIcon, GoldBars, House, Jar, npr, Sun, Tank, Tree} from '../../components/story/props';
import {Coin} from '../../components/charts';
import {Logo} from '../../components/Logo';
import {Sfx} from '../../components/ui';
import {useTimeline} from '../../lib/context';
import {FONT, LC} from '../../theme';

const Heart: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 40, o = 1}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <path d="M12 21 C4 14 1 10 3.5 6.5 C6 3 10 4.5 12 7.5 C14 4.5 18 3 20.5 6.5 C23 10 20 14 12 21 Z" fill="#F472B6" />
  </svg>
);

const bez = (p0: number[], p1: number[], p2: number[], t: number) => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];

// =====================================================================================
// S7 SOLUTION: enjoy life, but split every increment 50/50
// =====================================================================================
export const LiSolution: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tFun = at('रमाइलो');
  const tNot = at('होइन');
  const tSal = at('Salary');
  const tHalf = at('आधा');
  const tSave = at('Saving');
  const tHabit = at('बानी');

  const swap = ramp(f, tSal - 8, tSal + 6);
  const split = ramp(f, tHalf, tHalf + 18);
  const src = useSpring(tSal, 13, 160);

  const family = (
    <AbsoluteFill style={{transform: `translateY(${-swap * 1920}px)`}}>
      <LightBackground tint="gold" />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: 'linear-gradient(180deg,#CFEBD6,#B9E0C4)'}} />
      <div style={{position: 'absolute', left: 760, top: 470}}>
        <Sun size={240} />
      </div>
      <div style={{position: 'absolute', left: 30, top: 1060}}>
        <Tree size={340} />
      </div>
      <div style={{position: 'absolute', left: 820, top: 1130}}>
        <Tree size={260} c="#26A96C" />
      </div>
      <Head at={0} y={210} size={80}>
        जीवनमा <Hi c={LC.goldDeep}>रमाइलो</Hi> गर्नु
      </Head>
      <Head at={tNot - 2} y={318} size={80} c={LC.emerald}>
        गलत होइन ✓
      </Head>
      {[0, 1, 2, 3, 4].map((i) => {
        const t = ((f + i * 23) % 90) / 90;
        return <Heart key={i} x={300 + i * 120 + Math.sin(f / 10 + i) * 20} y={1000 - t * 360} s={34 + (i % 2) * 16} o={f > tFun ? Math.sin(t * Math.PI) : 0} />;
      })}
      <Person look={CAST.suresh} x={300} y={1450} size={600} seed={9} poses={[{at: 0, pose: 'wave'}, {at: tFun, pose: 'celebrate'}]} exprs={[{at: 0, expr: 'happy'}]} />
      <Person look={CAST.wife} x={540} y={1450} size={570} seed={10} poses={[{at: 0, pose: 'idle'}, {at: tFun + 6, pose: 'wave'}]} exprs={[{at: 0, expr: 'smile'}, {at: tFun + 6, expr: 'happy'}]} />
      <div style={{position: 'absolute', left: 0, top: -Math.abs(Math.sin(f / 6)) * 40, width: 1080, height: 1920}}>
        <Person look={CAST.child} x={760} y={1450} size={380} seed={11} poses={[{at: 0, pose: 'celebrate'}]} exprs={[{at: 0, expr: 'excited'}]} />
      </div>
    </AbsoluteFill>
  );

  const card = (title: string, amount: string, sub: string, c: string, w: number) => (
    <div style={{width: w, borderRadius: 34, background: c, color: '#FFF', textAlign: 'center', padding: '20px 10px 10px', boxShadow: '0 24px 50px rgba(19,36,26,0.22)', fontFamily: FONT}}>
      <div style={{fontSize: 34, fontWeight: 700, opacity: 0.92}}>{title}</div>
      <div style={{fontSize: 74, fontWeight: 800, lineHeight: 1.15}}>{amount}</div>
      <div style={{fontSize: 32, fontWeight: 700, opacity: 0.92}}>{sub}</div>
    </div>
  );
  // two streams of coins: source (540, 560) -> left (290, 800) / right (790, 800)
  const streams = [
    {p2: [290, 830], c: LC.emerald},
    {p2: [790, 830], c: LC.gold},
  ];

  const split5050 = (
    <AbsoluteFill style={{transform: `translateY(${(1 - swap) * 1920}px)`}}>
      <LightBackground tint="emerald" />
      <Head at={tHalf - 4} y={210} size={64} w={860} x={60}>
        कम्तीमा <Hi>आधा</Hi> → बचत र लगानी
      </Head>
      <div style={{position: 'absolute', left: 540, top: 450, transform: `translate(-50%,-50%) scale(${src})`}}>
        {card('Salary Increment', npr(50000), 'हरेक महिना थपिएको', `linear-gradient(135deg, ${LC.ink}, #2B4A38)`, 640)}
      </div>
      {f > tHalf &&
        streams.map((s, k) =>
          [0, 1, 2, 3, 4].map((i) => {
            const t = ((f - tHalf + i * 9) % 45) / 45;
            const [x, y] = bez([540, 560], [s.p2[0], 600], s.p2, t);
            return (
              <div key={`${k}-${i}`} style={{position: 'absolute', left: x - 22, top: y - 22, opacity: Math.sin(t * Math.PI), transform: `scaleX(${Math.abs(Math.cos(f / 4 + i))})`}}>
                <Coin size={44} />
              </div>
            );
          }),
        )}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {streams.map((s, k) => (
          <path key={k} d={`M540 560 Q${s.p2[0]} 600 ${s.p2[0]} ${s.p2[1]}`} stroke={s.c} strokeWidth="8" fill="none" strokeDasharray="12 14" strokeDashoffset={-f * 2} opacity={split * 0.6} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: interpolate(split, [0, 1], [540, 290]), top: interpolate(split, [0, 1], [450, 960]), transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * split})`, opacity: split}}>
        {card('५०%', npr(25000), 'Saving & Investment', `linear-gradient(135deg, ${LC.emerald}, ${LC.emeraldDeep})`, 450)}
      </div>
      <div style={{position: 'absolute', left: interpolate(split, [0, 1], [540, 790]), top: interpolate(split, [0, 1], [450, 960]), transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * split})`, opacity: split}}>
        {card('५०%', npr(25000), 'Lifestyle & Other Needs', `linear-gradient(135deg, ${LC.gold}, ${LC.goldDeep})`, 450)}
      </div>
      <At at={tSave} x={290} y={1230}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 16}}>
          <Jar w={150} fill={0.25 + 0.6 * ramp(f, tSave, tSave + 70)} />
          <ChartIcon size={150} />
        </div>
      </At>
      <At at={tSave + 8} x={790} y={1230}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 16}}>
          <Bag size={150} c={LC.gold} />
          <House size={150} c={LC.blue} />
        </div>
      </At>
      {f < tHalf + 16 && (
        <div style={{opacity: 1 - ramp(f, tHalf, tHalf + 14)}}>
          <Person look={CAST.suresh} x={540} y={1440} size={560} seed={14} poses={[{at: 0, pose: 'present'}, {at: tSal + 20, pose: 'thinking'}]} exprs={[{at: 0, expr: 'smile'}, {at: tSal + 20, expr: 'thinking'}]} />
        </div>
      )}
      <At at={tHabit} x={540} y={1430}>
        <Tag bg={LC.ink} size={44}>
          Increment आयो → पहिले आधा छुट्याउनुहोस्
        </Tag>
      </At>
    </AbsoluteFill>
  );

  return (
    <AbsoluteFill>
      {swap < 1 && family}
      {swap > 0 && split5050}
      <Sfx name="pop" at={tNot} volume={0.25} />
      <Sfx name="whoosh" at={tSal - 8} volume={0.2} />
      <Sfx name="notify" at={tSal} volume={0.3} />
      <Sfx name="cash" at={tHalf} volume={0.3} />
      <Sfx name="coin" at={tSave} volume={0.25} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S8 WISDOM: leaking container vs filling container -> Income alone is not wealth
// =====================================================================================
export const LiWisdom: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tRich = at('धनी');
  const tEarn = at('कमाउनुहुन्छ');
  const tNot = at('हुँदैन');
  const t2 = at('तपाईंले', 2);
  const tFut = at('भविष्यका');
  const tKeep = at('राख्नुहुन्छ');
  const tEnd = at('हुन्छ');

  const inflow = f >= tRich - 6 && f < tFut + 10;
  const leftLvl = 0.28 * ramp(f, tRich, tEarn) + Math.sin(f / 9) * 0.01;
  const rightLvl = 0.28 * ramp(f, tRich, tEarn) + 0.6 * ramp(f, t2, tKeep);
  const push = 1 + 0.14 * ramp(f, tFut - 6, tEnd);
  const glow = ramp(f, tFut, tFut + 20);

  const pour = (x: number, k: number) =>
    inflow
      ? [0, 1, 2, 3].map((i) => {
          const t = ((f + i * 8 + k * 4) % 32) / 32;
          return (
            <div key={`${k}${i}`} style={{position: 'absolute', left: x - 24, top: 540 + t * 300, opacity: Math.min(1, t * 4) * (1 - t * 0.4), transform: `scaleX(${Math.abs(Math.cos(f / 4 + i))})`}}>
              <Coin size={48} />
            </div>
          );
        })
      : null;

  return (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      <Head at={0} out={tNot - 2} y={210} size={78}>
        धनी बन्ने कुरा <Hi>कमाइ</Hi>मा मात्र?
      </Head>
      <Head at={tNot} y={190} size={86} c={LC.emeraldDeep}>
        Income Alone
      </Head>
      <Head at={tNot + 5} y={300} size={86} c={LC.goldDeep}>
        Is Not Wealth.
      </Head>
      <Zoom s={push} cx={595} cy={1020}>
        {/* income pipes */}
        {[225, 595].map((x) => (
          <div key={x} style={{position: 'absolute', left: x - 50, top: 500, width: 100, height: 46, borderRadius: 14, background: '#9AA5B1', boxShadow: LC.shadow}} />
        ))}
        <At at={tEarn - 4} x={410} y={522}>
          <Tag bg="#FFF" fg={LC.ink} size={36}>
            समान कमाइ
          </Tag>
        </At>
        {pour(225, 0)}
        {pour(595, 1)}
        <div style={{position: 'absolute', left: 80, top: 700}}>
          <Tank w={290} h={470} level={leftLvl} holes label="खर्च गर्ने बानी" />
        </div>
        <div style={{position: 'absolute', left: 450, top: 700}}>
          <Tank w={290} h={470} level={rightLvl} label="बचत गर्ने बानी" glow={glow} />
        </div>
        <At at={tNot} x={225} y={930}>
          <svg width="130" height="130" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="19" fill={LC.red} />
            <path d="M13 13 L27 27 M27 13 L13 27" stroke="#FFF" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </At>
        {/* the full container grows into assets */}
        <At at={tFut} x={505} y={620} from="up">
          <House size={130} />
        </At>
        <At at={tFut + 6} x={605} y={580} from="up">
          <ChartIcon size={120} />
        </At>
        <At at={tFut + 12} x={700} y={630} from="up">
          <GoldBars size={130} />
        </At>
        <Sparkles x={595} y={820} r={200} at={tFut + 4} />
      </Zoom>
      <Person
        look={CAST.suresh}
        x={890}
        y={1420}
        size={520}
        seed={12}
        facing="right"
        poses={[{at: 0, pose: 'idle'}, {at: t2, pose: 'present'}, {at: tFut + 16, pose: 'armsCrossed'}]}
        exprs={[{at: 0, expr: 'smile'}, {at: t2, expr: 'confident'}]}
      />
      <Sfx name="coin" at={tRich} volume={0.22} />
      <Sfx name="impact" at={tNot} volume={0.25} />
      <Sfx name="rise" at={t2 + 6} volume={0.22} />
      <Sfx name="ding" at={tFut} volume={0.3} />
      <Sfx name="pop" at={tFut + 12} volume={0.25} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S9 ENDING: Career growth vs Financial growth -> brand outro
// =====================================================================================
export const LiEnding: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const at = useAt();
  const tCareer = at('Career');
  const tBut = at('तर');
  const tFin = at('Financial');
  const tThese = at('यी');
  const tDiff = at('फरक');
  const tLast = at('बुझ्नुहोस्', 1, {end: true});

  const careerP = ramp(f, tCareer - 4, tCareer + 24);
  const finP = ramp(f, tBut, tFin + 30);
  const walkT = interpolate(f, [tFin, tThese + 40], [0.08, 0.72], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const zoom = interpolate(f, [0, tThese, tDiff + 12], [1.22, 1.16, 1], {extrapolateRight: 'clamp'});
  const brand = ramp(f, tLast + 26, tLast + 42);

  const C0 = [110, 1380];
  const C1 = [600, 1340];
  const C2 = [990, 1150];
  const F0 = [110, 1380];
  const F1 = [640, 1340];
  const F2 = [850, 640];
  const [wx, wy] = bez(F0, F1, F2, walkT);
  const path = (p0: number[], p1: number[], p2: number[]) => `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`;

  return (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      <Zoom s={zoom} cx={300} cy={1300}>
        <div style={{position: 'absolute', left: 850 - 150, top: 640 - 150}}>
          <Sun size={300} glow={1 + finP} />
        </div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={path(C0, C1, C2)} stroke={LC.blue} strokeWidth="22" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - careerP} opacity="0.85" />
          <path d={path(F0, F1, F2)} stroke={LC.gold} strokeWidth="30" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - finP} style={{filter: 'drop-shadow(0 8px 16px rgba(227,160,8,0.45))'}} />
        </svg>
        <At at={tCareer} x={690} y={1300}>
          <Tag bg={LC.blue} size={38}>
            Career Growth (Salary)
          </Tag>
        </At>
        <At at={tFin} x={470} y={860}>
          <Tag bg={LC.gold} fg={LC.ink} size={38}>
            Financial Growth (सम्पत्ति)
          </Tag>
        </At>
        <Person look={CAST.suresh} x={wx} y={wy + 8} size={300} seed={13} walk={f >= tFin && f < tThese + 40} facing="right" exprs={[{at: 0, expr: 'peaceful'}]} />
      </Zoom>
      <Head at={0} out={tDiff - 4} y={210} size={74}>
        Salary बढ्नु ≠ सम्पत्ति बढ्नु
      </Head>
      <Head at={tDiff - 2} y={190} size={88} c={LC.blue}>
        Salary Growth
      </Head>
      <Head at={tDiff + 2} y={300} size={88} c={LC.goldDeep}>
        ≠ Wealth Growth
      </Head>

      {/* brand outro */}
      {brand > 0 && (
        <AbsoluteFill style={{background: `rgba(251,250,246,${0.94 * brand})`, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: brand}}>
          <div style={{transform: `scale(${0.7 + 0.3 * brand})`, display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: -160}}>
            <Logo size={300} src={tl.brand?.logo} />
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 110, color: LC.emeraldDeep, marginTop: 30, letterSpacing: 2}}>
              GROWTH <span style={{color: LC.goldDeep}}>GRANTHA</span>
            </div>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 52, color: LC.muted}}>व्यापार • वित्त • वृद्धि</div>
            <div style={{marginTop: 40}}>
              <Tag bg={LC.emerald} size={48}>
                फलो गर्नुहोस् · {tl.brand?.handle ?? '@growthgrantha'}
              </Tag>
            </div>
          </div>
        </AbsoluteFill>
      )}
      <Sfx name="rise" at={tBut} volume={0.22} />
      <Sfx name="pop" at={tDiff} volume={0.3} />
      <Sfx name="ding" at={tLast + 28} volume={0.3} />
    </AbsoluteFill>
  );
};
