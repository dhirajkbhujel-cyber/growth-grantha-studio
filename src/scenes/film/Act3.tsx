import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useAt} from '../../components/story/kit';
import {HoneyDrop, Mouse, Python, Tiger} from '../../components/film/Animals';
import {Figure, FILM_CAST, P, blend, walkPose, type FLook, type Pose} from '../../components/film/Figure';
import {FaceCU, WHO} from '../../components/film/FaceCU';
import {FadeBlack, Grade, k, Moon, Particles, rp, Sky, Stars, Sun, Vignette, wob} from '../../components/film/kit';
import {Applause, Calendar, CarSide, Desk, HouseBig, Laptop, MoneyStack, Phone, PromoLetter, Room, Sofa, Table, Title, Trophy, WallClock} from '../../components/film/Sets';

const C = FILM_CAST;
const Sil: React.FC<{children: React.ReactNode; glow?: string; o?: number}> = ({children, glow = 'rgba(243,207,122,0.8)', o = 1}) => (
  <div style={{position: 'absolute', inset: 0, filter: `brightness(0) drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 2px ${glow})`, opacity: o}}>{children}</div>
);
const Stage: React.FC<{tint?: string}> = ({tint = '#0C1220'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${tint}, #000 75%)`}} />
);

// ===================================================================================== S09 MEANING (symbols)
export const EmMeaning: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tKaal = at('काल');
  const tPy = at('अजिङ्गर');
  const tMrityu = at('मृत्यु');
  const tVine = at('लहरा');
  const tAayu = at('आयु');
  const tWhite = at('सेतो');
  const tDin = at('दिन');
  const tBlack = at('कालो');
  const tRaat = at('रात');
  const tCycle = at('जसले');
  const seg = f < tPy - 4 ? 0 : f < tVine - 4 ? 1 : f < tWhite - 4 ? 2 : f < tBlack - 4 ? 3 : f < tCycle - 4 ? 4 : 5;
  const segIn = (a: number) => rp(f, a - 4, a + 10);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seg === 0 && (
        <>
          <Stage />
          {/* giant clock dial appears behind the running tiger: the tiger is time */}
          <svg style={{position: 'absolute', left: 0, top: 0, opacity: rp(f, 30, tKaal)}} width={1080} height={1920}>
            <circle cx="540" cy="900" r="430" stroke="rgba(243,207,122,0.5)" strokeWidth="4" fill="none" />
            {Array.from({length: 12}).map((_, i) => (
              <line key={i} x1="540" y1="490" x2="540" y2="530" stroke="rgba(243,207,122,0.7)" strokeWidth="6" transform={`rotate(${i * 30} 540 900)`} />
            ))}
            <line x1="540" y1="900" x2="540" y2="520" stroke="rgba(243,207,122,0.8)" strokeWidth="8" strokeLinecap="round" transform={`rotate(${f * 4} 540 900)`} />
            <line x1="540" y1="900" x2="540" y2="640" stroke="rgba(243,207,122,0.8)" strokeWidth="12" strokeLinecap="round" transform={`rotate(${f * 0.4} 540 900)`} />
          </svg>
          <Sil>
            <Tiger x={((f * 9) % 1700) - 300} y={1180} s={1.1} gait="run" ph={f / 2.4} />
          </Sil>
          {/* its long shadow */}
          <div style={{position: 'absolute', left: 0, top: 1190, width: 1080, height: 10, background: 'linear-gradient(90deg, rgba(243,207,122,0), rgba(243,207,122,0.6), rgba(243,207,122,0))'}} />
          <Title text="बाघ = काल" y={1380} size={96} o={segIn(tKaal)} />
        </>
      )}
      {seg === 1 && (
        <>
          <Stage tint="#160C10" />
          {/* hourglass with sand running out, the python coiled around its base */}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <g transform="translate(540 820)">
              <path d="M-150 -300 L150 -300 L20 0 L150 300 L-150 300 L-20 0 Z" fill="rgba(200,220,255,0.08)" stroke="rgba(243,207,122,0.8)" strokeWidth="6" />
              <path d={`M${-120 * (1 - rp(f, tPy, 240) * 0.8)} ${-280 + rp(f, tPy, 240) * 230} L${120 * (1 - rp(f, tPy, 240) * 0.8)} ${-280 + rp(f, tPy, 240) * 230} L10 -10 L-10 -10 Z`} fill="#E8C47A" />
              <line x1="0" y1="0" x2="0" y2="290" stroke="#E8C47A" strokeWidth="4" strokeDasharray="6 10" strokeDashoffset={-f * 4} />
              <path d={`M-140 290 Q0 ${290 - 40 - rp(f, tPy, 240) * 120} 140 290 Z`} fill="#E8C47A" />
              <rect x="-180" y="-330" width="360" height="30" rx="8" fill="#6A4630" />
              <rect x="-180" y="300" width="360" height="30" rx="8" fill="#6A4630" />
            </g>
          </svg>
          <Sil glow="rgba(220,90,90,0.7)">
            <Python x={540} y={1250} s={1.3} open={k(f, [[tPy, 0.1], [tMrityu, 0.9]])} sway={f / 18} rise={k(f, [[tPy, 0.3], [tPy + 30, 1]])} />
          </Sil>
          <Title text="अजिङ्गर = मृत्यु" y={1420} size={96} o={segIn(tMrityu)} />
        </>
      )}
      {seg === 2 && (
        <>
          <Stage tint="#0C1A12" />
          {/* the vine becomes a timeline of a life */}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <path d={`M60 ${1100} C300 ${1100 - 30 * (1 - rp(f, tVine, tVine + 20))} 700 ${1100 + 30 * (1 - rp(f, tVine, tVine + 20))} 1020 1100`} stroke="#4F7A36" strokeWidth="16" fill="none" strokeLinecap="round" />
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={180 + i * 240} cy={1100} r={14} fill="#F3CF7A" opacity={rp(f, tVine + 8 + i * 8, tVine + 16 + i * 8)} />
            ))}
          </svg>
          {[C.child, {...C.pro, hairStyle: 'side'} as FLook, C.biz, C.pathikOld].map((l, i) => (
            <div key={i} style={{opacity: rp(f, tVine + 8 + i * 8, tVine + 18 + i * 8)}}>
              <Sil glow="rgba(160,230,150,0.7)">
                <Figure look={l} pose={i === 3 ? P.cane : walkPose(f / 6 + i)} x={180 + i * 240} y={1100 - (l.kid ? 100 : i === 3 ? 170 : 190)} h={l.kid ? 200 : i === 3 ? 330 : 380} />
              </Sil>
            </div>
          ))}
          {['बाल्यकाल', 'युवावस्था', 'प्रौढ', 'बुढेसकाल'].map((t, i) => (
            <Title key={t} text={t} x={180 + i * 240} y={1170} size={34} c="#CFE8C0" w={240} o={rp(f, tVine + 12 + i * 8, tVine + 22 + i * 8)} glow={false} />
          ))}
          <Title text="लहरा = आयु" y={1420} size={96} o={segIn(tAayu)} />
        </>
      )}
      {seg === 3 && (
        <>
          <AbsoluteFill style={{opacity: rp(f, tDin - 16, tDin + 6)}}>
            <Sky mood="dawn" to="day" t={rp(f, tDin, tBlack)} />
            <Sun x={540} y={k(f, [[tDin - 16, 1200], [tBlack, 820]])} r={130} />
          </AbsoluteFill>
          <div style={{opacity: 1 - rp(f, tDin - 16, tDin)}}>
            <Stage />
            <Mouse x={540} y={960} s={3} c="white" glow="rgba(255,255,255,0.9)" chew={f / 1.5} />
          </div>
          <Title text="सेतो मुसा = दिन" y={1420} size={96} o={segIn(tDin)} c="#FFFFFF" />
        </>
      )}
      {seg === 4 && (
        <>
          <AbsoluteFill style={{opacity: rp(f, tRaat - 16, tRaat + 6)}}>
            <Sky mood="night" />
            <Stars n={110} h={1400} />
            <Moon x={540} y={k(f, [[tRaat - 16, 1100], [tCycle, 800]])} r={110} />
          </AbsoluteFill>
          <div style={{opacity: 1 - rp(f, tRaat - 16, tRaat)}}>
            <Stage tint="#10141E" />
            <Mouse x={540} y={960} s={3} c="black" glow="rgba(150,170,255,0.8)" chew={f / 1.5} facing={-1} />
          </div>
          <Title text="कालो मुसा = रात" y={1420} size={96} o={segIn(tRaat)} c="#DDE6FF" />
        </>
      )}
      {seg === 5 && <DayNight f0={tCycle - 4} f={f} end={507} />}
      <Vignette o={0.8} />
    </AbsoluteFill>
  );
};

