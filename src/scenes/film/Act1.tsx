import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useAt} from '../../components/story/kit';
import {TigerFace, Tiger} from '../../components/film/Animals';
import {CLIFF, CliffWorld} from '../../components/film/Cliff';
import {FaceCU, HandsCU} from '../../components/film/FaceCU';
import {Figure, FILM_CAST, P, blend, runPose, walkPose} from '../../components/film/Figure';
import {ForestForeground, ForestWorld, GROUND} from '../../components/film/Forest';
import {camPath, FadeBlack, Grade, k, Layer, MotionBlur, Particles, rp, Vignette, World, wob} from '../../components/film/kit';

const MAN = FILM_CAST.pathik;

/** Blurred backdrop of the cliff for close-ups. */
const CliffBackdrop: React.FC<{y?: number; z?: number; warm?: number; blur?: number; o?: number}> = ({y = 1600, z = 1.4, warm = 0, blur = 14, o = 0.75}) => (
  <AbsoluteFill style={{filter: `blur(${blur}px)`, opacity: o}}>
    <World cam={{x: 560, y, z}}>
      <CliffWorld warm={warm} man={0} mood={warm > 0.5 ? 'gold' : 'storm'} />
    </World>
  </AbsoluteFill>
);

/** Swing of the vine: slow pendulum + wind gusts. */
const swingAt = (f: number, amp = 2.2) => Math.sin(f / 22) * amp + wob(f, 4) * amp * 0.5;

