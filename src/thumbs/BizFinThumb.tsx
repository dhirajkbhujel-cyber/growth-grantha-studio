import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {AvatarArt} from '../components/avatar/Avatar';
import {DEV, EN} from '../scenes/hdl/ink';

/** 9:16 cover for "Business मा सफल हुन यति Financial Knowledge चाहिँ हुनैपर्छ!" (white, navy, gold, emerald). */
const NAVY = '#0F2A4A';
const GOLD = '#B08A3E';
const G = '#1F8A5B';
const items = ['Profit vs Cash', 'Margin', 'Working Capital', 'Break-even', 'ROI', 'Risk'];
export const BizFinThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#FFFFFF'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1000, background: NAVY}} />
    <Img src={staticFile('brand/logo.png')} style={{position: 'absolute', right: 60, top: 60, width: 130, height: 130}} />
    <div style={{position: 'absolute', left: 70, top: 150, fontFamily: EN, fontWeight: 800, fontSize: 40, color: '#F2C66D'}}>BEYOND THE NUMBERS</div>
    <div style={{position: 'absolute', left: 70, top: 250, fontFamily: DEV, fontWeight: 800, fontSize: 88, lineHeight: 1.25, color: '#FFFFFF'}}>Business मा सफल हुन</div>
    <div style={{position: 'absolute', left: 70, top: 380, fontFamily: EN, fontWeight: 800, fontSize: 260, lineHeight: 1, color: '#F2C66D'}}>12</div>
    <div style={{position: 'absolute', left: 400, top: 410, fontFamily: EN, fontWeight: 800, fontSize: 84, lineHeight: 1.05, color: '#FFFFFF'}}>Financial<br />Skills</div>
    <div style={{position: 'absolute', left: 70, top: 690, width: 940, fontFamily: DEV, fontWeight: 800, fontSize: 80, lineHeight: 1.3, color: '#FFFFFF'}}>चाहिँ हुनैपर्छ!</div>
    <div style={{position: 'absolute', left: 70, top: 1060, width: 940, display: 'flex', flexWrap: 'wrap', gap: 14}}>
      {items.map((t, i) => (
        <div key={t} style={{padding: '12px 20px', borderRadius: 18, border: `3px solid ${i % 2 ? GOLD : G}66`, background: i % 2 ? '#F6EFE1' : '#E5F3EC', fontFamily: EN, fontWeight: 800, fontSize: 34, color: NAVY}}>{t}</div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 480, top: 1380, width: 540, fontFamily: EN, fontWeight: 800, fontSize: 62, lineHeight: 1.2, color: NAVY}}>
      Turnover <span style={{color: '#C8423B'}}>≠</span> Success
      <div style={{fontFamily: DEV, fontSize: 44, color: GOLD, marginTop: 14}}>के तपाईंलाई थाहा छ?</div>
    </div>
    <AvatarArt x={50} y={1290} w={380} talk={0.8} />
  </AbsoluteFill>
);
