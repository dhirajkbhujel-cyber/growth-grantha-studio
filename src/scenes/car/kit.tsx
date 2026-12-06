import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../../theme';
import {FILM_CAST, type FLook} from '../../components/film/Figure';
import {WHO, type FaceWho} from '../../components/film/FaceCU';
import {clamp01, rp, Ridge} from '../../components/film/kit';

/**
 * Kit for "पहिलो गाडी vs पहिलो करोड" (car-vs-crore): premium finance palette (white, navy,
 * emerald, gold), Nepali number formatting, counters, growth charts, stat cards, and
 * original SVG vehicles (SUV front + side, compact hatchback), showroom and road sets.
 */

export const N = {
  navy: '#0B1F3A',
  navy2: '#13305A',
  navySoft: '#E8EEF7',
  emerald: '#0E9F6E',
  emeraldDeep: '#06704D',
  emeraldSoft: '#DDF4EA',
  gold: '#C9971C',
  goldLight: '#F3CF7A',
  goldSoft: '#FBF1D6',
  red: '#D64545',
  ink: '#0F1B2D',
  muted: '#64748B',
  line: 'rgba(11,31,58,0.10)',
  white: '#FFFFFF',
  shadow: '0 24px 60px rgba(11,31,58,0.14), 0 6px 16px rgba(11,31,58,0.08)',
};

/** the main character: same man in every scene (30 -> 45) */
export const HERO: FLook = {...FILM_CAST.pro, top: '#EAF0F7', bottom: '#1E2A3E'};
export const HERO_FACE: FaceWho = {...WHO.office, tie: '#13305A'};
export const heroAged = (t: number): FaceWho => ({...HERO_FACE, age: t * 0.45, hair: t > 0.6 ? '#3A3430' : HERO_FACE.hair});

// ------------------------------------------------------------------ numbers
const DEV = '०१२३४५६७८९';
export const dev = (s: string | number) => String(s).replace(/[0-9]/g, (d) => DEV[Number(d)]);
/** Indian grouping 12531745 -> "1,25,31,745" */
export const inr = (n: number) => {
  const s = Math.round(n).toString();
  if (s.length <= 3) return s;
  const last = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${rest},${last}`;
};
export const rs = (n: number) => `रु. ${dev(inr(n))}`;
export const lakh = (n: number, d = 2) => dev((n / 1e5).toFixed(d));
/** value after t years at 10% compounded yearly (continuous between years for smooth counters) */
export const fv = (p0: number, t: number) => p0 * Math.pow(1.1, t);

// ------------------------------------------------------------------ basics
export const WhiteStage: React.FC<{children?: React.ReactNode; tint?: string}> = ({children, tint}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #FFFFFF 0%, #F6F8FB 60%, #EEF2F7 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 80% 8%, rgba(201,151,28,0.10), rgba(255,255,255,0) 70%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 35% at 10% 92%, rgba(14,159,110,0.08), rgba(255,255,255,0) 70%)'}} />
    {tint && <AbsoluteFill style={{background: tint}} />}
    {children}
  </AbsoluteFill>
);

export const NavyStage: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 40%, #16335E 0%, #0B1F3A 55%, #050E1C 100%)'}}>{children}</AbsoluteFill>
);

/** spring pop 0..1 at frame `at` */
export const usePop = (at: number, damping = 14, stiffness = 170) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - at, fps, config: {damping, stiffness}});
};

export const Pop: React.FC<{at: number; x: number; y: number; out?: number; children: React.ReactNode; from?: 'up' | 'down' | 'scale'; style?: React.CSSProperties}> = ({at, x, y, out, children, from = 'up', style}) => {
  const f = useCurrentFrame();
  const p = usePop(at);
  const o = out !== undefined ? 1 - rp(f, out, out + 8) : 1;
  if (p <= 0.001 || o <= 0.001) return null;
  const tr = from === 'scale' ? `scale(${0.6 + 0.4 * p})` : `translateY(${(1 - p) * (from === 'up' ? 50 : -50)}px) scale(${0.92 + 0.08 * p})`;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) ${tr}`, opacity: Math.min(1, p * 1.4) * o, filter: p < 0.9 ? `blur(${(1 - p) * 8}px)` : undefined, ...style}}>
      {children}
    </div>
  );
};

