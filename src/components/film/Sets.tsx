import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {mixColor, Ridge, Sky, Stars, Sun, type SkyMood} from './kit';

/** Interiors, props and symbols for the modern-life part of the film (original SVG). */

export const SERIF = "'Tiro Devanagari Hindi', 'Mukta', serif";

/** Room interior: back wall, floor, a window showing the sky. */
export const Room: React.FC<{wall?: string; floor?: string; sky?: SkyMood; skyTo?: SkyMood; skyT?: number; window?: [number, number, number, number]; floorY?: number; lamp?: number; children?: React.ReactNode; dark?: number}> = ({
  wall = '#5A4A3E',
  floor = '#3A2A1E',
  sky = 'dusk',
  skyTo,
  skyT = 0,
  window = [600, 380, 380, 520],
  floorY = 1380,
  lamp = 0,
  dark = 0,
  children,
}) => {
  const [wx, wy, ww, wh] = window;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${mixColor(wall, '#000000', 0.25 + dark * 0.5)}, ${mixColor(wall, '#000000', dark * 0.5)} 70%)`}} />
      {/* window */}
      <div style={{position: 'absolute', left: wx, top: wy, width: ww, height: wh, overflow: 'hidden', border: '14px solid #2A1E16', borderRadius: 6}}>
        <div style={{position: 'absolute', left: -wx, top: -wy, width: 1080, height: 1920}}>
          <Sky mood={sky} to={skyTo} t={skyT} h={1200} />
          {(sky === 'night' || skyTo === 'night') && <Stars n={40} h={900} o={skyTo === 'night' ? skyT : 1} />}
          <Ridge y={wy + wh * 0.55} h={260} c="#2A2E36" seed={4} jag={0.5} />
        </div>
        <div style={{position: 'absolute', left: ww / 2 - 7, top: 0, width: 14, height: wh, background: '#2A1E16'}} />
        <div style={{position: 'absolute', left: 0, top: wh / 2 - 7, width: ww, height: 14, background: '#2A1E16'}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: floorY, width: 1080, height: 1920 - floorY, background: `linear-gradient(180deg, ${mixColor(floor, '#000', dark * 0.4)}, ${mixColor(floor, '#000000', 0.4 + dark * 0.4)})`}} />
      <div style={{position: 'absolute', left: 0, top: floorY - 10, width: 1080, height: 14, background: mixColor(floor, '#000', 0.3)}} />
      {lamp > 0 && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 18% 40%, rgba(255,200,120,0.35), rgba(0,0,0,0) 45%)', opacity: lamp}} />}
      {children}
    </AbsoluteFill>
  );
};

export const Sofa: React.FC<{x: number; y: number; w?: number; c?: string}> = ({x, y, w = 620, c = '#7A3A2E'}) => (
  <svg style={{position: 'absolute', left: x - w / 2, top: y - 220, overflow: 'visible'}} width={w} height={260}>
    <rect x="0" y="40" width={w} height="130" rx="40" fill={mixColor(c, '#000', 0.2)} />
    <rect x="30" y="120" width={w - 60} height="90" rx="26" fill={c} />
    <rect x="-10" y="100" width="70" height="130" rx="30" fill={mixColor(c, '#000', 0.1)} />
    <rect x={w - 60} y="100" width="70" height="130" rx="30" fill={mixColor(c, '#000', 0.1)} />
    <rect x="40" y="226" width="16" height="30" fill="#2A1A10" />
    <rect x={w - 56} y="226" width="16" height="30" fill="#2A1A10" />
  </svg>
);

export const Table: React.FC<{x: number; y: number; w?: number; food?: boolean; covered?: boolean}> = ({x, y, w = 560, food, covered}) => (
  <svg style={{position: 'absolute', left: x - w / 2, top: y - 40, overflow: 'visible'}} width={w} height={240}>
    {food && (
      <g>
        {[0.2, 0.42, 0.62, 0.82].map((p, i) => (
          <g key={i} transform={`translate(${w * p} 18)`}>
            <ellipse rx="44" ry="13" fill="#EDE6DA" />
            {covered ? <path d="M-34 0 Q0 -46 34 0 Z" fill="#B8B0A2" /> : <ellipse cx="0" cy="-5" rx="28" ry="9" fill={['#E7B84A', '#C94A2A', '#7AA040', '#F2E6C8'][i]} />}
          </g>
        ))}
      </g>
    )}
    <rect x="0" y="26" width={w} height="22" rx="6" fill="#6A4630" />
    <rect x="30" y="48" width="18" height="180" fill="#4A3020" />
    <rect x={w - 48} y="48" width="18" height="180" fill="#4A3020" />
  </svg>
);

export const Desk: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 560}) => (
  <svg style={{position: 'absolute', left: x - w / 2, top: y, overflow: 'visible'}} width={w} height={300}>
    <rect x="0" y="0" width={w} height="26" rx="6" fill="#4A3A30" />
    <rect x="20" y="26" width="20" height="260" fill="#2E241E" />
    <rect x={w - 40} y="26" width="20" height="260" fill="#2E241E" />
  </svg>
);

/** Laptop (side view), lid open 0..1, screen glow */
export const Laptop: React.FC<{x: number; y: number; s?: number; open?: number; glow?: number; screen?: React.ReactNode}> = ({x, y, s = 1, open = 1, glow = 1, screen}) => {
  const a = -100 * open; // lid angle
  return (
    <div style={{position: 'absolute', left: x - 120 * s, top: y - 180 * s, width: 240 * s, height: 200 * s}}>
      <svg viewBox="-120 -180 240 200" width="100%" height="100%" style={{overflow: 'visible'}}>
        {glow > 0 && open > 0.3 && <ellipse cx="-20" cy="-60" rx="160" ry="120" fill="url(#lapGlow)" opacity={glow * open} />}
        <defs>
          <radialGradient id="lapGlow">
            <stop offset="0" stopColor="#9CC8FF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#9CC8FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="-90" y="-8" width="150" height="10" rx="3" fill="#8A929C" />
        <g transform={`rotate(${a} 60 -4)`}>
          <rect x="-90" y="-10" width="150" height="8" rx="3" fill="#6A727C" />
        </g>
        {open > 0.05 && (
          <g transform={`rotate(${a + 90} 60 -4)`} opacity={1}>
            <rect x="56" y="-150" width="8" height="146" rx="3" fill="#6A727C" />
          </g>
        )}
        {screen && open > 0.8 && <g>{screen}</g>}
      </svg>
    </div>
  );
};

export const Phone: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; buzz?: number; rot?: number; glow?: number}> = ({x, y, s = 1, children, buzz = 0, rot = 0, glow = 1}) => {
  const f = useCurrentFrame();
  const bx = buzz ? Math.sin(f * 2.5) * 4 * buzz : 0;
  return (
    <div style={{position: 'absolute', left: x - 110 * s + bx, top: y - 220 * s, width: 220 * s, height: 440 * s, transform: `rotate(${rot}deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 34 * s, background: '#15171C', boxShadow: `0 0 ${60 * s * glow}px rgba(150,200,255,${0.35 * glow})`}} />
      <div style={{position: 'absolute', left: 12 * s, top: 16 * s, right: 12 * s, bottom: 16 * s, borderRadius: 24 * s, overflow: 'hidden', background: 'linear-gradient(180deg, #1D2A3A, #0E141C)'}}>{children}</div>
    </div>
  );
};

