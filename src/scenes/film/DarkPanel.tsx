import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {useAt} from '../../components/story/kit';
import {useScene} from '../../lib/context';
import {Sfx, type SfxName} from '../../components/ui';
import {k, rp} from '../../components/film/kit';
import {EndCard} from '../../components/EndCard';
import {At, Count, DarkStage, dev, DK, inr, SANS, Typed, usePop} from '../../components/film/Money';

/**
 * `dk-panel`: generic dark explainer scene driven by project.json (e.g. projects/job-vs-business).
 * A picture card from the art library (data.img, data.ar = width/height, optional data.next {img, ar, on}),
 * then items that type / count / tick in on spoken words. data.black = plain black pause screen.
 * Item kinds: text, count, chip, checks, split, bars, flow, drain, strike, gauges, steps, logo, note.
 */

type Cue = {on?: string; n?: number; delay?: number};
type Item = Cue & {k: string; [key: string]: any};

const art = (name: string) => staticFile(`art/lib/${name}.png`);

const PicCard: React.FC<{img: string; ar: number; w?: number; maxH?: number; y?: number; o?: number; s?: number}> = ({img, ar, w = 860, maxH = 760, y = 170, o = 1, s = 1}) => {
  const f = useCurrentFrame();
  let cw = w;
  let ch = w / ar;
  if (ch > maxH) {
    ch = maxH;
    cw = maxH * ar;
  }
  const zoom = 1 + f * 0.0006;
  return (
    <div
      style={{
        position: 'absolute',
        left: 540 - cw / 2,
        top: y,
        width: cw,
        height: ch,
        borderRadius: 30,
        overflow: 'hidden',
        border: `3px solid ${DK.gold}88`,
        boxShadow: '0 30px 70px rgba(0,0,0,0.65), 0 0 40px rgba(212,175,55,0.12)',
        opacity: o,
        transform: `scale(${s})`,
      }}
    >
      <Img src={art(img)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}} />
    </div>
  );
};

const Check: React.FC<{ok: boolean; s?: number}> = ({ok, s = 1}) => (
  <svg width={46 * s} height={46 * s} viewBox="0 0 46 46" style={{flex: 'none'}}>
    <circle cx="23" cy="23" r="21" fill={ok ? DK.green : DK.red} />
    {ok ? <path d="M13 24 L20 31 L34 15" stroke="#FFF" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M15 15 L31 31 M31 15 L15 31" stroke="#FFF" strokeWidth="5.5" strokeLinecap="round" />}
  </svg>
);

const Row: React.FC<{text: string; ok: boolean; p: number; size?: number}> = ({text, ok, p, size = 44}) =>
  p <= 0 ? null : (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: p, transform: `translateX(${(1 - p) * -40}px)`, fontFamily: SANS, fontWeight: 700, fontSize: size, color: DK.white, lineHeight: 1.15}}>
      <Check ok={ok} s={size / 44} />
      <span>{text}</span>
    </div>
  );

