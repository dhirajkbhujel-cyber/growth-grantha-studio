import React from 'react';
import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Particles, rp} from './kit';

/**
 * Animated text / numbers and flat finance props for dark explainer stories (original SVG).
 * Typed text (grapheme-safe for Devanagari), counting numbers, passbook, bank, jar, shop, price tags, icons.
 */

export const DK = {
  bg: '#080B12',
  navy: '#101827',
  navy2: '#18233A',
  line: '#2A3756',
  white: '#F5F5F5',
  dim: '#9AA6BD',
  gold: '#D4AF37',
  goldL: '#F3CF7A',
  green: '#2FBF71',
  red: '#D2555A',
};
export const SANS = "'Mukta', 'Inter', sans-serif";

const DEV = '०१२३४५६७८९';
export const dev = (s: string) => s.replace(/[0-9]/g, (d) => DEV[Number(d)]);
/** Indian grouping, Devanagari digits: 2080000 -> २०,८०,००० */
export const inr = (n: number, devanagari = true) => {
  const s = Math.round(n).toLocaleString('en-IN');
  return devanagari ? dev(s) : s;
};

const graphemes = (s: string): string[] => {
  const Seg = (Intl as unknown as {Segmenter?: new (l: string, o: {granularity: string}) => {segment: (s: string) => Iterable<{segment: string}>}}).Segmenter;
  return Seg ? Array.from(new Seg('hi', {granularity: 'grapheme'}).segment(s), (x) => x.segment) : Array.from(s);
};

/** Text typed in grapheme by grapheme from frame `at` (layout stays fixed while typing). */
export const Typed: React.FC<{
  text: string;
  at: number;
  x?: number;
  y: number;
  size?: number;
  c?: string;
  w?: number;
  cps?: number; // graphemes per second
  weight?: number;
  align?: 'center' | 'left';
  caret?: boolean;
  o?: number;
  glow?: boolean;
  font?: string;
}> = ({text, at, x = 540, y, size = 64, c = DK.white, w = 940, cps = 26, weight = 800, align = 'center', caret = true, o = 1, glow = false, font = SANS}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const g = graphemes(text);
  const n = Math.min(g.length, Math.floor(((f - at) / 30) * cps) + 1);
  const done = n >= g.length;
  const showCaret = caret && (!done || (f - at) / 30 * cps < g.length + 18) && Math.floor(f / 8) % 2 === 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: align === 'center' ? x - w / 2 : x,
        top: y - size * 0.75,
        width: w,
        textAlign: align,
        fontFamily: font,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.25,
        color: c,
        opacity: o,
        textShadow: glow ? `0 0 26px ${c}66, 0 4px 14px rgba(0,0,0,0.8)` : '0 4px 14px rgba(0,0,0,0.7)',
      }}
    >
      <span>{g.slice(0, n).join('')}</span>
      {showCaret && <span style={{color: DK.gold}}>|</span>}
      <span style={{visibility: 'hidden'}}>{g.slice(n).join('')}</span>
    </div>
  );
};

/** Counting number: from -> to between frames at .. at+dur, formatted by fmt. Pops when it lands. */
export const Count: React.FC<{
  from?: number;
  to: number;
  at: number;
  dur?: number;
  fmt?: (n: number) => string;
  pre?: string;
  post?: string;
  x?: number;
  y: number;
  size?: number;
  c?: string;
  w?: number;
  align?: 'center' | 'left' | 'right';
  glow?: boolean;
}> = ({from = 0, to, at, dur = 30, fmt = (n) => inr(n), pre = '', post = '', x = 540, y, size = 96, c = DK.goldL, w = 940, align = 'center', glow = true}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const t = rp(f, at, at + dur, Easing.out(Easing.cubic));
  const v = from + (to - from) * t;
  const land = spring({frame: f - at - dur, fps, config: {damping: 10, stiffness: 200}});
  const s = f >= at + dur ? 1 + 0.08 * Math.sin(land * Math.PI) : 1;
  const enter = spring({frame: f - at, fps, config: {damping: 14, stiffness: 180}});
  return (
    <div
      style={{
        position: 'absolute',
        left: align === 'center' ? x - w / 2 : align === 'left' ? x : x - w,
        top: y - size * 0.75,
        width: w,
        textAlign: align,
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.2,
        color: c,
        opacity: enter,
        transform: `scale(${s}) translateY(${(1 - enter) * 30}px)`,
        transformOrigin: align === 'center' ? '50% 50%' : align === 'left' ? '0% 50%' : '100% 50%',
        textShadow: glow ? `0 0 30px ${c}55, 0 4px 14px rgba(0,0,0,0.8)` : '0 4px 14px rgba(0,0,0,0.7)',
      }}
    >
      {pre}
      {fmt(v)}
      {post}
    </div>
  );
};