/** rapid day/night cycles while a life walks along a shrinking vine */
const DayNight: React.FC<{f0: number; f: number; end: number}> = ({f0, f, end}) => {
  const t = (f - f0) / (end - f0);
  const cyc = ((f - f0) % 36) / 36; // one day = 36 frames
  const day = Math.sin(cyc * Math.PI * 2) * 0.5 + 0.5;
  const looks = [C.child, C.pro, C.biz, C.pathikOld];
  const li = Math.min(3, Math.floor(t * 4));
  const vineLen = 1 - t * 0.8;
  return (
    <AbsoluteFill>
      <Sky mood="night" to="day" t={day} />
      <Stars n={80} h={1000} o={1 - day} />
      <Sun x={540 + Math.cos(cyc * Math.PI * 2 + Math.PI) * 420} y={900 - Math.sin(cyc * Math.PI * 2) * 600} r={70} glow={day} />
      <Moon x={540 + Math.cos(cyc * Math.PI * 2) * 420} y={900 + Math.sin(cyc * Math.PI * 2) * 600} r={50} />
      <AbsoluteFill style={{background: `rgba(0,0,0,${0.15 + (1 - day) * 0.35})`}} />
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        <rect x="0" y="1300" width="1080" height="620" fill="#1A1410" />
        <path d={`M80 1300 L${80 + 920 * vineLen} 1300`} stroke="#4F7A36" strokeWidth="18" strokeLinecap="round" />
      </svg>
      <Mouse x={100 + 920 * vineLen - 20} y={1290} s={0.9} c={day > 0.5 ? 'white' : 'black'} chew={f / 1.4} facing={-1} />
      <Figure look={looks[li]} pose={li === 3 ? P.cane : walkPose(f / 5)} x={140 + t * 560} y={1300 - (looks[li].kid ? 100 : li === 3 ? 160 : 190)} h={looks[li].kid ? 200 : li === 3 ? 330 : 380} t={f} shadow />
      <Title text="दिन + रात = घट्दो आयु" y={1520} size={58} c="#F3CF7A" o={rp(f, f0 + 30, f0 + 50)} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S10 MODERN HONEY
const ITEMS = ['money', 'promo', 'house', 'car', 'trophy'] as const;
export const EmModern: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tTemp = at('क्षणिक');
  const tMoney = at('पैसा');
  const tPromo = at('पदोन्नतिको');
  const tHouse = at('घर');
  const tCar = at('गाडी');
  const tFame = at('मानसम्मान');
  const tAll = at('यी');
  const times = [tMoney, tPromo, tHouse, tCar, tFame];
  let cur = -1;
  times.forEach((t, i) => {
    if (f >= t - 6) cur = i;
  });
  const local = cur >= 0 ? f - (times[cur] - 6) : 0;
  const pop = rp(local, 0, 10);
  const collapse = rp(f, tAll, tAll + 24);
  const strength = 1 - Math.max(0, cur + 1) * 0.15 - collapse * 0.1;
  const flicker = f > tTemp && f < tTemp + 30 ? 0.6 + 0.4 * Math.abs(Math.sin(f * 0.9)) : 1;
  const item = (i: number) => {
    switch (ITEMS[i]) {
      case 'money':
        return <MoneyStack s={1.4} />;
      case 'promo':
        return <PromoLetter s={1.25} />;
      case 'house':
        return <HouseBig s={1.25} />;
      case 'car':
        return <CarSide s={1.1} />;
      default:
        return <Trophy s={1.3} />;
    }
  };
  const person: [FLook, Pose][] = [
    [C.pro, P.cheer],
    [C.pro, blend(P.stand, P.cheer, 0.6)],
    [C.wife, P.cheer],
    [C.biz, P.give],
    [C.pro, P.cheer],
  ];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3A2A12, #0A0704 70%)'}} />
      {cur < 0 && (
        <>
          <HoneyDrop x={540 + wob(f, 1) * 10} y={800 + Math.sin(f / 20) * 14} r={90 * (cur < 0 ? 1 : 0)} glow={1.2 * flicker} />
          <Particles kind="gold" n={34} seed="g10" />
        </>
      )}
      {cur >= 0 && collapse < 1 && (
        <>
          {/* the drop morphs into the item */}
          {local < 10 && <HoneyDrop x={540} y={760} r={70 * (1 - pop)} glow={1} />}
          <div style={{position: 'absolute', left: 540, top: 760, transform: `translate(-50%, -50%) scale(${pop * (1 - collapse)})`, filter: 'drop-shadow(0 0 40px rgba(255,200,90,0.5))'}}>{item(cur)}</div>
          <Figure look={person[cur][0]} pose={blend(P.stand, person[cur][1], rp(local, 6, 16))} x={540} y={1240 + 160 * collapse} h={420} face={{smile: 1, eye: 0.9}} t={f} opacity={1 - collapse} />
          {cur === 4 && <Applause o={rp(local, 4, 14) * (1 - collapse)} />}
        </>
      )}
      {collapse > 0 && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <HoneyDrop key={i} x={180 + i * 180} y={k(f, [[tAll, 760], [tAll + 24, 900], [494, 1100 + i * 20]])} r={34} glow={1} form={collapse} />
          ))}
        </>
      )}
      {/* the vine on the right edge: the mice never stop */}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        <path d="M940 -20 L940 1920" stroke="#2F4A22" strokeWidth={10 + strength * 10} />
        <path d="M940 -20 L940 1920" stroke="#5E7F3A" strokeWidth={4 + strength * 4} strokeDasharray="16 10" />
      </svg>
      <Mouse x={900} y={330} s={0.8} c="white" chew={f / 1.4} />
      <Mouse x={980} y={330} s={0.8} c="black" chew={f / 1.4 + 1.5} facing={-1} />
      {cur >= 0 && local > 14 && local < 30 && <div style={{position: 'absolute', left: 870, top: 240, width: 140, height: 140, borderRadius: '50%', boxShadow: '0 0 40px rgba(255,80,80,0.6)', border: '3px solid rgba(255,120,120,0.7)'}} />}
      <Grade warm={0.6} />
      <Vignette o={0.8} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S11 FORGET (three panels)