export const DkPanel: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const scene = useScene();
  const d = (scene.data ?? {}) as any;
  const D = scene.durationInFrames;
  const cue = (c: Cue, fb = 0.2) => (c.on ? at(c.on, c.n ?? 1, {fallback: fb}) : 4) + (c.delay ?? 0);
  const items: Item[] = d.items ?? [];
  const nextAt = d.next ? cue(d.next) : 1e9;
  const sw = rp(f, nextAt - 6, nextAt + 6);

  const render = (it: Item, idx: number): React.ReactNode => {
    const t = cue(it);
    const sfx = it.sfx ? <Sfx name={it.sfx as SfxName} at={t} volume={0.22} /> : null;
    switch (it.k) {
      case 'text':
        return <Typed key={idx} text={it.text} at={t} x={it.x ?? 540} y={it.y} w={it.w ?? 960} size={it.size ?? 60} c={it.c ?? DK.white} cps={it.cps ?? 30} caret={it.caret ?? false} glow={it.c === DK.goldL || it.c === '#F3CF7A'} weight={it.weight ?? 800} />;
      case 'count': {
        const fmt = it.fmt === 'dev' ? (n: number) => dev(String(Math.round(n))) : (n: number) => inr(n, false);
        return (
          <React.Fragment key={idx}>
            <Count from={it.frm ?? 0} to={it.to} at={t} dur={it.dur ?? 26} fmt={fmt} pre={it.pre ?? ''} post={it.post ?? ''} y={it.y} size={it.size ?? 100} c={it.c ?? DK.goldL} w={1000} />
            {sfx}
          </React.Fragment>
        );
      }
      case 'chip':
        return (
          <At key={idx} x={540} y={it.y} s={pop(t)}>
            <div style={{padding: '10px 34px', border: `3px solid ${it.c ?? DK.gold}`, borderRadius: 999, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: it.c ?? DK.gold, background: 'rgba(8,11,18,0.8)', whiteSpace: 'nowrap'}}>{it.text}</div>
          </At>
        );
      case 'checks':
        return (
          <div key={idx} style={{position: 'absolute', left: 190, top: it.y, display: 'flex', flexDirection: 'column', gap: 22}}>
            {(it.items as [string, boolean, string, number?][]).map(([tx, ok, on, n], i) => (
              <Row key={i} text={tx} ok={ok} p={pop(at(on, n ?? 1) + i * 6)} size={50} />
            ))}
          </div>
        );
      case 'split':
        return (
          <div key={idx} style={{position: 'absolute', left: 50, top: it.y, width: 980, display: 'flex', gap: 24}}>
            {(it.cols as [string, string, [string, boolean, string, number?][]][]).map(([head, on, rows], ci) => {
              const p = pop(at(on));
              return (
                <div key={ci} style={{flex: 1, padding: '28px 24px 34px', borderRadius: 30, background: 'linear-gradient(180deg, rgba(24,35,58,0.95), rgba(12,18,32,0.95))', border: `3px solid ${ci ? '#E3A33A' : '#5B8DEF'}`, opacity: 0.25 + 0.75 * p, minHeight: it.h ?? 860}}>
                  <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 64, color: ci ? '#E3A33A' : '#7FA8F5', marginBottom: 26}}>{head}</div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
                    {rows.map(([tx, ok, won, n], i) => (
                      <Row key={i} text={tx} ok={ok} p={pop(at(won, n ?? 1) + i * 3)} size={38} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        );
      case 'flow': {
        const rows = it.rows as [string, number, string, string][];
        const total = 40000;
        return (
          <div key={idx} style={{position: 'absolute', left: 110, top: it.y - 60, width: 860}}>
            {rows.map(([label, v, c, on], i) => {
              const p = rp(f, at(on) + i * 8, at(on) + i * 8 + 18, Easing.out(Easing.cubic));
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 22, opacity: p > 0 ? 1 : 0}}>
                  <div style={{width: 150, fontFamily: SANS, fontWeight: 700, fontSize: 42, color: DK.white}}>{label}</div>
                  <div style={{flex: 1, height: 46, borderRadius: 12, background: '#18233A', overflow: 'hidden'}}>
                    <div style={{width: `${(v / total) * 100 * p}%`, height: '100%', background: c, borderRadius: 12}} />
                  </div>
                  <div style={{width: 210, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 42, color: c}}>Rs. {inr(v * p, false)}</div>
                </div>
              );
            })}
          </div>
        );
      }
      case 'drain': {
        const steps = it.steps as [string, string][];
        const ts = steps.map(([, on]) => at(on));
        const cash = k(f, [[ts[0], 100], [ts[0] + 20, 72], [ts[1], 72], [ts[1] + 20, 44], [ts[2], 44], [ts[2] + 20, 14]]);
        return (
          <React.Fragment key={idx}>
            <div style={{position: 'absolute', left: 90, top: it.y - 40, width: 900, display: 'flex', gap: 18, justifyContent: 'center'}}>
              {steps.map(([label], i) => {
                const p = pop(ts[i]);
                return p > 0 ? (
                  <div key={i} style={{padding: '14px 24px', borderRadius: 18, background: 'rgba(210,85,90,0.16)', border: `3px solid ${DK.red}`, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: '#FFB3B5', transform: `scale(${p})`, whiteSpace: 'nowrap'}}>
                    − {label}
                  </div>
                ) : null;
              })}
            </div>
            <div style={{position: 'absolute', left: 140, top: it.y + 90, width: 800, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: DK.dim}}>Cash in hand</div>
            <div style={{position: 'absolute', left: 140, top: it.y + 150, width: 800, height: 56, borderRadius: 16, background: '#18233A', overflow: 'hidden', border: `2px solid ${DK.line}`}}>
              <div style={{width: `${cash}%`, height: '100%', background: cash > 50 ? DK.gold : DK.red, borderRadius: 16}} />
            </div>
            <div style={{position: 'absolute', left: 140, top: it.y + 220, width: 800, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 42, color: cash > 50 ? DK.goldL : DK.red}}>{Math.round(cash)}%</div>
            {steps.map(([, on], i) => (
              <Sfx key={i} name="tick" at={at(on)} volume={0.18} />
            ))}
          </React.Fragment>
        );
      }
      case 'bars': {
        const vals = it.vals as number[];
        const cues = it.cues as [string, number][];
        const max = Math.max(...vals);
        const bw = 140;
        const gap = 34;
        const x0 = 540 - (vals.length * bw + (vals.length - 1) * gap) / 2;
        return (
          <React.Fragment key={idx}>
            <div style={{position: 'absolute', left: 90, top: it.y, width: 900, height: 3, background: DK.line}} />
            {vals.map((v, i) => {
              const ti = at(cues[i][0], cues[i][1]);
              const p = rp(f, ti, ti + 16, Easing.out(Easing.back(1.4)));
              const h = (v / max) * it.h * p;
              const c = v >= 100000 ? DK.green : v >= 50000 ? '#7BC96F' : DK.gold;
              return (
                <React.Fragment key={i}>
                  <div style={{position: 'absolute', left: x0 + i * (bw + gap), top: it.y - h, width: bw, height: h, borderRadius: '12px 12px 0 0', background: `linear-gradient(180deg, ${c}, ${c}66)`}} />
                  {p > 0.6 && (
                    <div style={{position: 'absolute', left: x0 + i * (bw + gap) - 20, top: it.y - h - 56, width: bw + 40, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: DK.white}}>
                      {v >= 100000 ? `${(v / 100000).toFixed(1)}L` : `${Math.round(v / 1000)}K`}
                    </div>
                  )}
                  <div style={{position: 'absolute', left: x0 + i * (bw + gap) - 20, top: it.y + 10, width: bw + 40, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 30, color: DK.dim}}>{it.labels[i]}</div>
                  <Sfx name="pop" at={ti} volume={0.15} />
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      }
      case 'strike': {
        const p = rp(f, t, t + 12, Easing.out(Easing.cubic));
        return p > 0 ? (
          <React.Fragment key={idx}>
            <div style={{position: 'absolute', left: 540 - it.w / 2, top: it.y, width: it.w * p, height: 14, borderRadius: 7, background: DK.red, transform: 'rotate(-6deg)', transformOrigin: '0 50%', boxShadow: '0 0 20px rgba(210,85,90,0.6)'}} />
            <Sfx name="swoosh" at={t} volume={0.2} />
          </React.Fragment>
        ) : null;
      }
      case 'gauges': {
        const p = rp(f, t, t + 30, Easing.out(Easing.cubic));
        const g = (cx: number, val: number, label: string, c: string) => {
          const a = Math.PI * (1 - val * p);
          return (
            <g>
              <path d={`M${cx - 150} ${it.y} A150 150 0 0 1 ${cx + 150} ${it.y}`} stroke="#18233A" strokeWidth="34" fill="none" />
              <path d={`M${cx - 150} ${it.y} A150 150 0 0 1 ${cx + 150} ${it.y}`} stroke="url(#gg)" strokeWidth="34" fill="none" opacity="0.9" />
              <line x1={cx} y1={it.y} x2={cx + Math.cos(a) * 120} y2={it.y - Math.sin(a) * 120} stroke={DK.white} strokeWidth="9" strokeLinecap="round" />
              <circle cx={cx} cy={it.y} r="14" fill={DK.white} />
              <text x={cx} y={it.y + 70} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="40" fill={c}>
                {label}
              </text>
            </g>
          );
        };
        return p > 0 ? (
          <svg key={idx} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, p * 2)}} width={1080} height={1920}>
            <defs>
              <linearGradient id="gg" x1="0" x2="1">
                <stop offset="0" stopColor={DK.green} />
                <stop offset="0.5" stopColor={DK.gold} />
                <stop offset="1" stopColor={DK.red} />
              </linearGradient>
            </defs>
            {g(290, 0.35, 'JOB: Low–Medium', '#7FA8F5')}
            {g(790, 0.85, 'BUSINESS: High', '#E3A33A')}
          </svg>
        ) : null;
      }
      case 'steps': {
        const steps = it.steps as [string, string, string][];
        return (
          <div key={idx} style={{position: 'absolute', left: 60, top: it.y, width: 960, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
            {steps.map(([dv, on, en], i) => {
              const p = pop(at(on));
              return (
                <React.Fragment key={i}>
                  {i > 0 && <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 70, color: DK.gold, opacity: p}}>→</div>}
                  <div style={{width: 250, height: 250, borderRadius: 125, border: `5px solid ${DK.gold}`, background: 'radial-gradient(circle, #1E2A44, #0C1220)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * p})`, opacity: p, boxShadow: '0 0 40px rgba(212,175,55,0.25)'}}>
                    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 62, color: DK.goldL}}>{dv}</div>
                    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: DK.white}}>{en}</div>
                  </div>
                  <Sfx name="pop" at={at(on)} volume={0.15} />
                </React.Fragment>
              );
            })}
          </div>
        );
      }
      case 'logo':
        return (
          <At key={idx} x={540} y={it.y} s={0.6 + 0.4 * pop(t, 10, 120)} o={pop(t)}>
            <div style={{width: 340, height: 340, borderRadius: 170, boxShadow: '0 0 80px rgba(212,175,55,0.45)'}}>
              <Img src={staticFile('brand/logo.png')} style={{width: 340, height: 340}} />
            </div>
          </At>
        );
      case 'note':
        return (
          <div key={idx} style={{position: 'absolute', left: 70, width: 940, top: it.y ?? 1450, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 30, color: DK.dim, opacity: rp(f, t, t + 10)}}>
            {it.text}
          </div>
        );
      case 'donut': {
        const p = rp(f, t, t + 28, Easing.out(Easing.cubic));
        const r = 120;
        const C = 2 * Math.PI * r;
        const a = (it.pct ?? 80) / 100;
        return p > 0 ? (
          <React.Fragment key={idx}>
            <svg style={{position: 'absolute', left: (it.x ?? 330) - 160, top: it.y - 160}} width={320} height={320} viewBox="0 0 320 320">
              <circle cx="160" cy="160" r={r} stroke={DK.red} strokeWidth="44" fill="none" opacity={0.85 * p} />
              <circle cx="160" cy="160" r={r} stroke={DK.green} strokeWidth="44" fill="none" strokeDasharray={`${C * a * p} ${C}`} transform="rotate(-90 160 160)" strokeLinecap="butt" />
              <text x="160" y="172" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="64" fill={DK.white}>
                {Math.round((it.pct ?? 80) * p)}%
              </text>
              <text x="160" y="214" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="30" fill={DK.dim}>
                SSF
              </text>
            </svg>
            <div style={{position: 'absolute', left: (it.x ?? 330) + 190, top: it.y - 100, fontFamily: SANS, fontWeight: 800, lineHeight: 1.3, opacity: p}}>
              <div style={{fontSize: 64, color: DK.green}}>{it.pct ?? 80}% SSF</div>
              <div style={{fontSize: 64, color: DK.red, opacity: rp(f, cue({on: it.on2 ?? it.on, n: it.n2 ?? 1}), cue({on: it.on2 ?? it.on, n: it.n2 ?? 1}) + 10)}}>{100 - (it.pct ?? 80)}% {it.you ?? 'You'}</div>
            </div>
            <Sfx name="pop" at={t} volume={0.18} />
          </React.Fragment>
        ) : null;
      }
      case 'numlist':
        return (
          <div key={idx} style={{position: 'absolute', left: 120, top: it.y, display: 'flex', flexDirection: 'column', gap: 24}}>
            {(it.items as [number, string, string, number?][]).map(([num, tx, on, n], i) => {
              const ti = at(on, n ?? 1);
              const p = pop(ti);
              return p > 0 ? (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateX(${(1 - p) * -50}px)`}}>
                  <div style={{width: 74, height: 74, borderRadius: 37, background: num === 7 ? DK.green : DK.gold, color: '#0C1220', fontFamily: SANS, fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{num}</div>
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: DK.white}}>{tx}</div>
                  <Sfx name="tick" at={ti} volume={0.18} />
                </div>
              ) : null;
            })}
          </div>
        );
      case 'pic': {
        const p = pop(t);
        const w = it.w ?? 600;
        return p > 0 ? (
          <div key={idx} style={{position: 'absolute', left: (it.x ?? 540) - w / 2, top: it.y, width: w, height: w / it.ar, borderRadius: it.r ?? 24, overflow: 'hidden', border: it.border === false ? 'none' : `3px solid ${DK.gold}88`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', opacity: p, transform: `scale(${0.9 + 0.1 * p})`}}>
            <Img src={art(it.img)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            {sfx}
          </div>
        ) : null;
      }
      case 'line': {
        const W = it.w ?? 860, H = it.h ?? 420, X = 540 - W / 2, Y = it.y;
        const series = it.series as {pts: number[]; c: string; label?: string; on: string; n?: number}[];
        return (
          <React.Fragment key={idx}>
            <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
              <line x1={X} y1={Y} x2={X} y2={Y + H} stroke={DK.white} strokeWidth="4" opacity={pop(t)} />
              <line x1={X} y1={Y + H} x2={X + W} y2={Y + H} stroke={DK.white} strokeWidth="4" opacity={pop(t)} />
              {series.map((sr, si) => {
                const ts = at(sr.on, sr.n ?? 1);
                const p = rp(f, ts, ts + 30, Easing.inOut(Easing.cubic));
                const P = sr.pts.map((v, i) => [X + 40 + (i * (W - 80)) / (sr.pts.length - 1), Y + H - 30 - v * (H - 60)]);
                const len = P.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - P[i][0], q[1] - P[i][1]), 0);
                return p > 0 ? (
                  <g key={si}>
                    <polyline points={P.map((q) => q.join(',')).join(' ')} fill="none" stroke={sr.c} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} style={{filter: `drop-shadow(0 0 10px ${sr.c}88)`}} />
                    {P.map((q, i) => (i / (P.length - 1) <= p + 0.001 ? <circle key={i} cx={q[0]} cy={q[1]} r="13" fill={sr.c} stroke="#FFF" strokeWidth="4" /> : null))}
                    {sr.label && p > 0.9 && <text x={P[P.length - 1][0] - 10} y={P[P.length - 1][1] + (sr.pts[sr.pts.length - 1] > sr.pts[0] ? -34 : 54)} textAnchor="end" fontFamily={SANS} fontWeight="800" fontSize="40" fill={sr.c}>{sr.label}</text>}
                  </g>
                ) : null;
              })}
            </svg>
            {series.map((sr, si) => <Sfx key={si} name="rise" at={at(sr.on, sr.n ?? 1)} volume={0.12} />)}
          </React.Fragment>
        );
      }
      case 'cbars': {
        const bars = it.bars as [string, number, string, string, number?][];
        const H = it.h ?? 380, bw = it.bw ?? 220, gap = it.gap ?? 90;
        const x0 = 540 - (bars.length * bw + (bars.length - 1) * gap) / 2;
        return (
          <React.Fragment key={idx}>
            <div style={{position: 'absolute', left: x0 - 50, top: it.y + H, width: bars.length * (bw + gap) - gap + 100, height: 4, background: DK.white, opacity: pop(t)}} />
            {bars.map(([lb, v, c, on, n], i) => {
              const ti = at(on, n ?? 1);
              const p = rp(f, ti, ti + 18, Easing.out(Easing.back(1.2)));
              const h = v * H * p;
              return (
                <React.Fragment key={i}>
                  <div style={{position: 'absolute', left: x0 + i * (bw + gap), top: it.y + H - h, width: bw, height: h, borderRadius: '10px 10px 0 0', background: `linear-gradient(180deg, ${c}, ${c}99)`, boxShadow: `0 0 30px ${c}44`}} />
                  {lb && <div style={{position: 'absolute', left: x0 + i * (bw + gap) - 40, top: it.y + H + 14, width: bw + 80, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 40, color: DK.white, opacity: p}}>{lb}</div>}
                  <Sfx name="pop" at={ti} volume={0.14} />
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      }
      case 'hbars': {
        const rows = it.rows as [string, number, string, string, number?][];
        return (
          <div key={idx} style={{position: 'absolute', left: 80, top: it.y, width: 920}}>
            {rows.map(([lb, v, c, on, n], i) => {
              const ti = at(on, n ?? 1);
              const p = rp(f, ti, ti + 20, Easing.out(Easing.cubic));
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', height: 110, opacity: p > 0 ? 1 : 0}}>
                  <div style={{width: 330, textAlign: 'right', paddingRight: 24, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: DK.white, borderRight: `4px solid ${DK.white}`, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'flex-end'}}>{lb}</div>
                  <div style={{width: 560 * v * p, height: 64, background: c, borderRadius: '0 10px 10px 0', boxShadow: `0 0 24px ${c}55`}} />
                  <Sfx name="tick" at={ti} volume={0.16} />
                </div>
              );
            })}
          </div>
        );
      }
      case 'chain': {
        const steps = it.steps as [string, string, number?][];
        return (
          <div key={idx} style={{position: 'absolute', left: 140, top: it.y, width: 800, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            {steps.map(([tx, on, n], i) => {
              const ti = at(on, n ?? 1);
              const p = pop(ti);
              const last = i === steps.length - 1;
              return (
                <React.Fragment key={i}>
                  {i > 0 && <div style={{width: 6, height: 50 * rp(f, ti - 6, ti + 4), background: DK.gold, margin: '4px 0'}} />}
                  <div style={{width: 760, padding: '26px 20px', borderRadius: 22, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 50, color: last ? '#0C1220' : DK.goldL, background: last ? `linear-gradient(90deg, ${DK.gold}, ${DK.goldL})` : 'rgba(20,34,56,0.95)', border: `3px solid ${DK.gold}`, opacity: p, transform: `scale(${0.85 + 0.15 * p})`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>{tx}</div>
                  <Sfx name="pop" at={ti} volume={0.15} />
                </React.Fragment>
              );
            })}
          </div>
        );
      }
      case 'hub': {
        const nodes = it.nodes as [string, string, number?][];
        const cy = it.y, R = it.r ?? 330;
        const pc = pop(t);
        return (
          <React.Fragment key={idx}>
            <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
              {nodes.map(([, on, n], i) => {
                const a = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length;
                const p = rp(f, at(on, n ?? 1), at(on, n ?? 1) + 12);
                return <line key={i} x1={540} y1={cy} x2={540 + Math.cos(a) * R * p} y2={cy + Math.sin(a) * R * p} stroke={DK.gold} strokeWidth="5" opacity="0.8" />;
              })}
            </svg>
            <At x={540} y={cy} s={pc}>
              <div style={{width: 300, height: 300, borderRadius: 150, background: 'radial-gradient(circle, #24365A, #0C1220)', border: `6px solid ${DK.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: DK.goldL, boxShadow: '0 0 60px rgba(212,175,55,0.35)'}}>{it.text}</div>
            </At>
            {nodes.map(([lb, on, n], i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length;
              const ti = at(on, n ?? 1);
              return (
                <React.Fragment key={i}>
                  <At x={540 + Math.cos(a) * R} y={cy + Math.sin(a) * R} s={pop(ti + 8)}>
                    <div style={{padding: '18px 28px', borderRadius: 20, background: '#142238', border: `3px solid ${DK.gold}`, fontFamily: SANS, fontWeight: 800, fontSize: it.fs ?? 40, color: DK.white, whiteSpace: 'nowrap'}}>{lb}</div>
                  </At>
                  <Sfx name="tick" at={ti + 8} volume={0.15} />
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      }
      case 'kpis': {
        const cards = it.cards as [string, string, string, number?][];
        const mini = (type: string, p: number) => {
          const W = 380, H = 170;
          if (type === 'bva') {
            return (
              <svg width={W} height={H}>
                <line x1="20" y1={H - 6} x2={W - 20} y2={H - 6} stroke="#FFF" strokeWidth="3" />
                <rect x="70" y={H - 6 - 150 * p} width="100" height={150 * p} fill={DK.gold} rx="6" />
                <rect x="220" y={H - 6 - 85 * p} width="100" height={85 * p} fill={DK.red} rx="6" />
              </svg>
            );
          }
          if (type === 'bars') {
            return (
              <svg width={W} height={H}>
                <line x1="20" y1={H - 6} x2={W - 20} y2={H - 6} stroke="#FFF" strokeWidth="3" />
                {[0.3, 0.5, 0.72, 0.95].map((v, i) => (
                  <rect key={i} x={45 + i * 82} y={H - 6 - 150 * v * rp(p, i * 0.15, i * 0.15 + 0.5)} width="60" height={150 * v * rp(p, i * 0.15, i * 0.15 + 0.5)} fill={DK.red} rx="5" />
                ))}
              </svg>
            );
          }
          const up = type === 'up';
          const P = [0, 1, 2, 3, 4].map((i) => [40 + i * 75, up ? H - 25 - i * 30 : 25 + i * 30]);
          const len = 4 * Math.hypot(75, 30);
          return (
            <svg width={W} height={H}>
              <line x1="20" y1={H - 6} x2={W - 20} y2={H - 6} stroke="#FFF" strokeWidth="3" />
              <polyline points={P.map((q) => q.join(',')).join(' ')} fill="none" stroke={DK.red} strokeWidth="7" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
              {P.map((q, i) => (i / 4 <= p + 0.001 ? <circle key={i} cx={q[0]} cy={q[1]} r="9" fill={DK.red} /> : null))}
            </svg>
          );
        };
        return (
          <div key={idx} style={{position: 'absolute', left: 60, top: it.y, width: 960, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 28}}>
            {cards.map(([title, type, on, n], i) => {
              const ti = at(on, n ?? 1);
              const p = pop(ti);
              const q = rp(f, ti + 4, ti + 30, Easing.inOut(Easing.cubic));
              return (
                <div key={i} style={{width: 460, height: 300, borderRadius: 26, background: 'linear-gradient(180deg, #172742, #0E1828)', border: `3px solid ${DK.gold}99`, opacity: p, transform: `translateY(${(1 - p) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 18, boxShadow: '0 18px 44px rgba(0,0,0,0.55)', position: 'relative'}}>
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, color: DK.goldL}}>{title}</div>
                  <div style={{position: 'absolute', right: 22, top: 16, fontSize: 40, fontWeight: 800, color: DK.red, fontFamily: SANS}}>{type === 'up' || type === 'bars' ? '▲' : '▼'}</div>
                  <div style={{marginTop: 26}}>{mini(type, q)}</div>
                  <Sfx name="pop" at={ti} volume={0.16} />
                </div>
              );
            })}
          </div>
        );
      }
      case 'stack': {
        const bars = it.bars as [string, number, number, string, number?][];
        const H = it.h ?? 560, bw = 200, gap = 90;
        const max = Math.max(...bars.map((b) => b[1]));
        const x0 = 540 - (bars.length * bw + (bars.length - 1) * gap) / 2;
        return (
          <React.Fragment key={idx}>
            <div style={{position: 'absolute', left: x0 - 40, top: it.y + H, width: bars.length * (bw + gap) - gap + 80, height: 4, background: DK.white}} />
            {bars.map(([lb, tot, base, on, n], i) => {
              const ti = at(on, n ?? 1);
              const p = rp(f, ti, ti + 26, Easing.out(Easing.cubic));
              const hb = (base / max) * H * Math.min(1, p * 1.6);
              const ht = (tot / max) * H * p;
              const x = x0 + i * (bw + gap);
              return p > 0 ? (
                <React.Fragment key={i}>
                  <div style={{position: 'absolute', left: x, top: it.y + H - ht, width: bw, height: ht - hb, borderRadius: '10px 10px 0 0', background: `linear-gradient(180deg, ${DK.goldL}, ${DK.gold})`}} />
                  <div style={{position: 'absolute', left: x, top: it.y + H - hb, width: bw, height: hb, background: 'linear-gradient(180deg, #4A78C2, #2F5597)'}} />
                  <div style={{position: 'absolute', left: x - 50, top: it.y + H - ht - 70, width: bw + 100, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 46, color: DK.goldL}}>{(tot * p).toFixed(2)}L</div>
                  <div style={{position: 'absolute', left: x - 50, top: it.y + H + 14, width: bw + 100, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 42, color: DK.white}}>{lb}</div>
                  <Sfx name="rise" at={ti} volume={0.15} />
                </React.Fragment>
              ) : null;
            })}
            <div style={{position: 'absolute', left: 120, top: it.y + H + 80, width: 840, display: 'flex', justifyContent: 'center', gap: 40, fontFamily: SANS, fontWeight: 700, fontSize: 34, color: DK.dim}}>
              <span><span style={{color: '#4A78C2'}}>■</span> Invested</span>
              <span><span style={{color: DK.gold}}>■</span> Estimated Growth</span>
            </div>
          </React.Fragment>
        );
      }
      case 'endcard':
        return <EndCard key={idx} p={rp(f, D - (it.last ?? 75), D - (it.last ?? 75) + 15)} />;
      default:
        return null;
    }
  };

  return (
    <AbsoluteFill>
      {d.black ? <AbsoluteFill style={{background: '#000'}} /> : <DarkStage glow={[540, 560]} warm={0.16} seed={scene.id} specks={14} />}
      {d.img && <PicCard img={d.img} ar={d.ar} w={d.imgW ?? 860} maxH={d.imgH ?? 760} y={d.imgY ?? 170} o={1 - sw} s={0.96 + 0.04 * pop(0)} />}
      {d.next && sw > 0 && <PicCard img={d.next.img} ar={d.next.ar} w={d.imgW ?? 860} maxH={d.imgH ?? 760} y={d.imgY ?? 170} o={sw} s={0.94 + 0.06 * sw} />}
      {items.map(render)}
      {d.footnote && <div style={{position: 'absolute', left: 70, width: 940, top: d.footY ?? 1450, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 30, color: DK.dim}}>{d.footnote}</div>}
      {D < 0 && null}
    </AbsoluteFill>
  );
};