/** spring pop 0..1 from frame at */
export const usePop = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (at: number, damping = 12, stiffness = 170) => (f < at ? 0 : spring({frame: f - at, fps, config: {damping, stiffness}}));
};

/** Absolutely placed, centred child with scale / opacity / rotation. */
export const At: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number; children: React.ReactNode; z?: number}> = ({x, y, s = 1, o = 1, rot = 0, children, z}) =>
  o <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`, opacity: Math.min(1, o), zIndex: z}}>{children}</div>
  );

/** Dark premium backdrop: charcoal -> navy, soft gold glow, floating gold specks, optional floor. */
export const DarkStage: React.FC<{glow?: [number, number]; floor?: number; warm?: number; specks?: number; seed?: string; children?: React.ReactNode}> = ({glow = [540, 700], floor, warm = 0.18, specks = 18, seed = 'dk', children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${DK.bg} 0%, ${DK.navy} 62%, ${DK.bg} 100%)`}}>
    <AbsoluteFill style={{background: `radial-gradient(circle at ${glow[0]}px ${glow[1]}px, rgba(212,175,55,${warm}), rgba(0,0,0,0) 55%)`}} />
    {floor !== undefined && (
      <>
        <div style={{position: 'absolute', left: 0, top: floor, width: 1080, height: 1920 - floor, background: 'linear-gradient(180deg, #121B2C, #06080D 70%)'}} />
        <div style={{position: 'absolute', left: 0, top: floor - 3, width: 1080, height: 3, background: 'linear-gradient(90deg, rgba(212,175,55,0), rgba(212,175,55,0.55), rgba(212,175,55,0))'}} />
      </>
    )}
    {children}
    {specks > 0 && <Particles kind="gold" n={specks} seed={seed} o={0.55} />}
  </AbsoluteFill>
);

/** Small grey note line (disclaimer). */
export const Note: React.FC<{text: string; y?: number; o?: number}> = ({text, y = 1470, o = 1}) => (
  <div style={{position: 'absolute', left: 70, width: 880, top: y, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 30, color: DK.dim, opacity: o}}>{text}</div>
);

/** Thin gold chip label. */
export const Chip: React.FC<{text: string; c?: string; size?: number}> = ({text, c = DK.gold, size = 34}) => (
  <div style={{display: 'inline-block', padding: `${size * 0.2}px ${size * 0.7}px`, border: `3px solid ${c}`, borderRadius: 999, fontFamily: SANS, fontWeight: 800, fontSize: size, color: c, background: 'rgba(8,11,18,0.75)', whiteSpace: 'nowrap'}}>{text}</div>
);

// ===================================================================== props (SVG, local coords centred)
export const Passbook: React.FC<{w?: number; rows?: [string, string, string?][]; title?: string; hi?: number; glow?: number}> = ({w = 520, rows = [], title = 'बचत खाता', hi = -1, glow = 0}) => {
  const h = w * 0.68;
  return (
    <div style={{position: 'relative', width: w, height: h, filter: `drop-shadow(0 18px 30px rgba(0,0,0,0.6)) drop-shadow(0 0 ${30 * glow}px rgba(243,207,122,${0.6 * glow}))`}}>
      <svg width={w} height={h} viewBox="0 0 520 354" style={{position: 'absolute', inset: 0}}>
        <rect x="0" y="0" width="520" height="354" rx="14" fill="#173A2E" />
        <rect x="10" y="10" width="246" height="334" rx="6" fill="#F4EEDD" />
        <rect x="264" y="10" width="246" height="334" rx="6" fill="#FAF5E8" />
        <rect x="252" y="10" width="16" height="334" fill="#D8CFB8" />
        {[80, 120, 160, 200, 240, 280, 320].map((yy) => (
          <g key={yy}>
            <line x1="22" y1={yy} x2="244" y2={yy} stroke="#D9CFB6" strokeWidth="2" />
            <line x1="276" y1={yy} x2="498" y2={yy} stroke="#D9CFB6" strokeWidth="2" />
          </g>
        ))}
        <rect x="22" y="22" width="222" height="40" rx="6" fill="#1F4A3A" />
      </svg>
      <div style={{position: 'absolute', left: w * 0.04, top: w * 0.05, width: w * 0.43, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: w * 0.05, color: '#F3CF7A'}}>{title}</div>
      {rows.map(([a, b, c], i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: w * 0.04,
            top: w * (0.135 + i * 0.077),
            width: w * 0.92,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: SANS,
            fontWeight: i === hi ? 800 : 600,
            fontSize: w * 0.042,
            color: c ?? (i === hi ? '#0F6B3E' : '#3A3226'),
          }}
        >
          <span>{a}</span>
          <span>{b}</span>
        </div>
      ))}
    </div>
  );
};

