import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CC, ramp, tone} from '../../components/card/kit';
import {Sfx, SfxName} from '../../components/ui';
import {useScene, useTimeline} from '../../lib/context';
import {FONT} from '../../theme';

/**
 * "flow" scene (theme card): white explainer board. Clip art and photos pop in one by one on spoken words and are
 * joined by hand-drawn arrows, like a whiteboard flow chart. Optional title bar at the top-left.
 * data: {title, titleOn, items: [...], chain (default true: arrow from the previous item), note, arrowTone}
 * item: {art, photo, h, x, y, label, s, tone, sub, subTone, chip, strike, box, on, n, d, pre, from (index | -1), curve}
 *   x, y = centre of the art (or of the text for text-only items), h = art height; label sits under the art.
 *   Keep y + h/2 + label below ~1430 (bottom captions) and x within 60..940 (TikTok rail).
 */
type Item = Record<string, any>;
const strip = (t: string) => t.replace(/[,।!?:;"'“”]+$/u, '');

const useCue = () => {
  const scene = useScene();
  const {fps} = useVideoConfig();
  return (c: Item, i: number): number => {
    if (c.pre) return -60;
    if (c.on) {
      let k = 0;
      for (const w of scene.words) {
        const t = strip(w.text);
        if (t === c.on || t.startsWith(c.on)) {
          k++;
          if (k === (c.n ?? 1)) return Math.round((w.startMs / 1000) * fps) - 4 + (c.d ?? 0);
        }
      }
    }
    return 6 + i * 14 + (c.d ?? 0);
  };
};

const S: React.FC<{name: SfxName; at: number; v?: number}> = ({name, at, v = 0.1}) => (at >= 0 ? <Sfx name={name} at={at} volume={v} /> : null);

/** text box size estimate (for arrows) */
const textH = (it: Item) => (it.label ? (it.s ?? 40) * 1.25 * (String(it.label).split('\n').length) + 10 : 0) + (it.sub ? (it.subS ?? 34) * 1.25 + 4 : 0);
const topOf = (it: Item) => (it.art ? it.y - it.h / 2 : it.y - textH(it) / 2);
const botOf = (it: Item) => (it.art ? it.y + it.h / 2 + textH(it) : it.y + textH(it) / 2);

const Arrow: React.FC<{a: Item; b: Item; at: number; c: string; curve?: number}> = ({a, b, at, c, curve}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at - 8, at + 2);
  if (p <= 0) return null;
  const x1 = a.x;
  const y1 = botOf(a) + 14;
  const x2 = b.x;
  const y2 = topOf(b) - 16;
  const bend = curve ?? (x1 === x2 ? 0 : 0.35);
  const mx = (x1 + x2) / 2 + (y2 - y1) * bend * (x2 > x1 ? 1 : -1);
  const my = (y1 + y2) / 2;
  const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.3 + 20;
  // arrow head direction from the control point to the end
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hl = 22;
  const head = `M ${x2 - hl * Math.cos(ang - 0.5)} ${y2 - hl * Math.sin(ang - 0.5)} L ${x2} ${y2} L ${x2 - hl * Math.cos(ang + 0.5)} ${y2 - hl * Math.sin(ang + 0.5)}`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible'}}>
      <path d={d} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      {p > 0.92 && <path d={head} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

const Node: React.FC<{it: Item; at: number}> = ({it, at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const p = spring({frame: f - at, fps, config: {damping: 13, stiffness: 170}});
  const o = Math.min(1, p * 1.6);
  const out = it.outAt != null ? 1 - ramp(f, it.outAt, it.outAt + 8) : 1;
  const c = it.tone ? tone(it.tone) : CC.deep;
  const W = it.w ?? 880;
  const txt = (
    <>
      {it.label && (
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: it.s ?? 40, color: c, lineHeight: 1.2, whiteSpace: 'pre-line', textDecoration: it.strike ? 'line-through' : undefined, textDecorationThickness: it.strike ? 5 : undefined}}>
          {it.chip ? (
            <span style={{display: 'inline-block', border: `4px solid ${c}`, borderRadius: 16, padding: '8px 22px 2px', background: '#FFF'}}>{it.label}</span>
          ) : (
            it.label
          )}
        </div>
      )}
      {it.sub && (
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: it.subS ?? 34, color: it.subTone ? tone(it.subTone) : CC.muted, lineHeight: 1.2, marginTop: 4}}>{it.sub}</div>
      )}
    </>
  );
  const scale = 0.7 + 0.3 * p;
  if (!it.art) {
    return (
      <div style={{position: 'absolute', left: it.x - W / 2, width: W, top: it.y - textH(it) / 2, textAlign: 'center', opacity: o * out, transform: `scale(${scale})`}}>
        {txt}
      </div>
    );
  }
  const src = staticFile(`art/lib/${it.art}.png`);
  return (
    <div style={{position: 'absolute', left: it.x - W / 2, width: W, top: it.y - it.h / 2, textAlign: 'center', opacity: o * out, transform: `scale(${scale}) translateY(${(1 - p) * 30}px)`}}>
      <div style={{display: 'inline-block', position: 'relative', padding: it.box ? 14 : 0, border: it.box ? `5px solid ${tone(it.box === true ? 'neg' : it.box)}` : undefined, borderRadius: 26}}>
        <Img
          src={src}
          style={
            it.photo
              ? {height: it.h, display: 'block', borderRadius: 24, boxShadow: '0 18px 40px rgba(20,45,78,0.22)', border: '6px solid #FFF'}
              : {height: it.h, display: 'block', mixBlendMode: 'multiply'}
          }
        />
      </div>
      <div style={{marginTop: 10}}>{txt}</div>
    </div>
  );
};

