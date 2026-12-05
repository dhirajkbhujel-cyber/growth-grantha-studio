import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useAt} from '../../components/story/kit';
import {Tiger} from '../../components/film/Animals';
import {CliffWorld} from '../../components/film/Cliff';
import {RootCU} from '../../components/film/Closeups';
import {FaceCU, WHO} from '../../components/film/FaceCU';
import {Figure, FILM_CAST, P, blend, walkPose, type Pose} from '../../components/film/Figure';
import {camPath, FadeBlack, Grade, k, MotionBlur, Particles, rp, Sky, Stars, Sun, Vignette, World, wob, mixColor} from '../../components/film/kit';
import {CarSide, Calendar, Desk, Diya, Garland, Incense, KrishnaFrame, MoneyStack, Phone, Room, Sofa, SunriseLand, Birds, Title, WallClock, SERIF} from '../../components/film/Sets';

const C = FILM_CAST;
const OLD_FACE = {...WHO.elder, beard: false, mustache: true, collar: '#E9DEC8'};
const toDev = (s: string) => s.replace(/[0-9]/g, (d) => '०१२३४५६७८९'[Number(d)]);
const swingAt = (f: number, amp = 2) => Math.sin(f / 22) * amp + wob(f, 4) * amp * 0.5;

/** Soft cross-dissolve helper: opacity of a shot that lives in [a, b] with `d` frames of fade. */
const shot = (f: number, a: number, b: number, d = 8) => Math.min(rp(f, a - d / 2, a + d / 2), 1 - rp(f, b - d / 2, b + d / 2));

const RootBackdrop: React.FC = () => (
  <AbsoluteFill style={{filter: 'blur(18px)', opacity: 0.6}}>
    <World cam={{x: 560, y: 900, z: 2.4}}>
      <CliffWorld man={0} tiger={0} mood="storm" />
    </World>
  </AbsoluteFill>
);