/** Closed passbook (cover). */
export const PassbookClosed: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={150 * s} height={200 * s} viewBox="0 0 150 200">
    <rect x="0" y="0" width="150" height="200" rx="10" fill="#1F4A3A" />
    <rect x="8" y="8" width="134" height="184" rx="6" fill="none" stroke="#D4AF37" strokeWidth="3" />
    <circle cx="75" cy="78" r="26" fill="none" stroke="#D4AF37" strokeWidth="4" />
    <text x="75" y="88" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="28" fill="#D4AF37">रु</text>
    <rect x="30" y="130" width="90" height="10" rx="5" fill="#D4AF37" opacity="0.7" />
    <rect x="45" y="150" width="60" height="8" rx="4" fill="#D4AF37" opacity="0.5" />
  </svg>
);

export const Coin: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={70 * s} height={70 * s} viewBox="0 0 70 70">
    <circle cx="35" cy="35" r="32" fill="#B8912A" />
    <circle cx="35" cy="33" r="30" fill="#E8C55A" />
    <circle cx="35" cy="33" r="22" fill="none" stroke="#B8912A" strokeWidth="3" />
    <text x="35" y="43" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="26" fill="#8A6A1A">रु</text>
  </svg>
);

/** Nepali-style banknote bundle (generic, no real note design). */
export const Notes: React.FC<{s?: number; n?: number}> = ({s = 1, n = 4}) => (
  <svg width={240 * s} height={(80 + n * 16) * s} viewBox={`0 0 240 ${80 + n * 16}`} style={{overflow: 'visible'}}>
    {Array.from({length: n}).map((_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 6} ${(n - 1 - i) * 16})`}>
        <rect width="228" height="76" rx="6" fill={i % 2 ? '#6E9A6A' : '#7FAE78'} stroke="#3C5E3A" strokeWidth="3" />
        <rect x="96" width="30" height="76" fill="#E7D9A8" opacity="0.9" />
        <circle cx="48" cy="38" r="18" fill="none" stroke="#3C5E3A" strokeWidth="3" />
        <text x="190" y="48" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="26" fill="#2E4A2C">१०००</text>
      </g>
    ))}
  </svg>
);

/** Glass savings jar, fill 0..1 with gold coins. */
export const Jar: React.FC<{fill: number; s?: number; crack?: number; label?: string}> = ({fill, s = 1, crack = 0, label}) => {
  const top = 300 - 230 * fill;
  return (
    <svg width={260 * s} height={330 * s} viewBox="0 0 260 330" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="jarc">
          <path d="M40 70 Q30 90 30 130 L30 290 Q30 318 60 318 L200 318 Q230 318 230 290 L230 130 Q230 90 220 70 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#jarc)">
        <rect x="0" y={top} width="260" height="330" fill="#C99A2E" />
        {Array.from({length: 40}).map((_, i) => {
          const cx = 40 + ((i * 53) % 180);
          const cy = top + 12 + Math.floor(i / 5) * 26;
          return cy < 320 ? <ellipse key={i} cx={cx} cy={cy} rx="22" ry="9" fill={i % 3 ? '#E8C55A' : '#F3D97A'} stroke="#A07A1E" strokeWidth="2" /> : null;
        })}
      </g>
      <path d="M40 70 Q30 90 30 130 L30 290 Q30 318 60 318 L200 318 Q230 318 230 290 L230 130 Q230 90 220 70 Z" fill="rgba(180,210,230,0.12)" stroke="rgba(200,225,240,0.65)" strokeWidth="5" />
      <rect x="46" y="40" width="168" height="34" rx="8" fill="#7A5A2E" />
      <rect x="60" y="110" width="14" height="150" rx="7" fill="rgba(255,255,255,0.25)" />
      {crack > 0 && <path d={`M150 318 l-12 -26 l16 -18 l-10 -22`} stroke="#E9EEF4" strokeWidth="4" fill="none" opacity={crack} />}
      {label && (
        <text x="130" y="215" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="34" fill="#1A1206" opacity="0.8">
          {label}
        </text>
      )}
    </svg>
  );
};

/** Classical bank building (generic). */
export const BankBuilding: React.FC<{s?: number; lit?: number}> = ({s = 1, lit = 1}) => (
  <svg width={460 * s} height={420 * s} viewBox="0 0 460 420">
    <path d="M20 130 L230 20 L440 130 Z" fill="#26324A" stroke="#D4AF37" strokeWidth="5" />
    <rect x="40" y="130" width="380" height="34" fill="#2E3B57" stroke="#D4AF37" strokeWidth="3" />
    <text x="230" y="157" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="28" fill="#D4AF37">
      BANK
    </text>
    {[70, 150, 230, 310, 390].map((x) => (
      <g key={x}>
        <rect x={x - 18} y="170" width="36" height="190" fill="#3A4868" />
        <rect x={x - 18} y="170" width="10" height="190" fill="#4A5A80" />
      </g>
    ))}
    <rect x="198" y="260" width="64" height="100" fill={`rgba(255,205,120,${0.35 + 0.5 * lit})`} />
    <rect x="30" y="360" width="400" height="22" fill="#2E3B57" />
    <rect x="10" y="382" width="440" height="22" fill="#26324A" />
    <circle cx="230" cy="80" r="22" fill="none" stroke="#D4AF37" strokeWidth="4" />
    <text x="230" y="90" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="24" fill="#D4AF37">
      रु
    </text>
  </svg>
);

/** Office building with lit windows and a door. */
export const OfficeBuilding: React.FC<{s?: number; t?: number}> = ({s = 1, t = 0}) => (
  <svg width={520 * s} height={760 * s} viewBox="0 0 520 760">
    <rect x="20" y="40" width="480" height="720" fill="#1A2336" />
    <rect x="20" y="40" width="480" height="20" fill="#2A3756" />
    {Array.from({length: 7}).map((_, r) =>
      Array.from({length: 5}).map((__, c) => {
        const on = (r * 5 + c * 3 + Math.floor(t / 40)) % 4 !== 0;
        return <rect key={`${r}${c}`} x={55 + c * 88} y={90 + r * 78} width="58" height="48" rx="3" fill={on ? '#E9C46A' : '#2B3550'} opacity={on ? 0.85 : 1} />;
      }),
    )}
    <rect x="190" y="630" width="140" height="130" fill="#0E1422" stroke="#D4AF37" strokeWidth="4" />
    <rect x="190" y="630" width="140" height="130" fill="rgba(255,210,130,0.35)" />
    <line x1="260" y1="630" x2="260" y2="760" stroke="#D4AF37" strokeWidth="3" />
    <rect x="170" y="600" width="180" height="26" fill="#2A3756" />
    <text x="260" y="620" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="20" fill="#D4AF37">
      OFFICE
    </text>
  </svg>
);

/** Bank counter with glass partition (front view, place characters behind it). */
export const BankCounter: React.FC<{w?: number}> = ({w = 1080}) => (
  <svg width={w} height={360} viewBox={`0 0 ${w} 360`}>
    <rect x="0" y="0" width={w} height="150" fill="rgba(160,200,230,0.10)" stroke="rgba(190,220,240,0.35)" strokeWidth="4" />
    <rect x={w / 2 - 110} y="96" width="220" height="54" rx="8" fill="#0E1422" opacity="0.7" />
    <rect x="0" y="150" width={w} height="34" fill="#C9A24A" />
    <rect x="0" y="184" width={w} height="176" fill="#3A2A20" />
    <rect x="0" y="184" width={w} height="12" fill="#2A1E16" />
    {[0.2, 0.5, 0.8].map((p) => (
      <rect key={p} x={w * p - 90} y="216" width="180" height="110" rx="8" fill="none" stroke="#5A4434" strokeWidth="5" />
    ))}
  </svg>
);

export const TeaCup: React.FC<{s?: number; t?: number}> = ({s = 1, t = 0}) => (
  <svg width={120 * s} height={150 * s} viewBox="0 0 120 150" style={{overflow: 'visible'}}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${40 + i * 18} 60 q${8 * Math.sin(t / 10 + i)} -20 0 -40 q${-8 * Math.sin(t / 12 + i)} -14 0 -28`} stroke="rgba(255,255,255,0.35)" strokeWidth="4" fill="none" strokeLinecap="round" />
    ))}
    <path d="M20 70 L100 70 L92 130 Q90 140 80 140 L40 140 Q30 140 28 130 Z" fill="#F2EBDD" />
    <path d="M98 84 q24 4 16 26 q-6 12 -20 10" stroke="#F2EBDD" strokeWidth="8" fill="none" />
    <ellipse cx="60" cy="72" rx="40" ry="8" fill="#9A5A2A" />
    <ellipse cx="60" cy="146" rx="52" ry="7" fill="#D9CFBE" />
  </svg>
);