/** Bold text block (Mukta) */
export const Txt: React.FC<{size: number; c?: string; w?: number; weight?: number; children: React.ReactNode; style?: React.CSSProperties; align?: 'center' | 'left'}> = ({size, c = N.ink, w, weight = 800, children, style, align = 'center'}) => (
  <div style={{fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.25, color: c, width: w, textAlign: align, whiteSpace: w ? 'normal' : 'nowrap', ...style}}>{children}</div>
);

/** White card with soft shadow */
export const Card: React.FC<{w?: number; h?: number; children: React.ReactNode; style?: React.CSSProperties; accent?: string}> = ({w, h, children, style, accent}) => (
  <div style={{width: w, height: h, background: N.white, borderRadius: 32, boxShadow: N.shadow, border: `2px solid ${accent ? accent + '40' : N.line}`, position: 'relative', overflow: 'hidden', ...style}}>{children}</div>
);

/** label/value stat card (bilingual label) */
export const Stat: React.FC<{en: string; np: string; value: string; c?: string; w?: number}> = ({en, np, value, c = N.navy, w = 860}) => (
  <Card w={w} style={{padding: '22px 36px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}} accent={c}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: c}} />
    <div>
      <Txt size={30} c={N.muted} weight={600} align="left">
        {en}
      </Txt>
      <Txt size={44} c={N.ink} weight={700} align="left">
        {np}
      </Txt>
    </div>
    <Txt size={68} c={c}>
      {value}
    </Txt>
  </Card>
);

export const Disclaimer: React.FC<{text?: string; y?: number; c?: string; o?: number}> = ({text = '*काल्पनिक प्रतिफल, सुनिश्चित होइन। कर, शुल्क, मुद्रास्फीति र गाडी सञ्चालन खर्च समावेश छैन।', y = 1470, c = N.muted, o = 1}) => (
  <div style={{position: 'absolute', left: 80, width: 820, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 28, lineHeight: 1.3, color: c, opacity: o}}>{text}</div>
);

/** Check mark that draws itself */
export const Check: React.FC<{p: number; s?: number; c?: string}> = ({p, s = 90, c = N.emerald}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="46" fill={c} opacity={clamp01(p * 3)} transform={`scale(${0.6 + 0.4 * clamp01(p * 2)})`} style={{transformOrigin: '50px 50px'}} />
    <path d="M28 52 L44 67 L73 36" stroke="#FFF" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="70" strokeDashoffset={70 * (1 - clamp01((p - 0.25) / 0.6))} />
  </svg>
);

// ------------------------------------------------------------------ growth chart
/**
 * Compound growth chart (white card). Shows the curve up to `year` (0..15), milestone dots with
 * labels when passed, axes in years, area gradient. p0 in rupees; yMax in lakh.
 */
export const GrowthChart: React.FC<{p0: number; year: number; w: number; h: number; yMax: number; c?: string; milestones?: number[]; glow?: number; ghost?: number}> = ({p0, year, w, h, yMax, c = N.emerald, milestones = [5, 10, 15], glow = 0, ghost}) => {
  const padL = 70;
  const padB = 60;
  const padT = 70;
  const padR = 40;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const X = (t: number) => padL + (t / 15) * iw;
  const Y = (v: number) => padT + ih - (v / 1e5 / yMax) * ih;
  const pts: string[] = [];
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * year;
    pts.push(`${X(t).toFixed(1)},${Y(fv(p0, t)).toFixed(1)}`);
  }
  const ghostPts: string[] = [];
  if (ghost)
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * 15;
      ghostPts.push(`${X(t).toFixed(1)},${Y(fv(ghost, t)).toFixed(1)}`);
    }
  const hx = X(year);
  const hy = Y(fv(p0, year));
  const gridV = [0, 0.25, 0.5, 0.75, 1].map((k) => k * yMax);
  const id = `gc${p0}`;
  return (
    <svg width={w} height={h} style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity="0.28" />
          <stop offset="1" stopColor={c} stopOpacity="0.02" />
        </linearGradient>
        <filter id={`${id}g`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {gridV.map((v) => (
        <g key={v}>
          <line x1={padL} x2={w - padR} y1={Y(v * 1e5)} y2={Y(v * 1e5)} stroke={N.line} strokeWidth="2" />
          <text x={padL - 14} y={Y(v * 1e5) + 9} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize="26" fill={N.muted}>
            {dev(Math.round(v))}
          </text>
        </g>
      ))}
      {[0, 5, 10, 15].map((t) => (
        <text key={t} x={X(t)} y={h - 14} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize="28" fill={N.muted}>
          {t === 0 ? 'आज' : `${dev(t)} वर्ष`}
        </text>
      ))}
      <text x={padL - 14} y={padT - 30} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize="24" fill={N.muted}>
        लाख
      </text>
      {ghost ? <polyline points={ghostPts.join(' ')} fill="none" stroke={N.muted} strokeOpacity="0.35" strokeWidth="5" strokeDasharray="10 12" /> : null}
      {year > 0.01 && (
        <>
          <polygon points={`${X(0)},${Y(0)} ${pts.join(' ')} ${hx},${Y(0)}`} fill={`url(#${id}a)`} />
          <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity="0.35" filter={`url(#${id}g)`} />
          <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {milestones.map((t) => {
        const on = clamp01((year - t + 0.34) * 3);
        if (on <= 0) return null;
        const v = fv(p0, t);
        const last = t === 15;
        return (
          <g key={t} opacity={on}>
            <line x1={X(t)} x2={X(t)} y1={Y(v)} y2={Y(0)} stroke={c} strokeOpacity="0.25" strokeWidth="3" strokeDasharray="6 8" />
            <circle cx={X(t)} cy={Y(v)} r={13} fill="#FFF" stroke={last ? N.gold : c} strokeWidth="6" />
            <g transform={`translate(${X(t) - (last ? 200 : 70)} ${Y(v) - (last ? 30 : 70)})`}>
              <rect x={0} y={0} width={last ? 190 : 150} height={50} rx={14} fill={last ? N.gold : N.navy} />
              <text x={last ? 95 : 75} y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="30" fill="#FFF">
                {lakh(v)} लाख
              </text>
            </g>
          </g>
        );
      })}
      {year > 0.01 && (
        <>
          <circle cx={hx} cy={hy} r={26 + glow * 20} fill={glow > 0 ? N.goldLight : c} opacity={0.25 + glow * 0.3} />
          <circle cx={hx} cy={hy} r={13} fill={glow > 0.5 ? N.gold : c} stroke="#FFF" strokeWidth="5" />
        </>
      )}
    </svg>
  );
};

// ------------------------------------------------------------------ vehicles
/** Premium SUV, front view (showroom hero). lights 0..1 */
export const SUVFront: React.FC<{s?: number; lights?: number; paint?: string; reveal?: number}> = ({s = 1, lights = 1, paint = '#1A2433', reveal = 1}) => {
  const L = clamp01(lights);
  return (
    <svg width={860 * s} height={560 * s} viewBox="0 0 860 560" style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="suvBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6E7E96" />
          <stop offset="0.18" stopColor={paint} />
          <stop offset="0.55" stopColor="#0B1018" />
          <stop offset="0.75" stopColor={paint} />
          <stop offset="1" stopColor="#05070B" />
        </linearGradient>
        <linearGradient id="suvGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A4A62" />
          <stop offset="1" stopColor="#0A0F18" />
        </linearGradient>
        <linearGradient id="suvChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2F5F9" />
          <stop offset="0.5" stopColor="#7C8796" />
          <stop offset="1" stopColor="#D8DEE6" />
        </linearGradient>
        <radialGradient id="suvLamp">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.4" stopColor="#DDEBFF" />
          <stop offset="1" stopColor="#DDEBFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* floor shadow */}
      <ellipse cx="430" cy="530" rx="430" ry="34" fill="#000" opacity="0.6" />
      {/* tyres */}
      <rect x="70" y="400" width="120" height="130" rx="26" fill="#07090C" />
      <rect x="670" y="400" width="120" height="130" rx="26" fill="#07090C" />
      {/* body */}
      <path d="M60 300 C60 250 90 228 130 222 L250 70 C262 54 280 46 300 46 L560 46 C580 46 598 54 610 70 L730 222 C770 228 800 250 800 300 L806 430 C806 456 790 470 766 470 L94 470 C70 470 54 456 54 430 Z" fill="url(#suvBody)" />
      {/* roof highlight */}
      <path d="M300 52 L560 52 C574 52 586 58 594 68 L300 68 Z" fill="#AFC0D8" opacity="0.35" />
      {/* windshield */}
      <path d="M272 84 C280 72 292 68 306 68 L554 68 C568 68 580 72 588 84 L680 214 L180 214 Z" fill="url(#suvGlass)" />
      <path d="M300 78 L420 78 L300 200 L230 200 Z" fill="#FFFFFF" opacity="0.07" />
      {/* mirrors */}
      <path d="M150 200 L104 196 C92 196 88 214 98 220 L150 226 Z" fill={paint} />
      <path d="M710 200 L756 196 C768 196 772 214 762 220 L710 226 Z" fill={paint} />
      {/* bonnet crease */}
      <path d="M180 230 L330 214 L530 214 L680 230" stroke="#8FA0B8" strokeOpacity="0.35" strokeWidth="3" fill="none" />
      {/* grille */}
      <path d="M300 262 L560 262 L590 380 C590 392 580 400 568 400 L292 400 C280 400 270 392 270 380 Z" fill="#06080B" stroke="url(#suvChrome)" strokeWidth="6" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={290 - i * 3} x2={570 + i * 3} y1={282 + i * 20} y2={282 + i * 20} stroke="#2A323C" strokeWidth="5" />
      ))}
      <circle cx="430" cy="318" r="22" fill="none" stroke="url(#suvChrome)" strokeWidth="6" />
      <path d="M418 318 L430 304 L442 318 L430 332 Z" fill="url(#suvChrome)" />
      {/* headlights */}
      {[1, -1].map((side) => {
        const cx = side === 1 ? 182 : 678;
        return (
          <g key={side}>
            <path d={side === 1 ? 'M96 262 L262 252 L282 300 L110 312 C98 312 92 300 96 262 Z' : 'M764 262 L598 252 L578 300 L750 312 C762 312 768 300 764 262 Z'} fill="#0C1118" stroke="#556070" strokeWidth="3" />
            <path d={side === 1 ? 'M108 270 L256 262' : 'M752 270 L604 262'} stroke={L > 0.05 ? '#FFFFFF' : '#3A4452'} strokeWidth="8" strokeLinecap="round" opacity={0.3 + 0.7 * L} />
            <circle cx={cx} cy={286} r={18} fill={L > 0.05 ? '#F4F8FF' : '#2A3340'} opacity={0.4 + 0.6 * L} />
            {L > 0.02 && <circle cx={cx} cy={286} r={120 * L} fill="url(#suvLamp)" opacity={0.9 * L} />}
          </g>
        );
      })}
      {/* bumper + fog lamps */}
      <path d="M90 420 L770 420 L760 458 L100 458 Z" fill="#0A0D12" />
      <rect x="350" y="414" width="160" height="34" rx="6" fill="#E7EAEE" opacity="0.9" />
      <text x="430" y="440" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="20" fill="#1A2433">
        BA 1 JA 2026
      </text>
      <rect x="130" y="424" width="70" height="14" rx="7" fill={L > 0.05 ? '#DDEBFF' : '#222'} opacity={0.4 + 0.6 * L} />
      <rect x="660" y="424" width="70" height="14" rx="7" fill={L > 0.05 ? '#DDEBFF' : '#222'} opacity={0.4 + 0.6 * L} />
      {/* rim light from above */}
      <path d="M250 70 C262 54 280 46 300 46 L560 46 C580 46 598 54 610 70" stroke="#FFFFFF" strokeOpacity={0.25 + 0.4 * reveal} strokeWidth="3" fill="none" />
      <path d="M60 300 C60 250 90 228 130 222" stroke="#FFFFFF" strokeOpacity={0.2 * reveal} strokeWidth="3" fill="none" />
      <path d="M800 300 C800 250 770 228 730 222" stroke="#FFFFFF" strokeOpacity={0.2 * reveal} strokeWidth="3" fill="none" />
    </svg>
  );
};

