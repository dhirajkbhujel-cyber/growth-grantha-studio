import React from 'react';
import {evolvePath} from '@remotion/paths';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FONT, color} from '../theme';
import {devDigits} from '../lib/format';

/** lighten (amt>0) / darken (amt<0) a #RRGGBB colour */
export const shade = (hex: string, amt: number): string => {
  const n = parseInt(hex.replace('#', ''), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt))));
  const r = ch((n >> 16) & 255);
  const g = ch((n >> 8) & 255);
  const b = ch(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
};

// ------------------------------------------------------------------ Donut
export type DonutSeg = {percent: number; color: string; at: number; label?: string};

/** Donut whose segments sweep in one by one at their `at` frame; centre slot for content. */
export const Donut: React.FC<{size: number; thickness?: number; segments: DonutSeg[]; center?: React.ReactNode; enterAt?: number | null}> = ({
  size,
  thickness = 0.24,
  segments,
  center,
  enterAt = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = 50 - (thickness * 100) / 2;
  const circ = 2 * Math.PI * r;
  const ring = enterAt === null ? 1 : spring({frame: frame - enterAt, fps, config: {damping: 14}});
  let acc = 0;
  return (
    <div style={{width: size, height: size, position: 'relative', transform: `scale(${0.6 + 0.4 * ring})`, opacity: ring}}>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{transform: 'rotate(-90deg)', overflow: 'visible', filter: 'drop-shadow(0 0 14px rgba(253,192,12,0.28)) drop-shadow(0 18px 30px rgba(0,0,0,0.35))'}}>
        <defs>
          {segments.map((sg, i) => (
            <linearGradient key={i} id={`dg${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={shade(color(sg.color), 0.28)} />
              <stop offset="100%" stopColor={shade(color(sg.color), -0.18)} />
            </linearGradient>
          ))}
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth={thickness * 100} />
        <circle cx="50" cy="50" r={r - (thickness * 100) / 2 - 1.2} fill="rgba(0,0,0,0.18)" />
        {segments.map((s, i) => {
          const p = interpolate(frame, [s.at, s.at + 16], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const len = (s.percent / 100) * circ * p;
          const offset = -(acc / 100) * circ;
          acc += s.percent;
          const grow = spring({frame: frame - s.at, fps, config: {damping: 8}});
          return (
            <circle
              key={i}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={`url(#dg${i})`}
              strokeWidth={thickness * 100 * (0.9 + 0.1 * grow)}
              strokeDasharray={`${Math.max(0, len - 0.6)} ${circ}`}
              strokeDashoffset={offset}
            />
          );
        })}
      </svg>
      {/* percent labels on the ring */}
      {(() => {
        let a = 0;
        return segments.map((s, i) => {
          const mid = ((a + s.percent / 2) / 100) * Math.PI * 2 - Math.PI / 2;
          a += s.percent;
          const pop = spring({frame: frame - s.at - 8, fps, config: {damping: 10}});
          const rr = (r / 100) * size;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: size / 2 + Math.cos(mid) * rr,
                top: size / 2 + Math.sin(mid) * rr,
                transform: `translate(-50%, -50%) scale(${pop})`,
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: size * 0.085,
                color: s.color === 'gold' ? C.stroke : C.white,
              }}
            >
              {devDigits(s.percent)}%
            </div>
          );
        });
      })()}
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{center}</div>
    </div>
  );
};