export const EmForget: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tBusy = at('व्यस्त');
  const tPurpose = at('वास्तविक');
  const age = rp(f, 40, 180);
  const balance = Math.round(k(f, [[0, 120000], [186, 9800000]]));
  const panel = (y: number, children: React.ReactNode) => (
    <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 630, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: -640, width: 1080, height: 1920}}>{children}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {panel(0,
        <Room wall="#1E2430" floor="#14181E" sky="night" window={[640, 700, 360, 380]} floorY={1220} dark={0.2}>
          <WallClock x={200} y={760} r={60} speed={30} />
          <Desk x={420} y={1080} w={520} />
          <Laptop x={470} y={1080} s={1.2} open={1} glow={1} />
          <Figure look={C.pro} pose={P.type} x={260} y={1000} h={420} face={{eye: 0.7}} t={f} />
          {/* golden drops dropping into a jar on the desk */}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <rect x="600" y="990" width="70" height="90" rx="12" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" strokeWidth="3" />
            <rect x="604" y={1080 - age * 80} width="62" height={age * 80} rx="8" fill="#F2A51A" />
          </svg>
          {[0, 1].map((i) => {
            const c = ((f + i * 20) % 40) / 40;
            return <HoneyDrop key={i} x={635} y={880 + c * 120} r={9} glow={0.6} />;
          })}
          <Phone x={800} y={1010} s={0.42} buzz={f > tBusy ? 1 : 0} rot={-80}>
            <div style={{color: '#fff', fontFamily: "'Mukta'", fontSize: 40, textAlign: 'center', paddingTop: 60, transform: 'rotate(80deg)', opacity: f > tBusy ? 1 : 0}}>आमा</div>
          </Phone>
          {f > tBusy && <Title text="३ मिस्ड कल · आमा" x={790} y={890} size={34} c="#FF8A8A" w={420} glow={false} />}
        </Room>,
      )}
      {panel(645,
        <Room wall="#4A3A2E" floor="#2E2018" sky="dusk" skyTo="night" skyT={age} window={[700, 720, 300, 300]} floorY={1220} lamp={0.8}>
          <Calendar x={150} y={800} s={0.8} page={age * 9} />
          <Table x={450} y={1060} w={460} food covered />
          <Figure look={{...C.father, hair: age > 0.5 ? '#F2F2F2' : '#BDBDBD'}} pose={P.sit} x={330} y={1060} h={400} face={{eye: 0.8, brow: 0.3}} t={f} dim={age * 0.3} />
          <Figure look={{...C.mother, hair: age > 0.5 ? '#F2F2F2' : '#9A9A9A'}} pose={P.sit} x={600} y={1060} h={380} facing={-1} face={{eye: 0.8, brow: 0.4}} t={f} dim={age * 0.3} />
          {/* child waiting by the door */}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <rect x="880" y="820" width="170" height="400" fill="#2A1E16" />
            <rect x="892" y="832" width="146" height="388" fill="#6A4630" />
            <circle cx="1020" cy="1030" r="8" fill="#E8B42A" />
          </svg>
          <Figure look={C.child} pose={P.stand} x={840} y={1120} h={230} facing={1} face={{eye: 0.9, brow: 0.5}} t={f} />
        </Room>,
      )}
      {panel(1290,
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #14161A, #0A0B0D)'}}>
          <div style={{position: 'absolute', left: 0, top: 640, width: 1080, height: 630}}>
            {/* wrist watch */}
            <svg style={{position: 'absolute', left: 80, top: 10}} width={300} height={300} viewBox="-150 -150 300 300">
              <rect x="-50" y="-150" width="100" height="300" rx="20" fill="#2A2A2E" />
              <circle r="110" fill="#C9B07A" />
              <circle r="96" fill="#101216" />
              {Array.from({length: 12}).map((_, i) => (
                <line key={i} x1="0" y1="-84" x2="0" y2="-72" stroke="#C9B07A" strokeWidth="5" transform={`rotate(${i * 30})`} />
              ))}
              <line x1="0" y1="0" x2="0" y2="-52" stroke="#EEE" strokeWidth="7" strokeLinecap="round" transform={`rotate(${f * 3})`} />
              <line x1="0" y1="0" x2="0" y2="-78" stroke="#EEE" strokeWidth="4" strokeLinecap="round" transform={`rotate(${f * 36})`} />
            </svg>
            {/* bank balance */}
            <div style={{position: 'absolute', left: 420, top: 40, width: 600, fontFamily: "'Mukta'", color: '#9FD8B0'}}>
              <div style={{fontSize: 34, opacity: 0.8}}>बैंक ब्यालेन्स</div>
              <div style={{fontSize: 66, fontWeight: 800, color: '#7EE2A0', lineHeight: 1.2}}>रु. {balance.toLocaleString('en-IN').replace(/[0-9]/g, (d) => '०१२३४५६७८९'[Number(d)])}</div>
              <div style={{fontSize: 30, color: '#FF9A9A', opacity: rp(f, tPurpose, tPurpose + 10)}}>परिवारसँगको समय: घट्दै...</div>
            </div>
          </div>
        </AbsoluteFill>,
      )}
      <div style={{position: 'absolute', left: 0, top: 632, width: 1080, height: 12, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, top: 1277, width: 1080, height: 12, background: '#000'}} />
      <Grade cold={0.3} />
      <Vignette o={0.6} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S12 LESSON