/** Light beams from the SUV headlights toward the viewer (screen blend). */
export const Beams: React.FC<{x: number; y: number; s?: number; o: number}> = ({x, y, s = 1, o}) =>
  o <= 0.01 ? null : (
    <svg style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'screen', pointerEvents: 'none'}} width={1080} height={1920}>
      <defs>
        <radialGradient id="beamG" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#E8F1FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#E8F1FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[-1, 1].map((side) => {
        const lx = x + side * 248 * s;
        return <polygon key={side} points={`${lx - 30 * s},${y} ${lx + 30 * s},${y} ${lx + side * 380 + 260},${1920} ${lx + side * 380 - 260},${1920}`} fill="url(#beamG)" opacity={o} />;
      })}
    </svg>
  );

/** Wheel with rotating rim */
const Wheel: React.FC<{cx: number; cy: number; r: number; rot: number; rim?: string}> = ({cx, cy, r, rot, rim = '#C9D1DB'}) => (
  <g transform={`translate(${cx} ${cy})`}>
    <circle r={r} fill="#0B0D10" />
    <circle r={r * 0.64} fill="#1A1E24" />
    <g transform={`rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={`M${-r * 0.09} ${-r * 0.12} L${-r * 0.13} ${-r * 0.58} L${r * 0.13} ${-r * 0.58} L${r * 0.09} ${-r * 0.12} Z`} fill={rim} transform={`rotate(${a})`} />
      ))}
    </g>
    <circle r={r * 0.14} fill={rim} />
    <circle r={r * 0.64} fill="none" stroke={rim} strokeWidth={r * 0.06} />
  </g>
);

/** Premium SUV side view. wear 0..1 = years of use (dust, faded paint, scratches). */
export const SUVSide: React.FC<{s?: number; paint?: string; rot?: number; wear?: number; driver?: number; family?: boolean}> = ({s = 1, paint = '#1F2A3C', rot = 0, wear = 0, driver = 0, family = false}) => (
  <svg width={940 * s} height={380 * s} viewBox="0 0 940 380" style={{overflow: 'visible', filter: wear > 0.01 ? `saturate(${1 - wear * 0.75}) brightness(${1 - wear * 0.12})` : undefined}}>
    <defs>
      <linearGradient id="sideBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8A9AB2" />
        <stop offset="0.22" stopColor={paint} />
        <stop offset="0.5" stopColor="#0C121C" />
        <stop offset="0.62" stopColor={paint} />
        <stop offset="1" stopColor="#06090E" />
      </linearGradient>
      <linearGradient id="sideGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3C4E68" />
        <stop offset="1" stopColor="#0A1018" />
      </linearGradient>
    </defs>
    <ellipse cx="470" cy="352" rx="440" ry="18" fill="#000" opacity="0.45" />
    <path d="M40 250 C40 214 56 196 96 190 L220 172 L320 76 C334 62 352 56 372 56 L640 56 C664 56 682 64 696 80 L790 180 L870 192 C900 198 912 216 912 246 L912 288 C912 304 902 312 886 312 L54 312 C44 312 40 304 40 290 Z" fill="url(#sideBody)" />
    {/* windows */}
    <path d="M250 176 L336 92 C344 84 354 80 366 80 L486 80 L486 176 Z" fill="url(#sideGlass)" />
    <path d="M504 80 L636 80 C650 80 660 86 668 94 L752 176 L504 176 Z" fill="url(#sideGlass)" />
    {/* people in windows */}
    {driver > 0 && (
      <g opacity={driver}>
        <circle cx="580" cy="132" r="26" fill="#C68B5E" />
        <path d="M554 126 C556 104 604 100 608 124 C596 114 570 114 554 126 Z" fill="#1E140E" />
        <rect x="556" y="152" width="50" height="30" rx="12" fill={HERO.top} />
      </g>
    )}
    {family && (
      <g>
        <circle cx="420" cy="132" r="24" fill="#C99068" />
        <path d="M396 128 C398 102 444 102 446 128 C440 116 404 116 396 128 Z" fill="#1A110B" />
        <circle cx="446" cy="108" r="10" fill="#1A110B" />
        <circle cx="330" cy="150" r="18" fill="#CC946A" />
        <path d="M312 146 C314 128 346 128 348 146 C340 138 320 138 312 146 Z" fill="#1A110B" />
      </g>
    )}
    <path d="M260 170 L340 96 L380 96 L300 170 Z" fill="#FFF" opacity="0.08" />
    <rect x="486" y="76" width="18" height="104" fill="#0A0E14" />
    {/* body lines */}
    <path d="M70 220 L880 222" stroke="#A9B8CC" strokeOpacity="0.35" strokeWidth="3" />
    <path d="M500 186 L500 300" stroke="#05080C" strokeOpacity="0.6" strokeWidth="3" />
    <path d="M266 186 L266 300" stroke="#05080C" strokeOpacity="0.6" strokeWidth="3" />
    <rect x="430" y="200" width="38" height="8" rx="4" fill="#C9D1DB" opacity="0.8" />
    <rect x="690" y="200" width="38" height="8" rx="4" fill="#C9D1DB" opacity="0.8" />
    {/* lights */}
    <path d="M872 200 L906 210 L906 236 L870 226 Z" fill="#E9F2FF" />
    <path d="M44 206 L76 200 L74 232 L42 238 Z" fill="#D6283A" />
    {/* wheel arches */}
    <path d="M110 312 C110 240 250 240 250 312 Z" fill="#05070A" />
    <path d="M680 312 C680 240 820 240 820 312 Z" fill="#05070A" />
    <Wheel cx={180} cy={308} r={64} rot={rot} />
    <Wheel cx={750} cy={308} r={64} rot={rot} />
    {/* wear: dust + scratches */}
    {wear > 0.02 && (
      <g opacity={wear}>
        <path d="M40 260 L912 260 L912 312 L40 312 Z" fill="#8A7458" opacity="0.45" />
        <path d="M40 200 L912 200 L912 312 L40 312 Z" fill="#9C8A6E" opacity="0.18" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${330 + i * 90} ${232 + (i % 2) * 22} l${40 + i * 6} ${-6 - i}`} stroke="#D8D2C6" strokeWidth="2.5" opacity="0.8" />
        ))}
        <path d="M600 250 q20 14 44 4" stroke="#05080C" strokeWidth="5" fill="none" opacity="0.5" />
      </g>
    )}
  </svg>
);

