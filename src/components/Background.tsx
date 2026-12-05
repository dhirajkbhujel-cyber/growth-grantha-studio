import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../theme';

/** Brand gradient + soft gold glow (top-right) + slow floating particles. */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const glowPulse = interpolate(Math.sin(frame / 40), [-1, 1], [0.32, 0.45]);
  const dots = new Array(18).fill(0).map((_, i) => {
    const x = random(`x${i}`) * width;
    const speed = 0.25 + random(`s${i}`) * 0.6;
    const y = (((random(`y${i}`) * height - frame * speed) % height) + height) % height;
    const r = 2 + random(`r${i}`) * 5;
    return <circle key={i} cx={x} cy={y} r={r} fill={C.gold} opacity={0.08 + random(`o${i}`) * 0.12} />;
  });
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bgTop} 0%, ${C.bgBottom} 100%)`}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 88% 8%, rgba(253,192,12,${glowPulse}) 0%, rgba(253,192,12,0.08) 28%, rgba(0,0,0,0) 55%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 10% 95%, rgba(65,168,2,0.22) 0%, rgba(0,0,0,0) 45%)',
        }}
      />
      <svg width={width} height={height} style={{position: 'absolute'}}>
        {dots}
      </svg>
    </AbsoluteFill>
  );
};