/** Framed family photo (silhouettes). */
export const FamilyPhoto: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={220 * s} height={180 * s} viewBox="0 0 220 180">
    <rect x="0" y="0" width="220" height="180" rx="6" fill="#6A4A2A" />
    <rect x="14" y="14" width="192" height="152" fill="#E8D9B8" />
    {[
      [70, 70, 24, '#5A6A8A'],
      [120, 74, 22, '#8A3A4A'],
      [95, 112, 16, '#3E7A5A'],
      [145, 115, 15, '#C98A3A'],
    ].map(([x, y, r, c], i) => (
      <g key={i}>
        <circle cx={x as number} cy={y as number} r={(r as number) * 0.55} fill="#8A5A3A" />
        <path d={`M${(x as number) - (r as number)} ${(y as number) + (r as number) * 2.2} Q${x} ${(y as number) + (r as number) * 0.3} ${(x as number) + (r as number)} ${(y as number) + (r as number) * 2.2} Z`} fill={c as string} />
      </g>
    ))}
  </svg>
);

/** Medicine bottle + strip */
export const Medicine: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={200 * s} height={220 * s} viewBox="0 0 200 220">
    <rect x="30" y="60" width="90" height="150" rx="14" fill="#E9EEF4" />
    <rect x="40" y="30" width="70" height="36" rx="6" fill="#D2555A" />
    <rect x="30" y="110" width="90" height="56" fill="#FFFFFF" />
    <path d="M75 120 v36 M57 138 h36" stroke="#D2555A" strokeWidth="10" strokeLinecap="round" />
    <rect x="120" y="140" width="72" height="70" rx="8" fill="#B8C4D4" />
    {[0, 1].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={136 + c * 20} cy={160 + r * 28} r="8" fill="#F5F5F5" />))}
  </svg>
);

