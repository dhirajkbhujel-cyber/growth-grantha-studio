import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Art} from '../../components/Art';
import {CC, CXC, INFO_Y, MC, NOTE_Y_BOTTOM, ramp, tone, toneSoft, X0, X1} from '../../components/card/kit';
import {EndCard} from '../../components/EndCard';
import {Logo} from '../../components/Logo';
import {Sfx, SfxName} from '../../components/ui';
import {useScene, useTimeline} from '../../lib/context';
import {BRAND, FONT} from '../../theme';

/**
 * Generic, data-driven scenes for the "card" theme: a video is built from project.json alone.
 * Types: card (media card + info panel + overlays), card-hook (dark full-screen hook), card-outro (brand + end card).
 * Every revealed thing takes a cue: {on: "spoken word" (prefix), n: nth occurrence, d: delay frames, pre: true = already shown}.
 * Without `on`, items appear one after another. Full field list: README.md ("Card style").
 */

type Cue = {on?: string; n?: number; d?: number; pre?: boolean};
type Item = Cue & Record<string, any>;

const strip = (t: string) => t.replace(/[,।!?:;"'“”]+$/u, '');
/** frame (scene-relative) for a cue; falls back to base + i*step */
const useCues = () => {
  const scene = useScene();
  const {fps} = useVideoConfig();
  return (c: Cue | undefined, i = 0, base = 8, step = 9): number => {
    if (c?.pre) return -60;
    if (c?.on) {
      let k = 0;
      for (const w of scene.words) {
        const t = strip(w.text);
        if (t === c.on || t.startsWith(c.on)) {
          k++;
          if (k === (c.n ?? 1)) return Math.round((w.startMs / 1000) * fps) - 4 + (c.d ?? 0);
        }
      }
    }
    return base + i * step + (c?.d ?? 0);
  };
};

const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number}> = ({at, children, style, from = 0.6}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const p = spring({frame: f - at, fps, config: {damping: 12, stiffness: 190}});
  return <div style={{opacity: Math.min(1, p * 1.5), transform: `scale(${from + (1 - from) * p})`, ...style}}>{children}</div>;
};
const Txt: React.FC<{s?: number; c?: string; w?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 44, c = CC.ink, w = 800, style, children}) => (
  <div style={{fontFamily: FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.15, ...style}}>{children}</div>
);
export const CPill: React.FC<{t: string; bg?: string; c?: string; s?: number}> = ({t, bg = CC.deep, c = '#FFFFFF', s = 28}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: s, color: c, background: bg, borderRadius: s, padding: `${s * 0.28}px ${s * 0.75}px ${s * 0.12}px`, whiteSpace: 'nowrap'}}>{t}</span>
);
const Tick: React.FC<{s?: number; c?: string}> = ({s = 44, c = CC.green}) => (
  <svg width={s} height={s} viewBox="0 0 44 44">
    <circle cx={22} cy={22} r={21} fill={c} />
    <path d="M12 23 L19 30 L32 15" fill="none" stroke="#FFF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Person: React.FC<{s?: number; c?: string; fill?: number}> = ({s = 110, c = CC.green, fill = 1}) => {
  const id = `cp${Math.round(fill * 100)}${c.replace('#', '')}`;
  return (
    <svg width={s * 0.7} height={s} viewBox="0 0 70 100">
      <defs>
        <clipPath id={id}>
          <rect x={0} y={100 - 100 * fill} width={70} height={100 * fill} />
        </clipPath>
      </defs>
      <g fill="rgba(16,38,26,0.10)">
        <circle cx={35} cy={22} r={17} />
        <path d="M6 98 C6 64 18 48 35 48 C52 48 64 64 64 98 Z" />
      </g>
      <g fill={c} clipPath={`url(#${id})`}>
        <circle cx={35} cy={22} r={17} />
        <path d="M6 98 C6 64 18 48 35 48 C52 48 64 64 64 98 Z" />
      </g>
    </svg>
  );
};
const S: React.FC<{name: SfxName; at: number; v?: number}> = ({name, at, v = 0.12}) => (at >= 0 && at < 1e8 ? <Sfx name={name} at={at} volume={v} /> : null);
const Count: React.FC<{to: number; at: number; dec?: number; ind?: boolean}> = ({to, at, dec = 0, ind}) => {
  const f = useCurrentFrame();
  const v = interpolate(ramp(f, at, at + 22), [0, 1], [0, to]);
  return <>{ind ? Math.round(v).toLocaleString('en-IN') : v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec})}</>;
};