export const EmLesson: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tBut = at('तर');
  const tEarn = at('पैसा');
  const tBut2 = at('तर', 2);
  const tLose = at('गुमाउन');
  const tGood = at('सफल');
  const tKind = at('असल');
  const phase = f < tBut - 2 ? 'joy' : f < tEarn - 2 ? 'absent' : f < tBut2 + 30 ? 'office' : f < tGood - 4 ? 'home' : 'help';
  const ghost = rp(f, tBut + 10, tBut + 60);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {(phase === 'joy' || phase === 'absent') && (
        <Room wall="#6A5240" floor="#3E2C20" sky="gold" window={[620, 420, 380, 500]} floorY={1400} lamp={1}>
          <Sofa x={460} y={1340} w={640} />
          <Figure look={C.pro} pose={phase === 'absent' ? P.type : P.sit} x={360} y={1180} h={420} face={phase === 'absent' ? {eye: 0.75} : {smile: 1}} t={f} />
          {phase === 'absent' && <Laptop x={470} y={1170} s={1} glow={1.4} screen={<circle cx="0" cy="-80" r="20" fill="#F2A51A" />} />}
          <div style={{opacity: phase === 'absent' ? 1 - ghost * 0.75 : 1}}>
            <Figure look={C.wife} pose={P.sit} x={560} y={1180} h={400} facing={-1} face={{smile: phase === 'absent' ? 0 : 1, brow: phase === 'absent' ? 0.5 : 0}} t={f} />
            <Figure look={C.child} pose={phase === 'absent' ? P.stand : P.cheer} x={700} y={phase === 'absent' ? 1290 : 1270} h={230} facing={-1} face={{smile: phase === 'absent' ? 0 : 1}} t={f} />
          </div>
          {phase === 'joy' && <Particles kind="gold" n={20} seed="l12" />}
        </Room>
      )}
      {phase === 'office' && (
        <Room wall="#2A303A" floor="#1A1E24" sky="dusk" window={[640, 500, 360, 420]} floorY={1400}>
          <WallClock x={200} y={600} r={60} />
          <Desk x={460} y={1240} w={560} />
          <Laptop x={520} y={1240} s={1.3} open={1 - rp(f, tBut2, tBut2 + 14)} glow={1} />
          <Figure
            look={C.pro}
            pose={f < tBut2 ? P.type : blend(P.type, P.stand, rp(f, tBut2 + 14, tBut2 + 28))}
            x={300}
            y={f < tBut2 + 14 ? 1160 : k(f, [[tBut2 + 14, 1160], [tBut2 + 28, 1196]])}
            h={420}
            face={f < tBut2 ? {eye: 0.7} : {smile: 0.8}}
            t={f}
          />
        </Room>
      )}
      {phase === 'home' && (
        <Room wall="#7A5A42" floor="#4A3424" sky="dusk" window={[60, 460, 300, 400]} floorY={1400} lamp={1}>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <rect x="700" y="760" width="260" height="640" fill="#2A1E16" />
            <rect x="716" y="776" width="228" height="624" fill="#F6D99A" opacity="0.6" />
          </svg>
          {/* he walks in, the child runs to him: embrace */}
          <Figure look={C.pro} pose={f < tLose ? walkPose(f / 5) : P.hug} x={k(f, [[tBut2 + 30, 860], [tLose, 640]])} y={1196} h={420} facing={-1} face={{smile: 1, eye: f > tLose + 6 ? 0 : 1}} t={f} />
          <Figure look={C.child} pose={f < tLose ? {...walkPose(f / 2.6), sp: 10} : P.hug} x={k(f, [[tBut2 + 30, 220], [tLose, 540]])} y={1290} h={230} face={{smile: 1, eye: f > tLose + 6 ? 0 : 1}} t={f} />
          <Figure look={C.wife} pose={P.stand} x={300} y={1200} h={400} face={{smile: 1}} t={f} />
          <Particles kind="gold" n={24} seed="h12" o={rp(f, tLose, tLose + 20)} />
        </Room>
      )}
      {phase === 'help' && (
        <AbsoluteFill>
          <Sky mood="dusk" to="gold" t={0.6} />
          <Sun x={820} y={820} r={110} c="#FFD08A" />
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <rect x="0" y="1300" width="1080" height="620" fill="#3A2A22" />
            {Array.from({length: 7}).map((_, i) => (
              <rect key={i} x={i * 160} y={1000 - random(`bd${i}`) * 200} width="140" height={320 + random(`bd${i}`) * 200} fill="#2A1E1A" opacity="0.7" />
            ))}
          </svg>
          {/* he carries the old man's bag and walks beside him */}
          <Figure look={C.elder} pose={{...P.cane, ...walkPose(f / 7, 0.4), sp: 18, a1: 30, e1: 20}} x={k(f, [[tGood, 380], [499, 560]])} y={1100} h={380} t={f} face={{smile: rp(f, tKind, tKind + 10)}} />
          <Figure look={C.pro} pose={{...walkPose(f / 7, 0.5), a2: 60, e2: 30}} x={k(f, [[tGood, 250], [499, 430]])} y={1090} h={420} t={f} face={{smile: 1}} farItem={<rect x="-8" y="0" width="16" height="22" rx="4" fill="#8A6A4A" />} />
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <line x1={k(f, [[tGood, 340], [499, 520]])} y1={1300} x2={k(f, [[tGood, 330], [499, 510]])} y2={1150} stroke="#5A3A20" strokeWidth="6" />
          </svg>
          <Particles kind="petal" n={14} seed="p12" />
        </AbsoluteFill>
      )}
      <Grade warm={phase === 'absent' || phase === 'office' ? 0.1 : 0.55} cold={phase === 'absent' ? 0.3 : 0} />
      <Vignette o={0.65} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S13 WHAT MATTERS
