import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {LC} from '../theme';

/**
 * Premium white / off-white background: soft paper gradient, slow emerald and
 * gold light pools, a faint dot grid and floating soft circles. Subtle motion
 * keeps the frame alive without competing with the characters.
 */
export const LightBackground: React.FC<{tint?: 'emerald' | 'gold' | 'neutral'}> = ({tint = 'neutral'}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const t = frame / 30;
  const pool = (cx: number, cy: number, r: number, c: string, ph: number) =>
    `radial-gradient(circle at ${cx + Math.sin(t * 0.3 + ph) * 5}% ${cy + Math.cos(t * 0.25 + ph) * 4}%, ${c} 0%, rgba(255,255,255,0) ${r}%)`;
  const extra = tint === 'emerald' ? 'rgba(14,159,110,0.10)' : tint === 'gold' ? 'rgba(227,160,8,0.12)' : 'rgba(14,159,110,0.05)';
  const dots = new Array(10).fill(0).map((_, i) => {
    const x = random(`lx${i}`) * width;
    const sp = 0.12 + random(`ls${i}`) * 0.3;
    const y = (((random(`ly${i}`) * height - frame * sp) % height) + height) % height;
    const r = 14 + random(`lr${i}`) * 40;
    return <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? LC.emerald : LC.gold} opacity={0.035 + random(`lo${i}`) * 0.03} />;
  });
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${LC.bg1} 0%, #F6F7F1 55%, ${LC.bg2} 100%)`}}>
      <AbsoluteFill
        style={{
          background: [pool(88, 8, 40, 'rgba(227,160,8,0.14)', 0), pool(8, 90, 45, 'rgba(14,159,110,0.12)', 2), pool(55, 50, 50, extra, 4)].join(','),
        }}
      />
      {/* faint dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(19,36,26,0.07) 1.6px, transparent 1.6px)',
          backgroundSize: '44px 44px',
          backgroundPosition: `${(frame * 0.2) % 44}px 0px`,
          maskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)',
        }}
      />
      <svg width={width} height={height} style={{position: 'absolute', filter: 'blur(3px)'}}>
        {dots}
      </svg>
      {/* very soft edge vignette */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 62%, rgba(19,36,26,0.07) 100%)'}} />
    </AbsoluteFill>
  );
};