/** Rice sack / oil bottle / vegetables. */
export const Grocery: React.FC<{kind: 'rice' | 'oil' | 'veg'; s?: number}> = ({kind, s = 1}) => (
  <svg width={200 * s} height={220 * s} viewBox="0 0 200 220">
    {kind === 'rice' && (
      <g>
        <path d="M30 60 Q40 30 100 30 Q160 30 170 60 L180 200 Q100 215 20 200 Z" fill="#E6D8B8" />
        <path d="M60 40 Q100 20 140 40" stroke="#B89A6A" strokeWidth="6" fill="none" />
        <text x="100" y="140" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="40" fill="#8A6A3A">
          चामल
        </text>
      </g>
    )}
    {kind === 'oil' && (
      <g>
        <rect x="70" y="20" width="60" height="30" rx="6" fill="#D4AF37" />
        <path d="M60 50 L140 50 L150 80 L150 200 Q150 212 138 212 L62 212 Q50 212 50 200 L50 80 Z" fill="rgba(230,190,60,0.85)" />
        <rect x="56" y="110" width="88" height="60" fill="#FFF6DA" />
        <text x="100" y="152" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="34" fill="#8A6A1A">
          तेल
        </text>
      </g>
    )}
    {kind === 'veg' && (
      <g>
        <path d="M20 120 L180 120 L160 205 L40 205 Z" fill="#8A5A2E" />
        <circle cx="70" cy="105" r="34" fill="#C0392B" />
        <circle cx="128" cy="100" r="30" fill="#3E9A4A" />
        <path d="M100 80 q20 -50 40 -40 q-10 30 -40 40" fill="#5AB060" />
        <ellipse cx="100" cy="118" rx="26" ry="16" fill="#E07A2A" />
        <path d="M20 120 L180 120" stroke="#6A4020" strokeWidth="6" />
      </g>
    )}
  </svg>
);