export const WallClock: React.FC<{x: number; y: number; r?: number; speed?: number; t?: number}> = ({x, y, r = 70, speed = 1, t}) => {
  const f = useCurrentFrame();
  const tt = (t ?? f) * speed;
  return (
    <svg style={{position: 'absolute', left: x - r, top: y - r, overflow: 'visible'}} width={r * 2} height={r * 2} viewBox="-50 -50 100 100">
      <circle r="48" fill="#EDE6DA" stroke="#3A2A1E" strokeWidth="5" />
      {Array.from({length: 12}).map((_, i) => (
        <line key={i} x1="0" y1="-40" x2="0" y2="-34" stroke="#3A2A1E" strokeWidth="3" transform={`rotate(${i * 30})`} />
      ))}
      <line x1="0" y1="0" x2="0" y2="-24" stroke="#2A1E16" strokeWidth="5" strokeLinecap="round" transform={`rotate(${tt * 0.5})`} />
      <line x1="0" y1="0" x2="0" y2="-36" stroke="#2A1E16" strokeWidth="3" strokeLinecap="round" transform={`rotate(${tt * 6})`} />
      <circle r="3" fill="#B3202A" />
    </svg>
  );
};

/** Wall calendar with flipping pages (page index advances with `page`) */
export const Calendar: React.FC<{x: number; y: number; s?: number; page: number}> = ({x, y, s = 1, page}) => {
  const months = ['बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'];
  const i = Math.floor(page);
  const fl = page - i;
  return (
    <div style={{position: 'absolute', left: x - 90 * s, top: y - 110 * s, width: 180 * s, height: 220 * s, fontFamily: "'Mukta', sans-serif"}}>
      <div style={{position: 'absolute', inset: 0, background: '#F3EEE4', borderRadius: 8 * s, boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 56 * s, background: '#B3202A', borderRadius: `${8 * s}px ${8 * s}px 0 0`, color: '#fff', fontSize: 30 * s, fontWeight: 700, textAlign: 'center', lineHeight: `${56 * s}px`}}>{months[i % 12]}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 70 * s, textAlign: 'center', fontSize: 90 * s, fontWeight: 800, color: '#2A1E16'}}>{['१', '७', '१५', '२२', '२९'][i % 5]}</div>
      {fl > 0.05 && <div style={{position: 'absolute', inset: 0, background: '#E8E0D2', transformOrigin: '50% 0', transform: `perspective(${600 * s}px) rotateX(${fl * 170}deg)`, borderRadius: 8 * s, opacity: 1 - fl * 0.3}} />}
    </div>
  );
};