// ------------------------------------------------------------ panels (inside the white info card)
type P = Record<string, any>;
const Head: React.FC<{p: P; at: (c?: Cue, i?: number, base?: number, step?: number) => number}> = ({p, at}) =>
  p.title || p.pill ? (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginBottom: 18}}>
      {p.pill && <CPill t={p.pill} s={24} />}
      {p.title && (
        <Pop at={at(p.titleCue, 0, 0)} from={0.9}>
          <Txt s={p.titleSize ?? 54} c={tone(p.tone ?? 'deep')} style={{textAlign: 'center'}}>
            {p.title}
          </Txt>
        </Pop>
      )}
    </div>
  ) : null;

const Stat: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const t = at(p, 0, 4);
  return (
    <div style={{textAlign: 'center'}}>
      <S name={p.impact ? 'impact' : 'pop'} at={t} v={p.impact ? 0.16 : 0.1} />
      <Head p={p} at={at} />
      {p.label && <Txt s={46} c={CC.muted} w={700}>{p.label}</Txt>}
      <Pop at={t}>
        <Txt s={p.size ?? 140} c={tone(p.valueTone ?? p.tone ?? 'deep')} style={{whiteSpace: 'nowrap'}}>
          {p.prefix ?? ''}
          {p.count !== undefined ? <Count to={p.count} at={t} dec={p.dec} ind={p.ind} /> : p.value}
          {p.suffix ?? ''}
        </Txt>
      </Pop>
      {p.sub && (
        <Pop at={at(p.subCue, 0, t + 10)}>
          <Txt s={44} c={tone(p.subTone ?? 'ink')} w={700}>
            {p.sub}
          </Txt>
        </Pop>
      )}
      {p.chips && (
        <div style={{display: 'flex', justifyContent: 'center', gap: 14, marginTop: 18}}>
          {(p.chips as Item[]).map((c, i) => (
            <Pop key={i} at={at(c, i, t + 14, 6)}>
              <CPill t={c.t ?? String(c)} bg={c.tone ? tone(c.tone) : '#FFFFFF'} c={c.tone ? '#FFF' : CC.deep} s={26} />
            </Pop>
          ))}
        </div>
      )}
    </div>
  );
};

const Compare: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  return (
    <div>
      <Head p={p} at={at} />
      <div style={{display: 'flex', gap: 18}}>
        {(p.cols as Item[]).map((c, i) => {
          const t = at(c, i, 6, 14);
          return (
            <Pop key={i} at={t} from={0.85} style={{flex: 1}}>
              <S name="pop" at={t} v={0.1} />
              <div style={{background: toneSoft(c.tone), borderRadius: 22, padding: '20px 18px 18px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                {c.tag && <CPill t={c.tag} bg={tone(c.tone)} s={24} />}
                {c.art && <Art name={c.art} h={c.artH ?? 130} shadow={false} />}
                {(c.rows ?? []).map((r: Item, k: number) => (
                  <div key={k} style={{marginTop: 6}}>
                    <Txt s={32} c={CC.muted} w={600}>
                      {r.l}
                    </Txt>
                    <Txt s={r.s ?? 56} c={tone(r.tone ?? 'ink')}>
                      {r.v}
                    </Txt>
                  </div>
                ))}
                {c.foot && (
                  <Pop at={at(c.foot, 0, t + 12)}>
                    <Txt s={28} c={CC.muted} w={600} style={{marginTop: 8}}>
                      {c.foot.l}
                    </Txt>
                    <Txt s={c.foot.s ?? 52} c={tone(c.tone)}>
                      {c.foot.v}
                    </Txt>
                  </Pop>
                )}
              </div>
            </Pop>
          );
        })}
      </div>
    </div>
  );
};

const Table: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const rows = (p.rows ?? []) as Item[];
  return (
    <div>
      <Head p={{...p, tone: p.tone ?? 'neg'}} at={at} />
      {rows.map((r, i) => {
        const t = at(r, i, 8, 12);
        return (
          <Pop key={i} at={t} from={0.92}>
            <S name="tick" at={t} v={0.12} />
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 6px 8px', borderBottom: `2px solid ${CC.line}`, gap: 20}}>
              <Txt s={r.ls ?? 40} c={CC.ink} w={700}>
                {r.l}
              </Txt>
              <Txt s={r.s ?? 58} c={tone(r.tone ?? p.tone ?? 'neg')} style={{whiteSpace: 'nowrap'}}>
                {r.v}
              </Txt>
            </div>
          </Pop>
        );
      })}
      {p.foot && (
        <Pop at={at(p.foot, rows.length, 8, 12)} from={0.9}>
          <S name="impact" at={at(p.foot, rows.length, 8, 12)} v={0.12} />
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', background: toneSoft(p.foot.tone ?? p.tone ?? 'neg'), borderRadius: 16, padding: '16px 22px 8px', marginTop: 14}}>
            <Txt s={38} c={CC.ink} w={700}>
              {p.foot.l}
            </Txt>
            <Txt s={50} c={tone(p.foot.tone ?? p.tone ?? 'neg')}>
              {p.foot.v}
            </Txt>
          </div>
        </Pop>
      )}
    </div>
  );
};