/** Price tag with an animated value string. */
export const PriceTag: React.FC<{text: string; c?: string; s?: number}> = ({text, c = DK.red, s = 1}) => (
  <div style={{position: 'relative', transform: `scale(${s})`}}>
    <div style={{padding: '10px 26px 10px 38px', background: c, color: '#FFF', fontFamily: SANS, fontWeight: 800, fontSize: 40, borderRadius: '10px 14px 14px 10px', clipPath: 'polygon(18px 0, 100% 0, 100% 100%, 18px 100%, 0 50%)', whiteSpace: 'nowrap'}}>{text}</div>
    <div style={{position: 'absolute', left: 14, top: '50%', width: 12, height: 12, marginTop: -6, borderRadius: 6, background: '#0E1422'}} />
  </div>
);

/** Up / down arrow. */
export const Arrow: React.FC<{up: boolean; c?: string; s?: number}> = ({up, c = up ? DK.red : DK.red, s = 1}) => (
  <svg width={90 * s} height={120 * s} viewBox="0 0 90 120" style={{transform: up ? undefined : 'scaleY(-1)'}}>
    <path d="M45 6 L84 56 L60 56 L60 114 L30 114 L30 56 L6 56 Z" fill={c} />
  </svg>
);

/** Rate board: label + big rate + arrow. */
export const RateBoard: React.FC<{label: string; value: string; c: string; arrow?: 'up' | 'down'; w?: number}> = ({label, value, c, arrow, w = 380}) => (
  <div style={{width: w, padding: '22px 0 26px', borderRadius: 26, background: 'linear-gradient(180deg, #16203A, #0C1220)', border: `4px solid ${c}`, boxShadow: `0 0 40px ${c}33, 0 20px 40px rgba(0,0,0,0.6)`, textAlign: 'center'}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: DK.white}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, color: c, lineHeight: 1.1}}>{value}</span>
      {arrow && <Arrow up={arrow === 'up'} c={c} s={0.7} />}
    </div>
  </div>
);

/** Shop stall (awning + shelves). */
export const ShopStall: React.FC<{w?: number; label?: string}> = ({w = 620, label = 'किराना पसल'}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 620 560">
    <rect x="20" y="90" width="580" height="470" fill="#2A2018" />
    {Array.from({length: 8}).map((_, i) => (
      <path key={i} d={`M${20 + i * 72.5} 40 L${92.5 + i * 72.5} 40 L${92.5 + i * 72.5} 120 Q${56 + i * 72.5} 150 ${20 + i * 72.5} 120 Z`} fill={i % 2 ? '#F2E6C8' : '#B23A3A'} />
    ))}
    <rect x="10" y="20" width="600" height="26" rx="6" fill="#5A3A22" />
    {[230, 340, 450].map((y) => (
      <rect key={y} x="50" y={y} width="520" height="12" fill="#6A4A2E" />
    ))}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
      const r = Math.floor(i / 4);
      const c = i % 4;
      const cols = ['#D9A441', '#C0392B', '#3E9A4A', '#E6D8B8', '#7A5AA0', '#E07A2A'];
      return <rect key={i} x={80 + c * 125} y={180 + r * 110} width="80" height="50" rx="6" fill={cols[(i * 7) % 6]} />;
    })}
    <rect x="200" y="56" width="220" height="44" rx="8" fill="#0E1422" />
    <text x="310" y="88" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="28" fill="#D4AF37">
      {label}
    </text>
  </svg>
);

