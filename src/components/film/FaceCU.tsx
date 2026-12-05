import React from 'react';
import {useCurrentFrame} from 'remotion';
import {shadeHex} from '../people/Person';
import {wob} from './kit';

/**
 * Close-up face (3/4 front, original art) with continuous expressions so emotions morph smoothly:
 * fear 0..1, joy 0..1, closed 0..1 (eyes), open 0..1 (mouth), look x/y (-1..1), sweat, tremble, tear.
 * `who` changes identity (for the "this man is all of us" morph).
 */
export type FaceWho = {
  skin: string;
  hair: string;
  style: 'topi' | 'short' | 'long' | 'bald' | 'bun' | 'kid';
  topi?: string;
  glasses?: boolean;
  mustache?: boolean;
  beard?: boolean;
  collar: string;
  tie?: string;
  age?: number; // 0..1 wrinkles
  female?: boolean;
};
export const WHO = {
  pathik: {skin: '#C68B5E', hair: '#1E140E', style: 'topi', topi: '#8B3A2E', mustache: true, collar: '#E9DEC8'} as FaceWho,
  student: {skin: '#CC946A', hair: '#1A110B', style: 'kid', collar: '#3E6E9A', glasses: true} as FaceWho,
  office: {skin: '#C68B5E', hair: '#1E140E', style: 'short', collar: '#E8EEF4', tie: '#2F4A7A', mustache: true} as FaceWho,
  biz: {skin: '#C08458', hair: '#1E140E', style: 'short', collar: '#2B3445', tie: '#8B1E2E', beard: true} as FaceWho,
  mother: {skin: '#C99068', hair: '#1A110B', style: 'bun', collar: '#9E2F3A', female: true} as FaceWho,
  father: {skin: '#B9845E', hair: '#3A3A3A', style: 'topi', topi: '#556B4A', collar: '#D9CDB4', mustache: true, age: 0.4} as FaceWho,
  elder: {skin: '#B07E58', hair: '#E6E6E6', style: 'bald', collar: '#7A6A58', beard: true, glasses: true, age: 1} as FaceWho,
};

