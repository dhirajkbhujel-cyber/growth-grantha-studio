import React from 'react';
import {useCurrentFrame} from 'remotion';
import {groupNepali, devDigits} from '../../lib/format';
import {FONT, LC} from '../../theme';

/**
 * Flat 2D illustrated props for story scenes (light theme). All are SVG/HTML,
 * sized by props, positioned by the caller (wrap in an absolutely positioned div
 * or <At>). Reuse across Growth Grantha videos.
 */

const box = (x: number, y: number, w: number, h: number, style?: React.CSSProperties): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h, ...style});
export const npr = (n: number) => `रु. ${devDigits(groupNepali(n))}`;

// ------------------------------------------------------------------ small hand items (hand-local coords)
/** phone held in a hand (Person rightItem) */
export const HandPhone: React.FC<{glow?: boolean}> = ({glow}) => (
  <g transform="translate(-9,-30)">
    <rect x="0" y="0" width="22" height="40" rx="4" fill="#1F2933" />
    <rect x="2.5" y="4" width="17" height="30" rx="2" fill={glow ? '#7FE3B8' : '#9FB3C8'} />
  </g>
);
export const HandBag: React.FC<{c?: string}> = ({c = LC.gold}) => (
  <g transform="translate(-20,0)">
    <path d="M10 6 q10 -14 20 0" stroke={LC.ink} strokeWidth="3" fill="none" />
    <rect x="0" y="6" width="40" height="40" rx="5" fill={c} />
  </g>
);

// ------------------------------------------------------------------ bank card / balance
export const BankCard: React.FC<{amount: number; label?: string; w?: number; danger?: number; shake?: number}> = ({amount, label = 'बैंक खाता · Balance', w = 640, danger = 0, shake = 0}) => {
  const h = w * 0.56;
  const bg = danger > 0 ? `linear-gradient(135deg, #E5484D ${-100 + danger * 100}%, ${LC.emerald} ${danger * 100 + 20}%, ${LC.emeraldDeep})` : `linear-gradient(135deg, ${LC.emerald}, ${LC.emeraldDeep})`;
  return (
    <div style={{width: w, height: h, borderRadius: w * 0.06, background: bg, boxShadow: '0 30px 60px rgba(5,96,58,0.28)', position: 'relative', overflow: 'hidden', fontFamily: FONT, color: '#FFF', transform: `translateX(${shake}px)`}}>
      <div style={{position: 'absolute', right: -w * 0.18, top: -w * 0.2, width: w * 0.7, height: w * 0.7, borderRadius: '50%', background: 'rgba(255,255,255,0.08)'}} />
      <div style={{position: 'absolute', left: w * 0.07, top: w * 0.06, fontSize: w * 0.05, fontWeight: 700, opacity: 0.9}}>{label}</div>
      <div style={{position: 'absolute', left: w * 0.07, top: w * 0.17, width: w * 0.12, height: w * 0.09, borderRadius: 8, background: 'linear-gradient(135deg,#F7D774,#C99A1E)'}} />
      <div style={{position: 'absolute', left: w * 0.07, top: w * 0.29, fontSize: w * 0.125, fontWeight: 800, letterSpacing: 1}}>{npr(amount)}</div>
      <div style={{position: 'absolute', left: w * 0.07, bottom: w * 0.05, fontSize: w * 0.04, opacity: 0.75, letterSpacing: 4}}>•••• •••• 2026</div>
      <div style={{position: 'absolute', right: w * 0.07, bottom: w * 0.04, fontSize: w * 0.05, fontWeight: 800, color: '#FDE68A'}}>GROWTH</div>
    </div>
  );
};