/** Diya (oil lamp) with flickering flame */
export const Diya: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f * 0.9) * 0.08 + Math.sin(f * 2.3) * 0.05;
  return (
    <svg style={{position: 'absolute', left: x - 80 * s, top: y - 120 * s, overflow: 'visible'}} width={160 * s} height={160 * s} viewBox="-80 -120 160 160">
      <defs>
        <radialGradient id="diyaGlow">
          <stop offset="0" stopColor="#FFD27A" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFB04A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flameG" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FF8A1A" />
          <stop offset="0.6" stopColor="#FFD24A" />
          <stop offset="1" stopColor="#FFF6D0" />
        </linearGradient>
      </defs>
      <circle cx="0" cy="-40" r={110 * fl} fill="url(#diyaGlow)" />
      <path d="M-50 0 Q0 40 50 0 Q30 -6 0 -6 Q-30 -6 -50 0 Z" fill="#B0622A" />
      <path d="M-50 0 Q0 20 50 0" stroke="#7A3E18" strokeWidth="3" fill="none" />
      <g transform={`translate(0 -8) scale(${fl} ${fl * (1 + Math.sin(f * 1.3) * 0.06)}) rotate(${Math.sin(f / 4) * 4})`}>
        <path d="M0 -46 C10 -26 12 -12 0 0 C-12 -12 -10 -26 0 -46 Z" fill="url(#flameG)" />
        <path d="M0 -22 C4 -14 4 -8 0 -2 C-4 -8 -4 -14 0 -22 Z" fill="#FFFFFF" opacity="0.85" />
      </g>
    </svg>
  );
};

/** Curling incense smoke */
export const Incense: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg style={{position: 'absolute', left: x - 100 * s, top: y - 500 * s, overflow: 'visible'}} width={200 * s} height={520 * s} viewBox="-100 -500 200 520">
      <line x1="0" y1="20" x2="0" y2="-120" stroke="#6A3A1E" strokeWidth="4" />
      <circle cx="0" cy="-120" r="4" fill="#FF7A2A" />
      {[0, 1, 2].map((i) => {
        const o = (f / 3 + i * 40) % 120;
        const d = `M0 -120 C${Math.sin(f / 20 + i) * 30} -200 ${-Math.sin(f / 17 + i) * 40} -280 ${Math.sin(f / 23 + i) * 35} -360 S${Math.sin(f / 13) * 30} -460 ${Math.sin(f / 19 + i) * 50} -500`;
        return <path key={i} d={d} stroke="rgba(230,230,240,0.35)" strokeWidth={6 + i * 3} fill="none" strokeLinecap="round" strokeDasharray="60 40" strokeDashoffset={-o * 3} />;
      })}
    </svg>
  );
};