const Checklist: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const items = (p.items ?? []) as Item[];
  return (
    <div>
      <Head p={{...p, tone: p.tone ?? 'pos'}} at={at} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 16, padding: '0 10px'}}>
        {items.map((it, i) => {
          const t = at(it, i, 8, 12);
          return (
            <Pop key={i} at={t} from={0.9}>
              <S name="tick" at={t} v={0.12} />
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                {it.cross ? (
                  <svg width={46} height={46} viewBox="0 0 44 44">
                    <circle cx={22} cy={22} r={21} fill={CC.red} />
                    <path d="M14 14 L30 30 M30 14 L14 30" stroke="#FFF" strokeWidth={5} strokeLinecap="round" />
                  </svg>
                ) : (
                  <Tick s={54} c={tone(it.tone ?? p.tone ?? 'pos')} />
                )}
                <Txt s={it.s ?? 52} w={700}>
                  {it.t}
                </Txt>
              </div>
            </Pop>
          );
        })}
      </div>
      {p.button && (
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 24}}>
          <Pop at={at(p.button, items.length, 8, 12)}>
            <S name="ding" at={at(p.button, items.length, 8, 12)} v={0.1} />
            <CPill t={p.button.t} bg={tone(p.button.tone ?? 'deep')} s={36} />
          </Pop>
        </div>
      )}
    </div>
  );
};

const Steps: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  return (
    <div>
      <Head p={p} at={at} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        {(p.items as Item[]).map((it, i) => {
          const t = at(it, i, 8, 12);
          return (
            <Pop key={i} at={t} from={0.9}>
              <S name="tick" at={t} v={0.12} />
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <div style={{width: 54, height: 54, borderRadius: 27, background: tone(it.tone ?? 'deep'), color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, paddingTop: 4, boxSizing: 'border-box'}}>{i + 1}</div>
                <Txt s={it.s ?? 50} w={700}>
                  {it.t}
                </Txt>
              </div>
            </Pop>
          );
        })}
      </div>
    </div>
  );
};

/** chain/formula: tokens in a row (or column with dir: "col"), then an optional result box */
const Formula: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const toks = (p.tokens ?? []) as Item[];
  const col = p.dir === 'col';
  return (
    <div style={{textAlign: 'center'}}>
      <Head p={p} at={at} />
      <div style={{display: 'flex', flexDirection: col ? 'column' : 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: col ? 8 : 14}}>
        {toks.map((tk, i) => {
          const t = at(tk, i, 4, p.step ?? 8);
          const op = ['+', '×', '=', '→', '↓', '÷', '-', '−', '≠', 'vs'].includes(tk.t);
          return (
            <Pop key={i} at={t}>
              {!op && <S name="tick" at={t} v={0.1} />}
              {op ? (
                <Txt s={tk.s ?? 56} c={tone(tk.tone ?? 'gold')}>
                  {tk.t}
                </Txt>
              ) : (
                <div style={{background: tk.tone ? tone(tk.tone) : CC.soft, color: tk.tone ? '#FFF' : CC.deep, borderRadius: 18, padding: '12px 22px 4px', fontFamily: FONT, fontWeight: 800, fontSize: tk.s ?? 48, whiteSpace: 'nowrap'}}>{tk.t}</div>
              )}
            </Pop>
          );
        })}
      </div>
      {p.result && (
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}>
          <Pop at={at(p.result, toks.length, 4, p.step ?? 8)}>
            <S name={p.result.impact ? 'impact' : 'ding'} at={at(p.result, toks.length, 4, p.step ?? 8)} v={0.12} />
            <div style={{background: tone(p.result.tone ?? 'deep'), color: '#FFF', borderRadius: 24, padding: '16px 40px 6px', fontFamily: FONT, fontWeight: 800, fontSize: p.result.s ?? 64, whiteSpace: 'nowrap', boxShadow: CC.shadow}}>{p.result.t}</div>
            {p.result.sub && (
              <Txt s={36} c={CC.muted} w={700} style={{marginTop: 10}}>
                {p.result.sub}
              </Txt>
            )}
          </Pop>
        </div>
      )}
    </div>
  );
};

const shapePath = (shape: string, w: number, h: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const x = (i / 40) * w;
    const u = i / 40;
    const y =
      shape === 'wave' ? h / 2 + Math.sin(u * Math.PI * 4) * h * 0.35 : shape === 'up' ? h * 0.85 - u * h * 0.7 : shape === 'down' ? h * 0.15 + u * h * 0.7 : shape === 'zigzag' ? h / 2 + (i % 8 < 4 ? -1 : 1) * h * 0.3 * Math.sin((i % 4) * 0.8) : h / 2;
    pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};