export const FlowScene: React.FC = () => {
  const d = useScene().data ?? {};
  const f = useCurrentFrame();
  const tl = useTimeline();
  const cue = useCue();
  const items: Item[] = d.items ?? [];
  const ats = items.map((it, i) => cue(it, i));
  items.forEach((it, i) => {
    if (it.out) it.outAt = cue({on: it.out, n: it.outN}, 0);
  });
  const tAt = d.title ? cue({on: d.titleOn, pre: !d.titleOn}, 0) : 0;
  return (
    <AbsoluteFill style={{background: '#FFFFFF'}}>
      {/* faint paper texture: soft diagonal lines */}
      <AbsoluteFill style={{background: 'repeating-linear-gradient(135deg, rgba(20,45,78,0.025) 0 2px, transparent 2px 26px)'}} />
      {d.title && (
        <div style={{position: 'absolute', left: 0, top: 120, opacity: ramp(f, tAt, tAt + 8), transform: `translateX(${(1 - ramp(f, tAt, tAt + 10)) * -120}px)`}}>
          <div style={{background: CC.deep, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: d.titleS ?? 50, padding: '18px 44px 10px 60px', borderRadius: '0 18px 18px 0', borderBottom: `6px solid ${CC.gold}`}}>{d.title}</div>
        </div>
      )}
      {items.map((it, i) => {
        const from = it.from ?? (d.chain === false ? -1 : i - 1);
        if (from < 0 || !items[from]) return null;
        const c = tone(it.arrowTone ?? d.arrowTone ?? 'gold');
        return <Arrow key={`a${i}`} a={items[from]} b={it} at={ats[i]} c={c} curve={it.curve} />;
      })}
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <S name={it.sfx ?? (it.art ? 'pop' : 'tick')} at={ats[i]} v={it.art ? 0.09 : 0.07} />
          <Node it={it} at={ats[i]} />
        </React.Fragment>
      ))}
      {d.note && (
        <div style={{position: 'absolute', left: 60, width: 880, top: d.noteY ?? (tl.captions === 'bottom' ? 1440 : 1580), textAlign: 'center', opacity: ramp(f, 14, 26), fontFamily: FONT, fontWeight: 600, fontSize: 30, color: CC.muted}}>
          * {d.note}
        </div>
      )}
    </AbsoluteFill>
  );
};
