import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {AvatarArt} from '../components/avatar/Avatar';
import {SERIF} from '../components/film/Sets';
import {DEV, EN} from '../scenes/hdl/ink';

/** 9:16 cover for "AI ले संसार चलाउँदा मानिसले पैसा कसरी कमाउँछ?" (white, navy, gold). */
const NAVY = '#0F2A4A';
const GOLD = '#B08A3E';
const G2 = '#F2C66D';
export const AiEcoThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#FFFFFF'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1020, background: NAVY}} />
    <svg width={1080} height={1020} style={{position: 'absolute', left: 0, top: 0, opacity: 0.18}}>
      {Array.from({length: 18}).map((_, i) => (
        <line key={i} x1={(i * 137) % 1080} y1={80 + ((i * 211) % 900)} x2={((i + 5) * 173) % 1080} y2={80 + (((i + 3) * 157) % 900)} stroke={G2} strokeWidth={2} />
      ))}
      {Array.from({length: 18}).map((_, i) => (
        <circle key={i} cx={(i * 137) % 1080} cy={80 + ((i * 211) % 900)} r={7} fill={G2} />
      ))}
    </svg>
    <Img src={staticFile('brand/logo.png')} style={{position: 'absolute', right: 60, top: 60, width: 130, height: 130}} />
    <div style={{position: 'absolute', left: 70, top: 140, fontFamily: EN, fontWeight: 800, fontSize: 36, color: G2}}>THE FUTURE OF MONEY &amp; WORK</div>
    <div style={{position: 'absolute', left: 70, top: 230, width: 940, fontFamily: DEV, fontWeight: 800, fontSize: 104, lineHeight: 1.25, color: '#FFFFFF'}}>
      AI ले काम गर्दा
      <br />
      <span style={{color: G2}}>पैसा</span> कसले कमाउँछ?
    </div>
    <div style={{position: 'absolute', left: 70, top: 620, width: 940, fontFamily: SERIF, fontSize: 64, lineHeight: 1.2, color: '#C8D3E3'}}>Who will own the wealth?</div>
    <div style={{position: 'absolute', left: 70, top: 790, display: 'flex', gap: 18}}>
      <div style={{padding: '14px 24px', borderRadius: 16, background: '#1F8A5B', fontFamily: EN, fontWeight: 800, fontSize: 36, color: '#FFF'}}>Cost −25 L</div>
      <div style={{padding: '14px 24px', borderRadius: 16, background: '#C8423B', fontFamily: EN, fontWeight: 800, fontSize: 36, color: '#FFF'}}>Income −35 L</div>
    </div>
    <div style={{position: 'absolute', left: 480, top: 1180, width: 540, fontFamily: EN, fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: NAVY}}>
      Labour <span style={{color: GOLD}}>vs</span>
      <br />
      Capital Income
      <div style={{fontFamily: DEV, fontSize: 44, color: GOLD, marginTop: 16}}>नेपालको भविष्य के?</div>
    </div>
    <AvatarArt x={50} y={1150} w={380} talk={0.8} wow />
  </AbsoluteFill>
);