export const EmMatter: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tLove = at('आफ्ना');
  const tTear = at('कसैको');
  const tSmile = at('कसैको', 2);
  const seg = f < tLove - 4 ? 0 : f < tTear - 4 ? 1 : f < tSmile - 4 ? 2 : 3;
  const local = f - [0, tLove - 4, tTear - 4, tSmile - 4][seg];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seg === 0 && (
        <AbsoluteFill>
          <Sky mood="dawn" to="gold" t={0.8} />
          <Sun x={540} y={900} r={130} />
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <rect x="0" y="1320" width="1080" height="600" fill="#3E4A2A" />
            <rect x="200" y="1200" width="680" height="24" rx="8" fill="#6A4630" />
            <rect x="230" y="1224" width="16" height="96" fill="#4A3020" />
            <rect x="834" y="1224" width="16" height="96" fill="#4A3020" />
          </svg>
          <Figure look={C.father} pose={P.holdHands} x={320} y={1196} h={390} t={f} face={{smile: 1}} />
          <Figure look={C.pro} pose={{...P.holdHands, a2: 40, e2: 30, hd: -4}} x={520} y={1196} h={420} t={f} face={{smile: 1}} />
          <Figure look={C.mother} pose={P.holdHands} x={720} y={1196} h={370} facing={-1} t={f} face={{smile: 1}} />
          <Particles kind="leaf" n={12} seed="m13" />
        </AbsoluteFill>
      )}
      {seg === 1 && (
        <Room wall="#7A5A42" floor="#4A3424" sky="dusk" window={[700, 420, 300, 360]} floorY={1420} lamp={1}>
          <Table x={540} y={1200} w={720} food />
          {[
            [C.father, 230, 1, P.sit],
            [C.pro, 420, 1, P.sit],
            [C.child, 600, -1, P.sit],
            [C.wife, 760, -1, P.sit],
            [C.mother, 900, -1, P.sit],
          ].map(([l, x, fc, p], i) => (
            <Figure key={i} look={l as FLook} pose={{...(p as Pose), hd: Math.sin(local / 5 + i) * 6, a1: 40 + Math.sin(local / 6 + i) * 20, e1: 90}} x={x as number} y={(l as FLook).kid ? 1210 : 1170} h={(l as FLook).kid ? 240 : 400} facing={fc as 1 | -1} t={f} face={{smile: 1, mouth: Math.abs(Math.sin(local / 4 + i)) > 0.8 ? 0.5 : 0}} />
          ))}
          <Particles kind="gold" n={16} seed="t13" />
        </Room>
      )}
      {seg === 2 && (
        <AbsoluteFill>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #4A3A30, #120C08 75%)'}} />
          <FaceCU x={720} y={900} s={1.25} who={{...WHO.mother, collar: '#3E6E7A'}} fear={0.2} joy={k(local, [[30, 0], [50, 0.5]])} tear={local < 30 ? local / 30 : 0} closed={0.3} warm={0.5} />
          {/* a gentle hand wipes the tear */}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <g transform={`translate(${k(local, [[0, 120], [20, 470], [36, 500], [50, 380]])} ${k(local, [[0, 1300], [20, 990], [36, 1010], [50, 1260]])}) rotate(-30)`}>
              <path d="M-200 60 L-30 10 L-20 50 L-190 110 Z" fill="#E8EEF4" />
              <ellipse cx="0" cy="26" rx="44" ry="28" fill="#C68B5E" />
              <path d="M20 10 q30 -6 40 6 q-26 8 -40 4 Z" fill="#C68B5E" />
            </g>
          </svg>
        </AbsoluteFill>
      )}
      {seg === 3 && (
        <AbsoluteFill>
          <Sky mood="day" to="gold" t={0.5} />
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
            <rect x="0" y="1300" width="1080" height="620" fill="#6A5A48" />
            <rect x="0" y="900" width="1080" height="420" fill="#8A7A66" opacity="0.6" />
          </svg>
          <Figure look={C.pro} pose={blend(P.stand, P.give, rp(local, 0, 14))} x={360} y={1100} h={420} t={f} face={{smile: 1}} nearItem={<g><ellipse cx="6" cy="2" rx="16" ry="5" fill="#EDE6DA" /><ellipse cx="6" cy="-1" rx="10" ry="4" fill="#E7B84A" /></g>} />
          <Figure look={C.poorChild} pose={blend(P.stand, P.reach, rp(local, 10, 24))} x={640} y={1190} h={240} facing={-1} t={f} face={{smile: rp(local, 24, 40), brow: 0.5 - rp(local, 24, 40) * 0.5}} />
          <Particles kind="gold" n={18} seed="c13" o={rp(local, 24, 40)} />
        </AbsoluteFill>
      )}
      <Grade warm={0.5} />
      <Vignette o={0.6} />
      <FadeBlack inF={0} />
    </AbsoluteFill>
  );
};
