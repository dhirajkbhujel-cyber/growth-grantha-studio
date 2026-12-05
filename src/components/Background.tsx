import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../theme';

/**
 * Premium brand background: dark-green gradient, slowly drifting aurora glows
 * (gold top-right, green bottom-left), floating bokeh, vignette and film grain.
 */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const t = frame / 30;
  const blob = (cx: number, cy: number, r: number, color: string, phase: number, amp: number) => {
    const x = cx + Math.sin(t * 0.35 + phase) * amp;
    const y = cy + Math.cos(t * 0.28 + phase) * amp * 0.8;
    return `radial-gradient(circle at ${x}% ${y}%, ${color} 0%, rgba(0,0,0,0) ${r}%)`;
  };
  const glow = interpolate(Math.sin(t * 0.9), [-1, 1], [0.34, 0.48]);
  const bokeh = new Array(14).fill(0).map((_, i) => {
    const x = random(`bx${i}`) * width;
    const speed = 0.15 + random(`bs${i}`) * 0.45;
    const y = (((random(`by${i}`) * height - frame * speed) % height) + height) % height;
    const r = 6 + random(`br${i}`) * 26;
    const o = 0.04 + random(`bo${i}`) * 0.08;
    return <circle key={i} cx={x + Math.sin(t + i) * 12} cy={y} r={r} fill={i % 3 ? C.gold : '#9BE15D'} opacity={o} />;
  });
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bgTop} 0%, ${C.bgBottom} 100%)`}}>
      <AbsoluteFill
        style={{
          background: [
            blob(88, 6, 42, `rgba(253,192,12,${glow})`, 0, 4),
            blob(10, 92, 45, 'rgba(65,168,2,0.30)', 2, 6),
            blob(70, 60, 35, 'rgba(232,146,40,0.10)', 4, 10),
          ].join(','),
        }}
      />
      <svg width={width} height={height} style={{position: 'absolute', filter: 'blur(2px)'}}>
        {bokeh}
      </svg>
      {/* vignette */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
      {/* film grain (tile shifted every frame) */}
      <AbsoluteFill style={{overflow: 'hidden', opacity: 0.07, mixBlendMode: 'overlay'}}>
        <div
          style={{
            position: 'absolute',
            inset: -512,
            backgroundImage: `url(${staticFile('brand/grain.png')})`,
            backgroundSize: '512px 512px',
            transform: `translate(${Math.floor(random(`gx${frame}`) * 512)}px, ${Math.floor(random(`gy${frame}`) * 512)}px)`,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Grain image preloader (keeps first frame from flashing). */
export const GrainPreload: React.FC = () => <Img src={staticFile('brand/grain.png')} style={{display: 'none'}} />;