/** Framed devotional painting of Lord Krishna (stylised, respectful: crown with peacock feather, flute). */
export const KrishnaFrame: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 1}) => (
  <div style={{position: 'absolute', left: x - 200 * s, top: y - 260 * s, width: 400 * s, height: 520 * s}}>
    <svg viewBox="0 0 400 520" width="100%" height="100%" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id="kHalo">
          <stop offset="0" stopColor="#FFE6A0" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#F2B84A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#F2B84A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E4A52" />
          <stop offset="1" stopColor="#0E2A30" />
        </linearGradient>
      </defs>
      {glow > 0 && <ellipse cx="200" cy="260" rx="320" ry="380" fill="url(#kHalo)" opacity={0.35 * glow} />}
      <rect x="0" y="0" width="400" height="520" rx="10" fill="#B8862E" />
      <rect x="14" y="14" width="372" height="492" rx="6" fill="#7A5418" />
      <rect x="26" y="26" width="348" height="468" fill="url(#kBg)" />
      <circle cx="200" cy="200" r="120" fill="url(#kHalo)" />
      {/* lotus + garment */}
      <path d="M60 494 C80 400 140 360 200 356 C260 360 320 400 340 494 Z" fill="#E8B42A" />
      <path d="M90 494 C110 430 150 400 200 398 C250 400 290 430 310 494" stroke="#C98A18" strokeWidth="6" fill="none" />
      {/* garland */}
      <path d="M130 372 Q200 452 270 372" stroke="#F09A3E" strokeWidth="14" fill="none" strokeDasharray="10 6" strokeLinecap="round" />
      {/* neck + face (blue) */}
      <rect x="182" y="300" width="36" height="60" rx="14" fill="#4E74B8" />
      <ellipse cx="200" cy="250" rx="62" ry="74" fill="#5B82C6" />
      {/* hair */}
      <path d="M138 250 C130 190 160 160 200 160 C240 160 270 190 262 250 C254 220 238 206 200 204 C162 206 146 220 138 250 Z" fill="#14161E" />
      <path d="M140 250 C136 290 146 320 160 336" stroke="#14161E" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M260 250 C264 290 254 320 240 336" stroke="#14161E" strokeWidth="14" fill="none" strokeLinecap="round" />
      {/* crown (mukut) */}
      <path d="M150 196 L162 140 L182 168 L200 120 L218 168 L238 140 L250 196 Z" fill="#E8B42A" stroke="#A8761A" strokeWidth="3" />
      <circle cx="200" cy="170" r="8" fill="#C0303A" />
      {/* peacock feather */}
      <g transform="translate(232 128) rotate(24)">
        <path d="M0 40 C-4 10 -2 -30 0 -60" stroke="#3A6A3A" strokeWidth="3" fill="none" />
        <ellipse cx="0" cy="-60" rx="20" ry="30" fill="#2E7A6A" />
        <ellipse cx="0" cy="-58" rx="13" ry="20" fill="#2A5AA8" />
        <ellipse cx="0" cy="-56" rx="7" ry="11" fill="#E8B42A" />
        <ellipse cx="0" cy="-55" rx="3.5" ry="6" fill="#14205A" />
      </g>
      {/* serene eyes (lowered), tilak, smile */}
      <path d="M170 248 Q180 254 190 248" stroke="#14161E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M210 248 Q220 254 230 248" stroke="#14161E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M200 214 L200 234" stroke="#F2E6C8" strokeWidth="4" />
      <path d="M196 214 L204 214" stroke="#E8B42A" strokeWidth="3" />
      <path d="M186 296 Q200 302 214 296" stroke="#2A2E50" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* flute held horizontally with hands */}
      <rect x="70" y="300" width="250" height="13" rx="6" fill="#9A6A30" />
      {[110, 140, 170].map((fx) => (
        <circle key={fx} cx={fx} cy="306" r="3" fill="#5A3A18" />
      ))}
      <ellipse cx="120" cy="312" rx="20" ry="14" fill="#5B82C6" />
      <ellipse cx="236" cy="312" rx="20" ry="14" fill="#5B82C6" />
    </svg>
  </div>
);