// ===================================================================================== S01 HOOK
export const EmHook: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tUp = at('माथि');
  const tDown = at('तल');
  const tMouth = at('मुख');
  const tMid = at('अनि');
  const tCut = at('काटिँदै');
  const tSmile = at('तर');
  const cam = camPath(f, [
    [0, {x: 580, y: 1640, z: 1.2}],
    [tUp - 4, {x: 580, y: 1600, z: 1.35}],
    [tUp + 22, {x: 640, y: 720, z: 1.75}],
    [tDown - 2, {x: 630, y: 700, z: 1.95}],
    [tDown + 26, {x: 520, y: 4400, z: 1.6}],
    [tMid - 2, {x: 520, y: 4430, z: 1.85}],
    [tMid + 24, {x: 548, y: 905, z: 2.9}],
    [tSmile, {x: 548, y: 905, z: 3.3}],
  ]);
  const showFace = f >= tSmile - 2;
  const openFace = f < at('त...');
  const roar = k(f, [[tUp + 18, 0], [tUp + 30, 1], [tUp + 60, 0.4], [tDown, 0]]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {openFace && (
        <>
          <CliffBackdrop y={1500} z={1.3} />
          <FaceCU x={540} y={k(f, [[0, 900], [42, 860]])} s={k(f, [[0, 1.75], [42, 1.55]])} fear={1} lookY={-0.6} sweat={1} tremble={1} cold={0.7} />
        </>
      )}
      {!showFace && !openFace && (
        <MotionBlur amount={cam.blur}>
          <World cam={cam} shake={roar * 6}>
            <CliffWorld
              swing={swingAt(f, 2.6)}
              face={{wide: 1, brow: 1, mouth: 0.5, sweat: 1}}
              kick={0.8}
              strength={k(f, [[tMid, 0.85], [tCut + 10, 0.62]])}
              chewW={f >= tMid ? f / 1.6 : 0}
              chewB={f >= tMid ? f / 1.6 + 1.6 : 0}
              tigerRoar={roar}
              pythonOpen={k(f, [[tDown, 0.25], [tMouth, 0.4], [tMouth + 20, 1]])}
              hive={0}
            />
          </World>
        </MotionBlur>
      )}
      {showFace && (
        <>
          <CliffBackdrop y={1560} z={1.2} />
          <FaceCU x={540} y={k(f, [[tSmile, 820], [500, 860]])} s={k(f, [[tSmile, 1.45], [512, 1.75]])} joy={1} closed={0.8} warm={0.4} tilt={wob(f, 2) * 1.5} />
        </>
      )}
      <Particles kind="dust" n={26} seed="h1" wind={3} />
      <Grade cold={showFace ? 0.2 : 0.55} />
      <Vignette o={0.85} />
      <FadeBlack out={[492, 512]} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S02 FOREST + CHASE + FALL
export const EmForest: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSudden = at('अचानक');
  const tTiger = at('बाघले');
  const tChase = at('लखेट्न');
  const tFall = at('खस्यो');
  const RUN0 = tChase;
  const walkV = 3.2;
  const runV = 13;
  const xWalkEnd = 120 + RUN0 * walkV;
  const EDGE = xWalkEnd + (tFall - 14 - RUN0) * runV + 40;
  const tEdge = tFall - 14;
  // man position
  const running = f >= RUN0;
  const falling = f >= tEdge;
  let mx = f < RUN0 ? 120 + f * walkV : Math.min(EDGE + 30, xWalkEnd + (f - RUN0) * runV);
  let my = GROUND;
  if (falling) {
    const t = (f - tEdge) * 0.55; // slow motion
    mx = EDGE + 30 + t * 5;
    my = GROUND + 0.6 * t * t;
  }
  // tiger
  const BUSH = 260;
  const tigerOn = f >= tTiger - 4;
  const tx = !tigerOn ? BUSH : Math.min(EDGE - 150, BUSH + Math.max(0, f - tTiger) * (runV + 1.4));
  const tigerStop = tx >= EDGE - 151;
  const fear = rp(f, tTiger, tTiger + 8);
  const lookBack = f >= tTiger && f < RUN0 + 6;
  const pose = falling
    ? blend(runPose(f / 2.6), P.fall, rp(f, tEdge, tEdge + 10))
    : running
      ? runPose(f / 2.6)
      : lookBack
        ? blend(walkPose(f / 5), P.turnBack, rp(f, tTiger, tTiger + 6))
        : walkPose(f / 5);
  const cam = camPath(f, [
    [0, {x: 520, y: GROUND - 300, z: 1.05}],
    [tSudden, {x: 120 + tSudden * walkV + 40, y: GROUND - 300, z: 1.1}],
    [tTiger, {x: 120 + tTiger * walkV - 120, y: GROUND - 320, z: 1.0}],
    [RUN0, {x: 120 + RUN0 * walkV - 120, y: GROUND - 300, z: 0.92}],
    [tEdge - 30, {x: xWalkEnd + (tEdge - 30 - RUN0) * runV - 90, y: GROUND - 300, z: 0.9}],
    [tEdge, {x: EDGE - 60, y: GROUND - 260, z: 1.0}],
    [433, {x: EDGE + 90, y: GROUND + 260, z: 1.25}],
  ]);
  // camera follows the chase exactly while running
  const camX = running && !falling ? Math.max(cam.x, mx - 160) : cam.x;
  const dark = rp(f, tTiger - 10, tTiger + 30) * 0.55;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <MotionBlur amount={cam.blur}>
        <World cam={{...cam, x: camX}} shake={f >= tTiger && f < tTiger + 20 ? 7 : running && !falling ? 2 : 0}>
          <ForestWorld dark={dark} edgeX={EDGE} bush={{x: BUSH, shake: f > tSudden && f < tTiger ? 1 : f < tTiger + 8 ? 2 : 0}} warmRays={1 - dark} />
          <Layer depth={1}>
            {tigerOn && (
              <Tiger
                x={tx}
                y={GROUND + 4}
                s={0.95}
                gait={tigerStop ? 'crouch' : f < tTiger + 6 ? 'crouch' : 'run'}
                ph={f / 2.4}
                roar={k(f, [[tTiger, 0.2], [tTiger + 6, 1], [tTiger + 30, 0.3], [tEdge, 0.3], [tEdge + 10, 1]])}
                look={tigerStop ? 25 : 0}
                tail={f / 6}
              />
            )}
            <Figure
              look={MAN}
              pose={pose}
              x={mx}
              y={my - 186}
              h={380}
              rot={falling ? (f - tEdge) * 1.5 : 0}
              face={{wide: fear, brow: fear, mouth: running ? 0.6 : fear * 0.4, sweat: running ? 0.8 : 0}}
              t={f}
              flutter={running ? 2 : 0.5}
              shadow={!falling}
            />
            {/* dust from footsteps */}
            {running && !falling && (
              <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const age = (f + i * 5) % 30;
                  const px = mx - age * 6 - i * 8;
                  return <circle key={i} cx={px} cy={GROUND + 6 - age * 1.2} r={10 + age * 1.4} fill="#C8B08A" opacity={0.35 * (1 - age / 30)} />;
                })}
              </svg>
            )}
          </Layer>
          <ForestForeground dark={dark} o={running ? 1 : 0.7} />
        </World>
      </MotionBlur>
      <Particles kind="leaf" n={running ? 22 : 12} seed="lf" wind={running ? -4 : 1} />
      <Grade cold={dark * 0.5} warm={(1 - dark) * 0.3} />
      <Vignette o={0.6 + dark * 0.3} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S03 CATCH
