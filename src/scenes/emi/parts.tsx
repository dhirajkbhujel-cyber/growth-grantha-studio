import React from 'react';
import {useCurrentFrame} from 'remotion';
import {At, ramp, useAt} from '../../components/story/kit';
import {useScene} from '../../lib/context';
import {FONT, LC} from '../../theme';
import {AMBER, Arrow, Banner, Box, GREEN, GREEN_D, inr, NAVY, RED, SLATE, T} from '../udharo/kit';
import {NumberReveal} from '../teloffer/Scenes';

export {NumberReveal};
export const AMB = AMBER;

/**
 * Board helper: several scenes share one component; earlier steps stay revealed.
 * on(step, word?, n?, off?) -> appear frame; off(step) -> hide from that step; prog(step, a, b) -> 0..1
 */
export const useBoard = (first: number) => {
  const f = useCurrentFrame();
  const at = useAt();
  const scene = useScene();
  const st = Number(scene.id.slice(1)) - first + 1;
  const on = (s: number, word?: string, n = 1, off = 0) => (st > s ? -60 : st < s ? 1e9 : word ? at(word, n) + off : off);
  const off = (s: number) => (st > s ? -60 : st === s ? 0 : undefined);
  const prog = (s: number, a: number, b: number) => (st > s ? 1 : st < s ? 0 : ramp(f, a, b));
  return {f, at, st, on, off, prog, dur: scene.durationInFrames};
};

export const fmt2 = (n: number) => n.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});

/** invoice: rows + total */
export const InvoiceCard: React.FC<{title: string; rows: {l: string; v: string; c?: string; show?: number}[]; total: {l: string; v: React.ReactNode; c: string}; hi?: number; w?: number}> = ({title, rows, total, hi = 0, w = 470}) => (
  <Box w={w} pad="22px 26px 16px" glow={hi} accent={hi > 0 ? total.c : undefined} style={{transform: `scale(${1 + 0.04 * hi})`, borderLeft: `2px solid ${hi > 0 ? total.c : NAVY}22`, borderTop: `10px solid ${total.c}`}}>
    <T s={38} style={{marginBottom: 8}}>
      {title}
    </T>
    {rows.map((r) => (
      <div key={r.l} style={{display: 'flex', justifyContent: 'space-between', padding: '6px 0 2px', borderBottom: `2px dashed ${NAVY}14`, opacity: r.show ?? 1, height: (r.show ?? 1) * 52, overflow: 'hidden'}}>
        <T s={30} c={SLATE} w={700}>
          {r.l}
        </T>
        <T s={32} c={r.c ?? NAVY}>
          {r.v}
        </T>
      </div>
    ))}
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 10}}>
      <T s={30} c={total.c}>
        {total.l}
      </T>
      <T s={46} c={total.c}>
        {total.v}
      </T>
    </div>
  </Box>
);

/** labelled horizontal bar; scale = px per rupee */
export const ComparisonBar: React.FC<{label: string; v: number; scale: number; c: string; at: number; val?: string; h?: number}> = ({label, v, scale, c, at, val, h = 64}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 20);
  return (
    <div>
      <T s={34} c={SLATE} w={700}>
        {label}
      </T>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}>
        <div style={{width: v * scale * p, height: h, background: c, borderRadius: 12}} />
        <T s={42} c={c} style={{opacity: ramp(f, at + 10, at + 20)}}>
          {val ?? `Rs. ${inr(v)}`}
        </T>
      </div>
    </div>
  );
};