// ------------------------------------------------------------------ Line chart
/** Growth line that draws itself from `at` over `dur` frames, area fill + end dot. */
export const LineChart: React.FC<{
  width: number;
  height: number;
  values: number[];
  at: number;
  dur?: number;
  xLabels?: string[];
  stroke?: string;
  compare?: number[]; // optional dashed comparison series (e.g. money invested)
  tag?: (value: number) => string; // value bubble that follows the tip
}> = ({width, height, values, at, dur = 45, xLabels, stroke = 'gold', compare, tag}) => {
  const frame = useCurrentFrame();
  const max = Math.max(...values, ...(compare ?? [])) * 1.08;
  const pad = {l: 10, r: 24, t: 20, b: xLabels ? 56 : 16};
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const pt = (v: number, i: number, n: number) => [pad.l + (i / (n - 1)) * iw, pad.t + ih - (v / max) * ih] as const;
  const toPath = (vs: number[]) =>
    vs
      .map((v, i) => {
        const [x, y] = pt(v, i, vs.length);
        return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  const d = toPath(values);
  const p = interpolate(frame, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const evolved = evolvePath(p, d);
  const n = values.length;
  const fIdx = p * (n - 1);
  const i0 = Math.floor(fIdx);
  const i1 = Math.min(n - 1, i0 + 1);
  const v = values[i0] + (values[i1] - values[i0]) * (fIdx - i0);
  const [ex, ey] = pt(v, fIdx, n);
  const area = `${d} L${pad.l + iw} ${pad.t + ih} L${pad.l} ${pad.t + ih} Z`;
  return (
    <svg width={width} height={height} style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color(stroke)} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color(stroke)} stopOpacity="0" />
        </linearGradient>
        <clipPath id="reveal">
          <rect x="0" y="0" width={ex} height={height} />
        </clipPath>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((g) => (
        <line key={g} x1={pad.l} x2={pad.l + iw} y1={pad.t + ih * (1 - g)} y2={pad.t + ih * (1 - g)} stroke="rgba(255,255,255,0.10)" strokeWidth="2" />
      ))}
      <line x1={pad.l} x2={pad.l + iw} y1={pad.t + ih} y2={pad.t + ih} stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
      {compare && (
        <path d={toPath(compare)} stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeDasharray="10 10" fill="none" clipPath="url(#reveal)" />
      )}
      <path d={area} fill="url(#areaFill)" clipPath="url(#reveal)" />
      <path d={d} stroke={color(stroke)} strokeWidth="22" opacity="0.25" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} style={{filter: 'blur(6px)'}} />
      <path d={d} stroke={color(stroke)} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} />
      {/* milestone dots pop as the line passes them */}
      {values.map((val, i) => {
        if (i === 0 || i % Math.max(1, Math.round((n - 1) / 5)) !== 0) return null;
        const [mx, my] = pt(val, i, n);
        const k = Math.max(0, Math.min(1, (fIdx - i) * 3));
        return k > 0 ? <circle key={i} cx={mx} cy={my} r={9 * k} fill={color(stroke)} stroke={C.white} strokeWidth={3 * k} /> : null;
      })}
      {p > 0 && (
        <>
          <circle cx={ex} cy={ey} r={26} fill={color(stroke)} opacity={0.25 + 0.15 * Math.sin(frame / 3)} />
          <circle cx={ex} cy={ey} r={14} fill={C.white} stroke={color(stroke)} strokeWidth="6" />
        </>
      )}
      {p > 0 && tag && (
        <g transform={`translate(${Math.min(ex, pad.l + iw - 110)}, ${Math.max(ey - 70, 30)})`}>
          <rect x={-110} y={-34} width={220} height={60} rx={30} fill="#0B2E0F" stroke={color(stroke)} strokeWidth="3" />
          <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.white}>
            {tag(v)}
          </text>
        </g>
      )}
      {xLabels?.map((l, i) => {
        const [x] = pt(0, i, xLabels.length);
        return (
          <text key={i} x={x} y={height - 12} fill="rgba(255,255,255,0.8)" fontFamily={FONT} fontWeight={600} fontSize={34} textAnchor={i === 0 ? 'start' : i === xLabels.length - 1 ? 'end' : 'middle'}>
            {l}
          </text>
        );
      })}
    </svg>
  );
};

// ------------------------------------------------------------------ Bars
export type Bar = {label: string; value: number; color?: string; at: number; display?: string};

/** Vertical bars growing at their own cue frames. */
export const BarChart: React.FC<{width: number; height: number; bars: Bar[]}> = ({width, height, bars}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const max = Math.max(...bars.map((b) => b.value));
  const gap = width * 0.06;
  const bw = (width - gap * (bars.length + 1)) / bars.length;
  const labelH = 70;
  const valueH = 70;
  const ih = height - labelH - valueH;
  return (
    <div style={{position: 'relative', width, height}}>
      {bars.map((b, i) => {
        const g = spring({frame: frame - b.at, fps, config: {damping: 13, stiffness: 120}});
        const h = (b.value / max) * ih * g;
        const x = gap + i * (bw + gap);
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: 'absolute',
                left: x,
                bottom: labelH,
                width: bw,
                height: h,
                borderRadius: '18px 18px 6px 6px',
                background: `linear-gradient(180deg, ${color(b.color ?? 'gold')} 0%, ${color(b.color ?? 'gold')}AA 100%)`,
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              }}
            />
            <div style={{position: 'absolute', left: x, width: bw, bottom: labelH + h + 8, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: Math.min(54, bw * 0.3), color: C.white, opacity: g}}>
              {b.display ?? b.value}
            </div>
            <div style={{position: 'absolute', left: x - gap / 2, width: bw + gap, bottom: 0, height: labelH, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: Math.min(44, bw * 0.26), color: 'rgba(255,255,255,0.9)'}}>
              {b.label}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------------ Coin
/** Small flat coin icon. */
export const Coin: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={style}>
    <circle cx="20" cy="20" r="19" fill="#C98E00" />
    <circle cx="20" cy="20" r="15.5" fill={C.gold} stroke="#E0A800" strokeWidth="1.5" />
    <text x="20" y="27" textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="18" fill="#7A5200">
      रु
    </text>
  </svg>
);

/** Coin(s) flying along an arc from (x0,y0) to (x1,y1) starting at `at`. */
export const CoinFly: React.FC<{x0: number; y0: number; x1: number; y1: number; at: number; dur?: number; size?: number; count?: number}> = ({
  x0,
  y0,
  x1,
  y1,
  at,
  dur = 22,
  size = 70,
  count = 3,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(count).fill(0).map((_, k) => {
        const start = at + k * 5;
        const p = interpolate(frame, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
        if (p <= 0 || p >= 1) return null;
        const x = x0 + (x1 - x0) * p;
        const y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 220;
        return <Coin key={k} size={size} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `rotate(${p * 540}deg) scaleX(${0.6 + 0.4 * Math.abs(Math.cos(p * 9))})`}} />;
      })}
    </>
  );
};