export const EmCatch: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tHand = at('हातमा');
  const tGrip = at('उसले');
  const tFelt = at('उसलाई');
  const tCatch = tHand + 6;
  // fall from above the cliff top to the vine end (slow motion)
  const fallY = k(f, [[0, 520], [tCatch, CLIFF.hands[1] + 30]], (t) => t * (0.6 + 0.4 * t));
  const caught = f >= tCatch;
  const bounce = caught ? Math.sin((f - tCatch) / 3.2) * 46 * Math.exp(-(f - tCatch) / 18) : 0;
  const swing = caught ? Math.sin((f - tCatch) / 9) * 9 * Math.exp(-(f - tCatch) / 50) + swingAt(f, 1.4) : 0;
  const cam = camPath(f, [
    [0, {x: 600, y: 600, z: 1.3}],
    [tCatch, {x: 580, y: CLIFF.hands[1] + 120, z: 1.45}],
    [tCatch + 20, {x: 575, y: 1600, z: 1.55}],
    [tGrip, {x: 575, y: 1600, z: 1.6}],
  ]);
  const camY = !caught ? fallY + 200 : cam.y;
  const showHands = f >= tGrip - 2 && f < tFelt - 2;
  const showFace = f >= tFelt - 2;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {!showHands && !showFace && (
        <World cam={{...cam, y: camY}} shake={caught && f < tCatch + 10 ? 10 : 0}>
          <CliffWorld swing={swing} manDY={bounce} man={caught ? 1 : 0} face={{wide: 1, brow: 1, mouth: 0.7}} kick={1} hive={0} tigerRoar={0.3} />
          {!caught && (
            <Layer depth={1}>
              <Figure look={MAN} pose={blend(P.fall, P.hang, rp(f, tCatch - 14, tCatch))} x={600 + Math.sin(f / 7) * 10} y={fallY + 260} h={CLIFF.manH} rot={k(f, [[0, 30], [tCatch, 0]])} face={{wide: 1, brow: 1, mouth: 0.8}} t={f} flutter={2.2} />
              {/* falling stones */}
              <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <path key={i} d="M0 -10 L12 -4 L9 9 L-6 11 L-12 0 Z" fill="#5A4E44" transform={`translate(${520 + i * 40} ${fallY + 120 + i * 70 + f * (1.5 + i * 0.4)}) rotate(${f * (4 + i)}) scale(${1 + (i % 2) * 0.6})`} />
                ))}
              </svg>
            </Layer>
          )}
        </World>
      )}
      {showHands && (
        <>
          <CliffBackdrop y={1450} z={2} />
          <HandsCU x={540} y={900} s={1.75} tremble={1} slip={k(f, [[tGrip, 0], [tGrip + 10, 0.3], [tGrip + 30, 0]])} />
        </>
      )}
      {showFace && (
        <>
          <CliffBackdrop y={1560} z={1.3} warm={0.2} />
          <FaceCU x={540} y={860} s={k(f, [[tFelt, 1.45], [294, 1.6]])} fear={k(f, [[tFelt, 0.7], [tFelt + 40, 0.15]])} closed={k(f, [[tFelt + 20, 0], [tFelt + 40, 0.85]])} joy={k(f, [[tFelt + 30, 0], [tFelt + 60, 0.15]])} open={k(f, [[tFelt + 25, 0], [tFelt + 35, 0.35], [tFelt + 55, 0.1]])} warm={0.25} sweat={0.6} />
        </>
      )}
      <Particles kind="dust" n={20} seed="c3" wind={2} />
      <Grade cold={showFace ? 0.25 : 0.5} warm={showFace ? 0.25 : 0} />
      <Vignette o={0.8} />
    </AbsoluteFill>
  );
};