// ------------------------------------------------------------------ jar with coins
export const Jar: React.FC<{w?: number; fill: number; label?: string; c?: string}> = ({w = 240, fill, label, c = LC.gold}) => {
  const h = w * 1.2;
  const lvl = Math.max(0, Math.min(1, fill));
  return (
    <div style={{width: w, height: h + 60, position: 'relative', fontFamily: FONT}}>
      <svg width={w} height={h} viewBox="0 0 100 120">
        <defs>
          <clipPath id={`jar-${w}`}>
            <path d="M18 22 Q10 30 10 50 L10 104 Q10 116 22 116 L78 116 Q90 116 90 104 L90 50 Q90 30 82 22 Z" />
          </clipPath>
        </defs>
        <rect x="22" y="6" width="56" height="14" rx="4" fill={LC.emeraldDeep} />
        <g clipPath={`url(#jar-${w})`}>
          <rect x="0" y={116 - 94 * lvl} width="100" height="120" fill={c} />
          {new Array(6).fill(0).map((_, i) => (
            <ellipse key={i} cx={20 + i * 12} cy={116 - 94 * lvl + 4} rx="7" ry="3" fill="#FFE58A" opacity={lvl > 0.02 ? 1 : 0} />
          ))}
        </g>
        <path d="M18 22 Q10 30 10 50 L10 104 Q10 116 22 116 L78 116 Q90 116 90 104 L90 50 Q90 30 82 22 Z" fill="rgba(213,242,228,0.35)" stroke={LC.emeraldDeep} strokeWidth="2.5" />
        <path d="M20 40 Q18 70 22 96" stroke="#FFF" strokeWidth="4" opacity="0.7" fill="none" strokeLinecap="round" />
      </svg>
      {label && <div style={{position: 'absolute', top: h + 6, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: w * 0.15, color: LC.ink}}>{label}</div>}
    </div>
  );
};

