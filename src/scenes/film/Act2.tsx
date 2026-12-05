import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useAt} from '../../components/story/kit';
import {HoneyDrop, TigerFace} from '../../components/film/Animals';
import {CLIFF, CliffWorld} from '../../components/film/Cliff';
import {DropFall, HoneyCU, RootCU} from '../../components/film/Closeups';
import {FaceCU, HandsCU, WHO} from '../../components/film/FaceCU';
import {Figure, FILM_CAST, P} from '../../components/film/Figure';
import {camPath, FadeBlack, Grade, k, MotionBlur, Particles, rp, Sky, Stars, Vignette, World, wob} from '../../components/film/kit';

const swingAt = (f: number, amp = 2) => Math.sin(f / 22) * amp + wob(f, 4) * amp * 0.5;

const Backdrop: React.FC<{y?: number; z?: number; warm?: number; blur?: number; o?: number}> = ({y = 1560, z = 1.3, warm = 0, blur = 14, o = 0.75}) => (
  <AbsoluteFill style={{filter: `blur(${blur}px)`, opacity: o}}>
    <World cam={{x: 560, y, z}}>
      <CliffWorld warm={warm} man={0} mood={warm > 0.5 ? 'gold' : 'storm'} hiveGlow={warm} />
    </World>
  </AbsoluteFill>
);

/** golden bokeh for the honey moments */
const Bokeh: React.FC<{o: number}> = ({o}) => {
  const f = useCurrentFrame();
  if (o <= 0.01) return null;
  return (
    <AbsoluteFill style={{opacity: o, mixBlendMode: 'screen'}}>
      {Array.from({length: 16}).map((_, i) => {
        const x = random(`bk${i}`) * 1080 + Math.sin(f / 60 + i) * 30;
        const y = ((random(`bky${i}`) * 1920 - f * (0.3 + random(`bks${i}`) * 0.5)) % 1920 + 1920) % 1920;
        const r = 30 + random(`bkr${i}`) * 70;
        return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,214,120,0.55), rgba(255,180,60,0) 70%)'}} />;
      })}
    </AbsoluteFill>
  );
};

/** subtle clock: a faint second-hand ring that ticks (time passing) */
const TickRing: React.FC<{o: number}> = ({o}) => {
  const f = useCurrentFrame();
  if (o <= 0.01) return null;
  const sec = Math.floor(f / 15);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, opacity: o, mixBlendMode: 'screen'}} width={1080} height={1920}>
      <circle cx="540" cy="930" r="420" stroke="rgba(255,255,255,0.25)" strokeWidth="2" fill="none" />
      {Array.from({length: 60}).map((_, i) => (
        <line key={i} x1={540} y1={930 - 420} x2={540} y2={930 - (i % 5 === 0 ? 392 : 404)} stroke="rgba(255,255,255,0.35)" strokeWidth={i % 5 === 0 ? 4 : 2} transform={`rotate(${i * 6} 540 930)`} />
      ))}
      <line x1="540" y1="930" x2="540" y2="540" stroke="rgba(255,220,160,0.55)" strokeWidth="4" transform={`rotate(${sec * 6} 540 930)`} />
    </svg>
  );
};