const Lines: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const f = useCurrentFrame();
  return (
    <div>
      <Head p={p} at={at} />
      {(p.series as Item[]).map((s, i) => {
        const t = at(s, i, 6, 14);
        const d = ramp(f, t, t + 26);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 12, opacity: f >= t ? 1 : 0}}>
            <Txt s={32} c={CC.muted} w={700} style={{width: 210}}>
              {s.label}
            </Txt>
            <svg width={560} height={100}>
              <path d={shapePath(s.shape ?? 'flat', 560, 100)} fill="none" stroke={tone(s.tone ?? 'deep')} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

const TextP: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  return (
    <div style={{textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6}}>
      <Head p={p} at={at} />
      {(p.lines as Item[]).map((l, i) => (
        <Pop key={i} at={at(l, i, 6, 10)} from={0.85}>
          <Txt s={l.s ?? 72} c={tone(l.tone ?? 'ink')} w={l.w ?? 800} style={{textDecoration: l.strike ? 'line-through' : undefined, textDecorationThickness: 5}}>
            {l.t}
          </Txt>
        </Pop>
      ))}
    </div>
  );
};

const Icons: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const cols = p.cols ?? 2;
  const w = (X1 - X0 - 80 - (cols - 1) * 16) / cols;
  return (
    <div>
      <Head p={p} at={at} />
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center'}}>
        {(p.items as Item[]).map((it, i) => {
          const t = at(it, i, 6, 10);
          return (
            <Pop key={i} at={t} from={0.8}>
              <S name="tick" at={t} v={0.1} />
              <div style={{width: w, background: toneSoft(it.tone), borderRadius: 20, padding: '14px 12px 12px', display: 'flex', flexDirection: cols > 2 ? 'column' : 'row', alignItems: 'center', gap: 12, boxSizing: 'border-box'}}>
                {it.art && <Art name={it.art} h={p.artH ?? 116} shadow={false} />}
                <div style={{textAlign: cols > 2 ? 'center' : 'left'}}>
                  <Txt s={it.s ?? 40}>{it.t}</Txt>
                  {it.sub && (
                    <Txt s={28} c={tone(it.tone ?? 'pos')} w={700}>
                      {it.sub}
                    </Txt>
                  )}
                </div>
              </div>
            </Pop>
          );
        })}
      </div>
    </div>
  );
};

/** stacked percentage bar: parts [{pct, label, tone}] */
const Split: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const f = useCurrentFrame();
  const t = at(p, 0, 6);
  const g = ramp(f, t, t + 22);
  const parts = p.parts as Item[];
  return (
    <div>
      <S name="rise" at={t} v={0.08} />
      <Head p={p} at={at} />
      <div style={{display: 'flex', height: 120, borderRadius: 18, overflow: 'hidden', background: CC.soft}}>
        {parts.map((pt, i) => (
          <div key={i} style={{width: `${pt.pct * (i === 0 ? g : 1)}%`, background: tone(pt.tone ?? (i ? 'gold' : 'deep')), opacity: i === 0 ? 1 : g, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Txt s={50} c="#FFF" style={{opacity: g}}>
              {pt.pct}%
            </Txt>
          </div>
        ))}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 12, opacity: g}}>
        {parts.map((pt, i) => (
          <Txt key={i} s={34} c={tone(pt.tone ?? (i ? 'gold' : 'deep'))} w={700}>
            {pt.label}
          </Txt>
        ))}
      </div>
      {p.result && (
        <Pop at={at(p.result, 1, t + 20)}>
          <S name="ding" at={at(p.result, 1, t + 20)} v={0.1} />
          <div style={{textAlign: 'center', marginTop: 16}}>
            <Txt s={p.result.s ?? 110} c={tone(p.result.tone ?? 'deep')}>
              {p.result.count !== undefined ? <Count to={p.result.count} at={at(p.result, 1, t + 20)} /> : p.result.t}
              {p.result.suffix ?? ''}
            </Txt>
            {p.result.sub && (
              <Txt s={38} c={CC.ink} w={700}>
                {p.result.sub}
              </Txt>
            )}
          </div>
        </Pop>
      )}
    </div>
  );
};