// ------------------------------------------------------------------ shopping / bills / gadgets (icons ~ size px)
export const Bag: React.FC<{size?: number; c?: string; label?: string}> = ({size = 140, c = '#E5484D', label}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M32 30 q18 -34 36 0" stroke={LC.ink} strokeWidth="5" fill="none" />
    <path d="M16 30 L84 30 L90 92 L10 92 Z" fill={c} />
    <rect x="16" y="30" width="68" height="10" fill="rgba(0,0,0,0.12)" />
    {label && (
      <text x="50" y="72" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="20" fill="#FFF">
        {label}
      </text>
    )}
  </svg>
);
export const Bill: React.FC<{size?: number; title?: string; c?: string}> = ({size = 150, title = 'EMI', c = '#E5484D'}) => (
  <svg width={size * 0.8} height={size} viewBox="0 0 80 100">
    <path d="M4 4 L76 4 L76 92 L68 86 L60 92 L52 86 L44 92 L36 86 L28 92 L20 86 L12 92 L4 86 Z" fill="#FFF" stroke={LC.line} strokeWidth="2" />
    <rect x="4" y="4" width="72" height="22" fill={c} />
    <text x="40" y="21" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="16" fill="#FFF">
      {title}
    </text>
    {[38, 50, 62].map((y) => (
      <rect key={y} x="12" y={y} width={y === 62 ? 30 : 56} height="5" rx="2.5" fill="#CBD5D0" />
    ))}
    <text x="68" y="78" textAnchor="end" fontFamily={FONT} fontWeight="800" fontSize="14" fill={c}>
      −रु.
    </text>
  </svg>
);
export const Gadget: React.FC<{size?: number}> = ({size = 140}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="8" y="22" width="60" height="44" rx="5" fill="#1F2933" />
    <rect x="13" y="27" width="50" height="34" rx="2" fill="#6EA8FE" />
    <rect x="2" y="66" width="72" height="7" rx="3" fill="#9AA5B1" />
    <rect x="72" y="34" width="22" height="40" rx="4" fill="#1F2933" />
    <rect x="75" y="38" width="16" height="30" rx="2" fill="#7FE3B8" />
  </svg>
);
export const House: React.FC<{size?: number; c?: string}> = ({size = 160, c = LC.emerald}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M10 48 L50 14 L90 48" fill="none" stroke={LC.goldDeep} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    <rect x="20" y="46" width="60" height="44" rx="3" fill={c} />
    <rect x="43" y="62" width="16" height="28" rx="2" fill="#FFF" />
    <rect x="27" y="56" width="11" height="11" fill="#FDF1C7" />
    <rect x="64" y="56" width="11" height="11" fill="#FDF1C7" />
  </svg>
);
export const GoldBars: React.FC<{size?: number}> = ({size = 160}) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 100 70">
    {[
      [8, 40],
      [52, 40],
      [30, 12],
    ].map(([x, y], i) => (
      <g key={i}>
        <path d={`M${x} ${y + 26} L${x + 8} ${y} L${x + 34} ${y} L${x + 42} ${y + 26} Z`} fill="#F5C842" stroke="#B7860B" strokeWidth="2.5" />
        <path d={`M${x + 10} ${y + 5} L${x + 30} ${y + 5}`} stroke="#FFF3B0" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);
export const ChartIcon: React.FC<{size?: number}> = ({size = 150}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="4" y="4" width="92" height="92" rx="18" fill="#FFF" stroke={LC.line} strokeWidth="2" />
    {[
      [18, 60],
      [36, 46],
      [54, 34],
      [72, 18],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="12" height={84 - y} rx="3" fill={i === 3 ? LC.gold : LC.emerald} />
    ))}
    <path d="M16 56 L40 40 L58 30 L84 12" stroke={LC.goldDeep} strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
);

// ------------------------------------------------------------------ motorcycle
export const Bike: React.FC<{w?: number; c?: string; spin?: number; dim?: number}> = ({w = 520, c = '#E5484D', spin = 0, dim = 0}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 200 124" style={{filter: dim ? `saturate(${1 - dim * 0.85}) brightness(${1 - dim * 0.1})` : undefined}}>
    {[40, 160].map((cx) => (
      <g key={cx} transform={`rotate(${spin} ${cx} 92)`}>
        <circle cx={cx} cy="92" r="28" fill="#1F2933" />
        <circle cx={cx} cy="92" r="16" fill="#9AA5B1" />
        <path d={`M${cx - 16} 92 L${cx + 16} 92 M${cx} 76 L${cx} 108`} stroke="#52606D" strokeWidth="3" />
        <circle cx={cx} cy="92" r="5" fill="#323F4B" />
      </g>
    ))}
    <path d="M40 92 L80 62 L130 62 L160 92" stroke="#52606D" strokeWidth="7" fill="none" strokeLinejoin="round" />
    <path d="M66 52 Q72 34 104 36 L132 40 Q140 50 128 62 L82 66 Z" fill={c} />
    <path d="M100 36 Q112 22 132 28 L134 40 Z" fill={c} />
    <rect x="62" y="44" width="34" height="9" rx="4" fill="#1F2933" />
    <path d="M132 28 L150 18 M146 14 L156 22" stroke="#1F2933" strokeWidth="6" strokeLinecap="round" />
    <circle cx="156" cy="40" r="7" fill="#FDE68A" stroke="#B7860B" strokeWidth="2" />
    <rect x="86" y="66" width="34" height="18" rx="5" fill="#9AA5B1" />
    <path d="M30 84 L14 82" stroke="#9AA5B1" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Phone box that opens: p 0 closed -> 1 phone fully risen */
export const PhoneBox: React.FC<{w?: number; p: number}> = ({w = 260, p}) => {
  const lid = Math.min(1, p * 2);
  const rise = Math.max(0, p * 2 - 1);
  return (
    <svg width={w} height={w * 1.4} viewBox="0 0 100 140" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${-rise * 52})`}>
        <rect x="30" y="58" width="40" height="72" rx="7" fill="#1F2933" />
        <rect x="34" y="64" width="32" height="58" rx="3" fill="#6EA8FE" />
        <circle cx="50" cy="93" r={rise * 9} fill="#FFF" opacity={0.85} />
      </g>
      <rect x="14" y="88" width="72" height="46" rx="4" fill="#F3F4F6" stroke="#CBD2D9" strokeWidth="2" />
      <rect x="14" y="88" width="72" height="9" fill="#E4E7EB" />
      <g transform={`translate(${lid * 60} ${-lid * 50}) rotate(${lid * 35} 50 88)`} opacity={1 - lid * 0.4}>
        <rect x="10" y="78" width="80" height="16" rx="4" fill="#323F4B" />
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ office scenery
export const OfficeBackdrop: React.FC<{W?: number; floorY?: number; winY?: number}> = ({W = 1080, floorY = 1380, winY = 560}) => (
  <>
    <div style={box(0, floorY, W, 1920 - floorY, {background: 'linear-gradient(180deg,#E7ECE6,#DCE4DC)'})} />
    <div style={box(80, winY, 380, 520, {background: 'linear-gradient(180deg,#E8F4FB,#F6FBFD)', border: '14px solid #FFFFFF', boxShadow: LC.shadow, borderRadius: 10})}>
      <div style={box(170, 0, 14, 520 - 28, {background: '#FFF'})} />
      <div style={box(0, 236, 352, 14, {background: '#FFF'})} />
      {[30, 110, 220].map((x, i) => (
        <div key={i} style={box(x, 300 - i * 50, 70, 220 + i * 50, {background: `rgba(14,159,110,${0.12 + i * 0.05})`, bottom: 0, top: undefined})} />
      ))}
    </div>
    <div style={box(820, floorY - 230, 110, 230)}>
      <svg width="110" height="230" viewBox="0 0 110 230">
        <path d="M55 150 C20 120 10 70 40 40 C50 80 55 110 55 150 Z" fill="#3FB67F" />
        <path d="M55 150 C90 120 100 60 72 30 C62 70 56 110 55 150 Z" fill="#0E9F6E" />
        <path d="M55 150 C40 110 50 60 56 10 C64 60 68 110 55 150 Z" fill="#26A96C" />
        <path d="M28 150 L82 150 L74 228 L36 228 Z" fill="#E3A008" />
      </svg>
    </div>
  </>
);

/** Desk with a laptop on its right half, screen facing the viewer. Desk top at y=0 of the component. */
export const Desk: React.FC<{w?: number; screen?: React.ReactNode}> = ({w = 600, screen}) => {
  const lw = w * 0.56;
  const lh = lw * 0.64;
  return (
    <div style={{width: w, height: w * 0.6, position: 'relative'}}>
      <div style={box(w * 0.4, -lh - 4, lw, lh, {background: '#1F2933', borderRadius: 16, padding: 12, boxSizing: 'border-box', boxShadow: '0 16px 30px rgba(0,0,0,0.18)'})}>
        <div style={{width: '100%', height: '100%', background: '#F6FBF8', borderRadius: 8, overflow: 'hidden', position: 'relative'}}>{screen}</div>
      </div>
      <div style={box(w * 0.36, -10, lw + w * 0.08, 16, {background: '#9AA5B1', borderRadius: 8})} />
      <div style={box(0, 6, w, 28, {background: 'linear-gradient(180deg,#D4AE86,#C29A70)', borderRadius: 8, boxShadow: '0 10px 20px rgba(0,0,0,0.12)'})} />
      <div style={box(w * 0.05, 32, 24, w * 0.5, {background: '#A47C55'})} />
      <div style={box(w * 0.95 - 24, 32, 24, w * 0.5, {background: '#A47C55'})} />
      <div style={box(w * 0.05, 32 + w * 0.12, w * 0.9, 14, {background: '#B58C63'})} />
    </div>
  );
};

// ------------------------------------------------------------------ elevator
export const Elevator: React.FC<{w?: number; h?: number; level: number; label: string; c: string; floor: string}> = ({w = 380, h = 1000, level, label, c, floor}) => {
  const cabH = 300;
  const y = (h - cabH - 20) * (1 - level) + 10;
  return (
    <div style={{width: w, height: h, position: 'relative', fontFamily: FONT}}>
      <div style={box(0, 0, w, h, {background: 'linear-gradient(180deg,#FFFFFF,#EEF2EE)', borderRadius: 26, border: `3px solid ${LC.line}`, boxShadow: LC.shadow})} />
      {new Array(8).fill(0).map((_, i) => (
        <div key={i} style={box(18, (h / 8) * i + h / 16, w - 36, 2, {background: 'rgba(19,36,26,0.06)'})} />
      ))}
      <div style={box(w / 2 - 3, 0, 6, y, {background: '#9AA5B1'})} />
      <div style={box(22, y, w - 44, cabH, {background: `linear-gradient(180deg, ${c}, ${c}DD)`, borderRadius: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.18)'})}>
        <div style={box(14, 14, (w - 44) / 2 - 20, cabH - 28, {background: 'rgba(255,255,255,0.18)', borderRadius: 10})} />
        <div style={box((w - 44) / 2 + 6, 14, (w - 44) / 2 - 20, cabH - 28, {background: 'rgba(255,255,255,0.18)', borderRadius: 10})} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#FFF'}}>
          <svg width="70" height="60" viewBox="0 0 70 60">
            <path d="M35 4 L66 40 L46 40 L46 58 L24 58 L24 40 L4 40 Z" fill="#FFF" />
          </svg>
          <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.2}}>{label}</div>
        </div>
      </div>
      <div style={box(w / 2 - 70, -86, 140, 70, {background: '#13241A', borderRadius: 14, color: c === LC.red ? '#FF8A8D' : '#7FE3B8', fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'})}>
        {floor}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ treadmill (draw under a running Person)
export const Treadmill: React.FC<{w?: number}> = ({w = 620}) => {
  const f = useCurrentFrame();
  return (
    <svg width={w} height={w * 0.55} viewBox="0 0 200 110">
      <path d="M150 70 L172 8" stroke="#52606D" strokeWidth="7" strokeLinecap="round" />
      <rect x="156" y="0" width="40" height="18" rx="5" fill="#1F2933" />
      <rect x="160" y="4" width="32" height="10" rx="2" fill="#7FE3B8" />
      <rect x="10" y="62" width="180" height="22" rx="11" fill="#323F4B" />
      <rect x="18" y="66" width="164" height="12" rx="6" fill="#1F2933" />
      {new Array(9).fill(0).map((_, i) => {
        const x = 18 + ((i * 20 - f * 6) % 164 + 164) % 164;
        return <rect key={i} x={x} y="68" width="4" height="8" fill="#52606D" />;
      })}
      <rect x="22" y="84" width="10" height="20" fill="#52606D" />
      <rect x="168" y="84" width="10" height="20" fill="#52606D" />
    </svg>
  );
};

// ------------------------------------------------------------------ nature / time
export const Sun: React.FC<{size?: number; glow?: number}> = ({size = 260, glow = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={{overflow: 'visible'}}>
      <circle r="46" fill="#FDE68A" opacity={0.35 * glow} />
      <g transform={`rotate(${f * 0.6})`}>
        {new Array(12).fill(0).map((_, i) => (
          <rect key={i} x="-2.5" y="-46" width="5" height="11" rx="2.5" fill="#F5B301" transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <circle r="27" fill="#F8C537" />
      <circle r="27" fill="url(#sunG)" />
      <defs>
        <radialGradient id="sunG" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="100%" stopColor="#F5B301" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
};
export const Tree: React.FC<{size?: number; c?: string}> = ({size = 260, c = '#3FB67F'}) => (
  <svg width={size * 0.8} height={size} viewBox="0 0 80 100">
    <rect x="35" y="56" width="10" height="44" rx="3" fill="#A47C55" />
    <circle cx="40" cy="38" r="30" fill={c} />
    <circle cx="24" cy="50" r="18" fill={c} />
    <circle cx="56" cy="50" r="18" fill={c} />
    <circle cx="32" cy="28" r="10" fill="#FFF" opacity="0.15" />
  </svg>
);

/** season glyph for year/time passing: 0 spring 1 summer 2 autumn 3 winter */
export const Season: React.FC<{i: number; size?: number}> = ({i, size = 90}) => {
  const k = ((i % 4) + 4) % 4;
  return (
    <svg width={size} height={size} viewBox="-20 -20 40 40">
      {k === 0 && (
        <g>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-8" rx="5" ry="8" fill="#F472B6" transform={`rotate(${a})`} />
          ))}
          <circle r="4" fill="#FDE68A" />
        </g>
      )}
      {k === 1 && (
        <g>
          <circle r="9" fill="#F8C537" />
          {new Array(8).fill(0).map((_, j) => (
            <rect key={j} x="-1.5" y="-17" width="3" height="5" rx="1.5" fill="#F5B301" transform={`rotate(${j * 45})`} />
          ))}
        </g>
      )}
      {k === 2 && <path d="M0 -16 C12 -8 12 8 0 16 C-12 8 -12 -8 0 -16 Z M0 -14 L0 16" fill="#E8853D" stroke="#B45309" strokeWidth="1.5" />}
      {k === 3 && (
        <g stroke="#60A5FA" strokeWidth="3" strokeLinecap="round">
          {[0, 60, 120].map((a) => (
            <path key={a} d="M0 -15 L0 15" transform={`rotate(${a})`} />
          ))}
        </g>
      )}
    </svg>
  );
};

/** Transparent container / tank with liquid-gold level, optional leaking holes. */
export const Tank: React.FC<{w?: number; h?: number; level: number; holes?: boolean; label?: string; c?: string; glow?: number}> = ({
  w = 290,
  h = 470,
  level,
  holes,
  label,
  c = LC.gold,
  glow = 0,
}) => {
  const f = useCurrentFrame();
  const lv = Math.max(0, Math.min(1, level));
  const top = h - 16 - (h - 40) * lv;
  const wave = (k: number) => `M0 ${top} ${new Array(9).fill(0).map((_, i) => `Q${(i + 0.5) * (w / 8)} ${top + Math.sin(f / 6 + i + k) * 6} ${(i + 1) * (w / 8)} ${top}`).join(' ')} L${w} ${h} L0 ${h} Z`;
  return (
    <div style={{width: w, height: h + 70, position: 'relative', fontFamily: FONT}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{overflow: 'visible', filter: glow ? `drop-shadow(0 0 ${30 * glow}px rgba(227,160,8,${0.6 * glow}))` : undefined}}>
        <defs>
          <clipPath id={`tank-${w}-${holes ? 1 : 0}`}>
            <rect x="8" y="8" width={w - 16} height={h - 16} rx="30" />
          </clipPath>
          <linearGradient id={`liq-${holes ? 1 : 0}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FCD34D" />
            <stop offset="1" stopColor={c} />
          </linearGradient>
        </defs>
        <g clipPath={`url(#tank-${w}-${holes ? 1 : 0})`}>{lv > 0.005 && <path d={wave(holes ? 2 : 0)} fill={`url(#liq-${holes ? 1 : 0})`} />}</g>
        <rect x="8" y="8" width={w - 16} height={h - 16} rx="30" fill="rgba(213,242,228,0.22)" stroke="rgba(19,36,26,0.35)" strokeWidth="5" />
        <path d={`M30 40 L30 ${h - 60}`} stroke="#FFF" strokeWidth="10" strokeLinecap="round" opacity="0.6" />
        {holes &&
          [0.25, 0.5, 0.75].map((hx, i) => (
            <g key={i}>
              <circle cx={w * hx} cy={h - 10} r="9" fill={LC.ink} />
              {lv > 0.02 &&
                [0, 1, 2].map((d) => {
                  const t = ((f * 1.6 + d * 18 + i * 9) % 54) / 54;
                  return <ellipse key={d} cx={w * hx} cy={h + t * 70} rx="7" ry="10" fill={c} opacity={1 - t} />;
                })}
            </g>
          ))}
      </svg>
      {label && <div style={{position: 'absolute', top: h + (holes ? 84 : 18), width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 40, color: LC.ink}}>{label}</div>}
    </div>
  );
};