export const FaceCU: React.FC<{
  x: number;
  y: number;
  s?: number; // scale (1 = 600 px wide)
  fear?: number;
  joy?: number;
  closed?: number;
  open?: number;
  lookX?: number;
  lookY?: number;
  tilt?: number;
  sweat?: number;
  tremble?: number;
  tear?: number;
  warm?: number; // golden key light
  cold?: number; // cold rim
  who?: FaceWho;
  opacity?: number;
}> = ({x, y, s = 1, fear = 0, joy = 0, closed = 0, open = 0, lookX = 0, lookY = 0, tilt = 0, sweat = 0, tremble = 0, tear = 0, warm = 0, cold = 0, who = WHO.pathik, opacity = 1}) => {
  const f = useCurrentFrame();
  const tr = tremble * 3;
  const dx = wob(f * 6, 1) * tr;
  const dy = wob(f * 6, 2) * tr;
  const sk = who.skin;
  const skD = shadeHex(sk, -0.2);
  const skDD = shadeHex(sk, -0.38);
  const skL = shadeHex(sk, 0.18);
  const lip = shadeHex(sk, -0.35);
  // blink (not while eyes closed by emotion)
  const bl = (f + 11) % 97;
  const blink = closed < 0.5 && fear < 0.8 && bl < 4 ? 1 - Math.abs(bl - 2) / 2 : 0;
  const cl = Math.max(closed, blink * 0.95);
  const lidUp = Math.max(0, fear * 0.35 - joy * 0.15); // fear opens wider
  const eyeH = 26 * (1 + lidUp) * (1 - cl) * (1 - joy * 0.25 * (1 - cl));
  const ix = lookX * 9;
  const iy = lookY * 8 - fear * 1;
  // brows: inner ends raised by fear, arched by joy
  const bIn = -fear * 26 + joy * 4 - closed * joy * 2;
  const bOut = -fear * 10 - joy * 8;
  // mouth
  const mo = Math.max(open, fear * 0.55);
  const smile = joy * (1 - fear);
  const corner = smile * 22 - fear * 12;
  const mw = 62 + smile * 18 + fear * 14;
  const mx = 300;
  const my = 548;
  const mouthPath =
    mo > 0.06
      ? `M${mx - mw / 2} ${my - corner * 0.6} Q${mx} ${my - 10 - smile * 4} ${mx + mw / 2} ${my - corner * 0.6} Q${mx} ${my + 12 + mo * 52 + smile * 6 + fear * 22} ${mx - mw / 2} ${my - corner * 0.6} Z`
      : `M${mx - mw / 2} ${my - corner * 0.6} Q${mx} ${my + 6 + smile * 16} ${mx + mw / 2} ${my - corner * 0.6}`;
  const hairC = who.hair;
  const age = who.age ?? 0;
  const eye = (cx: number, side: number) => {
    const w = 52;
    const top = eyeH;
    const clip = `eye${side}`;
    if (cl > 0.92) {
      // closed: happy arc when joyful, flat otherwise
      const dip = joy > 0.3 ? -10 * joy : 3;
      return <path d={`M${cx - w / 2} 382 Q${cx} ${382 - dip} ${cx + w / 2} 382`} stroke="#22140C" strokeWidth="5" fill="none" strokeLinecap="round" />;
    }
    return (
      <g>
        <defs>
          <clipPath id={clip}>
            <path d={`M${cx - w / 2} 382 Q${cx} ${382 - top} ${cx + w / 2} 382 Q${cx} ${382 + top * 0.62} ${cx - w / 2} 382 Z`} />
          </clipPath>
        </defs>
        <path d={`M${cx - w / 2} 382 Q${cx} ${382 - top} ${cx + w / 2} 382 Q${cx} ${382 + top * 0.62} ${cx - w / 2} 382 Z`} fill="#F7F2EA" />
        <g clipPath={`url(#${clip})`}>
          <circle cx={cx + ix} cy={380 + iy} r={15 - fear * 3.5} fill="#4A2C18" />
          <circle cx={cx + ix} cy={380 + iy} r={15 - fear * 3.5} fill="url(#iris)" />
          <circle cx={cx + ix} cy={380 + iy} r={7 - fear * 1.5} fill="#0E0805" />
          <circle cx={cx + ix + 5} cy={375 + iy} r={4} fill="#FFFFFF" opacity="0.9" />
          {warm > 0 && <circle cx={cx + ix - 4} cy={385 + iy} r={2.5} fill="#FFD36E" opacity={warm} />}
          {/* upper lid shadow */}
          <path d={`M${cx - w / 2} 382 Q${cx} ${382 - top} ${cx + w / 2} 382 L${cx + w / 2} 360 L${cx - w / 2} 360 Z`} fill="rgba(60,30,15,0.18)" transform="translate(0 6)" />
        </g>
        <path d={`M${cx - w / 2 - 2} 383 Q${cx} ${382 - top - 2} ${cx + w / 2 + 2} 382`} stroke="#22140C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        {joy > 0.4 && <path d={`M${cx - w / 2 + 6} ${392 + top * 0.3} Q${cx} ${398 + top * 0.3} ${cx + w / 2 - 6} ${392 + top * 0.3}`} stroke={skD} strokeWidth="3" fill="none" opacity={joy} />}
      </g>
    );
  };
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 300 * s,
        top: y - 380 * s,
        width: 600 * s,
        height: 760 * s,
        transform: `translate(${dx}px, ${dy}px) rotate(${tilt}deg)`,
        transformOrigin: '50% 60%',
        opacity,
      }}
    >
      <svg viewBox="0 0 600 760" width="100%" height="100%" style={{overflow: 'visible'}}>
        <defs>
          <radialGradient id="faceShade" cx="0.42" cy="0.4" r="0.7">
            <stop offset="0" stopColor={skL} />
            <stop offset="0.55" stopColor={sk} />
            <stop offset="1" stopColor={skD} />
          </radialGradient>
          <radialGradient id="iris" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.3" stopColor="#7A4A26" stopOpacity="0" />
            <stop offset="1" stopColor="#1E120A" stopOpacity="0.8" />
          </radialGradient>
          <linearGradient id="warmKey" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFD27A" stopOpacity={0.3 * warm} />
            <stop offset="0.6" stopColor="#FFB04A" stopOpacity={0.15 * warm} />
            <stop offset="1" stopColor="#FFB04A" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* shoulders + collar */}
        <path d="M60 760 C80 660 170 630 230 618 L370 618 C430 630 520 660 540 760 Z" fill={who.collar} />
        <path d="M60 760 C80 660 170 630 230 618 L370 618 C430 630 520 660 540 760 Z" fill="rgba(0,0,0,0.18)" />
        {who.tie && <path d="M286 640 L314 640 L326 760 L274 760 Z" fill={who.tie} />}
        {who.tie && <path d="M240 616 L300 660 L360 616 L346 606 L300 640 L254 606 Z" fill="#F5F7FA" />}
        <path d="M250 560 L350 560 L360 640 Q300 668 240 640 Z" fill={skD} />
        {/* long hair behind */}
        {(who.style === 'long' || who.female) && <path d="M150 300 C120 460 150 600 200 650 L400 650 C450 600 480 460 450 300 Z" fill={hairC} />}
        {/* ears */}
        <ellipse cx="150" cy="400" rx="26" ry="44" fill={skD} />
        <ellipse cx="452" cy="400" rx="24" ry="42" fill={skD} />
        {/* head */}
        <path d="M156 330 C150 220 220 160 302 160 C384 160 452 220 446 330 L440 430 C432 520 380 600 300 606 C222 600 170 520 160 430 Z" fill="url(#faceShade)" />
        {/* cheek / jaw shading */}
        <path d="M160 430 C170 520 222 600 300 606 C250 590 200 540 186 440 Z" fill={skD} opacity="0.35" />
        {age > 0 && (
          <g stroke={skDD} strokeWidth="3" fill="none" opacity={0.55 * age} strokeLinecap="round">
            <path d="M226 300 Q300 288 376 300" />
            <path d="M236 318 Q300 308 366 318" />
            <path d="M210 410 q-12 20 -6 40" />
            <path d="M392 410 q12 20 6 40" />
            <path d="M246 506 q-18 22 -10 50" />
            <path d="M356 506 q18 22 10 50" />
          </g>
        )}
        {/* hair */}
        {who.style === 'topi' && (
          <>
            <path d="M156 330 C150 260 180 210 230 196 L376 196 C424 210 452 260 446 330 C440 300 430 280 410 270 C350 262 250 262 190 270 C172 282 160 300 156 330 Z" fill={hairC} />
            <path d="M176 232 L424 232 L404 110 L196 120 Z" fill={who.topi ?? '#8B3A2E'} />
            <path d="M184 196 L416 196 M190 160 L410 154 M194 132 L406 126" stroke="rgba(255,226,170,0.45)" strokeWidth="6" />
            <path d="M176 232 L424 232 L420 214 L180 214 Z" fill="rgba(0,0,0,0.25)" />
          </>
        )}
        {who.style === 'short' && <path d="M152 340 C140 220 210 150 302 150 C396 150 462 214 448 340 C440 290 420 250 380 236 C330 250 260 250 200 232 C176 252 160 290 152 340 Z" fill={hairC} />}
        {who.style === 'kid' && <path d="M152 330 C140 210 214 146 304 148 C396 150 462 214 448 330 C430 280 400 240 352 228 C330 246 300 250 270 236 C230 250 190 262 168 290 C160 300 155 314 152 330 Z" fill={hairC} />}
        {who.style === 'bald' && (
          <>
            <path d="M156 360 C150 320 154 290 166 270 C176 300 180 330 182 372 Z" fill={hairC} />
            <path d="M446 360 C452 320 448 290 436 270 C426 300 422 330 420 372 Z" fill={hairC} />
            <ellipse cx="300" cy="215" rx="90" ry="30" fill="#FFFFFF" opacity="0.12" />
          </>
        )}
        {(who.style === 'bun' || who.female) && (
          <>
            <path d="M152 340 C140 220 210 150 302 150 C396 150 462 214 448 340 C430 280 380 220 302 214 C224 220 172 280 152 340 Z" fill={hairC} />
            <path d="M300 160 L300 214" stroke={shadeHex(hairC, 0.2)} strokeWidth="4" />
            <circle cx="300" cy="350" r="9" fill="#B3202A" />
          </>
        )}
        {/* brows */}
        <path d={`M196 ${336 + bOut} Q232 ${318 + (bIn + bOut) / 2} 266 ${330 + bIn}`} stroke={hairC === '#E6E6E6' ? '#A8A8A8' : hairC} strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d={`M334 ${330 + bIn} Q368 ${318 + (bIn + bOut) / 2} 404 ${336 + bOut}`} stroke={hairC === '#E6E6E6' ? '#A8A8A8' : hairC} strokeWidth="12" fill="none" strokeLinecap="round" />
        {fear > 0.3 && <path d={`M286 ${318 + bIn * 0.6} Q300 ${306 + bIn * 0.6} 314 ${318 + bIn * 0.6}`} stroke={skDD} strokeWidth="3" fill="none" opacity={fear * 0.7} />}
        {eye(232, 0)}
        {eye(368, 1)}
        {who.glasses && (
          <g stroke="#1A1A1A" strokeWidth="6" fill="rgba(210,225,255,0.12)">
            <rect x="186" y="344" width="92" height="74" rx="22" />
            <rect x="322" y="344" width="92" height="74" rx="22" />
            <path d="M278 372 Q300 362 322 372" fill="none" />
          </g>
        )}
        {/* nose */}
        <path d="M300 392 C296 430 284 456 276 470 Q300 486 324 470" stroke={skDD} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="300" cy="472" rx="30" ry="12" fill={skD} opacity="0.3" />
        {/* cheeks flush when joyful */}
        {joy > 0 && (
          <>
            <ellipse cx="214" cy="470" rx="34" ry="18" fill="#E2735A" opacity={0.28 * joy} />
            <ellipse cx="386" cy="470" rx="34" ry="18" fill="#E2735A" opacity={0.28 * joy} />
          </>
        )}
        {/* mouth */}
        {mo > 0.06 ? (
          <g>
            <path d={mouthPath} fill="#3A120E" />
            {smile > 0.2 && <path d={`M${mx - mw / 2 + 8} ${my - corner * 0.6 + 2} Q${mx} ${my - 4} ${mx + mw / 2 - 8} ${my - corner * 0.6 + 2} L${mx + mw / 2 - 14} ${my + 6} Q${mx} ${my + 8} ${mx - mw / 2 + 14} ${my + 6} Z`} fill="#F4EEE6" />}
            {fear > 0.4 && <path d={`M${mx - mw / 2 + 10} ${my - corner * 0.6 + 4} L${mx + mw / 2 - 10} ${my - corner * 0.6 + 4} L${mx + mw / 2 - 16} ${my + 10} L${mx - mw / 2 + 16} ${my + 10} Z`} fill="#EEE6DC" opacity="0.9" />}
            {open > 0.3 && warm > 0.3 && <ellipse cx={mx} cy={my + 20} rx="12" ry="8" fill="#FFB52E" opacity={warm} />}
          </g>
        ) : (
          <path d={mouthPath} stroke={lip} strokeWidth="7" fill="none" strokeLinecap="round" />
        )}
        <path d={`M${mx - 26} ${my + 34 + mo * 40} Q${mx} ${my + 44 + mo * 40} ${mx + 26} ${my + 34 + mo * 40}`} stroke={skD} strokeWidth="4" fill="none" opacity="0.5" />
        {who.mustache && <path d={`M${mx - 54} ${my - 22 - corner * 0.3} Q${mx - 30} ${my - 40} ${mx} ${my - 30} Q${mx + 30} ${my - 40} ${mx + 54} ${my - 22 - corner * 0.3} Q${mx + 30} ${my - 24} ${mx} ${my - 20} Q${mx - 30} ${my - 24} ${mx - 54} ${my - 22 - corner * 0.3} Z`} fill={hairC} />}
        {who.beard && <path d="M170 450 C176 540 230 606 300 610 C370 606 424 540 430 450 C410 520 380 560 300 566 C220 560 190 520 170 450 Z" fill={hairC} opacity="0.95" />}
        {/* stubble */}
        {!who.beard && !who.female && who.style !== 'kid' && <path d="M186 470 C200 560 250 600 300 604 C350 600 400 560 414 470 C400 540 360 580 300 584 C240 580 200 540 186 470 Z" fill={skDD} opacity="0.18" />}
        {/* light */}
        {warm > 0 && <path d="M156 330 C150 220 220 160 302 160 C384 160 452 220 446 330 L440 430 C432 520 380 600 300 606 C222 600 170 520 160 430 Z" fill="url(#warmKey)" style={{mixBlendMode: 'screen'}} />}
        {cold > 0 && <path d="M446 330 L440 430 C432 520 380 600 300 606 C372 590 420 520 430 430 L436 330 C440 250 410 200 360 176 C420 196 452 250 446 330 Z" fill="#9CC6E8" opacity={0.5 * cold} />}
        {/* sweat */}
        {sweat > 0 &&
          [0, 1, 2].map((i) => {
            const cyc = ((f + i * 23) % 70) / 70;
            const sx = [214, 398, 262][i];
            const sy = [262, 280, 250][i] + cyc * 110;
            return <path key={i} d={`M${sx} ${sy} q9 18 0 26 q-9 -8 0 -26 Z`} fill="#D8F0FA" opacity={sweat * (1 - cyc) * 0.9} stroke="#FFFFFF" strokeWidth="1.5" />;
          })}
        {tear > 0 && <path d={`M250 ${410 + tear * 120} q9 18 0 26 q-9 -8 0 -26 Z`} fill="#D8F0FA" opacity={0.9} />}
      </svg>
    </div>
  );
};

