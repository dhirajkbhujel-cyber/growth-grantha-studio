import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Logo} from '../../components/Logo';
import {DC} from './Doc';

/** YouTube thumbnail for doc-style case studies (1280x720). Props: img, kicker, line1, line2, chip, sub. */
export const DocThumb: React.FC<{img: string; kicker: string; line1: string; line2: string; chip: string; sub: string}> = ({img, kicker, line1, line2, chip, sub}) => (
  <AbsoluteFill style={{background: DC.navy, fontFamily: "'Mukta', 'Inter', sans-serif"}}>
    <Img src={staticFile(`art/lib/${img}.png`)} style={{position: 'absolute', right: 0, top: 0, height: 860, width: 900, objectFit: 'cover', objectPosition: '50% 0%'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #0C1A2E 0%, #0C1A2E 42%, rgba(12,26,46,0.75) 62%, rgba(12,26,46,0.15) 100%)'}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 14, height: 720, background: `linear-gradient(180deg, ${DC.gold}, ${DC.navy})`}} />
    <div style={{position: 'absolute', left: 60, top: 54, padding: '6px 18px', borderRadius: 8, background: DC.gold, color: '#0C1A2E', fontFamily: 'Inter', fontWeight: 800, fontSize: 26}}>{kicker}</div>
    <div style={{position: 'absolute', left: 60, top: 130, width: 820, color: '#FFFFFF', fontWeight: 800, fontSize: 92, lineHeight: 1.12, textShadow: '0 6px 20px rgba(0,0,0,0.6)'}}>{line1}</div>
    <div style={{position: 'absolute', left: 60, top: 365, width: 820, color: DC.goldL, fontWeight: 800, fontSize: 80, lineHeight: 1.12, textShadow: '0 6px 20px rgba(0,0,0,0.6)'}}>{line2}</div>
    <div style={{position: 'absolute', left: 60, top: 500, display: 'flex', gap: 18, alignItems: 'center'}}>
      <span style={{padding: '8px 24px', borderRadius: 12, background: DC.red, color: '#FFF', fontWeight: 800, fontSize: 48}}>{chip}</span>
      <span style={{color: '#FFF', fontWeight: 700, fontSize: 36}}>{sub}</span>
    </div>
    <div style={{position: 'absolute', left: 60, bottom: 40, color: '#D6DCE6', fontFamily: 'Inter', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>GROWTH GRANTHA · CASE STUDY</div>
    <div style={{position: 'absolute', right: 34, top: 30}}>
      <Logo size={120} />
    </div>
  </AbsoluteFill>
);
