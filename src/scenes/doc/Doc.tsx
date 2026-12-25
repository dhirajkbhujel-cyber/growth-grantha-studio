import React from 'react';
import {AbsoluteFill, Easing, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAt} from '../../components/story/kit';
import {useScene} from '../../lib/context';
import {Sfx, type SfxName} from '../../components/ui';
import {rp} from '../../components/film/kit';
import {EndCard} from '../../components/EndCard';
import {Logo} from '../../components/Logo';

/**
 * `doc`: premium 16:9 documentary / case-study scene (white, navy, gold; green/red for +/-), project.json driven.
 * e.g. projects/jute-mill. Use with theme "cinema" + palette "navy" (navy subtitle strip at the bottom).
 * data: kicker, title, img (art/lib name, ar), imgSide 'left'|'right', sepia, full (full-bleed hero image), next {img, ar, on},
 *       items (stacked in the text column, each reveals on its spoken word), note (small source line), outro.
 * Item kinds: text, count, formula, bars, donut, list, pillars, timeline, split, quote, neq, badge, hub, stats.
 */

export const DC = {
  bg: '#F7F5F0',
  card: '#FFFFFF',
  navy: '#142D4E',
  navy2: '#1E3A64',
  ink: '#1F2937',
  muted: '#6B7280',
  line: '#E5E1D8',
  gold: '#B39554',
  goldL: '#E9D9A8',
  green: '#0F8A5F',
  red: '#B42318',
  amber: '#C98A12',
};
const SANS = "'Mukta', 'Inter', sans-serif";
const TONE: Record<string, string> = {navy: DC.navy, ink: DC.ink, muted: DC.muted, gold: DC.gold, pos: DC.green, neg: DC.red, amber: DC.amber, white: '#FFFFFF'};
const tone = (t?: string) => TONE[t ?? 'navy'] ?? t ?? DC.navy;

type Cue = {on?: string; n?: number; delay?: number};
type Item = Cue & {k: string; [key: string]: any};
const art = (name: string) => staticFile(`art/lib/${name}.png`);

