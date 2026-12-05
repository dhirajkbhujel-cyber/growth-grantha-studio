import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, FONT, LC} from '../theme';
import {Logo} from './Logo';

/**
 * Official Growth Grantha end card (from the channel's reference design).
 * 9:16 uses the reference artwork public/brand/endcard-9x16.png with a slow push-in and a gold shine;
 * 16:9 rebuilds the same layout (logo, tagline, Follow/Subscribe/Like/Share).
 * `p` = 0..1 entrance progress.
 */
export const EndCard: React.FC<{p: number}> = ({p}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  if (p <= 0) return null;
  const shine = ((f * 14) % (W * 2.4)) - W * 0.7;
  if (H > W) {
    return (
      <AbsoluteFill style={{opacity: p}}>
        <Img src={staticFile(BRAND.endcard)} style={{width: W, height: H, transform: `scale(${1.05 - 0.05 * p})`}} />
        <AbsoluteFill style={{background: `linear-gradient(105deg, rgba(255,255,255,0) ${shine - 80}px, rgba(255,240,180,0.35) ${shine}px, rgba(255,255,255,0) ${shine + 80}px)`, mixBlendMode: 'screen'}} />
      </AbsoluteFill>
    );
  }
  const btn = (t: string, bg: string) => (
    <div style={{background: bg, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 46, padding: '14px 44px 6px', borderRadius: 40, boxShadow: '0 10px 24px rgba(0,0,0,0.2)'}}>{t}</div>
  );
  return (
    <AbsoluteFill style={{opacity: p, background: `linear-gradient(180deg, ${LC.bg1}, ${LC.bg2})`, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 80}}>
      <div style={{transform: `scale(${0.8 + 0.2 * p})`}}>
        <Logo size={480} />
      </div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, color: '#0B4A1E', lineHeight: 1.1}}>{BRAND.taglineA}</div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, color: '#3A2208', background: 'linear-gradient(90deg,#FFD84A,#F2B705)', padding: '6px 34px 0', borderRadius: 24, transform: 'skewX(-6deg)'}}>{BRAND.taglineB}</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 44, color: '#0B4A1E'}}>{BRAND.pillars}</div>
        <div style={{display: 'flex', gap: 20, marginTop: 10}}>
          {btn('Follow', '#1E5BE0')}
          {btn('Subscribe', '#E01E1E')}
          {btn('Like', '#1E5BE0')}
          {btn('Share', '#1F9A1F')}
        </div>
      </div>
    </AbsoluteFill>
  );
};