// ===================================================================================== S04 TRAPPED
export const EmTrapped: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tLookUp = at('माथि');
  const tTiger = at('बाघ');
  const tLookDown = at('तल');
  const tPython = at('अजिङ्गर');
  const tMouth = at('मुख');
  const tNo = at('न');
  const tLife = at('उसको');
  const faceCU = f >= tNo - 2 && f < tLife - 2;
  const tigerCU = f >= tTiger + 12 && f < tLookDown - 2;
  const hd = k(f, [[0, 6], [tLookUp, 6], [tLookUp + 12, 42], [tLookDown, 42], [tLookDown + 12, -36]]);
  const cam = camPath(f, [
    [0, {x: 585, y: 1600, z: 1.6}],
    [tLookUp + 6, {x: 585, y: 1580, z: 1.7}],
    [tTiger + 10, {x: 640, y: 690, z: 1.9}],
    [tLookDown, {x: 585, y: 1600, z: 1.5}],
    [tLookDown + 18, {x: 585, y: 1620, z: 1.5}],
    [tPython + 4, {x: 520, y: 4430, z: 1.55}],
    [tNo, {x: 520, y: 4450, z: 1.9}],
    [tLife, {x: 570, y: 1640, z: 1.25}],
    [521, {x: 540, y: 2400, z: 0.4}],
  ]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {!faceCU && !tigerCU && (
        <MotionBlur amount={cam.blur}>
          <World cam={cam}>
            <CliffWorld
              swing={swingAt(f, 1.8)}
              pose={{...P.hang, hd}}
              face={{wide: 1, brow: 1, mouth: 0.3, sweat: 1}}
              kick={0.5}
              strength={0.6}
              chewW={f / 1.6}
              chewB={f / 1.6 + 1.6}
              tigerLook={30}
              tigerRoar={k(f, [[tTiger, 0], [tTiger + 8, 0.7], [tTiger + 30, 0.2]])}
              pythonOpen={k(f, [[tPython, 0.3], [tMouth, 0.45], [tMouth + 24, 1], [tNo + 60, 0.8]])}
              hive={0}
            />
          </World>
        </MotionBlur>
      )}
      {tigerCU && (
        <>
          <AbsoluteFill style={{filter: 'blur(16px)', opacity: 0.8}}>
            <World cam={{x: 640, y: 560, z: 1.6}}>
              <CliffWorld man={0} tiger={0} hive={0} />
            </World>
          </AbsoluteFill>
          <TigerFace x={540} y={k(f, [[tTiger + 12, 900], [tLookDown, 940]])} s={k(f, [[tTiger + 12, 1.3], [tLookDown, 1.55]])} roar={k(f, [[tTiger + 14, 0.1], [tTiger + 24, 0.75], [tTiger + 50, 0.25]])} glow={1} />
        </>
      )}
      {faceCU && (
        <>
          <CliffBackdrop y={1560} z={1.3} />
          <FaceCU x={540} y={860} s={k(f, [[tNo, 1.5], [tLife, 1.65]])} fear={1} lookY={k(f, [[tNo, 0], [tNo + 10, -1], [tNo + 44, -1], [tNo + 56, 1], [tLife - 10, 1]])} lookX={0.2} tilt={k(f, [[tNo, -3], [tNo + 50, 4]])} sweat={1} tremble={0.8} cold={0.6} />
        </>
      )}
      <Particles kind="dust" n={24} seed="c4" wind={3} />
      <Grade cold={0.55} />
      <Vignette o={0.85} />
    </AbsoluteFill>
  );
};