const Icon: React.FC<{kind: string; s?: number; c?: string}> = ({kind, s = 40, c = DC.green}) => {
  const bg = kind === 'x' ? DC.red : kind === 'q' ? DC.amber : kind === 'dot' ? DC.gold : c;
  return (
    <svg width={s} height={s} viewBox="0 0 46 46" style={{flex: 'none'}}>
      <circle cx="23" cy="23" r="21" fill={bg} />
      {kind === 'check' && <path d="M13 24 L20 31 L34 15" stroke="#FFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'x' && <path d="M15 15 L31 31 M31 15 L15 31" stroke="#FFF" strokeWidth="5" strokeLinecap="round" />}
      {kind === 'q' && <text x="23" y="33" textAnchor="middle" fontSize="28" fontWeight="800" fill="#FFF" fontFamily="Inter">?</text>}
      {kind === 'dot' && <circle cx="23" cy="23" r="7" fill="#FFF" />}
      {kind === 'up' && <path d="M23 12 L23 34 M13 22 L23 12 L33 22" stroke="#FFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'down' && <path d="M23 12 L23 34 M13 24 L23 34 L33 24" stroke="#FFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

const fmtNum = (v: number, dec = 0, grp = true) => {
  const s = v.toFixed(dec);
  if (!grp) return s;
  const [a, b] = s.split('.');
  return Number(a).toLocaleString('en-IN') + (b ? '.' + b : '');
};

export const Doc: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const at = useAt();
  const scene = useScene();
  const d = (scene.data ?? {}) as any;
  const D = scene.durationInFrames;
  const cue = (c: Cue, fb = 0.15) => (c.on ? at(c.on, c.n ?? 1, {fallback: fb}) : 6) + (c.delay ?? 0);
  const pop = (t: number, damping = 15, stiffness = 170) => (f < t ? 0 : spring({frame: f - t, fps, config: {damping, stiffness}}));
  const items: Item[] = d.items ?? [];
  const hasImg = !!d.img && !d.full;
  const side = d.imgSide ?? 'left';
  const colX = hasImg ? (side === 'left' ? 1000 : 90) : 160;
  const colW = hasImg ? 830 : 1600;
  const center = !hasImg;

  // ---------- image card ----------
  const imgCard = (img: string, ar: number, o: number, s: number) => {
    const maxW = 840;
    const maxH = 700;
    let w = maxW;
    let h = w / ar;
    if (h > maxH) {
      h = maxH;
      w = h * ar;
    }
    const x = side === 'left' ? 90 + (maxW - w) / 2 : 1830 - maxW + (maxW - w) / 2;
    const y = 120 + (maxH - h) / 2 + 40;
    const zoom = 1 + (f / Math.max(D, 1)) * 0.05;
    return (
      <div
        style={{
          position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 22, overflow: 'hidden', background: '#FFF',
          boxShadow: '0 30px 70px rgba(20,45,78,0.18), 0 4px 14px rgba(20,45,78,0.10)', border: `2px solid ${DC.goldL}`, opacity: o, transform: `scale(${s})`,
        }}
      >
        <Img src={art(img)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: d.sepia ? 'sepia(0.55) contrast(1.05)' : undefined}} />
        {d.imgTag && (
          <div style={{position: 'absolute', left: 16, bottom: 14, padding: '4px 14px', borderRadius: 8, background: 'rgba(20,45,78,0.85)', color: '#FFF', fontFamily: SANS, fontWeight: 600, fontSize: 22}}>{d.imgTag}</div>
        )}
      </div>
    );
  };

  // ---------- items ----------
  const render = (it: Item, idx: number): React.ReactNode => {
    const t = cue(it);
    const p = pop(t);
    const sfx = it.sfx ? <Sfx name={it.sfx as SfxName} at={t} volume={0.2} /> : null;
    const align = it.align ?? (center ? 'center' : 'left');
    const box: React.CSSProperties = {opacity: p, transform: `translateY(${(1 - p) * 26}px)`, textAlign: align as any, marginTop: it.mt ?? 0};
    switch (it.k) {
      case 'text':
        return (
          <div key={idx} style={{...box, fontFamily: SANS, fontWeight: it.w ?? 700, fontSize: it.size ?? 50, lineHeight: 1.25, color: tone(it.tone), textDecoration: it.strike && f > cue({on: it.strike}) ? 'line-through' : undefined}}>
            {sfx}
            {it.t}
          </div>
        );
      case 'badge':
        return (
          <div key={idx} style={{...box, display: 'flex', justifyContent: align === 'center' ? 'center' : 'flex-start'}}>
            {sfx}
            <span style={{padding: '6px 20px', borderRadius: 999, border: `2px solid ${tone(it.tone ?? 'gold')}`, color: tone(it.tone ?? 'gold'), fontFamily: SANS, fontWeight: 700, fontSize: it.size ?? 26, background: '#FFFFFFCC'}}>{it.t}</span>
          </div>
        );
      case 'count': {
        const dur = it.dur ?? 32;
        const v = (it.from ?? 0) + ((it.to ?? 0) - (it.from ?? 0)) * rp(f, t, t + dur, Easing.out(Easing.cubic));
        const land = f >= t + dur ? 1 + 0.06 * Math.sin(spring({frame: f - t - dur, fps, config: {damping: 10, stiffness: 200}}) * Math.PI) : 1;
        return (
          <div key={idx} style={{...box}}>
            {sfx}
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: it.size ?? 120, lineHeight: 1.05, color: tone(it.tone ?? 'navy'), transform: `scale(${land})`, transformOrigin: align === 'center' ? '50% 50%' : '0% 50%'}}>
              {it.pre ?? ''}
              {fmtNum(v, it.dec ?? 0, it.grp ?? true)}
              {it.post ?? ''}
            </div>
            {it.label && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: it.ls ?? 36, color: DC.muted, marginTop: 4}}>{it.label}</div>}
          </div>
        );
      }
      case 'formula': {
        // rows of tokens [text, on, tone?, n?]; ops are plain tokens; result = last token gets a filled box
        const rows: any[][] = it.rows ?? [it.tokens];
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', flexDirection: 'column', gap: 18, alignItems: align === 'center' ? 'center' : 'flex-start'}}>
            {rows.map((row, ri) => (
              <div key={ri} style={{display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start'}}>
                {row.map((tk: any, ti: number) => {
                  const [txt, on, tn, n] = tk;
                  const tt = on ? at(on, n ?? 1, {fallback: 0.2}) : t;
                  const pp = pop(tt);
                  const op = ['×', '÷', '=', '+', '−', '→', '≠'].includes(txt);
                  const res = tn === 'res' || tn === 'resneg';
                  const sub = typeof tk[4] === 'string' ? tk[4] : null;
                  return (
                    <div key={ti} style={{opacity: pp, transform: `scale(${0.85 + 0.15 * pp})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                      {!op && ti > 0 && pp > 0 && pp < 1 && <Sfx name={res ? 'ding' : 'tick'} at={tt} volume={0.16} />}
                      <div
                        style={{
                          fontFamily: SANS, fontWeight: 800, fontSize: op ? (it.size ?? 58) * 0.9 : it.size ?? 58, lineHeight: 1.1,
                          color: op ? DC.gold : res ? '#FFF' : tone(tn), padding: res ? '10px 26px' : op ? 0 : '8px 18px', borderRadius: 16,
                          background: res ? (tn === 'resneg' ? DC.red : DC.green) : op ? 'transparent' : '#FFFFFF', border: op || res ? 'none' : `2px solid ${DC.line}`,
                          boxShadow: op ? 'none' : '0 10px 26px rgba(20,45,78,0.10)',
                        }}
                      >
                        {txt}
                      </div>
                      {sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: DC.muted, marginTop: 6}}>{sub}</div>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        );
      }
      case 'bars': {
        const h = it.h ?? 360;
        const bw = it.bw ?? 150;
        const max = it.max ?? Math.max(...it.items.map((b: any) => b.value));
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', alignItems: 'flex-end', gap: it.gap ?? 60, height: h + 110, justifyContent: align === 'center' ? 'center' : 'flex-start', borderBottom: `3px solid ${DC.navy}22`, paddingLeft: 10}}>
            {it.items.map((b: any, bi: number) => {
              const bt = cue(b);
              const g = rp(f, bt, bt + 26, Easing.out(Easing.cubic));
              const bh = Math.max(4, (b.value / max) * h * g);
              return (
                <div key={bi} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: bw + 40}}>
                  {g > 0 && g < 1 && <Sfx name="rise" at={bt} volume={0.14} />}
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: it.vs ?? 40, color: tone(b.tone), opacity: g, marginBottom: 8, whiteSpace: 'nowrap'}}>{b.text}</div>
                  <div style={{width: bw, height: bh, borderRadius: '12px 12px 0 0', background: `linear-gradient(180deg, ${tone(b.tone)} 0%, ${tone(b.tone)}CC 100%)`, boxShadow: '0 10px 24px rgba(20,45,78,0.15)'}} />
                  <div style={{fontFamily: SANS, fontWeight: 600, fontSize: it.lsz ?? 28, color: DC.ink, marginTop: 10, textAlign: 'center', lineHeight: 1.15, height: 70, opacity: g > 0 ? 1 : 0.35}}>{b.label}</div>
                </div>
              );
            })}
          </div>
        );
      }
      case 'donut': {
        const r = it.r ?? 150;
        const sw = it.sw ?? 54;
        const C = 2 * Math.PI * r;
        let acc = 0;
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', alignItems: 'center', gap: 50, justifyContent: align === 'center' ? 'center' : 'flex-start'}}>
            <svg width={2 * r + sw + 10} height={2 * r + sw + 10} viewBox={`${-r - sw / 2 - 5} ${-r - sw / 2 - 5} ${2 * r + sw + 10} ${2 * r + sw + 10}`}>
              <circle r={r} fill="none" stroke={DC.line} strokeWidth={sw} />
              {it.parts.map((pt: any, pi: number) => {
                const pt0 = cue(pt);
                const g = rp(f, pt0, pt0 + 30, Easing.out(Easing.cubic));
                const len = (pt.value / 100) * C * g;
                const off = acc;
                acc += (pt.value / 100) * C;
                return <circle key={pi} r={r} fill="none" stroke={tone(pt.tone)} strokeWidth={sw} strokeDasharray={`${len} ${C}`} strokeDashoffset={-off} transform="rotate(-90)" />;
              })}
              {it.center && <text y={14} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={42} fill={DC.navy}>{it.center}</text>}
            </svg>
            <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
              {it.parts.map((pt: any, pi: number) => {
                const pp = pop(cue(pt));
                return (
                  <div key={pi} style={{opacity: pp, transform: `translateX(${(1 - pp) * 30}px)`}}>
                    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, color: tone(pt.tone), lineHeight: 1}}>{pt.value}%</div>
                    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: DC.ink}}>{pt.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }
      case 'list':
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', flexDirection: 'column', gap: it.gap ?? 18, alignItems: 'stretch', width: it.lw, alignSelf: it.lw ? 'center' : undefined}}>
            {it.items.map((li: any, li_: number) => {
              const lt = cue(li);
              const pp = pop(lt);
              return (
                <div key={li_} style={{opacity: pp, transform: `translateX(${(1 - pp) * -36}px)`, display: 'flex', alignItems: 'center', gap: 18, background: it.plain ? 'transparent' : '#FFFFFF', border: it.plain ? 'none' : `1.5px solid ${DC.line}`, borderRadius: 16, padding: it.plain ? 0 : '12px 22px', boxShadow: it.plain ? 'none' : '0 8px 20px rgba(20,45,78,0.07)'}}>
                  {pp > 0 && pp < 1 && <Sfx name="tick" at={lt} volume={0.16} />}
                  {li.num ? (
                    <div style={{flex: 'none', width: 54, height: 54, borderRadius: 12, background: DC.navy, color: DC.goldL, fontFamily: 'Inter', fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{li.num}</div>
                  ) : (
                    <Icon kind={li.icon ?? it.icon ?? 'check'} s={it.isz ?? 42} />
                  )}
                  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: it.size ?? 38, color: tone(li.tone ?? 'ink'), lineHeight: 1.2, flex: 1}}>
                    {li.t}
                    {li.sub && <span style={{display: 'block', fontWeight: 500, fontSize: (it.size ?? 38) * 0.66, color: DC.muted}}>{li.sub}</span>}
                  </div>
                  {li.tag && <span style={{flex: 'none', padding: '4px 14px', borderRadius: 8, background: tone(li.tagTone ?? 'neg'), color: '#FFF', fontFamily: SANS, fontWeight: 700, fontSize: 24}}>{li.tag}</span>}
                </div>
              );
            })}
          </div>
        );
      case 'pillars': {
        const n = it.items.length;
        const pw = it.pw ?? Math.min(300, (colW - (n - 1) * 22) / n);
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', gap: 22, justifyContent: 'center', alignItems: 'flex-end'}}>
            {it.items.map((pl: any, pi: number) => {
              const pt = cue(pl);
              const pp = pop(pt);
              return (
                <div key={pi} style={{width: pw, height: it.ph ?? 300, opacity: pp, transform: `translateY(${(1 - pp) * 60}px)`, background: pl.dark ? DC.navy : '#FFFFFF', borderRadius: 20, border: `2px solid ${pl.dark ? DC.navy : DC.line}`, borderTop: `8px solid ${tone(pl.tone ?? 'gold')}`, boxShadow: '0 16px 34px rgba(20,45,78,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 18, gap: 12}}>
                  {pp > 0 && pp < 1 && <Sfx name="pop" at={pt} volume={0.15} />}
                  {pl.num && <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: DC.gold}}>{pl.num}</div>}
                  {pl.icon && <Icon kind={pl.icon} s={56} />}
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: it.size ?? 36, color: pl.dark ? '#FFF' : DC.navy, textAlign: 'center', lineHeight: 1.15}}>{pl.t}</div>
                  {pl.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: (it.size ?? 36) * 0.68, color: pl.dark ? DC.goldL : DC.muted, textAlign: 'center', lineHeight: 1.2}}>{pl.sub}</div>}
                </div>
              );
            })}
          </div>
        );
      }
      case 'timeline': {
        const n = it.items.length;
        const W0 = it.w ?? colW;
        const step = W0 / n;
        const lastT = cue(it.items[n - 1]);
        const firstT = cue(it.items[0]);
        const lineP = rp(f, firstT, Math.max(firstT + 20, lastT + 10));
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, position: 'relative', width: W0, height: 230, alignSelf: 'center'}}>
            <div style={{position: 'absolute', left: step / 2, top: 92, height: 6, width: (W0 - step) * lineP, background: `linear-gradient(90deg, ${DC.gold}, ${DC.navy})`, borderRadius: 3}} />
            {it.items.map((ti: any, i: number) => {
              const tt = cue(ti);
              const pp = pop(tt);
              const c = tone(ti.tone ?? 'navy');
              return (
                <div key={i} style={{position: 'absolute', left: i * step, width: step, top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.max(0.18, pp)}}>
                  {pp > 0 && pp < 1 && <Sfx name="tick" at={tt} volume={0.16} />}
                  <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: it.ys ?? 44, color: c, height: 64}}>{ti.year}</div>
                  <div style={{width: 34, height: 34, borderRadius: 17, background: pp > 0.5 ? c : '#FFF', border: `5px solid ${c}`, marginTop: 6, transform: `scale(${0.6 + 0.4 * pp})`}} />
                  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: it.lsz ?? 28, color: DC.ink, textAlign: 'center', marginTop: 14, lineHeight: 1.2, padding: '0 8px'}}>{ti.label}</div>
                </div>
              );
            })}
          </div>
        );
      }
      case 'split': {
        const side_ = (s: any, k_: number) => {
          const st = cue(s);
          const pp = pop(st);
          return (
            <div key={k_} style={{flex: 1, opacity: pp, transform: `translateY(${(1 - pp) * 40}px)`, background: '#FFF', borderRadius: 22, border: `2px solid ${DC.line}`, borderTop: `10px solid ${tone(s.tone)}`, boxShadow: '0 18px 40px rgba(20,45,78,0.12)', overflow: 'hidden'}}>
              {pp > 0 && pp < 1 && <Sfx name="swoosh" at={st} volume={0.16} />}
              {s.img && <Img src={art(s.img)} style={{width: '100%', height: s.ih ?? 250, objectFit: 'cover', filter: s.sepia ? 'sepia(0.5)' : undefined}} />}
              <div style={{padding: '18px 28px 24px'}}>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, color: tone(s.tone)}}>{s.title}</div>
                {s.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: DC.muted, marginBottom: 10}}>{s.sub}</div>}
                {(s.items ?? []).map((x: string, xi: number) => (
                  <div key={xi} style={{display: 'flex', gap: 12, alignItems: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 30, color: DC.ink, marginTop: 8}}>
                    <Icon kind="dot" s={26} />
                    {x}
                  </div>
                ))}
              </div>
            </div>
          );
        };
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', gap: 40, alignItems: 'stretch', position: 'relative'}}>
            {side_(it.left, 0)}
            {it.vs !== false && (
              <div style={{position: 'absolute', left: '50%', top: '42%', transform: `translate(-50%,-50%) scale(${pop(cue(it.right))})`, width: 84, height: 84, borderRadius: 42, background: DC.gold, color: '#FFF', fontFamily: 'Inter', fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.2)', zIndex: 2}}>VS</div>
            )}
            {side_(it.right, 1)}
          </div>
        );
      }
      case 'quote':
        return (
          <div key={idx} style={{...box, fontFamily: SANS, fontWeight: 800, fontSize: it.size ?? 72, lineHeight: 1.25, color: tone(it.tone ?? 'navy')}}>
            {sfx}
            {it.t}
          </div>
        );
      case 'neq': {
        const pa = pop(cue({on: it.on, n: it.n}));
        const pb = pop(cue({on: it.onB ?? it.on, n: it.nB ?? it.n, delay: it.onB ? 0 : 10}));
        const sz = it.size ?? 64;
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', alignItems: 'center', justifyContent: align === 'center' ? 'center' : 'flex-start', gap: 30}}>
            <Sfx name="impact" at={cue({on: it.onB ?? it.on, n: it.nB ?? it.n, delay: it.onB ? 0 : 10})} volume={0.16} />
            <div style={{opacity: pa, transform: `translateX(${(1 - pa) * -40}px)`, fontFamily: SANS, fontWeight: 800, fontSize: sz, color: tone(it.ta ?? 'navy')}}>{it.a}</div>
            <div style={{opacity: pb, transform: `scale(${0.5 + 0.5 * pb})`, fontFamily: 'Inter', fontWeight: 800, fontSize: sz * 1.1, color: DC.red}}>≠</div>
            <div style={{opacity: pb, transform: `translateX(${(1 - pb) * 40}px)`, fontFamily: SANS, fontWeight: 800, fontSize: sz, color: tone(it.tb ?? 'gold')}}>{it.b}</div>
          </div>
        );
      }
      case 'hub': {
        const R = it.r ?? 270;
        const nodes = it.nodes as any[];
        const ct = cue(it);
        const cp = pop(ct);
        const H = it.h ?? 2 * R + 160;
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, position: 'relative', width: colW, height: H}}>
            <svg width={colW} height={H} style={{position: 'absolute', left: 0, top: 0}}>
              {nodes.map((nd, i) => {
                const a = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length + (it.rot ?? 0);
                const g = rp(f, cue(nd), cue(nd) + 16);
                return <line key={i} x1={colW / 2} y1={H / 2} x2={colW / 2 + Math.cos(a) * R * g} y2={H / 2 + Math.sin(a) * R * g} stroke={DC.gold} strokeWidth={4} strokeDasharray="10 8" />;
              })}
            </svg>
            {nodes.map((nd, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length + (it.rot ?? 0);
              const nt = cue(nd);
              const pp = pop(nt);
              const nw = it.nw ?? 250;
              return (
                <div key={i} style={{position: 'absolute', left: colW / 2 + Math.cos(a) * R - nw / 2, top: H / 2 + Math.sin(a) * R - 60, width: nw, minHeight: 120, opacity: pp, transform: `scale(${0.6 + 0.4 * pp})`, background: nd.dark === false ? '#FFF' : DC.navy, borderRadius: 20, border: `3px solid ${tone(nd.tone ?? 'gold')}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 12, boxShadow: '0 14px 30px rgba(20,45,78,0.18)'}}>
                  {pp > 0 && pp < 1 && <Sfx name="pop" at={nt} volume={0.15} />}
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: it.fs ?? 38, color: nd.dark === false ? DC.navy : '#FFF', textAlign: 'center', lineHeight: 1.1}}>{nd.t}</div>
                  {nd.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: (it.fs ?? 38) * 0.66, color: DC.goldL, textAlign: 'center', marginTop: 4}}>{nd.sub}</div>}
                </div>
              );
            })}
            <div style={{position: 'absolute', left: colW / 2 - (it.cw ?? 300) / 2, top: H / 2 - 70, width: it.cw ?? 300, height: 140, opacity: cp, transform: `scale(${0.7 + 0.3 * cp})`, background: '#FFF', borderRadius: 24, border: `4px solid ${DC.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: it.cs ?? 36, color: DC.navy, lineHeight: 1.15, padding: 10, boxShadow: '0 20px 40px rgba(179,149,84,0.3)'}}>
              {it.center}
            </div>
          </div>
        );
      }
      case 'stats':
        return (
          <div key={idx} style={{marginTop: it.mt ?? 0, display: 'flex', gap: 30, justifyContent: 'center'}}>
            {it.items.map((s: any, si: number) => {
              const st = cue(s);
              const pp = pop(st, 12, 160);
              const dur = 30;
              const v = (s.to ?? 0) * rp(f, st, st + dur, Easing.out(Easing.cubic));
              return (
                <div key={si} style={{width: it.sw ?? 470, opacity: pp, transform: `translateY(${(1 - pp) * 50}px) scale(${0.9 + 0.1 * pp})`, background: s.dark ? DC.navy : 'rgba(255,255,255,0.96)', borderRadius: 24, borderBottom: `8px solid ${tone(s.tone ?? 'gold')}`, boxShadow: '0 22px 50px rgba(0,0,0,0.25)', padding: '22px 20px', textAlign: 'center'}}>
                  {pp > 0 && pp < 1 && <Sfx name={s.sfx ?? 'impact'} at={st} volume={0.18} />}
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: s.size ?? 96, lineHeight: 1, color: s.dark ? DC.goldL : tone(s.tone ?? 'navy')}}>
                    {s.pre ?? ''}
                    {s.to !== undefined ? fmtNum(v, s.dec ?? 0) : s.v}
                    {s.post ?? ''}
                  </div>
                  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: s.dark ? '#FFF' : DC.ink, marginTop: 10}}>{s.label}</div>
                  {s.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: s.dark ? DC.goldL : DC.muted, marginTop: 4}}>{s.sub}</div>}
                </div>
              );
            })}
          </div>
        );
      default:
        return null;
    }
  };

  // ---------- full-bleed hero ----------
  if (d.full) {
    const zoom = 1.04 + (f / Math.max(D, 1)) * 0.07;
    return (
      <AbsoluteFill style={{background: DC.navy}}>
        <Img src={art(d.full)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: d.sepia ? 'sepia(0.5)' : undefined}} />
        <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(12,26,46,${d.shade ?? 0.35}) 0%, rgba(12,26,46,${(d.shade ?? 0.35) + 0.2}) 55%, rgba(12,26,46,0.92) 100%)`}} />
        <div style={{position: 'absolute', left: 120, right: 120, top: d.itemsY ?? 470, display: 'flex', flexDirection: 'column', gap: 20}}>
          {items.map(render)}
        </div>
        {d.note && <NoteLine text={d.note} dark />}
      </AbsoluteFill>
    );
  }

  const nextT = d.next ? cue(d.next) : 1e9;
  const sw = rp(f, nextT - 5, nextT + 7);
  const outroT = d.outro ? D - (d.outro.last ?? 90) : 1e9;

  return (
    <AbsoluteFill style={{background: `radial-gradient(1400px 900px at 30% 20%, #FFFFFF 0%, ${DC.bg} 70%, #EFEBE2 100%)`}}>
      {/* faint grid + gold rule */}
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${DC.navy}08 1px, transparent 1px), linear-gradient(90deg, ${DC.navy}08 1px, transparent 1px)`, backgroundSize: '80px 80px'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 14, height: 1080, background: `linear-gradient(180deg, ${DC.navy}, ${DC.gold})`}} />
      {(d.kicker || d.title) && (
        <div style={{position: 'absolute', left: center ? 160 : colX, top: 62, width: center ? 1600 : colW, textAlign: center ? 'center' : 'left', opacity: pop(2), transform: `translateY(${(1 - pop(2)) * -20}px)`}}>
          {d.kicker && <div style={{display: 'inline-block', padding: '5px 18px', borderRadius: 8, background: DC.navy, color: DC.goldL, fontFamily: 'Inter', fontWeight: 800, fontSize: 22, marginBottom: 12}}>{d.kicker}</div>}
          {d.title && <div style={{fontFamily: SANS, fontWeight: 800, fontSize: d.titleSize ?? 54, color: DC.navy, lineHeight: 1.15}}>{d.title}</div>}
          <div style={{width: 120, height: 5, background: DC.gold, borderRadius: 3, marginTop: 14, marginLeft: center ? 'auto' : 0, marginRight: center ? 'auto' : 0}} />
        </div>
      )}
      {hasImg && imgCard(d.img, d.ar ?? 1.6, 1 - sw, 1 - 0.04 * sw)}
      {hasImg && d.next && sw > 0 && imgCard(d.next.img, d.next.ar ?? 1.6, sw, 0.96 + 0.04 * sw)}
      {d.next && <Sfx name="swoosh" at={nextT - 4} volume={0.16} />}
      <div
        style={{
          position: 'absolute', left: colX, width: colW, top: d.itemsY ?? (d.title ? (d.titleLines ?? 1) * 62 + 200 : 150), bottom: 150,
          display: 'flex', flexDirection: 'column', gap: d.gap ?? 22, justifyContent: d.valign ?? 'center',
        }}
      >
        {items.map(render)}
      </div>
      {d.note && <NoteLine text={d.note} />}
      {d.outro && <EndCard p={rp(f, outroT, outroT + 15)} />}
      {d.logoBig && (
        <div style={{position: 'absolute', left: 960 - 110, top: 90, opacity: pop(cue(d.logoBig))}}>
          <Logo size={220} />
        </div>
      )}
    </AbsoluteFill>
  );
};

const NoteLine: React.FC<{text: string; dark?: boolean}> = ({text, dark}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 868, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 22, color: dark ? '#D6DCE6' : DC.muted, fontStyle: 'italic'}}>{text}</div>
);
