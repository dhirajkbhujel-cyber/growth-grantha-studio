import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../theme';

/**
 * Growth Grantha logo. Uses brand.logo (e.g. "brand/logo.png" in public/) when
 * set, masked to a circle; otherwise a vector placeholder emblem
 * (white circle, green leaf, gold arrow) drawn here.
 */
export const Logo: React.FC<{size: number; src?: string | null; style?: React.CSSProperties}> = ({size, src: given, style}) => {
  // official logo by default; pass src="vector" for the drawn placeholder emblem
  const src = given === 'vector' ? null : given || BRAND.logo;
  if (src) {
    return (
      <div style={{width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: C.white, boxShadow: '0 6px 20px rgba(0,0,0,0.25)', ...style}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.35))', ...style}}>
      <circle cx="50" cy="50" r="48" fill={C.white} />
      <circle cx="50" cy="50" r="44" fill="none" stroke={C.gold} strokeWidth="2.5" />
      {/* leaf */}
      <path d="M30 70 C 26 46, 42 30, 66 28 C 66 52, 52 68, 30 70 Z" fill={C.green} />
      <path d="M32 68 C 42 56, 50 46, 62 33" stroke="#2C7A00" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* gold rising arrow */}
      <path d="M34 76 L 50 60 L 58 66 L 74 46" stroke={C.gold} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 44 L 77 42 L 75 55 Z" fill={C.gold} />
    </svg>
  );
};