/** Shield with a coin (value protected). */
export const Shield: React.FC<{s?: number; glow?: number}> = ({s = 1, glow = 1}) => (
  <svg width={300 * s} height={350 * s} viewBox="0 0 300 350" style={{overflow: 'visible', filter: `drop-shadow(0 0 ${30 * glow}px rgba(212,175,55,${0.5 * glow}))`}}>
    <path d="M150 10 L280 60 Q280 250 150 340 Q20 250 20 60 Z" fill="#101827" stroke="#D4AF37" strokeWidth="10" />
    <path d="M150 40 L254 80 Q252 232 150 304 Q48 232 46 80 Z" fill="none" stroke="#D4AF37" strokeWidth="3" opacity="0.5" />
    <circle cx="150" cy="170" r="62" fill="#E8C55A" stroke="#B8912A" strokeWidth="6" />
    <text x="150" y="192" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="64" fill="#8A6A1A">
      रु
    </text>
  </svg>
);

/** Gold line icons for the planning checklist. */
export const LineIcon: React.FC<{kind: 'rate' | 'inflation' | 'risk' | 'future'; s?: number; c?: string}> = ({kind, s = 1, c = DK.gold}) => (
  <svg width={150 * s} height={150 * s} viewBox="0 0 150 150" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="75" cy="75" r="68" strokeWidth="4" opacity="0.5" />
    {kind === 'rate' && (
      <g>
        <line x1="50" y1="102" x2="100" y2="48" />
        <circle cx="54" cy="54" r="10" />
        <circle cx="96" cy="96" r="10" />
      </g>
    )}
    {kind === 'inflation' && (
      <g>
        <path d="M38 104 L64 78 L80 92 L112 54" />
        <path d="M92 52 L114 52 L114 74" />
      </g>
    )}
    {kind === 'risk' && (
      <g>
        <path d="M75 36 L116 108 L34 108 Z" />
        <line x1="75" y1="62" x2="75" y2="84" />
        <circle cx="75" cy="96" r="2" fill={c} />
      </g>
    )}
    {kind === 'future' && (
      <g>
        <rect x="40" y="46" width="70" height="64" rx="8" />
        <line x1="40" y1="66" x2="110" y2="66" />
        <line x1="58" y1="38" x2="58" y2="54" />
        <line x1="92" y1="38" x2="92" y2="54" />
        <path d="M60 88 L72 98 L92 78" />
      </g>
    )}
  </svg>
);

/** Thought / speech bubble with typed text. */
export const Bubble: React.FC<{w?: number; children: React.ReactNode; tail?: 'left' | 'right' | 'down'}> = ({w = 460, children, tail = 'down'}) => (
  <div style={{position: 'relative', width: w, padding: '24px 28px', borderRadius: 34, background: 'rgba(245,245,245,0.96)', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
    {children}
    <div
      style={{
        position: 'absolute',
        width: 34,
        height: 34,
        background: 'rgba(245,245,245,0.96)',
        transform: 'rotate(45deg)',
        bottom: -14,
        left: tail === 'left' ? 50 : tail === 'right' ? w - 90 : w / 2 - 17,
      }}
    />
  </div>
);

/** Simple calculator. */
export const Calculator: React.FC<{s?: number; display?: string}> = ({s = 1, display = ''}) => (
  <div style={{position: 'relative', width: 260 * s, height: 360 * s}}>
    <svg width={260 * s} height={360 * s} viewBox="0 0 260 360" style={{position: 'absolute'}}>
      <rect x="0" y="0" width="260" height="360" rx="24" fill="#1E2A44" stroke="#D4AF37" strokeWidth="4" />
      <rect x="20" y="22" width="220" height="80" rx="10" fill="#C9D8B0" />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={24 + (i % 3) * 74} y={124 + Math.floor(i / 3) * 56} width="62" height="44" rx="8" fill={i === 11 ? '#D4AF37' : '#2E3B57'} />
      ))}
    </svg>
    <div style={{position: 'absolute', left: 30 * s, top: 34 * s, width: 200 * s, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 44 * s, color: '#1A2410'}}>{display}</div>
  </div>
);
