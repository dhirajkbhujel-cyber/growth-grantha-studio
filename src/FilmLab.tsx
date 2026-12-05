import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Bees, Hive, HoneyDrop, Mouse, Python, Tiger, TigerFace} from './components/film/Animals';
import {CliffWorld} from './components/film/Cliff';
import {World, Vignette} from './components/film/kit';
import {FaceCU, WHO} from './components/film/FaceCU';
import {Figure, FILM_CAST, P, runPose, walkPose, type Pose} from './components/film/Figure';

/** Dev sheet for the film rig and assets (not used in videos). */
export const FilmLab: React.FC = () => {
  const f = useCurrentFrame();
  const poses: [string, Pose][] = [
    ['stand', P.stand], ['walk', walkPose(f / 5)], ['run', runPose(f / 3)], ['hang', P.hang], ['fall', P.fall],
    ['sit', P.sit], ['pray', P.praySit], ['hug', P.hug], ['give', P.give], ['cane', P.cane], ['type', P.type], ['cheer', P.cheer],
  ];
  const looks = Object.values(FILM_CAST);
  if (f >= 300) {
    const cams = [
      {x: 540, y: 2400, z: 0.4},
      {x: 560, y: 1500, z: 1.1},
      {x: 548, y: 900, z: 2.6},
      {x: 540, y: 4380, z: 1},
      {x: 600, y: 760, z: 1.2},
      {x: 590, y: 1520, z: 2.2},
    ];
    const c = cams[Math.min(cams.length - 1, Math.floor((f - 300) / 10))];
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <World cam={c}>
          <CliffWorld strength={0.5} chewW={f / 2} chewB={f / 2 + 2} tigerRoar={0.4} face={{wide: 1, brow: 1, mouth: 0.4}} hiveGlow={0.4} drop={{form: 1, y: 1500}} />
        </World>
        <Vignette />
      </AbsoluteFill>
    );
  }
  if (f >= 200) {
    return (
      <AbsoluteFill style={{background: '#33433A'}}>
        <Tiger x={300} y={300} s={1} gait="stand" look={20} roar={0.8} tail={f / 10} />
        <Tiger x={800} y={300} s={0.9} gait="run" ph={f / 3} />
        <TigerFace x={270} y={680} s={0.6} roar={0.6} glow={1} />
        <Python x={780} y={760} s={0.8} open={1} sway={f / 20} />
        <Mouse x={200} y={1100} s={1.2} c="white" chew={f / 2} />
        <Mouse x={500} y={1100} s={1.2} c="black" chew={f / 2 + 1} facing={-1} />
        <Hive x={850} y={950} s={0.9} glow={1} />
        <Bees x={850} y={1050} n={8} r={140} />
        <HoneyDrop x={850} y={1260} r={16} />
        <Tiger x={540} y={1500} s={1} gait="walk" ph={f / 5} />
      </AbsoluteFill>
    );
  }
  if (f >= 100 && f < 200) {
    const whos = Object.values(WHO);
    return (
      <AbsoluteFill style={{background: '#1E2622'}}>
        <FaceCU x={270} y={330} s={0.6} fear={1} sweat={1} lookY={-1} />
        <FaceCU x={810} y={330} s={0.6} fear={0.3} closed={0.7} />
        <FaceCU x={270} y={860} s={0.6} joy={1} closed={1} warm={1} />
        <FaceCU x={810} y={860} s={0.6} joy={0.6} open={0.6} lookY={-1} warm={0.8} />
        {whos.map((w, i) => (
          <FaceCU key={i} x={110 + (i % 4) * 280} y={1330 + Math.floor(i / 4) * 360} s={0.38} who={w} joy={0.3} />
        ))}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: '#2A3A33'}}>
      {poses.map(([n, p], i) => (
        <Figure key={n} look={FILM_CAST.pathik} pose={p} x={140 + (i % 4) * 260} y={300 + Math.floor(i / 4) * 470} h={340} face={{smile: 0.5}} t={f} flutter={1} />
      ))}
      {looks.map((l, i) => (
        <Figure key={i} look={l} pose={P.stand} x={70 + i * 90} y={1700} h={l.kid ? 150 : 220} />
      ))}
    </AbsoluteFill>
  );
};