// ===================================================================================== S14 SPIRIT (puja room)
const PujaRoom: React.FC<{f: number; push: number; glow: number}> = ({f, push, glow}) => (
  <AbsoluteFill style={{transform: `scale(${1 + push * 0.12})`, transformOrigin: '60% 45%'}}>
    <Room wall="#6A3E26" floor="#3A2216" sky="dawn" window={[60, 360, 200, 300]} floorY={1300} lamp={0.6}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 66% 40%, rgba(255,200,110,${0.35 + glow * 0.25}), rgba(0,0,0,0) 50%)`}} />
      {/* altar */}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        <rect x="470" y="1110" width="500" height="40" rx="6" fill="#7A3E1E" />
        <rect x="490" y="1150" width="460" height="150" fill="#5A2C14" />
        <rect x="490" y="1150" width="460" height="10" fill="#C98A3A" opacity="0.5" />
      </svg>
      <KrishnaFrame x={720} y={800} s={0.95} glow={glow} />
      <Garland x1={530} x2={910} y={560} sag={90} />
      <Diya x={560} y={1112} s={0.8} />
      <Diya x={880} y={1112} s={0.8} />
      <Incense x={640} y={1112} s={0.9} />
      {/* marigold petals on the altar */}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        {Array.from({length: 12}).map((_, i) => (
          <circle key={i} cx={700 + random(`pp${i}`) * 140} cy={1104 + random(`py${i}`) * 6} r={7} fill={i % 2 ? '#F09A1E' : '#F2C230'} />
        ))}
      </svg>
      <Figure look={C.pathik} pose={{...P.praySit, hd: 6 + Math.sin(f / 30) * 1.5}} x={300} y={1300 - 150} h={420} face={{eye: 0, smile: 0.6}} t={f} />
      <Particles kind="dust" n={26} seed="puja" o={0.8} />
    </Room>
  </AbsoluteFill>
);

export const EmSpirit: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tNeed = at('पर्दैन');
  const tBecause = at('किनकि');
  const tNobody = at('कसैलाई');
  const tEnd = tNobody + 30;
  const oFace = shot(f, tNeed - 24, tBecause - 2, 10);
  const oRoot = shot(f, tBecause, tEnd, 10);
  const oRoom2 = rp(f, tEnd - 5, tEnd + 5);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < tBecause + 6 && <PujaRoom f={f} push={rp(f, 0, tNeed)} glow={0.8} />}
      {oFace > 0 && (
        <AbsoluteFill style={{opacity: oFace}}>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 40%, #6A3E1E, #120804 75%)'}} />
          <AbsoluteFill style={{filter: 'blur(14px)', opacity: 0.7}}>
            <Diya x={820} y={1300} s={2.4} />
          </AbsoluteFill>
          <FaceCU x={500} y={880} s={1.45} closed={1} joy={0.45} warm={0.9} who={WHO.pathik} />
        </AbsoluteFill>
      )}
      {oRoot > 0 && (
        <AbsoluteFill style={{opacity: oRoot}}>
          <RootBackdrop />
          <div style={{position: 'absolute', inset: 0, transform: `scale(${k(f, [[tBecause, 1.05], [tEnd, 1.25]])})`, transformOrigin: '50% 48%'}}>
            <RootCU strength={0.16} chewW={f / 1.4} chewB={f / 1.4 + 1.5} turnW={0.5 + Math.sin(f / 10) * 0.5} />
          </div>
          <Grade cold={0.5} />
          {/* heartbeat pulse */}
          <AbsoluteFill style={{background: `rgba(90,0,0,${Math.max(0, Math.sin(f / 4.5)) ** 8 * 0.18})`}} />
        </AbsoluteFill>
      )}
      {oRoom2 > 0 && (
        <AbsoluteFill style={{opacity: oRoom2}}>
          <PujaRoom f={f} push={1 - rp(f, tEnd, tEnd + 60) * 0.6} glow={1 + Math.sin(f / 8) * 0.2} />
          <Particles kind="petal" n={14} seed="s14p" />
        </AbsoluteFill>
      )}
      <Grade warm={oRoot > 0.5 ? 0 : 0.45} />
      <Vignette o={0.6} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S15 PURPOSE
const Panel: React.FC<{i: number; children: React.ReactNode; sky?: 'dawn' | 'gold' | 'day' | 'dusk'}> = ({i, children, sky = 'gold'}) => (
  <div style={{position: 'absolute', left: i * 1080, top: 0, width: 1080, height: 1920, overflow: 'hidden'}}>
    <Sky mood="dawn" to={sky} t={0.7} />
    <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
      <path d="M0 1260 C300 1220 700 1240 1080 1210 L1080 1920 L0 1920 Z" fill="#4A3A26" />
      <path d="M0 1260 C300 1220 700 1240 1080 1210" stroke="#C99A4A" strokeWidth="5" fill="none" opacity="0.5" />
    </svg>
    {children}
  </div>
);

export const EmPurpose: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tNot = at('होइन');
  const tInstead = at('बरु');
  const tLove = at('प्रेम');
  const tSeva = at('सेवा');
  const tBhakti = at('भक्ति');
  const tKarma = at('सत्कर्मले');
  const tMean = at('सार्थक');
  const walk = f < tInstead;
  // camera across the chain of good moments
  const camX = k(f, [
    [tInstead, 0],
    [tLove - 10, 0],
    [tLove + 4, 1080],
    [tSeva - 6, 1080],
    [tSeva + 6, 2160],
    [tBhakti - 6, 2160],
    [tBhakti + 6, 3240],
    [tKarma - 2, 3240],
    [tKarma + 10, 4320],
  ]);
  const camV = Math.abs(k(f + 1, [[tInstead, 0], [tLove - 10, 0], [tLove + 4, 1080], [tSeva - 6, 1080], [tSeva + 6, 2160], [tBhakti - 6, 2160], [tBhakti + 6, 3240], [tKarma - 2, 3240], [tKarma + 10, 4320]]) - camX);
  const words: [string, number][] = [
    ['प्रेम', tLove],
    ['सेवा', tSeva],
    ['भक्ति', tBhakti],
    ['सत्कर्म', tKarma],
  ];
  const final = f >= tMean - 6;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {walk && (
        <AbsoluteFill>
          <SunriseLand t={rp(f, 0, tInstead)} sunY={k(f, [[0, 1000], [tInstead, 860]])} />
          {/* fear shadows (tiger) dissolve: we do not live in fear */}
          <div style={{position: 'absolute', inset: 0, opacity: 0.55 * (1 - rp(f, tNot - 10, tNot + 14)), filter: 'brightness(0) blur(2px)'}}>
            <Tiger x={240} y={1330} s={1.1} gait="stand" opacity={1} />
          </div>
          <Figure look={C.pathik} pose={walkPose(f / 7)} x={k(f, [[0, 120], [tInstead, 520]])} y={1400 - 150} h={300} t={f} face={{smile: 0.6}} />
          <Birds n={5} y={520} />
          <Particles kind="gold" n={14} seed="s15a" />
        </AbsoluteFill>
      )}
      {!walk && f < tMean + 6 && (
        <MotionBlur amount={Math.min(10, camV * 0.06)}>
          <div style={{position: 'absolute', left: -camX, top: 0, width: 5400, height: 1920}}>
            <Panel i={0} sky="dawn">
              {/* the light of the present moment, in the man's hands */}
              <Figure look={C.pathik} pose={{...P.give, a1: 70, a2: 60, e1: 30, e2: 30}} x={480} y={1240 - 205} h={420} t={f} face={{smile: 1}} />
              <div style={{position: 'absolute', left: 640 - 120, top: 860 - 120, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,240,190,1), rgba(255,200,90,0.6) 30%, rgba(255,180,60,0) 70%)', transform: `scale(${1 + Math.sin(f / 6) * 0.08})`}} />
              <Particles kind="gold" n={20} seed="s15o" />
            </Panel>
            <Panel i={1}>
              <Figure look={C.mother} pose={P.hug} x={460} y={1240 - 195} h={400} t={f} face={{smile: 1, eye: 0}} />
              <Figure look={C.child} pose={{...P.hug, hd: -10}} x={600} y={1240 - 120} h={240} facing={-1} t={f} face={{smile: 1, eye: 0}} />
            </Panel>
            <Panel i={2} sky="day">
              <Figure look={C.pro} pose={{...walkPose(f / 12, 0.3), a2: 60, e2: 30}} x={420} y={1240 - 205} h={420} t={f} face={{smile: 0.8}} />
              <Figure look={C.elder} pose={P.cane} x={600} y={1240 - 195} h={390} facing={-1} t={f} face={{smile: 0.8}} />
            </Panel>
            <Panel i={3} sky="dusk">
              <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 60%, rgba(255,190,90,0.35), rgba(0,0,0,0) 45%)'}} />
              <Diya x={740} y={1236} s={1.1} />
              <Figure look={C.pathik} pose={P.praySit} x={420} y={1240 - 150} h={420} t={f} face={{eye: 0, smile: 0.6}} />
            </Panel>
            <Panel i={4}>
              <Figure look={C.pro} pose={P.give} x={400} y={1240 - 205} h={420} t={f} face={{smile: 1}} nearItem={<g><ellipse cx="6" cy="2" rx="16" ry="5" fill="#EDE6DA" /><ellipse cx="6" cy="-1" rx="10" ry="4" fill="#E7B84A" /></g>} />
              <Figure look={C.poorChild} pose={P.reach} x={660} y={1240 - 120} h={240} facing={-1} t={f} face={{smile: 1}} />
            </Panel>
          </div>
        </MotionBlur>
      )}
      {!walk && f < tMean + 6 &&
        words.map(([w, t]) => {
          const o = rp(f, t - 2, t + 8) * (1 - rp(f, t + 26, t + 34));
          return o > 0 ? <Title key={w} text={w} y={520} size={128} o={o} /> : null;
        })}
      {final && (
        <AbsoluteFill style={{opacity: rp(f, tMean - 6, tMean + 4)}}>
          <SunriseLand t={1} sunY={k(f, [[tMean, 820], [tMean + 40, 780]])} />
          <Figure look={C.pathik} pose={blend(P.stand, P.cheer, rp(f, tMean, tMean + 16))} x={540} y={1360 - 150} h={300} t={f} face={{smile: 1}} />
          <Title text="प्रेम · सेवा · भक्ति · सत्कर्म" y={560} size={64} o={rp(f, tMean, tMean + 12)} spacing={2} />
          <Particles kind="gold" n={24} seed="s15f" />
        </AbsoluteFill>
      )}
      <Grade warm={0.5} />
      <Vignette o={0.55} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S16 REALITY (old age)
const Chandelier: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 160, top: y - 60, overflow: 'visible', opacity: o}} width={320} height={260}>
    <line x1="160" y1="-200" x2="160" y2="60" stroke="#B8902E" strokeWidth="5" />
    <path d="M30 120 Q160 200 290 120" stroke="#D8B04A" strokeWidth="8" fill="none" />
    <path d="M70 100 Q160 160 250 100" stroke="#D8B04A" strokeWidth="6" fill="none" />
    {[30, 90, 160, 230, 290].map((cx, i) => (
      <g key={i}>
        <circle cx={cx} cy={i % 2 ? 150 : 120} r="40" fill="rgba(255,220,150,0.25)" />
        <circle cx={cx} cy={i % 2 ? 150 : 120} r="10" fill="#FFE8B0" />
      </g>
    ))}
  </svg>
);

const PhotoFrame: React.FC<{x: number; y: number; w: number; h: number; kids?: number}> = ({x, y, w, h, kids = 2}) => (
  <svg style={{position: 'absolute', left: x, top: y}} width={w} height={h}>
    <rect width={w} height={h} rx="4" fill="#B8862E" />
    <rect x="8" y="8" width={w - 16} height={h - 16} fill="#E8D8B8" />
    {Array.from({length: kids + 2}).map((_, i) => {
      const cx = 8 + ((w - 16) / (kids + 3)) * (i + 1);
      const big = i < 2;
      return (
        <g key={i}>
          <circle cx={cx} cy={h * (big ? 0.4 : 0.52)} r={big ? 10 : 7} fill="#8A5A3A" />
          <rect x={cx - (big ? 11 : 8)} y={h * (big ? 0.48 : 0.58)} width={big ? 22 : 16} height={h * 0.35} rx="5" fill={['#3E6E7A', '#9E2F3A', '#E8B42A', '#5A8A3A'][i % 4]} />
        </g>
      );
    })}
  </svg>
);

const Luxury: React.FC<{f: number; sky: 'dusk' | 'night'; skyT: number; lamp: number; car?: boolean; children?: React.ReactNode}> = ({f, sky, skyT, lamp, car = true, children}) => (
  <Room wall="#5A4232" floor="#2E2018" sky="dusk" skyTo={sky} skyT={skyT} window={[560, 360, 440, 600]} floorY={1300} lamp={lamp} dark={skyT * 0.5}>
    {car && (
      <div style={{position: 'absolute', left: 600, top: 840, width: 360, height: 120, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 20, top: 20, opacity: 1 - skyT * 0.7}}>
          <CarSide s={0.9} c="#E0E0E8" />
        </div>
      </div>
    )}
    <Chandelier x={330} y={260} o={0.4 + lamp * 0.6} />
    <PhotoFrame x={90} y={560} w={190} h={140} />
    <PhotoFrame x={300} y={600} w={150} h={110} kids={1} />
    <WallClock x={420} y={460} r={50} speed={6} />
    <Sofa x={240} y={1240} w={460} c="#6A2A24" />
    {/* rug */}
    <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
      <ellipse cx="540" cy="1460" rx="460" ry="80" fill="#7A2E2A" opacity="0.7" />
      <ellipse cx="540" cy="1460" rx="400" ry="60" fill="none" stroke="#D8A84A" strokeWidth="4" opacity="0.6" />
    </svg>
    {children}
    <AbsoluteFill style={{background: `rgba(0,0,0,${skyT * 0.35})`}} />
  </Room>
);

export const EmReality: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tOne = at('एक');
  const tBut = at('तर');
  const tHome = at('घरमा');
  const tBut2 = at('तर', 2);
  const tWork = at('गर्न', 2);
  const tBut3 = at('तर', 3);
  const tMorning = at('बिहान');
  const seg = f < tOne - 4 ? 0 : f < tBut - 4 ? 1 : f < tHome - 4 ? 2 : f < tBut2 - 4 ? 3 : f < tWork - 4 ? 4 : f < tBut3 - 4 ? 5 : 6;
  const segStart = [0, tOne - 4, tBut - 4, tHome - 4, tBut2 - 4, tWork - 4, tBut3 - 4][seg];
  const local = f - segStart;
  const balance = Math.round(k(f, [[tOne, 4800000], [tOne + 50, 50000000]]));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seg === 0 && (
        <AbsoluteFill>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, #E88A4A, #8A3A3A 50%, #2A1414)'}} />
          <AbsoluteFill style={{background: 'radial-gradient(circle at 80% 30%, rgba(255,210,140,0.6), rgba(0,0,0,0) 45%)'}} />
          <FaceCU x={k(local, [[0, 520], [60, 500]])} y={900} s={k(local, [[0, 1.45], [60, 1.55]])} who={OLD_FACE} lookX={0.6} closed={0.2} joy={0.1} warm={0.8} />
        </AbsoluteFill>
      )}
      {seg === 1 && (
        <AbsoluteFill>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3A2A22, #0C0806 75%)'}} />
          <div style={{position: 'absolute', inset: 0, transform: `scale(${k(local, [[0, 1], [80, 1.1]])})`, transformOrigin: '50% 45%'}}>
            <Phone x={540 + wob(f * 5, 3) * 3} y={820 + wob(f * 5, 5) * 3} s={2.1} glow={1}>
              <div style={{fontFamily: "'Mukta'", color: '#E8EEF4', textAlign: 'center', paddingTop: 120}}>
                <div style={{fontSize: 38, opacity: 0.7}}>बैंक खाता</div>
                <div style={{fontSize: 30, opacity: 0.5, marginTop: 10}}>उपलब्ध ब्यालेन्स</div>
                <div style={{fontSize: 52, fontWeight: 800, color: '#7EE2A0', marginTop: 30}}>रु. {toDev(balance.toLocaleString('en-IN'))}</div>
              </div>
            </Phone>
            {/* old, trembling hands holding the phone */}
            <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
              <g transform={`translate(${wob(f * 5, 3) * 3} ${wob(f * 5, 5) * 3})`}>
                <path d="M-40 1920 L250 1240 L330 1290 L120 1920 Z" fill="#E9DEC8" />
                <path d="M1120 1920 L830 1240 L750 1290 L960 1920 Z" fill="#E9DEC8" />
                <ellipse cx="300" cy="1230" rx="70" ry="90" fill="#B07E58" />
                <ellipse cx="780" cy="1230" rx="70" ry="90" fill="#B07E58" />
                {[0, 1, 2].map((i) => <rect key={i} x={318} y={1080 + i * 50} width="80" height="34" rx="17" fill="#A8744E" />)}
                {[0, 1, 2].map((i) => <rect key={i} x={682} y={1080 + i * 50} width="80" height="34" rx="17" fill="#A8744E" />)}
                <path d="M270 1180 q20 10 40 0 M270 1210 q20 10 40 0 M770 1180 q20 10 40 0" stroke="#7E5434" strokeWidth="3" fill="none" />
              </g>
            </svg>
          </div>
        </AbsoluteFill>
      )}
      {seg === 2 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${k(local, [[0, 1.05], [80, 1.18]])})`, transformOrigin: '72% 45%'}}>
          <Luxury f={f} sky="dusk" skyT={0} lamp={0.6}>
            <WallClock x={420} y={460} r={50} speed={40} />
            <Figure look={C.pathikOld} pose={{...P.sit, hd: 14, sp: 10}} x={330} y={1180} h={400} t={f} face={{eye: 0.6, brow: 0.3}} />
          </Luxury>
        </div>
      )}
      {seg === 3 && (
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${k(local, [[0, 120], [70, -120]])}px) scale(1.25)`, transformOrigin: '50% 45%'}}>
          <Luxury f={f} sky="dusk" skyT={0.15} lamp={0.8}>
            <Figure look={C.pathikOld} pose={{...P.sit, hd: 14, sp: 10}} x={330} y={1180} h={400} t={f} face={{eye: 0.6, brow: 0.3}} />
          </Luxury>
        </div>
      )}
      {seg === 4 && (() => {
        // tries to stand with the cane, sinks back once, then rises only half way
        const tryA = rp(local, 4, 30) * (1 - rp(local, 34, 48));
        const tryB = rp(local, 56, 90) * 0.75;
        const up = Math.max(tryA * 0.7, tryB);
        const pose: Pose = blend(P.sit, P.cane, up);
        return (
          <div style={{position: 'absolute', inset: 0, transform: 'scale(1.35)', transformOrigin: '32% 62%'}}>
            <Luxury f={f} sky="dusk" skyT={0.3} lamp={0.7} car={false}>
              <Figure look={C.pathikOld} pose={{...pose, sp: pose.sp + wob(f * 4, 2) * 3}} x={330 + up * 40} y={1180 - up * 25} h={400} t={f} face={{eye: 0.8, brow: 1, mouth: 0.25 * up, sweat: up * 0.6}} nearItem={<line x1="0" y1="0" x2={2} y2={46 * (0.7 + up * 0.3)} stroke="#5A3A1E" strokeWidth="8" strokeLinecap="round" />} />
            </Luxury>
          </div>
        );
      })()}
      {seg === 5 && (
        <AbsoluteFill>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, #3A2A20, #1A120C)'}} />
          {/* desk with the unfinished diary */}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <rect x="0" y="1060" width="1080" height="860" fill="#4A2E1C" />
            <rect x="0" y="1060" width="1080" height="12" fill="#6A4630" />
            <g transform="translate(540 1000) rotate(-4)">
              <rect x="-330" y="-300" width="660" height="440" rx="10" fill="#EFE4CC" />
              <line x1="0" y1="-300" x2="0" y2="140" stroke="#C8B898" strokeWidth="4" />
              {Array.from({length: 7}).map((_, i) => {
                const done = i < 2;
                const vis = rp(local, i * 5, i * 5 + 6);
                return (
                  <g key={i} opacity={vis}>
                    <rect x="-300" y={-260 + i * 56} width="24" height="24" rx="3" fill="none" stroke="#6A5A48" strokeWidth="3" />
                    {done && <path d={`M-296 ${-248 + i * 56} l8 8 l14 -16`} stroke="#3A7A3A" strokeWidth="4" fill="none" />}
                    <rect x="-262" y={-252 + i * 56} width={180 + random(`dl${i}`) * 80} height="8" rx="4" fill="#9A8A70" />
                    <rect x="30" y={-252 + i * 56} width={120 + random(`dr${i}`) * 140} height="8" rx="4" fill="#B8A88A" opacity="0.6" />
                  </g>
                );
              })}
              <rect x="120" y="60" width="160" height="10" rx="5" fill="#1A1A1A" transform="rotate(-30 200 65)" />
            </g>
          </svg>
          <Title text="बाँकी काम..." x={540} y={560} size={72} c="#FFFFFF" o={rp(local, 10, 24)} glow={false} />
          <Calendar x={180} y={300} s={0.7} page={local / 3} />
          <WallClock x={880} y={300} r={70} speed={20} />
          <Grade warm={0.4} />
        </AbsoluteFill>
      )}
      {seg === 6 && (() => {
        const night = rp(local, 0, 70);
        const lamp = 1 - rp(local, 30, 90);
        return (
          <AbsoluteFill>
            <div style={{position: 'absolute', inset: 0, transform: `scale(${k(local, [[0, 1.0], [100, 1.12]])})`, transformOrigin: '70% 40%'}}>
              <Luxury f={f} sky="night" skyT={night} lamp={lamp * 0.8} car={false}>
                <Figure look={C.pathikOld} pose={{...P.cane, hd: -6}} x={660} y={1300 - 200} h={400} t={f} face={{eye: 0.7}} dim={night * 0.6} nearItem={<line x1="0" y1="0" x2={2} y2={46} stroke="#5A3A1E" strokeWidth="8" strokeLinecap="round" />} />
              </Luxury>
            </div>
            <FadeBlack out={[segStart + 78, segStart + 104]} />
          </AbsoluteFill>
        );
      })()}
      <Grade warm={seg === 6 ? 0 : 0.35} cold={seg === 6 ? 0.4 : 0} />
      <Vignette o={0.65} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S17 PATHS (diagonal split)
export const EmPaths: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tEarn = at('कमाउने');
  const tNot = at('होइन');
  const tGive = at('दिने');
  const tMake = at('बनाउनुहोस्');
  // diagonal divider: left edge y = d1, right edge y = d2. Warm side takes over after "दिने".
  const take = rp(f, tGive, tMake + 6);
  const d1 = k(f, [[0, 1180], [tGive, 1180]]) * (1 - take) - 300 * take;
  const d2 = k(f, [[0, 700], [tGive, 700]]) * (1 - take) - 300 * take;
  const coldDim = rp(f, tNot, tNot + 14);
  const warm = 0.6 + rp(f, tGive - 4, tGive + 10) * 0.6;
  const stacks = Math.min(5, Math.floor(rp(f, tEarn - 10, tNot, (t) => t) * 5) + 1);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* WARM path (lower right): working and giving */}
      <AbsoluteFill>
        <Sky mood="dawn" to="gold" t={0.8} />
        <Sun x={880} y={1060} r={90} glow={warm} />
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
          <path d="M0 1340 C300 1300 700 1320 1080 1290 L1080 1920 L0 1920 Z" fill="#4A3A26" />
        </svg>
        <Figure look={C.pro} pose={blend(P.stand, P.give, rp(f, 10, 30))} x={480} y={1330 - 205} h={420} t={f} face={{smile: 1}} nearItem={<g><ellipse cx="6" cy="2" rx="16" ry="5" fill="#EDE6DA" /><ellipse cx="6" cy="-1" rx="10" ry="4" fill="#E7B84A" /></g>} />
        <Figure look={C.poorChild} pose={blend(P.stand, P.reach, rp(f, 20, 40))} x={720} y={1330 - 120} h={240} facing={-1} t={f} face={{smile: rp(f, 40, 60)}} />
        <AbsoluteFill style={{background: `radial-gradient(circle at 60% 60%, rgba(255,200,100,${0.25 * warm}), rgba(0,0,0,0) 50%)`}} />
        <Particles kind="gold" n={20} seed="s17w" o={warm * 0.8} />
        <Title text="दिने यात्रा" x={740} y={1500 - 0 * take} size={70} o={rp(f, tGive, tGive + 10)} />
      </AbsoluteFill>
      {/* COLD path (upper left): only earning, alone */}
      <AbsoluteFill style={{clipPath: `polygon(0 0, 1080px 0, 1080px ${d2}px, 0 ${d1}px)`, filter: `saturate(${1 - coldDim * 0.8}) brightness(${1 - coldDim * 0.35})`}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #1A2230, #0C1018)'}} />
        <WallClock x={860} y={240} r={60} speed={30} />
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
          <rect x="0" y="780" width="1080" height="1140" fill="#161C26" />
        </svg>
        {Array.from({length: stacks}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 420 + (i % 3) * 80, top: 610 - Math.floor(i / 3) * 50}}>
            <MoneyStack s={0.5} />
          </div>
        ))}
        <Desk x={540} y={700} w={340} />
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}><rect x="170" y="640" width="120" height="16" rx="4" fill="#2A3240" /><rect x="220" y="656" width="14" height="124" fill="#222A36" /><rect x="160" y="500" width="16" height="156" rx="4" fill="#2A3240" /></svg>
        <Figure look={C.biz} pose={{...P.type, hd: 14}} x={230} y={620} h={420} t={f} face={{eye: 0.6, brow: 0.6}} />
        <Title text="केवल कमाउने यात्रा" x={360} y={280} size={58} c="#C8D0DC" o={rp(f, tEarn - 4, tEarn + 8)} glow={false} w={620} />
      </AbsoluteFill>
      {/* divider line */}
      <svg style={{position: 'absolute', left: 0, top: 0, opacity: 1 - take}} width={1080} height={1920}>
        <line x1="0" y1={d1} x2="1080" y2={d2} stroke="#F3CF7A" strokeWidth="5" opacity="0.8" />
      </svg>
      <Vignette o={0.55} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S18 ENDING (back to the cliff)
export const EmEnding: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tBut = at('तर');
  const tNobody = at('कसैलाई');
  const tHow = at('कति');
  const inRoot = f >= tBut - 2 && f < tNobody;
  const cam = camPath(f, [
    [0, {x: 600, y: 1460, z: 2.5}],
    [tBut - 30, {x: 590, y: 1540, z: 1.8}],
    [tBut - 2, {x: 560, y: 1000, z: 2.4}],
    [tNobody, {x: 580, y: 1700, z: 1.3}],
    [tNobody + 40, {x: 560, y: 2300, z: 0.46}],
  ]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {!inRoot && (
        <MotionBlur amount={cam.blur}>
          <World cam={cam}>
            <CliffWorld
              mood="gold"
              moodTo="dusk"
              moodT={rp(f, tNobody, tNobody + 40)}
              swing={swingAt(f, 1.4)}
              pose={{...P.hang, hd: -30}}
              face={{smile: 1, eye: 0.7}}
              strength={0.14}
              chewW={f / 1.6}
              chewB={f / 1.6 + 1.6}
              hive={1}
              hiveGlow={1}
              extraDrops={1}
              drop={{form: rp(f, 0, 60), y: 0}}
              warm={0.7}
              sunY={560}
            />
          </World>
        </MotionBlur>
      )}
      {inRoot && (
        <AbsoluteFill style={{opacity: rp(f, tBut - 2, tBut + 6)}}>
          <RootBackdrop />
          <div style={{position: 'absolute', inset: 0, transform: `scale(${k(f, [[tBut, 1.1], [tNobody, 1.35]])})`, transformOrigin: '50% 48%'}}>
            <RootCU strength={0.12} chewW={f / 1.5} chewB={f / 1.5 + 1.5} turnW={0.5 + Math.sin(f / 9) * 0.5} />
          </div>
          <Title text="लहरा कति बाँकी?" y={360} size={74} c="#FFFFFF" o={rp(f, tHow, tHow + 10)} glow={false} />
          <AbsoluteFill style={{background: `rgba(90,0,0,${Math.max(0, Math.sin(f / 5)) ** 8 * 0.16})`}} />
          <Grade cold={0.5} />
        </AbsoluteFill>
      )}
      <Grade warm={inRoot ? 0 : 0.35} />
      <Vignette o={0.6} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S19 FINAL
export const EmFinal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSamay = at('समय');
  const tChhaina = at('छैन');
  const tHami = at('हामी');
  const fadeAll = 1 - rp(f, 238, 266);
  const line1 = rp(f, tSamay - 2, tSamay + 18) * (1 - rp(f, tHami - 4, tHami + 10) * 0.55);
  const line2 = rp(f, tHami - 2, tHami + 16);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < 70 && (
        <AbsoluteFill>
          <World cam={{x: 560, y: k(f, [[0, 2300], [70, 2200]]), z: k(f, [[0, 0.46], [70, 0.36]])}}>
            <CliffWorld mood="dusk" swing={swingAt(f, 1)} pose={{...P.hang, hd: -20}} face={{smile: 0.6}} strength={0.12} chewW={f / 2} chewB={f / 2 + 1.5} hive={1} hiveGlow={0.6} warm={0.3} sunY={k(f, [[0, 600], [70, 820]])} night={rp(f, 10, 70) * 0.6} />
          </World>
          <FadeBlack out={[16, 62]} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{opacity: fadeAll}}>
        <div
          style={{
            position: 'absolute',
            left: 60,
            width: 960,
            top: 760,
            textAlign: 'center',
            fontFamily: SERIF,
            fontSize: 70,
            color: '#FFFFFF',
            opacity: line1,
            textShadow: '0 0 20px rgba(255,255,255,0.25)',
            transform: `translateY(${k(f, [[tHami - 4, 0], [tHami + 14, -40]])}px)`,
          }}
        >
          समय बितिरहेको मात्र छैन...
        </div>
        <div
          style={{
            position: 'absolute',
            left: 40,
            width: 1000,
            top: 940,
            textAlign: 'center',
            fontFamily: SERIF,
            fontSize: 112,
            color: '#F3CF7A',
            opacity: line2,
            transform: `scale(${0.94 + line2 * 0.06})`,
            textShadow: `0 0 ${30 + Math.sin(f / 12) * 6}px rgba(243,207,122,0.5), 0 4px 18px rgba(0,0,0,0.9)`,
          }}
        >
          हामी बितिरहेका छौँ।
        </div>
        {/* a few dust motes in the dark */}
        <Particles kind="dust" n={10} seed="s19" o={0.35 * rp(f, tChhaina, tChhaina + 30)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};