// ===================================================================================== S05 MICE
export const EmMice: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tHeart = at('उसको');
  const tWhite = at('सेतो');
  const tBlack = at('कालो');
  const tAlt = at('पालैपालो');
  const tEach = at('हरेक');
  const tDeath = at('हरेक', 2);
  const tEyes = at('उसका');
  const tBody = at('शरीर');
  const phase = f < tHeart - 2 ? 'climb' : f < tWhite - 12 ? 'face' : f < tDeath - 2 ? 'root' : f < tEyes - 2 ? 'python' : f < tBody - 2 ? 'fear' : 'hands';
  const cam = camPath(f, [
    [0, {x: 586, y: 1600, z: 1.6}],
    [20, {x: 586, y: 1560, z: 1.6}],
    [tHeart - 4, {x: 552, y: 905, z: 2.6}],
  ]);
  const beat = Math.pow(Math.max(0, Math.sin((f / 30) * Math.PI * 2 * 1.4)), 12);
  const turnW = f < tAlt ? (f < tBlack ? 1 : 0.5) : Math.sin((f - tAlt) / 7) > 0 ? 1 : 0;
  const strength = k(f, [[tWhite, 0.6], [tEach, 0.48], [tDeath, 0.3]]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {phase === 'climb' && (
        <MotionBlur amount={cam.blur}>
          <World cam={cam}>
            <CliffWorld swing={swingAt(f, 1.5)} pose={{...P.hang, hd: 40}} face={{wide: 1, brow: 1, mouth: 0.3}} strength={0.62} chewW={f / 1.6} chewB={f / 1.6 + 1.6} hive={0} />
          </World>
        </MotionBlur>
      )}
      {phase === 'face' && (
        <>
          <Backdrop y={1500} z={1.4} />
          <FaceCU x={540} y={860} s={1.55 + beat * 0.04} fear={1} lookY={-1} sweat={0.8} tremble={0.6} cold={0.6} />
          <AbsoluteFill style={{background: `rgba(120,0,0,${beat * 0.18})`}} />
        </>
      )}
      {phase === 'root' && (
        <>
          <Backdrop y={900} z={2.4} blur={18} />
          <div style={{position: 'absolute', inset: 0, transform: `scale(${k(f, [[tWhite - 12, 1.0], [tDeath, 1.18]])})`, transformOrigin: '50% 48%'}}>
            <RootCU strength={strength} chewW={f / 1.3} chewB={f / 1.3 + 1.5} turnW={turnW} glowW={f > tWhite && f < tWhite + 24 ? 'rgba(255,255,255,0.8)' : undefined} glowB={f > tBlack && f < tBlack + 24 ? 'rgba(160,160,255,0.6)' : undefined} />
          </div>
          <TickRing o={rp(f, tEach - 10, tEach + 20) * 0.35} />
        </>
      )}
      {phase === 'python' && (
        <World cam={{x: 560, y: k(f, [[tDeath, 4300], [tEyes, 4330]]), z: k(f, [[tDeath, 2.0], [tEyes, 2.7]])}}>
          <CliffWorld man={0} hive={0} pythonOpen={k(f, [[tDeath, 0.5], [tDeath + 30, 1]])} />
        </World>
      )}
      {phase === 'fear' && (
        <>
          <Backdrop y={1560} z={1.3} />
          <FaceCU x={540} y={k(f, [[tEyes, 900], [tBody, 860]])} s={k(f, [[tEyes, 1.7], [tBody, 1.95]])} fear={1} sweat={1} tremble={1} lookX={k(f, [[tEyes, -0.4], [tEyes + 30, 0.4]])} cold={0.7} />
        </>
      )}
      {phase === 'hands' && (
        <>
          <Backdrop y={1450} z={2} />
          <HandsCU x={540} y={900} s={1.75} tremble={1.6} slip={k(f, [[tBody, 0], [tBody + 20, 0.4]])} />
        </>
      )}
      <Particles kind="dust" n={18} seed="m5" wind={2} />
      <Grade cold={0.6} />
      <Vignette o={0.85} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S06 HONEY
export const EmHoney: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tDrop = at('एक');
  const tFall = at('चुहियो');
  const tMouth = at('मुखमा');
  const tLand = at('पर्‍यो');
  const tAha = at('आहा');
  const tClose = at('चिम्लियो');
  const tSmile = at('मुस्कान');
  const phase = f < tDrop - 4 ? 'reveal' : f < tFall ? 'cu' : f < tMouth - 2 ? 'fall' : 'face';
  const warm = k(f, [[0, 0.1], [tDrop, 0.4], [tLand, 0.6], [tAha + 10, 1]]);
  const cam = camPath(f, [
    [0, {x: 586, y: 1640, z: 2.0}],
    [24, {x: 586, y: 1620, z: 2.0}],
    [tDrop - 6, {x: 592, y: 1330, z: 2.3}],
  ]);
  const impact = rp(f, tLand - 4, tLand + 2) * (1 - rp(f, tLand + 2, tLand + 30));
  const dropFaceY = k(f, [[tMouth - 2, 200], [tLand, 900 + 168 * 1.6]], (t) => t * t);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {phase === 'reveal' && (
        <World cam={cam}>
          <CliffWorld swing={swingAt(f, 0.8)} pose={{...P.hang, hd: 30}} face={{wide: 0.6, brow: 0.6}} strength={0.3} warm={warm * 0.6} hiveGlow={warm} mood="storm" moodTo="gold" moodT={warm * 0.6} hive={1} />
        </World>
      )}
      {phase === 'cu' && (
        <>
          <Backdrop y={1300} z={2.2} warm={0.6} blur={20} />
          <HoneyCU form={k(f, [[tDrop - 4, 0.15], [tFall - 6, 1]])} />
        </>
      )}
      {phase === 'fall' && <DropFall t={(f - tFall) / 30} stretch={0.5} />}
      {phase === 'face' && (
        <>
          <Backdrop y={1500} z={1.4} warm={warm} blur={18} />
          <FaceCU
            x={540}
            y={k(f, [[tMouth, 900], [348, 860]])}
            s={k(f, [[tMouth, 1.6], [tAha, 1.7], [348, 1.85]])}
            fear={k(f, [[tLand, 0.55], [tAha + 6, 0]])}
            joy={k(f, [[tLand + 4, 0], [tAha + 10, 0.8], [tSmile + 10, 1]])}
            open={k(f, [[tMouth, 0.55], [tLand + 2, 0.6], [tLand + 14, 0.2], [tAha, 0.35], [tAha + 20, 0.05]])}
            closed={k(f, [[tClose - 4, 0], [tClose + 8, 1]])}
            lookY={k(f, [[tMouth, -1], [tLand + 10, -0.2]])}
            tilt={k(f, [[tMouth, -6], [tSmile, 2]])}
            warm={warm}
          />
          {f < tLand + 2 && <HoneyDrop x={540} y={dropFaceY} r={34} stretch={0.4} glow={1} />}
          <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, rgba(255,214,120,${0.6 * impact}), rgba(255,180,60,0) 60%)`, mixBlendMode: 'screen'}} />
        </>
      )}
      <Bokeh o={rp(f, tLand, tAha + 30) * 0.9} />
      <Particles kind="gold" n={30} seed="g6" o={rp(f, tDrop, tAha)} />
      <Grade warm={warm} cold={(1 - warm) * 0.5} />
      <Vignette o={0.75 - warm * 0.2} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S07 ILLUSION
export const EmIllusion: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tTiger = at('बाघ');
  const tPython = at('अजिङ्गर');
  const tMice = at('लहरा');
  const tLost = at('ऊ');
  const tBut = at('तर');
  const tDanger = at('खतरा', 2);
  const tGone = at('हटेको');
  const tMiceStill = at('मुसाहरूले');
  const phase = f < tLost - 2 ? 'dream' : f < tBut ? 'bliss' : f < tGone - 4 ? 'tiger' : f < tMiceStill - 6 ? 'python' : 'split';
  const tigerO = 1 - rp(f, tTiger + 4, tTiger + 30);
  const pythonO = 1 - rp(f, tPython + 4, tPython + 30);
  const miceO = 1 - rp(f, tMice + 10, tMice + 50);
  const warmDream = 1;
  const cam = camPath(f, [
    [0, {x: 586, y: 1620, z: 1.8}],
    [tTiger, {x: 600, y: 1300, z: 0.9}],
    [tPython, {x: 560, y: 2600, z: 0.55}],
    [tMice, {x: 560, y: 1500, z: 0.75}],
    [tLost, {x: 580, y: 1560, z: 1.3}],
  ]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {phase === 'dream' && (
        <AbsoluteFill style={{filter: 'saturate(1.15)'}}>
          <World cam={cam}>
            <CliffWorld swing={swingAt(f, 0.6)} pose={{...P.hang, hd: 20}} face={{eye: 0, smile: 1}} kick={0.1} strength={0.3} warm={warmDream} mood="gold" hiveGlow={1} tiger={tigerO} python={pythonO} mice={miceO} chewW={f / 1.6} chewB={f / 1.6 + 1.6} />
          </World>
        </AbsoluteFill>
      )}
      {phase === 'bliss' && (
        <>
          <Backdrop y={1500} z={1.3} warm={1} blur={20} />
          <FaceCU x={540} y={860} s={k(f, [[tLost, 1.6], [tBut, 1.8]])} joy={1} closed={1} warm={1} tilt={wob(f, 3) * 3 + 2} />
        </>
      )}
      {phase === 'tiger' && (
        <>
          <AbsoluteFill style={{filter: 'blur(16px)', opacity: 0.8}}>
            <World cam={{x: 640, y: 560, z: 1.6}}>
              <CliffWorld man={0} tiger={0} hive={0} />
            </World>
          </AbsoluteFill>
          <TigerFace x={540} y={900} s={k(f, [[tBut, 1.25], [tGone, 1.5]])} roar={k(f, [[tDanger - 10, 0], [tDanger, 0.6], [tDanger + 20, 0.2]])} glow={1} opacity={rp(f, tBut, tBut + 10)} />
        </>
      )}
      {phase === 'python' && (
        <World cam={{x: 560, y: 4340, z: k(f, [[tGone - 4, 2.0], [tMiceStill, 2.4]])}}>
          <CliffWorld man={0} hive={0} pythonOpen={1} />
        </World>
      )}
      {phase === 'split' && (
        <>
          {/* top: the smile */}
          <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 960, overflow: 'hidden'}}>
            <Backdrop y={1500} z={1.3} warm={1} blur={20} />
            <FaceCU x={540} y={560} s={1.15} joy={1} closed={1} warm={1} />
            <Grade warm={0.8} />
          </div>
          {/* bottom: the mice keep gnawing */}
          <div style={{position: 'absolute', left: 0, top: 960, width: 1080, height: 960, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: -460, width: 1080, height: 1920}}>
              <AbsoluteFill style={{background: '#2A2420'}} />
              <RootCU strength={k(f, [[tMiceStill, 0.3], [534, 0.22]])} chewW={f / 1.2} chewB={f / 1.2 + 1.5} turnW={Math.sin(f / 7) > 0 ? 1 : 0} />
            </div>
            <Grade cold={0.6} />
            <TickRing o={0.25} />
          </div>
          <div style={{position: 'absolute', left: 0, top: 956, width: 1080, height: 8, background: 'linear-gradient(90deg, rgba(255,210,120,0), rgba(255,210,120,0.9), rgba(255,210,120,0))'}} />
        </>
      )}
      <Bokeh o={phase === 'dream' || phase === 'bliss' ? 0.8 : 0} />
      <Particles kind="gold" n={28} seed="g7" o={phase === 'dream' || phase === 'bliss' ? 1 : 0} />
      {phase !== 'split' && <Grade warm={phase === 'dream' || phase === 'bliss' ? 0.9 : 0} cold={phase === 'dream' || phase === 'bliss' ? 0 : 0.6} />}
      <Vignette o={0.8} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S08 REVEAL
const CityHang: React.FC<{p: number}> = ({p}) => {
  const f = useCurrentFrame();
  const people = [FILM_CAST.pro, FILM_CAST.child, FILM_CAST.mother, FILM_CAST.biz, FILM_CAST.father, FILM_CAST.elder];
  return (
    <AbsoluteFill>
      <Sky mood="night" to="dusk" t={0.35} />
      <Stars n={60} h={800} o={0.6} />
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        {Array.from({length: 22}).map((_, i) => {
          const w = 60 + random(`cw${i}`) * 90;
          const h = 300 + random(`ch${i}`) * 700;
          const x = i * 52 - 40;
          return (
            <g key={i}>
              <rect x={x} y={1920 - h} width={w} height={h} fill={i % 2 ? '#141A26' : '#1B2232'} />
              {Array.from({length: Math.floor(h / 46)}).map((_, j) =>
                [0, 1, 2].map((c) => (random(`wl${i}${j}${c}`) > 0.55 ? <rect key={`${j}${c}`} x={x + 10 + c * (w / 3.2)} y={1920 - h + 20 + j * 46} width={10} height={16} fill="#F4C46A" opacity={0.5 + 0.5 * Math.sin(f / 20 + i + j)} /> : null)),
              )}
            </g>
          );
        })}
      </svg>
      {people.map((l, i) => {
        const x = 130 + (i % 3) * 400 + (i >= 3 ? 200 : 0);
        const yh = i < 3 ? 520 : 1060;
        const sw = Math.sin(f / 20 + i) * 3;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: `${x}px -100px`, transform: `rotate(${sw}deg)`, opacity: rp(p, i * 0.08, i * 0.08 + 0.3)}}>
            <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
              <path d={`M${x} -100 L${x} ${yh}`} stroke="#4F7A36" strokeWidth="6" />
            </svg>
            <Figure look={l} pose={P.hang} x={x - 4} y={yh + (l.kid ? 150 : 240)} h={l.kid ? 240 : 330} face={{wide: 0.6, brow: 0.6}} t={f} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const EmReveal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tWho = at('त्यो', 2);
  const tUs = at('हामी');
  const morphEnd = tUs + 14;
  const order = [WHO.pathik, WHO.student, WHO.office, WHO.biz, WHO.mother, WHO.father, WHO.elder];
  const step = (morphEnd - tWho) / (order.length - 1);
  const idx = Math.max(0, Math.min(order.length - 1, Math.floor((f - tWho) / step)));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < tWho && (
        <World cam={{x: CLIFF.face[0], y: k(f, [[0, 1700], [tWho, 1620]]), z: k(f, [[0, 1.0], [tWho, 3.4]])}}>
          <CliffWorld swing={swingAt(f, 0.8)} face={{wide: 0.6, brow: 0.8}} strength={0.25} hive={0.6} />
        </World>
      )}
      {f >= tWho && f < morphEnd && (
        <>
          <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2A2A2A, #000 70%)'}} />
          <FaceCU x={540} y={860} s={1.6} who={order[idx]} fear={0.25} opacity={1} />
          {/* flash between faces */}
          <AbsoluteFill style={{background: '#FFF', opacity: Math.max(0, 1 - (((f - tWho) % step) / 3)) * 0.25}} />
        </>
      )}
      {f >= morphEnd && <CityHang p={(f - morphEnd) / 20} />}
      <Grade cold={0.4} />
      <Vignette o={0.85} />
      <FadeBlack out={[124, 134]} />
    </AbsoluteFill>
  );
};