/** Close-up of two hands gripping the vine (trembling, slipping). */
export const HandsCU: React.FC<{x: number; y: number; s?: number; tremble?: number; slip?: number; skin?: string; sleeve?: string; fibres?: number}> = ({
  x,
  y,
  s = 1,
  tremble = 0,
  slip = 0,
  skin = '#C68B5E',
  sleeve = '#E9DEC8',
  fibres = 1,
}) => {
  const f = useCurrentFrame();
  const dx = wob(f * 8, 3) * tremble * 6;
  const dy = wob(f * 8, 4) * tremble * 4 + slip * 30;
  const skD = shadeHex(skin, -0.25);
  const skL = shadeHex(skin, 0.12);
  const hand = (cy: number, flip: number, rot: number) => (
    <g transform={`translate(${300 + dx} ${cy + dy}) rotate(${rot}) scale(${flip} 1)`}>
      {/* forearm + sleeve running out of frame */}
      <path d="M-40 20 L-46 260 L50 260 L40 20 Z" fill={skin} />
      <path d="M-40 20 L-46 260 L-10 260 L-12 20 Z" fill={skD} opacity="0.5" />
      <path d="M-50 230 L-70 900 L80 900 L56 230 Z" fill={sleeve} />
      <path d="M-50 230 L-70 900 L-10 900 L-6 230 Z" fill="rgba(0,0,0,0.14)" />
      <path d="M-34 34 L-30 -10 L34 -10 L38 34 Z" fill={skD} />
      {/* fist around the vine */}
      <path d="M-74 -78 C-80 -110 -40 -126 0 -122 C50 -120 82 -100 78 -66 L74 -14 C60 6 -50 8 -70 -10 Z" fill={skin} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M${-64 + i * 36} -112 C${-60 + i * 36} -70 ${-58 + i * 36} -40 ${-54 + i * 36} -14`} stroke={skD} strokeWidth="4" fill="none" opacity="0.8" />
          <ellipse cx={-48 + i * 36} cy={-96} rx="12" ry="9" fill={skL} opacity="0.55" />
        </g>
      ))}
      {/* thumb wrapping over */}
      <path d="M58 -96 C96 -86 100 -50 76 -40 C60 -34 40 -48 36 -62 Z" fill={skin} stroke={skD} strokeWidth="3" />
      <ellipse cx="80" cy="-66" rx="9" ry="12" fill="#E8C6A6" opacity="0.8" />
    </g>
  );
  return (
    <div style={{position: 'absolute', left: x - 300 * s, top: y - 500 * s, width: 600 * s, height: 1000 * s}}>
      <svg viewBox="0 0 600 1000" width="100%" height="100%" style={{overflow: 'visible'}}>
        <defs>
          <linearGradient id="vineCU" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#24381A" />
            <stop offset="0.45" stopColor="#5E7F3A" />
            <stop offset="1" stopColor="#1C2C14" />
          </linearGradient>
        </defs>
        <rect x={262 + dx * 0.5} y="-200" width="76" height="1400" fill="url(#vineCU)" />
        {Array.from({length: 16}).map((_, i) => (
          <path key={i} d={`M${264 + dx * 0.5} ${-200 + i * 90} l72 40`} stroke="#2A4020" strokeWidth="5" opacity="0.6" />
        ))}
        {fibres < 1 && <rect x={262} y="-200" width="76" height="1400" fill="rgba(0,0,0,0)" />}
        {hand(330, 1, -16)}
        {hand(600, -1, 14)}
      </svg>
    </div>
  );
};