/** Marigold garland hanging (swag) */
export const Garland: React.FC<{x1: number; x2: number; y: number; sag?: number}> = ({x1, x2, y, sag = 80}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
    {Array.from({length: 18}).map((_, i) => {
      const t = i / 17;
      const px = x1 + (x2 - x1) * t;
      const py = y + Math.sin(t * Math.PI) * sag;
      return <circle key={i} cx={px} cy={py} r="14" fill={i % 2 ? '#F09A3E' : '#F6C44A'} />;
    })}
  </svg>
);

// ----------------------------------------------------------------- "honey" items of modern life
export const MoneyStack: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={320 * s} height={220 * s} viewBox="0 0 320 220" style={{overflow: 'visible'}}>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${20 + (i % 2) * 8} ${150 - i * 28})`}>
        <rect width="270" height="60" rx="8" fill={i % 2 ? '#3E9A62' : '#4FB070'} stroke="#226A40" strokeWidth="3" />
        <rect x="118" width="34" height="60" fill="#F2D27A" />
        <circle cx="60" cy="30" r="16" fill="none" stroke="#226A40" strokeWidth="3" />
      </g>
    ))}
  </svg>
);
export const PromoLetter: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={260 * s} height={330 * s} viewBox="0 0 260 330" style={{overflow: 'visible'}}>
    <rect width="260" height="330" rx="10" fill="#F7F2E8" />
    <rect x="20" y="22" width="220" height="40" rx="6" fill="#2F4A7A" />
    <text x="130" y="52" textAnchor="middle" fontFamily="'Mukta', sans-serif" fontWeight="800" fontSize="26" fill="#FFF">PROMOTION</text>
    {[90, 120, 150, 180, 210].map((yy) => (
      <rect key={yy} x="30" y={yy} width={yy === 210 ? 120 : 200} height="10" rx="5" fill="#CFC6B6" />
    ))}
    <circle cx="190" cy="268" r="34" fill="#C0303A" />
    <path d="M174 268 l10 10 l20 -22" stroke="#FFF" strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg>
);
export const HouseBig: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={380 * s} height={300 * s} viewBox="0 0 380 300" style={{overflow: 'visible'}}>
    <path d="M30 140 L190 20 L350 140 Z" fill="#8A3A2E" />
    <rect x="60" y="138" width="260" height="160" fill="#F2E6C8" />
    <rect x="164" y="200" width="56" height="98" fill="#6A4630" />
    {[90, 250].map((wx) => (
      <g key={wx}>
        <rect x={wx} y="170" width="50" height="46" fill="#FFD27A" />
        <path d={`M${wx + 25} 170 L${wx + 25} 216 M${wx} 193 L${wx + 50} 193`} stroke="#6A4630" strokeWidth="4" />
      </g>
    ))}
    <rect x="270" y="40" width="30" height="70" fill="#6A2A20" />
  </svg>
);
export const CarSide: React.FC<{s?: number; c?: string}> = ({s = 1, c = '#B3202A'}) => (
  <svg width={420 * s} height={180 * s} viewBox="0 0 420 180" style={{overflow: 'visible'}}>
    <path d="M20 120 L40 80 L130 70 L180 26 L300 26 L350 74 L400 86 L406 126 Z" fill={c} />
    <path d="M190 36 L290 36 L330 74 L150 74 Z" fill="#A8C8E8" />
    <path d="M240 36 L240 74" stroke={c} strokeWidth="8" />
    {[100, 320].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="128" r="34" fill="#1A1A1A" />
        <circle cx={cx} cy="128" r="15" fill="#B8B8B8" />
      </g>
    ))}
    <rect x="384" y="94" width="18" height="12" rx="4" fill="#FFE6A0" />
  </svg>
);
export const Trophy: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={240 * s} height={320 * s} viewBox="0 0 240 320" style={{overflow: 'visible'}}>
    <path d="M60 30 L180 30 L170 140 Q120 190 70 140 Z" fill="#E8B42A" />
    <path d="M60 50 Q10 50 20 100 Q30 140 74 140" stroke="#E8B42A" strokeWidth="14" fill="none" />
    <path d="M180 50 Q230 50 220 100 Q210 140 166 140" stroke="#E8B42A" strokeWidth="14" fill="none" />
    <rect x="106" y="170" width="28" height="60" fill="#C98A18" />
    <rect x="60" y="230" width="120" height="30" rx="6" fill="#6A4630" />
    <rect x="44" y="260" width="152" height="40" rx="6" fill="#4A3020" />
    <path d="M90 50 Q96 110 120 130" stroke="#FFF2C0" strokeWidth="8" fill="none" opacity="0.7" />
  </svg>
);

/** spotlight + applauding silhouettes */
export const Applause: React.FC<{o?: number}> = ({o = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, opacity: o}} width={1080} height={1920}>
      {Array.from({length: 9}).map((_, i) => {
        const x = 60 + i * 120;
        const clap = Math.abs(Math.sin(f / 3 + i)) * 10;
        return (
          <g key={i} transform={`translate(${x} ${1500 + (i % 2) * 30})`} fill="#0E0E12">
            <circle cx="0" cy="-90" r="34" />
            <path d="M-50 60 C-50 -20 -30 -46 0 -46 C30 -46 50 -20 50 60 Z" />
            <path d={`M${-24 + clap} -60 l-10 -50 M${24 - clap} -60 l10 -50`} stroke="#0E0E12" strokeWidth="18" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
};

/** A sunrise landscape with a ridge path (for "walking towards the light") */
export const SunriseLand: React.FC<{t: number; sunY?: number}> = ({t, sunY = 900}) => (
  <AbsoluteFill>
    <Sky mood="dawn" to="gold" t={t} h={1920} />
    <Sun x={700} y={sunY} r={110} c="#FFE2A0" glow={1} />
    <Ridge y={880} h={400} c="#6A4A52" haze="#C98A6A" seed={21} jag={0.6} />
    <Ridge y={1060} h={420} c="#3A2A30" haze="#7A4A40" seed={22} jag={0.7} />
    <svg style={{position: 'absolute', left: 0, top: 1300}} width={1080} height={620}>
      <path d="M0 100 C300 40 700 80 1080 30 L1080 620 L0 620 Z" fill="#2A1E1A" />
      <path d="M0 140 C300 90 700 120 1080 70" stroke="#C98A4A" strokeWidth="6" fill="none" opacity="0.6" />
    </svg>
  </AbsoluteFill>
);

/** Birds flying (simple wing flaps) */
export const Birds: React.FC<{n?: number; y?: number; seed?: string}> = ({n = 6, y = 500, seed = 'bd'}) => {
  const f = useCurrentFrame();
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1080} height={1920}>
      {Array.from({length: n}).map((_, i) => {
        const x = ((random(`${seed}x${i}`) * 1400 + f * (2 + random(`${seed}s${i}`) * 2)) % 1400) - 160;
        const yy = y + random(`${seed}y${i}`) * 300 + Math.sin(f / 15 + i) * 10;
        const w = Math.sin(f / 3 + i) * 10;
        return <path key={i} d={`M${x - 16} ${yy - w} Q${x - 6} ${yy - 4} ${x} ${yy} Q${x + 6} ${yy - 4} ${x + 16} ${yy - w}`} stroke="#1A1410" strokeWidth="3.5" fill="none" />;
      })}
    </svg>
  );
};

/** Serif title text with soft glow (gold or white). */
export const Title: React.FC<{text: string; x?: number; y: number; size?: number; c?: string; o?: number; glow?: boolean; w?: number; spacing?: number}> = ({text, x = 540, y, size = 84, c = '#F3CF7A', o = 1, glow = true, w = 960, spacing = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: x - w / 2,
      top: y - size * 0.7,
      width: w,
      textAlign: 'center',
      fontFamily: SERIF,
      fontSize: size,
      lineHeight: 1.35,
      color: c,
      opacity: o,
      // letter-spacing breaks Devanagari conjuncts in Chrome: only apply it to Latin text
      letterSpacing: /[\u0900-\u097F]/.test(text) ? 0 : spacing,
      textShadow: glow ? `0 0 24px ${c === '#FFFFFF' ? 'rgba(255,255,255,0.35)' : 'rgba(243,207,122,0.45)'}, 0 4px 14px rgba(0,0,0,0.8)` : '0 4px 14px rgba(0,0,0,0.8)',
    }}
  >
    {text}
  </div>
);