/** people icons: count (e.g. 4.2 -> 4 full + 1 partial) */
const People: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const n = Math.ceil(p.count);
  const t = at(p, 0, 6);
  return (
    <div style={{textAlign: 'center'}}>
      <Head p={p} at={at} />
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 18px', maxWidth: 760, margin: '0 auto'}}>
        {Array.from({length: n}).map((_, i) => (
          <Pop key={i} at={t + i * 4}>
            <Person s={p.size ?? 120} c={tone(p.tone ?? 'pos')} fill={Math.min(1, p.count - i)} />
          </Pop>
        ))}
      </div>
      {p.big && (
        <Pop at={at(p.bigCue, 0, t + n * 4 + 6)}>
          <S name="ding" at={at(p.bigCue, 0, t + n * 4 + 6)} v={0.12} />
          <Txt s={p.bigSize ?? 110} c={tone(p.bigTone ?? 'deep')} style={{marginTop: 10}}>
            {p.big}
          </Txt>
          {p.sub && (
            <Txt s={40} w={700}>
              {p.sub}
            </Txt>
          )}
        </Pop>
      )}
    </div>
  );
};

/** proportional vertical bars: items [{label, value, text, tone}], h (px of the tallest), max */
/** bars with negative values: common zero baseline, losses hang below it (true scale) */
const SignedBars: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const f = useCurrentFrame();
  const items = p.items as Item[];
  const pos = Math.max(0, ...items.map((it) => it.value));
  const neg = Math.max(0, ...items.map((it) => -it.value));
  const H = p.h ?? 380;
  const k = H / (pos + neg);
  const top = pos * k + 60;
  const W = p.w ?? 190;
  const gapX = 120;
  const tw = items.length * W + (items.length - 1) * gapX;
  return (
    <div>
      <Head p={p} at={at} />
      <div style={{position: 'relative', width: tw, height: H + 130, margin: '0 auto'}}>
        <div style={{position: 'absolute', left: -30, width: tw + 60, top, height: 4, background: CC.ink, opacity: 0.55, borderRadius: 2}} />
        <div style={{position: 'absolute', left: -30 - 70, top: top - 20, width: 60, textAlign: 'right'}}>
          <Txt s={28} c={CC.muted} w={700}>0</Txt>
        </div>
        {items.map((it, i) => {
          const t = at(it, i, 6, 14);
          const g = ramp(f, t, t + 24);
          const h = Math.max(4, Math.abs(it.value) * k * g);
          const up = it.value >= 0;
          const c = tone(it.tone ?? (up ? 'pos' : 'neg'));
          const x = i * (W + gapX);
          return (
            <div key={i} style={{opacity: f >= t ? 1 : 0}}>
              <S name="rise" at={t} v={0.08} />
              <div style={{position: 'absolute', left: x, width: W, top: up ? top - h : top + 4, height: h, background: c, borderRadius: up ? '16px 16px 4px 4px' : '4px 4px 16px 16px', boxShadow: CC.shadow}} />
              <div style={{position: 'absolute', left: x - 60, width: W + 120, textAlign: 'center', top: up ? top - h - 62 : top + h + 12, opacity: g}}>
                <Txt s={it.s ?? 46} c={c} style={{whiteSpace: 'nowrap'}}>{it.text}</Txt>
              </div>
              <div style={{position: 'absolute', left: x - 40, width: W + 80, textAlign: 'center', top: up ? top + 14 : top - 52}}>
                <Txt s={34} c={CC.muted} w={800}>{it.label}</Txt>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Bars: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const f = useCurrentFrame();
  const items = p.items as Item[];
  if (items.some((it) => it.value < 0)) return <SignedBars p={p} />;
  const max = p.max ?? Math.max(...items.map((it) => it.value));
  const H = p.h ?? 360;
  return (
    <div>
      <Head p={p} at={at} />
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 90, height: H + 70}}>
        {items.map((it, i) => {
          const t = at(it, i, 6, 14);
          const g = ramp(f, t, t + 24);
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: f >= t ? 1 : 0}}>
              <S name="rise" at={t} v={0.08} />
              <Txt s={it.s ?? 48} c={tone(it.tone ?? 'deep')} style={{opacity: g, whiteSpace: 'nowrap', marginBottom: 8}}>
                {it.text}
              </Txt>
              <div style={{width: p.w ?? 190, height: Math.max(6, (H * it.value * g) / max), background: tone(it.tone ?? 'deep'), borderRadius: '16px 16px 4px 4px', boxShadow: CC.shadow}} />
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 90, marginTop: 12}}>
        {items.map((it, i) => (
          <Txt key={i} s={32} c={CC.muted} w={700} style={{width: p.w ?? 190, textAlign: 'center'}}>
            {it.label}
          </Txt>
        ))}
      </div>
    </div>
  );
};

// horizontal day timeline: markers above/below the axis, an optional highlighted gap (e.g. collection -> supplier payment)
const Timeline: React.FC<{p: P}> = ({p}) => {
  const at = useCues();
  const f = useCurrentFrame();
  const items = p.items as Item[];
  const lo = p.min ?? Math.min(0, ...items.map((it) => it.pos));
  const hi = p.max ?? Math.max(...items.map((it) => it.pos));
  const W = 720;
  const H = p.h ?? 330;
  const AY = H / 2;
  const x = (d: number) => 20 + ((d - lo) / (hi - lo)) * (W - 40);
  const t0 = at(p.axisCue ?? items[0], 0, 4, 0);
  const g = ramp(f, t0, t0 + 18);
  const gap = p.gap as Item | undefined;
  const tg = gap ? at(gap, items.length, 8, 14) : 1e9;
  const gg = ramp(f, tg, tg + 20);
  return (
    <div>
      <Head p={p} at={at} />
      <div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
        <div style={{position: 'absolute', left: 0, top: AY - 4, height: 8, width: W * g, background: CC.soft, borderRadius: 4}} />
        {gap && f >= tg && (
          <>
            <S name="rise" at={tg} v={0.1} />
            <div style={{position: 'absolute', left: x(gap.from), top: AY - 10, height: 20, width: (x(gap.to) - x(gap.from)) * gg, background: tone(gap.tone ?? 'gold'), borderRadius: 10, boxShadow: CC.shadow}} />
            <div style={{position: 'absolute', left: x(gap.from), width: x(gap.to) - x(gap.from), top: AY + (gap.below ? 34 : -92), textAlign: 'center', opacity: gg}}>
              <span style={{display: 'inline-block', background: tone(gap.tone ?? 'gold'), color: '#fff', borderRadius: 999, padding: '6px 20px', fontFamily: FONT, fontSize: gap.s ?? 40, fontWeight: 800, paddingTop: 10, whiteSpace: 'nowrap'}}>{gap.label}</span>
            </div>
          </>
        )}
        {items.map((it, i) => {
          const t = at(it, i, 6, 12);
          const e = ramp(f, t, t + 10);
          const up = it.up ?? i % 2 === 0;
          const c = tone(it.tone ?? 'deep');
          return (
            <div key={i} style={{opacity: f >= t ? 1 : 0}}>
              <S name="pop" at={t} v={0.09} />
              <div style={{position: 'absolute', left: x(it.pos) - 17, top: AY - 17, width: 34, height: 34, borderRadius: 17, background: c, border: '5px solid #fff', boxShadow: CC.shadow, transform: `scale(${0.4 + 0.6 * e})`, boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', left: x(it.pos) - 130, width: 260, textAlign: 'center', top: up ? AY - 168 : AY + 36, opacity: e, transform: `translateY(${(1 - e) * (up ? 14 : -14)}px)`}}>
                {up && <Txt s={it.ss ?? 30} c={CC.muted} w={700}>{it.sub}</Txt>}
                <Txt s={36} c={c} w={900}>{it.day ?? `DAY ${it.pos}`}</Txt>
                <Txt s={it.s ?? 42} c={CC.ink} w={800} style={{lineHeight: 1.1}}>{it.label}</Txt>
                {!up && <Txt s={it.ss ?? 28} c={CC.muted} w={700}>{it.sub}</Txt>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PANELS: Record<string, React.FC<{p: P}>> = {stat: Stat, compare: Compare, table: Table, checklist: Checklist, steps: Steps, formula: Formula, lines: Lines, text: TextP, icons: Icons, split: Split, people: People, bars: Bars, timeline: Timeline};

const InfoCard: React.FC<{p: P}> = ({p}) => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const Comp = PANELS[p.kind];
  if (!Comp) throw new Error(`card panel kind "${p.kind}" unknown. Known: ${Object.keys(PANELS).join(', ')}`);
  const e = p.keep ? 1 : ramp(f, 0, 10);
  return (
    <>
      {!p.keep && <S name="swoosh_lo" at={0} v={0.06} />}
      <div style={{position: 'absolute', left: X0, top: p.y ?? INFO_Y, width: X1 - X0, boxSizing: 'border-box', background: CC.card, borderRadius: 30, padding: p.pad ?? '38px 40px 34px', boxShadow: CC.shadow, opacity: e, transform: `translateY(${(1 - e) * 30}px) scale(${0.97 + 0.03 * e})`}}>
        <Comp p={p} />
      </div>
      {p.note && (
        <div style={{position: 'absolute', left: X0, width: X1 - X0, top: p.noteY ?? (tl.captions === 'bottom' ? NOTE_Y_BOTTOM : 1580), textAlign: 'center', opacity: ramp(f, 14, 26)}}>
          <Txt s={32} c={CC.muted} w={600}>
            * {p.note}
          </Txt>
        </div>
      )}
    </>
  );
};

// ------------------------------------------------------------ overlays around the media card
const Badge: React.FC<{b: Item; i: number}> = ({b, i}) => {
  const at = useCues();
  const t = at(b, i, 6);
  const x = b.side === 'l' ? MC.x - 20 : MC.x + MC.w + 20;
  return (
    <div style={{position: 'absolute', left: x - 80, top: (b.y ?? MC.y + 150) - 80}}>
      <S name="pop" at={t} v={0.12} />
      <Pop at={t}>
        <div style={{width: 160, height: 160, borderRadius: 80, background: b.light ? '#FFF' : tone(b.tone ?? 'deep'), boxShadow: CC.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: `4px solid ${b.light ? tone(b.tone ?? 'deep') : '#FFF'}`}}>
          <Txt s={b.s ?? 46} c={b.light ? tone(b.tone ?? 'deep') : '#FFF'} style={{whiteSpace: 'nowrap'}}>
            {b.t}
          </Txt>
          {b.sub && (
            <Txt s={20} c={b.light ? CC.muted : 'rgba(255,255,255,0.85)'} w={700}>
              {b.sub}
            </Txt>
          )}
        </div>
      </Pop>
    </div>
  );
};
const BigArrow: React.FC<{a: Item; i: number}> = ({a, i}) => {
  const at = useCues();
  const f = useCurrentFrame();
  const t = at(a, i, 6);
  const up = a.dir !== 'down';
  const c = tone(a.tone ?? (up ? 'neg' : 'pos'));
  const x = a.side === 'r' ? MC.x + MC.w + 30 : MC.x - 30;
  const bob = Math.sin((f - t) / 6) * 6;
  return f < t ? null : (
    <div style={{position: 'absolute', left: x - 60, top: (a.y ?? MC.y + 90) + bob, opacity: ramp(f, t, t + 6), transform: `translateY(${(1 - ramp(f, t, t + 10)) * (up ? 40 : -40)}px)`}}>
      <S name="swoosh" at={t} v={0.1} />
      <svg width={120} height={150} viewBox="0 0 120 150" style={{filter: 'drop-shadow(0 10px 16px rgba(0,0,0,0.2))'}}>
        <path d={up ? 'M60 0 L120 64 L82 64 L82 150 L38 150 L38 64 L0 64 Z' : 'M60 150 L120 86 L82 86 L82 0 L38 0 L38 86 L0 86 Z'} fill={c} />
      </svg>
    </div>
  );
};
const Sticker: React.FC<{s: Item; i: number}> = ({s, i}) => {
  const at = useCues();
  const t = at(s, i, 10);
  const x = s.side === 'l' ? MC.x - 70 : MC.x + MC.w - 150;
  return (
    <div style={{position: 'absolute', left: x, top: s.y ?? MC.y + 40, transform: `rotate(${s.side === 'l' ? -8 : 8}deg)`}}>
      <Pop at={t}>
        <div style={{background: '#FFF', padding: 8, borderRadius: 14, boxShadow: CC.shadow}}>
          <Art name={s.art} w={s.w ?? 200} shadow={false} style={{borderRadius: 8}} />
        </div>
      </Pop>
    </div>
  );
};
/** big designed words (e.g. over a full-screen media): [{t, s, tone, on}] */
const Say: React.FC<{lines: Item[]; y: number; dark: boolean}> = ({lines, y, dark}) => {
  const at = useCues();
  return (
    <div style={{position: 'absolute', left: X0, width: X1 - X0, top: y, textAlign: 'center'}}>
      {lines.map((l, i) => (
        <Pop key={i} at={at(l, i, 4, 8)} from={0.8}>
          <S name={l.impact ? 'impact' : 'pop'} at={at(l, i, 4, 8)} v={l.impact ? 0.15 : 0.08} />
          <Txt s={l.s ?? 80} c={l.tone ? tone(l.tone) : dark ? '#FFF' : CC.deep} style={{textShadow: dark ? '0 4px 18px rgba(0,0,0,0.6)' : undefined}}>
            {l.t}
          </Txt>
        </Pop>
      ))}
    </div>
  );
};

// ------------------------------------------------------------ scene types
export const CardScene: React.FC = () => {
  const d = useScene().data ?? {};
  const full = d.stage === 'full';
  return (
    <AbsoluteFill>
      {d.pill && (
        <div style={{position: 'absolute', left: 0, width: 1000, top: MC.y - 26, display: 'flex', justifyContent: 'center', zIndex: 2}}>
          <CPill t={d.pill} s={26} />
        </div>
      )}
      {(d.badges ?? []).map((b: Item, i: number) => (
        <Badge key={i} b={b} i={i} />
      ))}
      {(d.arrows ?? []).map((a: Item, i: number) => (
        <BigArrow key={i} a={a} i={i} />
      ))}
      {(d.stickers ?? []).map((s: Item, i: number) => (
        <Sticker key={i} s={s} i={i} />
      ))}
      {d.say && <Say lines={d.say} y={d.sayY ?? (full ? 980 : INFO_Y + 40)} dark={full} />}
      {d.panel && <InfoCard p={d.panel} />}
    </AbsoluteFill>
  );
};

/** dark-green opener: tilted media card + one huge word. data: {pill, media, big, small, bigTone, on} */
export const CardHook: React.FC = () => {
  const d = useScene().data ?? {};
  const f = useCurrentFrame();
  const at = useCues();
  const tb = at(d.bigCue ?? (d.on ? {on: d.on} : undefined), 0, 10);
  const media = (d.media as string) ?? 'scenes/owner_dilemma';
  const panel = media.startsWith('scenes/');
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #145C34 0%, #0A3A20 55%, #06261A 100%)'}}>
      <S name="whoosh_rev" at={2} v={0.1} />
      <S name="impact" at={tb} v={0.16} />
      <div style={{position: 'absolute', left: CXC - 270, top: 210 - (1 - ramp(f, 0, 16)) * 60, width: 540, transform: `rotate(${-6 + 2 * ramp(f, 0, 40)}deg)`, opacity: ramp(f, 0, 10)}}>
        <div style={{background: '#FFF', borderRadius: 26, padding: 12, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
          <div style={{height: 560, borderRadius: 18, overflow: 'hidden', background: 'radial-gradient(circle at 50% 42%, #FFFFFF 0%, #DDEFE3 80%)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Img src={staticFile(`art/lib/${media}.png`)} style={panel ? {width: '100%', height: '100%', objectFit: 'cover'} : {width: '82%', height: '82%', objectFit: 'contain'}} />
          </div>
        </div>
        {d.pill && (
          <div style={{position: 'absolute', left: 0, right: 0, top: -24, display: 'flex', justifyContent: 'center'}}>
            <CPill t={d.pill} bg="#FFF" c={CC.deep} s={26} />
          </div>
        )}
      </div>
      <div style={{position: 'absolute', left: X0, width: X1 - X0, top: 900, textAlign: 'center'}}>
        <Pop at={tb} from={1.3}>
          <Txt s={d.bigSize ?? 170} c={d.bigTone ? tone(d.bigTone) : '#FFFFFF'} style={{textShadow: '0 0 40px rgba(95,211,160,0.35)', whiteSpace: 'nowrap'}}>
            {d.big}
          </Txt>
        </Pop>
        {d.small && (
          <Pop at={at(d.smallCue, 0, tb + 12)}>
            <Txt s={d.smallSize ?? 60} c={d.smallTone ? tone(d.smallTone) : 'rgba(255,255,255,0.75)'} style={{marginTop: 6}}>
              {d.small}
            </Txt>
          </Pop>
        )}
      </div>
      {d.note && (
        <div style={{position: 'absolute', left: X0, width: X1 - X0, top: d.noteY ?? 1400, textAlign: 'center', opacity: ramp(f, tb + 10, tb + 22)}}>
          <Txt s={30} c="rgba(255,255,255,0.7)" w={600}>
            * {d.note}
          </Txt>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** brand outro on mint, then the official end card (Follow / Subscribe / Like / Share) */
export const CardOutro: React.FC = () => {
  const f = useCurrentFrame();
  const d = useScene().data ?? {};
  const endAt = d.endAt ?? 80;
  return (
    <AbsoluteFill>
      <S name="ding" at={20} v={0.12} />
      <S name="swoosh" at={endAt} v={0.1} />
      <div style={{position: 'absolute', left: X0, width: X1 - X0, top: 640, textAlign: 'center'}}>
        <Pop at={4}>
          <Logo size={190} style={{margin: '0 auto 36px'}} />
        </Pop>
        <Pop at={12} from={0.9}>
          <Txt s={84} c={CC.deep}>
            GROWTH GRANTHA
          </Txt>
        </Pop>
        <div style={{width: 420 * ramp(f, 20, 44), height: 4, borderRadius: 2, background: CC.gold, margin: '22px auto'}} />
        <Pop at={24} from={0.9}>
          <Txt s={40} c={CC.green} w={700}>
            {d.line ?? 'FINANCE BEYOND THE NUMBERS'}
          </Txt>
        </Pop>
        <Pop at={34}>
          <Txt s={44} c={CC.ink} w={700} style={{marginTop: 26}}>
            {BRAND.taglineA} {BRAND.taglineB}
          </Txt>
        </Pop>
      </div>
      <EndCard p={ramp(f, endAt, endAt + 18)} />
    </AbsoluteFill>
  );
};

export const CARD_SCENES: Record<string, React.FC> = {
  card: CardScene,
  'card-hook': CardHook,
  'card-outro': CardOutro,
};