/** stacked horizontal bar, proportional; segments grow in order */
export const StackedBar: React.FC<{segs: {v: number; c: string; l: string}[]; w: number; at: number; h?: number; legend?: boolean}> = ({segs, w, at, h = 70, legend = true}) => {
  const f = useCurrentFrame();
  const total = segs.reduce((a, s) => a + s.v, 0);
  return (
    <div style={{width: w}}>
      <div style={{display: 'flex', height: h, borderRadius: 14, overflow: 'hidden', background: '#EEF1F6'}}>
        {segs.map((s, i) => (
          <div key={s.l} style={{width: (w * s.v * ramp(f, at + i * 10, at + i * 10 + 14)) / total, height: '100%', background: s.c, borderRight: i < segs.length - 1 ? '3px solid #FFF' : undefined}} />
        ))}
      </div>
      {legend && (
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '6px 26px', marginTop: 12}}>
          {segs.map((s, i) => (
            <div key={s.l} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: ramp(f, at + i * 10 + 6, at + i * 10 + 14)}}>
              <div style={{width: 24, height: 24, borderRadius: 6, background: s.c}} />
              <T s={30} c={SLATE} w={700}>
                {s.l}: <span style={{color: s.c === '#CBD5E1' ? NAVY : s.c}}>Rs. {inr(s.v)}</span>
              </T>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/** waterfall: start bar, delta bars (floating), end bar. Vertical, base at y */
export const WaterfallChart: React.FC<{items: {l: string; v: number; kind: 'start' | 'delta' | 'end'; c: string}[]; x0: number; base: number; scale: number; at: number; colW?: number; gap?: number}> = ({items, x0, base, scale, at, colW = 190, gap = 90}) => {
  const f = useCurrentFrame();
  let run = 0;
  return (
    <>
      <div style={{position: 'absolute', left: x0 - 20, top: base, width: items.length * (colW + gap) - gap + 40, height: 4, background: '#CBD5E1'}} />
      {items.map((it, i) => {
        const p = ramp(f, at + i * 12, at + i * 12 + 14);
        let top: number;
        let h: number;
        if (it.kind === 'delta') {
          const a = run;
          run += it.v;
          top = base - Math.max(a, run) * scale;
          h = Math.abs(it.v) * scale;
        } else {
          run = it.v;
          top = base - it.v * scale;
          h = it.v * scale;
        }
        const x = x0 + i * (colW + gap);
        return (
          <React.Fragment key={it.l}>
            <div style={{position: 'absolute', left: x, top: it.kind === 'delta' ? top : top + h * (1 - p), width: colW, height: Math.max(4, h * (it.kind === 'delta' ? 1 : p)), background: it.c, borderRadius: 8, opacity: it.kind === 'delta' ? p : 1}} />
            <div style={{position: 'absolute', left: x - 40, width: colW + 80, top: top - 56, textAlign: 'center', opacity: p}}>
              <T s={36} c={it.c}>
                {it.v < 0 ? '− ' : ''}Rs. {inr(it.v)}
              </T>
            </div>
            <div style={{position: 'absolute', left: x - 40, width: colW + 80, top: base + 12, textAlign: 'center', opacity: p}}>
              <T s={28} c={SLATE} w={700}>
                {it.l}
              </T>
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

/** contractual balance 50,000 -> 0 over 12 months, bars appear one by one */
export const LoanBalanceChart: React.FC<{at: number; step?: number; top: number; h: number}> = ({at, step = 4, top, h}) => {
  const f = useCurrentFrame();
  const vals = new Array(13).fill(0).map((_, m) => Math.round(50000 - (50000 / 12) * m));
  const cw = 56;
  const gap = 12;
  const x0 = 540 - (13 * (cw + gap) - gap) / 2;
  const base = top + h;
  return (
    <>
      <div style={{position: 'absolute', left: x0 - 10, top: base, width: 13 * (cw + gap) + 8, height: 4, background: '#CBD5E1'}} />
      {vals.map((v, m) => {
        const p = ramp(f, at + m * step, at + m * step + 10);
        const bh = (v / 50000) * (h - 60);
        return (
          <React.Fragment key={m}>
            <div style={{position: 'absolute', left: x0 + m * (cw + gap), top: base - bh * p, width: cw, height: bh * p, background: m === 0 ? NAVY : AMBER, borderRadius: '8px 8px 0 0', opacity: 0.35 + 0.65 * p}} />
            <div style={{position: 'absolute', left: x0 + m * (cw + gap) - 20, width: cw + 40, top: base - bh - 70, height: 60, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', opacity: p}}>
              <div style={{transform: 'rotate(-60deg)', transformOrigin: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: NAVY, whiteSpace: 'nowrap'}}>{inr(v)}</div>
            </div>
            <div style={{position: 'absolute', left: x0 + m * (cw + gap), width: cw, top: base + 8, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 24, color: SLATE}}>{m}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 0, width: 1080, top: base + 40, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, color: SLATE}}>Month</div>
    </>
  );
};

/** month 0 inflow (+46,000) and 12 equal outflows */
export const CashFlowTimeline: React.FC<{at: number; y: number}> = ({at, y}) => {
  const f = useCurrentFrame();
  const x0 = 110;
  const step = 68;
  return (
    <>
      <div style={{position: 'absolute', left: x0 - 10, top: y - 3, width: 13 * step, height: 6, background: '#CBD5E1', opacity: ramp(f, at, at + 10)}} />
      {new Array(13).fill(0).map((_, m) => {
        const x = x0 + m * step + 10;
        const p = ramp(f, at + 6 + m * 3, at + 16 + m * 3);
        return (
          <React.Fragment key={m}>
            {m === 0 ? (
              <Arrow x1={x} y1={y - 10} x2={x} y2={y - 220} p={p} c={GREEN} w={12} />
            ) : (
              <Arrow x1={x} y1={y + 10} x2={x} y2={y + 110} p={p} c={RED} w={7} />
            )}
            <div style={{position: 'absolute', left: x - 24, width: 48, top: m === 0 ? y + 10 : y - 40, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 24, color: SLATE}}>{m}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: x0 + 60, top: y - 250, opacity: ramp(f, at + 8, at + 18)}}>
        <T s={30} c={SLATE} w={700}>
          Cash purchase avoided: <span style={{color: GREEN_D}}>+ Rs. 47,000</span>
        </T>
        <T s={30} c={SLATE} w={700}>
          Upfront processing fee: <span style={{color: RED}}>− Rs. 1,000</span>
        </T>
        <T s={38} c={GREEN_D}>
          Net financing benefit (Month 0): + Rs. 46,000
        </T>
      </div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: y + 130, textAlign: 'center', opacity: ramp(f, at + 40, at + 50)}}>
        <T s={34} c={RED}>
          Months 1–12: − Rs. 4,166.67 each
        </T>
      </div>
    </>
  );
};

/** stacked formula lines appearing one after another */
export const FormulaCard: React.FC<{lines: {t: React.ReactNode; at: number; out?: number; s?: number; c?: string}[]; x?: number; y: number; gap?: number}> = ({lines, x = 540, y, gap = 100}) => (
  <>
    {lines.map((l, i) => (
      <At key={i} at={l.at} out={l.out} x={x} y={y + i * gap} from="up">
        <T s={l.s ?? 52} c={l.c ?? NAVY}>
          {l.t}
        </T>
      </At>
    ))}
  </>
);

/** two-sided comparison box: left vs right with bullet points */
export const DecisionDiagram: React.FC<{left: {t: string; pts: string[]; c: string}; right: {t: string; pts: string[]; c: string}; at: number; at2: number; y: number}> = ({left, right, at, at2, y}) => {
  const side = (s: typeof left, x: number, t: number) => (
    <At at={t} x={x} y={y}>
      <Box w={430} pad="20px 24px 14px" style={{borderTop: `10px solid ${s.c}`}}>
        <T s={40} c={s.c}>
          {s.t}
        </T>
        {s.pts.map((p) => (
          <T key={p} s={30} c={SLATE} w={700} style={{whiteSpace: 'normal', marginTop: 6}}>
            • {p}
          </T>
        ))}
      </Box>
    </At>
  );
  return (
    <>
      {side(left, 290, at)}
      {side(right, 790, at2)}
      <At at={at2 + 4} x={540} y={y}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: NAVY, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: LC.shadow}}>vs</div>
      </At>
    </>
  );
};

export const Phone: React.FC<{s?: number}> = ({s = 160}) => (
  <svg width={s * 0.55} height={s} viewBox="0 0 55 100">
    <rect x="3" y="3" width="49" height="94" rx="9" fill="#FFF" stroke={NAVY} strokeWidth="5" />
    <rect x="9" y="12" width="37" height="68" rx="3" fill="#DCEBFF" />
    <rect x="21" y="86" width="13" height="4" rx="2" fill={NAVY} />
  </svg>
);

export const Big: React.FC<{c: string; s?: number; children: React.ReactNode}> = ({c, s = 120, children}) => (
  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: s, color: c, lineHeight: 1, whiteSpace: 'nowrap'}}>{children}</div>
);

export {AMBER, Banner, Box, GREEN, GREEN_D, NAVY, RED, SLATE, T, inr};
