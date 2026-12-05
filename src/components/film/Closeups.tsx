import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {Bee, Hive, HoneyDrop, Mouse} from './Animals';
import {wob} from './kit';

/** Extreme close-up: the two mice gnawing the vine root, fibres snapping. */
export const RootCU: React.FC<{strength: number; chewW: number; chewB: number; turnW: number; o?: number; glowW?: string; glowB?: string}> = ({strength, chewW, chewB, turnW, o = 1, glowW, glowB}) => {
  const f = useCurrentFrame();
  const strands = Math.max(1, Math.round(strength * 14));
  const cx = 540;
  const zoneY = 930;
  const sway = wob(f, 3) * 6;
  // which mouse is gnawing (turnW 1 = white, 0 = black): leans in
  const wIn = turnW;
  const bIn = 1 - turnW;
  return (
    <AbsoluteFill style={{opacity: o}}>
      {/* rock ledge */}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        <defs>
          <linearGradient id="ledgeG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8A7A68" />
            <stop offset="1" stopColor="#3E342C" />
          </linearGradient>
        </defs>
        <path d="M-40 1130 Q300 1080 540 1090 Q800 1080 1120 1130 L1120 1340 Q540 1300 -40 1340 Z" fill="url(#ledgeG)" />
        <path d="M-40 1130 Q300 1080 540 1090 Q800 1080 1120 1130" stroke="#A8987E" strokeWidth="6" fill="none" />
        {/* crack + root from the top */}
        <path d="M500 0 L520 300 L506 560 L530 760" stroke="#1E1812" strokeWidth="26" fill="none" />
        <path d={`M532 -20 C${520 + sway * 0.2} 300 ${540 + sway * 0.3} 600 ${cx} ${zoneY - 40}`} stroke="#2F4A22" strokeWidth="58" fill="none" strokeLinecap="round" />
        <path d={`M532 -20 C${520 + sway * 0.2} 300 ${540 + sway * 0.3} 600 ${cx} ${zoneY - 40}`} stroke="#5E7F3A" strokeWidth="22" fill="none" strokeDasharray="40 26" />
        {/* the chewed zone: remaining fibres */}
        {Array.from({length: strands}).map((_, i) => {
          const off = (i - (strands - 1) / 2) * 3.6;
          return <path key={i} d={`M${cx + off * 1.4} ${zoneY - 44} Q${cx + off * 0.6 + Math.sin(f / 3 + i) * 1.5} ${zoneY + 10} ${cx + off * 1.4} ${zoneY + 64}`} stroke={i % 2 ? '#7E9F50' : '#B5C878'} strokeWidth="4" fill="none" />;
        })}
        {/* frayed ends */}
        {Array.from({length: 10}).map((_, i) => {
          const side = i % 2 ? 1 : -1;
          const yy = zoneY - 40 + (i < 5 ? 0 : 100);
          return <path key={i} d={`M${cx + side * (18 + i)} ${yy} q${side * 14} ${i < 5 ? 10 : -10} ${side * 10} ${i < 5 ? 24 : -24}`} stroke="#D6CC98" strokeWidth="3" fill="none" />;
        })}
        {/* vine continues down */}
        <path d={`M${cx} ${zoneY + 60} C${cx + 10} 1300 ${cx - 20 + sway} 1600 ${cx + sway} 2000`} stroke="#2F4A22" strokeWidth="58" fill="none" />
        <path d={`M${cx} ${zoneY + 60} C${cx + 10} 1300 ${cx - 20 + sway} 1600 ${cx + sway} 2000`} stroke="#5E7F3A" strokeWidth="22" fill="none" strokeDasharray="40 26" />
        {/* falling bits */}
        {Array.from({length: 12}).map((_, i) => {
          const age = (f * 1.3 + i * 13) % 60;
          const side = random(`fb${i}`) > 0.5 ? 1 : -1;
          return <rect key={i} x={cx + side * (10 + age * 2.2 * random(`fx${i}`))} y={zoneY + age * age * 0.25} width="7" height="2.6" fill="#C8C08A" transform={`rotate(${age * 12} ${cx} ${zoneY + age * 4})`} opacity={1 - age / 60} />;
        })}
      </svg>
      <Mouse x={cx - 190 + wIn * 40} y={zoneY + 150} s={2.3} c="white" chew={chewW * (0.3 + wIn * 0.7)} glow={glowW} />
      <Mouse x={cx + 190 - bIn * 40} y={zoneY + 150} s={2.3} c="black" chew={chewB * (0.3 + bIn * 0.7)} facing={-1} glow={glowB} />
    </AbsoluteFill>
  );
};

/** Extreme close-up of the hive tip with a forming, glinting honey drop. */
export const HoneyCU: React.FC<{form: number; glint?: number; dropY?: number}> = ({form, glint = 1, dropY = 0}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Hive x={540} y={-120} s={4.2} glow={0.8} />
      <HoneyDrop x={540} y={-120 + 236 * 4.2 + 60 + dropY} r={60} form={form} glow={1} />
      {glint > 0 && form > 0.6 && (
        <svg style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'screen'}} width={1080} height={1920}>
          <g transform={`translate(${520} ${-120 + 236 * 4.2 + 40 + dropY}) rotate(${f * 0.6})`} opacity={glint * (0.6 + 0.4 * Math.sin(f / 5))}>
            <path d="M0 -120 L8 -8 L120 0 L8 8 L0 120 L-8 8 L-120 0 L-8 -8 Z" fill="#FFF6D0" />
          </g>
        </svg>
      )}
      {/* big blurred bees passing in front */}
      {[0, 1].map((i) => {
        const t = ((f + i * 60) % 120) / 120;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, filter: 'blur(6px)'}}>
            <Bee x={-200 + t * 1500} y={500 + i * 700 + Math.sin(t * 9) * 60} s={5} dir={0} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Slow-motion follow shot of the falling drop: rock wall streams past behind it. */
export const DropFall: React.FC<{t: number; stretch?: number}> = ({t, stretch = 0.4}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #2A221C, #4A3A2A 60%, #6A5236)'}}>
      <svg style={{position: 'absolute', left: 0, top: 0, filter: 'blur(5px)'}} width={1080} height={1920}>
        {Array.from({length: 18}).map((_, i) => {
          const y = ((random(`df${i}`) * 2400 - t * 900) % 2400 + 2400) % 2400 - 240;
          return <rect key={i} x={random(`dx${i}`) * 1080 - 100} y={y} width={200 + random(`dw${i}`) * 400} height={30 + random(`dh${i}`) * 50} fill={i % 2 ? '#5A4A3A' : '#34291F'} opacity="0.6" />;
        })}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,200,90,0.35), rgba(0,0,0,0) 40%)'}} />
      <HoneyDrop x={540 + Math.sin(f / 9) * 4} y={900} r={70} stretch={stretch} glow={1.2} />
    </AbsoluteFill>
  );
};
