import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {AvatarArt} from '../components/avatar/Avatar';
import {DEV, EN} from '../scenes/hdl/ink';

/** 9:16 cover for the VAT Amendment 2083 video (white, navy, muted gold, red risk). */
const NAVY = '#0F2A4A';
const GOLD = '#B08A3E';
const RED = '#C8423B';
export const VatThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#FFFFFF'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 980, background: NAVY}} />
    <Img src={staticFile('brand/logo.png')} style={{position: 'absolute', right: 60, top: 110, width: 150, height: 150}} />
    <div style={{position: 'absolute', left: 70, top: 150, fontFamily: EN, fontWeight: 800, fontSize: 40, color: '#F2C66D'}}>VAT AMENDMENT 2083</div>
    <div style={{position: 'absolute', left: 70, top: 260, fontFamily: EN, fontWeight: 800, fontSize: 300, lineHeight: 1, color: '#FFFFFF'}}>180</div>
    <div style={{position: 'absolute', left: 70, top: 560, fontFamily: DEV, fontWeight: 800, fontSize: 120, lineHeight: 1.2, color: '#F2C66D'}}>दिनको नियम</div>
    <div style={{position: 'absolute', left: 70, top: 760, fontFamily: DEV, fontWeight: 700, fontSize: 56, lineHeight: 1.3, color: '#FFFFFF'}}>Supplier लाई पैसा नतिरे?</div>
    <div style={{position: 'absolute', left: 70, top: 1050, width: 940, padding: '30px 36px', borderRadius: 28, border: `4px solid ${RED}55`, background: '#FBE7E5', boxSizing: 'border-box'}}>
      <div style={{fontFamily: EN, fontWeight: 800, fontSize: 34, color: '#64748B'}}>INPUT VAT CREDIT AT RISK</div>
      <div style={{fontFamily: EN, fontWeight: 800, fontSize: 110, color: RED, lineHeight: 1.1}}>Rs. 1,30,000</div>
    </div>
    <div style={{position: 'absolute', left: 480, top: 1360, width: 540, fontFamily: DEV, fontWeight: 800, fontSize: 64, lineHeight: 1.3, color: NAVY}}>
      VAT Credit के हुन्छ?
      <div style={{fontFamily: EN, fontSize: 36, color: GOLD, marginTop: 10}}>Cash Flow · Working Capital</div>
    </div>
    <AvatarArt x={50} y={1290} w={380} talk={0.8} wow />
  </AbsoluteFill>
);