/** Compact hatchback, side view (the sensible 12 lakh car). */
export const Hatch: React.FC<{s?: number; paint?: string; rot?: number; family?: boolean}> = ({s = 1, paint = '#C8102E', rot = 0, family = false}) => (
  <svg width={640 * s} height={300 * s} viewBox="0 0 640 300" style={{overflow: 'visible'}}>
    <defs>
      <linearGradient id={`hb${paint}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
        <stop offset="0.16" stopColor={paint} />
        <stop offset="0.55" stopColor={paint} />
        <stop offset="0.7" stopColor="#3A0710" stopOpacity="0.9" />
        <stop offset="1" stopColor={paint} />
      </linearGradient>
    </defs>
    <ellipse cx="320" cy="276" rx="300" ry="14" fill="#000" opacity="0.35" />
    <path d="M30 210 C30 180 44 164 76 160 L150 150 L220 70 C232 58 248 52 266 52 L430 52 C450 52 464 60 474 76 L540 150 L586 158 C608 164 614 178 614 200 L614 228 C614 240 606 246 594 246 L46 246 C36 246 30 240 30 230 Z" fill={`url(#hb${paint})`} />
    <path d="M176 152 L236 82 C242 76 250 72 260 72 L340 72 L340 152 Z" fill="#1E2A38" />
    <path d="M356 72 L428 72 C440 72 448 76 456 86 L512 152 L356 152 Z" fill="#1E2A38" />
    {family && (
      <g>
        <circle cx="400" cy="112" r="22" fill="#C68B5E" />
        <path d="M378 106 C380 86 422 84 424 106 C412 96 390 96 378 106 Z" fill="#1E140E" />
        <circle cx="296" cy="112" r="21" fill="#C99068" />
        <path d="M274 108 C276 86 318 86 320 108 C312 98 282 98 274 108 Z" fill="#1A110B" />
        <circle cx="318" cy="90" r="9" fill="#1A110B" />
        <circle cx="224" cy="128" r="16" fill="#CC946A" />
        <path d="M208 124 C210 108 238 108 240 124 C232 116 216 116 208 124 Z" fill="#1A110B" />
      </g>
    )}
    <path d="M190 148 L240 90 L270 90 L220 148 Z" fill="#FFF" opacity="0.12" />
    <rect x="340" y="68" width="16" height="90" fill={paint} />
    <path d="M60 186 L600 188" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="3" />
    <path d="M590 168 L612 174 L612 192 L588 186 Z" fill="#FFF6D8" />
    <path d="M34 168 L56 164 L54 190 L32 194 Z" fill="#8A0A1C" />
    <path d="M90 246 C90 190 200 190 200 246 Z" fill="#100506" />
    <path d="M450 246 C450 190 560 190 560 246 Z" fill="#100506" />
    <Wheel cx={145} cy={244} r={48} rot={rot} rim="#B8C0CA" />
    <Wheel cx={505} cy={244} r={48} rot={rot} rim="#B8C0CA" />
  </svg>
);

/** Dark showroom: glossy floor, overhead spot, light strips. lit 0..1 */
export const Showroom: React.FC<{lit: number; children?: React.ReactNode; floorY?: number}> = ({lit, children, floorY = 1150}) => (
  <AbsoluteFill style={{background: '#030406'}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% ${(floorY / 1920) * 100 - 12}%, rgba(90,110,140,${0.15 + 0.35 * lit}), rgba(0,0,0,0) 70%)`}} />
    {/* ceiling light strips */}
    {[0, 1, 2].map((i) => (
      <div key={i} style={{position: 'absolute', left: 140 + i * 0, top: 260 + i * 120, width: 800 - i * 160, marginLeft: i * 80, height: 6, borderRadius: 3, background: '#E8F0FF', opacity: lit * (0.8 - i * 0.2), boxShadow: `0 0 40px rgba(200,220,255,${0.7 * lit})`}} />
    ))}
    {/* back wall panels */}
    <div style={{position: 'absolute', left: 0, top: 560, width: 1080, height: floorY - 560, background: `linear-gradient(180deg, rgba(30,36,46,${0.3 + 0.5 * lit}), rgba(10,12,16,${0.6}))`}} />
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} style={{position: 'absolute', left: i * 180, top: 560, width: 2, height: floorY - 560, background: `rgba(120,140,170,${0.15 * lit})`}} />
    ))}
    {/* floor */}
    <div style={{position: 'absolute', left: 0, top: floorY, width: 1080, height: 1920 - floorY, background: `linear-gradient(180deg, rgba(40,48,60,${0.4 + 0.4 * lit}), #040507 70%)`}} />
    <div style={{position: 'absolute', left: 0, top: floorY, width: 1080, height: 2, background: `rgba(180,200,230,${0.25 * lit})`}} />
    {/* overhead spot cone */}
    <div style={{position: 'absolute', left: 140, top: 0, width: 800, height: floorY + 120, background: `linear-gradient(180deg, rgba(220,230,255,${0.12 * lit}), rgba(220,230,255,0))`, clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)'}} />
    {children}
  </AbsoluteFill>
);

/** Road strip with moving lane marks and passing scenery (Nepal hills). speed in px/frame */
export const RoadScape: React.FC<{y: number; speed?: number; mood?: 'day' | 'gold' | 'city'; h?: number; snow?: boolean}> = ({y, speed = 18, mood = 'day', h = 1920, snow = true}) => {
  const f = useCurrentFrame();
  const sky = mood === 'gold' ? ['#F6B76A', '#FFE2B0', '#FFF4DE'] : mood === 'city' ? ['#0C1830', '#1E3358', '#2E4A72'] : ['#6FA8D6', '#B6DAF0', '#EAF5F8'];
  const off = (f * speed) % 160;
  return (
    <AbsoluteFill style={{overflow: 'hidden', height: h}}>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${sky[0]}, ${sky[1]} 55%, ${sky[2]})`}} />
      {snow && (
        <div style={{position: 'absolute', left: -((f * speed * 0.03) % 300), top: 0}}>
          <svg width={1500} height={y} viewBox={`0 0 1500 ${y}`}>
            <path d={`M0 ${y - 260} L180 ${y - 470} L260 ${y - 420} L420 ${y - 620} L520 ${y - 540} L640 ${y - 680} L780 ${y - 500} L900 ${y - 590} L1060 ${y - 430} L1200 ${y - 560} L1380 ${y - 380} L1500 ${y - 450} L1500 ${y} L0 ${y} Z`} fill={mood === 'gold' ? '#C9A3B0' : '#A9BCD0'} />
            <path d={`M420 ${y - 620} L470 ${y - 560} L440 ${y - 565} L400 ${y - 590} Z M640 ${y - 680} L700 ${y - 600} L660 ${y - 610} L610 ${y - 640} Z M180 ${y - 470} L215 ${y - 430} L160 ${y - 440} Z M900 ${y - 590} L950 ${y - 540} L880 ${y - 560} Z`} fill="#FFFFFF" opacity="0.95" />
          </svg>
        </div>
      )}
      <div style={{position: 'absolute', left: -((f * speed * 0.12) % 600), top: 0}}>
        <Ridge y={y - 300} h={300} c={mood === 'gold' ? '#7A6A3A' : mood === 'city' ? '#0E1A2E' : '#4E7A4A'} seed={3} jag={0.6} w={2400} x={0} />
      </div>
      <div style={{position: 'absolute', left: -((f * speed * 0.3) % 800), top: 0}}>
        <Ridge y={y - 170} h={200} c={mood === 'gold' ? '#5A5A2A' : mood === 'city' ? '#08111F' : '#3A6A36'} seed={7} jag={0.8} w={2600} x={0} />
        {Array.from({length: 22}).map((_, i) => (
          <svg key={i} style={{position: 'absolute', left: i * 120 + random(`tr${i}`) * 60, top: y - 120 - random(`th${i}`) * 30}} width={60} height={110}>
            <path d="M30 0 L56 80 L4 80 Z" fill={mood === 'city' ? '#0A1424' : '#2E5A2C'} />
            <rect x="26" y="78" width="8" height="30" fill="#4A3424" />
          </svg>
        ))}
      </div>
      {/* road */}
      <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 200, background: 'linear-gradient(180deg, #3A3E44, #24272C)'}} />
      <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 6, background: '#9AA0A8'}} />
      {Array.from({length: 9}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: i * 160 - off, top: y + 120, width: 80, height: 10, background: '#F2F2F2', opacity: 0.85}} />
      ))}
      <div style={{position: 'absolute', left: 0, top: y + 200, width: 1080, height: 400, background: mood === 'city' ? '#0B1220' : '#5E8A4E'}} />
    </AbsoluteFill>
  );
};

/** Kathmandu at night through an office window: hills, city lights, a stupa silhouette. */
export const KtmNight: React.FC<{y?: number; h?: number; t?: number}> = ({y = 0, h = 900, t = 0}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: h, overflow: 'hidden', background: 'linear-gradient(180deg, #050B1A, #0F1F3E 60%, #24345A)'}}>
      <Ridge y={h * 0.42} h={260} c="#0B1426" seed={5} jag={0.5} />
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={h}>
        {/* stupa */}
        <g transform={`translate(760 ${h * 0.62})`} fill="#0A1222">
          <path d="M-110 40 L110 40 L90 10 L-90 10 Z" />
          <path d="M-80 12 C-80 -60 80 -60 80 12 Z" />
          <rect x="-26" y="-74" width="52" height="30" />
          <path d="M-18 -74 L18 -74 L4 -150 L-4 -150 Z" />
        </g>
        {Array.from({length: 26}).map((_, i) => {
          const bx = i * 44 + random(`b${i}`) * 20 - 10;
          const bh = 90 + random(`bh${i}`) * 170;
          return (
            <g key={i}>
              <rect x={bx} y={h - bh} width={40} height={bh} fill="#0D182C" />
              {Array.from({length: Math.floor(bh / 26)}).map((__, j) =>
                [0, 1, 2].map((c) => (random(`w${i}-${j}-${c}`) > 0.55 ? <rect key={`${j}-${c}`} x={bx + 6 + c * 11} y={h - bh + 10 + j * 26} width={6} height={9} fill="#FFD48A" opacity={0.5 + 0.4 * Math.sin(f / 30 + i + j + c)} /> : null)),
              )}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `rgba(255,200,120,${0.06 * t})`}} />
    </div>
  );
};

export const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
