import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {EndCard} from '../../components/EndCard';
import {Person} from '../../components/people/Person';
import type {Look} from '../../components/people/Person';
import {At, ramp} from '../../components/story/kit';
import {Sfx} from '../../components/ui';
import {useScene} from '../../lib/context';
import {FONT} from '../../theme';
import {Arrow, Ico} from '../udharo/kit';
import {Icon2} from '../teloffer/Scenes';
import {useBoard} from '../emi/parts';

/**
 * Finance Leadership: Beyond Accounting & Taxation - fl-* (9 boards, CFO-level, white / navy / emerald, red for waste).
 * Mangsir 2083 = audit & tax season for FY 2082/83. No invented figures: draining/meters are illustrative.
 */
const CX = 515;
// premium dark palette: near-black navy, white ink, gold accent, emerald = value, red = waste
const NAVY = '#F4F6FB'; // primary ink on dark
const SLATE = '#94A3B8';
const GREEN = '#10B981';
const GREEN_D = '#34D399';
const RED = '#F05252';
const AMBER = '#F59E0B';
const GOLD = '#E2B54A';
const DEEP = '#1B2A4A';
const CARD = '#0F1729';
const SOFT = DEEP;
const DSH = '0 18px 40px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.07)';
const LC = {shadow: DSH};
const T: React.FC<{s?: number; c?: string; w?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 44, c = NAVY, w = 800, style, children}) => (
  <div style={{fontFamily: FONT, fontSize: s, color: c, fontWeight: w, lineHeight: 1.2, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Box: React.FC<{w: number; h?: number; accent?: string; pad?: string; glow?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({w, h, accent, pad = '26px 34px 20px', glow = 0, style, children}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: CARD, borderRadius: 28, padding: pad, boxShadow: `${DSH}${glow > 0 ? `, 0 0 0 ${6 * glow}px ${accent ?? GREEN}55, 0 0 40px ${accent ?? GREEN}33` : ''}`, border: `2px solid ${accent ? `${accent}55` : 'rgba(255,255,255,0.08)'}`, fontFamily: FONT, ...style}}>
    {children}
  </div>
);
const Banner: React.FC<{c?: string; bg?: string; s?: number; children: React.ReactNode}> = ({c = '#FFF', bg = DEEP, s = 54, children}) => (
  <div style={{background: bg, color: c, fontFamily: FONT, fontWeight: 800, fontSize: s, padding: `${s * 0.3}px ${s * 0.7}px ${s * 0.16}px`, borderRadius: s * 0.5, boxShadow: DSH, border: bg === DEEP ? `2px solid ${GOLD}88` : undefined, whiteSpace: 'nowrap', lineHeight: 1.25}}>{children}</div>
);
const CFO: Look = {skin: '#C48A5E', hair: '#17110D', hairStyle: 'short', shirt: '#1F3B6E', collar: '#FFFFFF', pants: '#14213D', shoes: '#1B1B1B', tie: '#0E9F6E'};

const Bg: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #0E1830 0%, #070B14 55%, #030509 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 88% 6%, rgba(226,181,74,0.16) 0%, rgba(0,0,0,0) 38%), radial-gradient(circle at 8% 96%, rgba(16,185,129,0.10) 0%, rgba(0,0,0,0) 40%)'}} />
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1.5px, transparent 1.5px)', backgroundSize: '48px 48px', maskImage: 'linear-gradient(180deg, black 0%, transparent 35%, transparent 75%, black 100%)', WebkitMaskImage: 'linear-gradient(180deg, black 0%, transparent 35%, transparent 75%, black 100%)'}} />
  </AbsoluteFill>
);

const Kick: React.FC<{children: React.ReactNode; title: React.ReactNode; p?: number}> = ({children, title, p = 1}) => (
  <div style={{position: 'absolute', left: 80, top: 225, width: 830, opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>
    <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#0B0F19', background: GOLD, borderRadius: 10, padding: '6px 16px 0'}}>{children}</div>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 64, color: NAVY, lineHeight: 1.15, marginTop: 8}}>{title}</div>
    <div style={{width: 120, height: 7, borderRadius: 4, background: GOLD, marginTop: 8}} />
  </div>
);

const Chip: React.FC<{c?: string; s?: number; solid?: boolean; children: React.ReactNode}> = ({c = NAVY, s = 30, solid, children}) => (
  <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: s, color: solid ? '#FFF' : c, background: solid ? c : `${c}12`, border: `2px solid ${c}50`, borderRadius: s * 0.5, padding: `${s * 0.22}px ${s * 0.55}px ${s * 0.06}px`, whiteSpace: 'nowrap'}}>{children}</div>
);

const Tick: React.FC<{ok?: boolean | null; s?: number}> = ({ok = true, s = 50}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, flexShrink: 0, background: ok === null ? AMBER : ok ? GREEN : RED, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Ico name={ok === null ? 'clock' : ok ? 'check' : 'cross'} s={s * 0.7} c="#FFF" />
  </div>
);

/** line icons not in the shared kits */
const Ico3: React.FC<{name: 'down' | 'up' | 'shield' | 'chart' | 'gear' | 'flag' | 'ledger'; s?: number; c?: string}> = ({name, s = 60, c = NAVY}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={s} height={s} viewBox="0 0 64 64">
      {name === 'down' && <path d="M8 14 L26 32 L36 24 L56 46 M56 46 L56 32 M56 46 L42 46" {...st} />}
      {name === 'up' && <path d="M8 50 L26 32 L36 40 L56 16 M56 16 L42 16 M56 16 L56 30" {...st} />}
      {name === 'shield' && <path d="M32 6 L54 14 L54 30 C54 44 44 54 32 58 C20 54 10 44 10 30 L10 14 Z M22 32 L29 39 L43 25" {...st} />}
      {name === 'chart' && <path d="M8 56 L56 56 M14 56 L14 36 M26 56 L26 26 M38 56 L38 32 M50 56 L50 14" {...st} />}
      {name === 'gear' && (
        <>
          <circle cx="32" cy="32" r="10" {...st} />
          <path d="M32 6 L32 14 M32 50 L32 58 M6 32 L14 32 M50 32 L58 32 M13 13 L19 19 M45 45 L51 51 M13 51 L19 45 M45 19 L51 13" {...st} />
        </>
      )}
      {name === 'flag' && <path d="M14 58 L14 6 M14 8 L48 8 L40 20 L48 32 L14 32" {...st} />}
      {name === 'ledger' && <path d="M12 6 L52 6 L52 58 L12 58 Z M20 18 L44 18 M20 28 L44 28 M20 38 L44 38 M20 48 L34 48 M30 6 L30 58" {...st} />}
    </svg>
  );
};

// ============================================================ 1 MANGSIR: AUDIT & TAX SEASON (s01-s02)
const Calendar: React.FC<{w?: number; today?: number}> = ({w = 560, today = 25}) => {
  const f = useCurrentFrame();
  return (
    <div style={{width: w, borderRadius: 30, overflow: 'hidden', background: CARD, boxShadow: LC.shadow, border: `2px solid ${NAVY}22`}}>
      <div style={{background: DEEP, borderBottom: `3px solid ${GOLD}`, padding: '14px 0 6px', textAlign: 'center'}}>
        <T s={48} c="#FFF">
          मंसिर २०८३
        </T>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, padding: '18px 20px 20px'}}>
        {new Array(30).fill(0).map((_, i) => {
          const last = i === 29;
          const past = i < today;
          const isToday = i === today;
          return (
            <div key={i} style={{height: 44, borderRadius: 8, background: last ? RED : isToday ? GREEN : past ? '#334155' : '#1E293B', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: isToday ? `0 0 0 ${3 + 3 * Math.abs(Math.sin(f / 8))}px ${GREEN}55` : undefined}}>
              <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 20, color: last || isToday ? '#FFF' : SLATE, paddingTop: 4}}>{i + 1}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const FlDeadline: React.FC = () => {
  const {f, at, st} = useBoard(1);
  const items = [
    {l: 'Financial Statements', w: 'आर्थिक', ok: true},
    {l: 'Statutory Audit', w: 'Audit', ok: null},
    {l: 'Tax Compliance', w: 'Tax', ok: null},
  ];
  const lift = st === 2 ? ramp(f, 0, 14) : 0;
  const dl = st === 2 ? ramp(f, at('समयमै') - 6, at('बेला')) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <At at={null} x={CX} y={300}>
        <div style={{textAlign: 'center'}}>
          <Chip c={GREEN_D}>Audit & Tax Season</Chip>
          <T s={70} style={{marginTop: 12}}>
            मंसिर: Compliance को बेला
          </T>
        </div>
      </At>
      <div style={{position: 'absolute', left: CX, top: 700 - 150 * lift, transform: `translate(-50%, -50%) scale(${1 - 0.25 * lift})`}}>
        <Calendar />
      </div>
      {st === 2 && (
        <>
          <At at={at('गत') - 2} x={CX} y={830} from="up">
            <Chip c={NAVY} s={34}>
              गत आर्थिक वर्ष: FY 2082/83
            </Chip>
          </At>
          {items.map((it, i) => (
            <At key={it.l} at={at(it.w) - 4} x={CX - 400} y={950 + i * 100} anchor="left" from="left">
              <Box w={800} pad="14px 26px 8px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
                <Tick ok={it.ok} s={54} />
                <T s={42}>{it.l}</T>
                <div style={{marginLeft: 'auto'}}>
                  <T s={30} c={it.ok ? GREEN_D : AMBER}>
                    {it.ok ? 'Ready' : 'Pending'}
                  </T>
                </div>
              </Box>
            </At>
          ))}
          <div style={{position: 'absolute', left: CX - 400, top: 1270, width: 800, opacity: ramp(f, at('समयमै') - 8, at('समयमै'))}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
              <T s={32} c={SLATE}>
                Deadline approaching
              </T>
              <T s={32} c={RED}>
                <Ico name="clock" s={30} c={RED} /> समयमै
              </T>
            </div>
            <div style={{height: 26, borderRadius: 13, background: '#1E293B', overflow: 'hidden'}}>
              <div style={{width: `${60 + 32 * dl}%`, height: '100%', background: `linear-gradient(90deg, ${AMBER}, ${RED})`, borderRadius: 13}} />
            </div>
          </div>
          {items.map((it) => (
            <Sfx key={it.l} name="tick" at={at(it.w) - 4} volume={0.1} />
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ 2 COST OF DELAY (s03)
export const FlCost: React.FC = () => {
  const {f, at} = useBoard(3);
  const tags = [
    {l: 'Penalty', s: 'जरिवाना', w: 'जरिवाना'},
    {l: 'Late Fees', s: 'अतिरिक्त शुल्क', w: 'शुल्क'},
    {l: 'Interest', s: 'ब्याज', w: 'ब्याज'},
  ];
  const ts = tags.map((t) => at(t.w) - 4);
  const level = 0.92 - tags.reduce((a, _, i) => a + 0.17 * ramp(f, ts[i], ts[i] + 24), 0);
  const tNo = at('मूल्य') - 4;
  return (
    <AbsoluteFill>
      <Bg />
      <Kick title="ढिलाइको सिधा लागत" p={ramp(f, 0, 12)}>
        Cost of Delay
      </Kick>
      {/* corporate account with a draining level */}
      <At at={2} x={CX} y={610}>
        <Box w={820} pad="22px 34px 22px">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <Ico name="bank" s={64} c={NAVY} />
            <T s={42}>Company Account</T>
            <div style={{marginLeft: 'auto'}}>
              <T s={30} c={RED}>
                {Math.round(level * 100)}%
              </T>
            </div>
          </div>
          <div style={{marginTop: 16, height: 56, borderRadius: 14, background: '#1E293B', overflow: 'hidden'}}>
            <div style={{width: `${level * 100}%`, height: '100%', background: `linear-gradient(90deg, ${GOLD}, #B8862B)`, borderRadius: 14}} />
          </div>
        </Box>
      </At>
      {/* drops falling from the account */}
      {tags.map((t, i) =>
        new Array(5).fill(0).map((_, k) => {
          const s = ts[i] + k * 4;
          const p = ramp(f, s, s + 22);
          if (p <= 0 || p >= 1) return null;
          return <div key={`${i}${k}`} style={{position: 'absolute', left: 230 + i * 285 + (k % 3) * 14, top: 690 + p * 230, width: 18, height: 18, borderRadius: 9, background: RED, opacity: 1 - p * 0.6}} />;
        }),
      )}
      {tags.map((t, i) => (
        <At key={t.l} at={ts[i]} x={230 + i * 285} y={1010} from="down">
          <div style={{width: 260, textAlign: 'center', background: CARD, border: `3px solid ${RED}`, borderRadius: 22, padding: '16px 0 10px', boxShadow: LC.shadow}}>
            <T s={44} c={RED}>
              {t.l}
            </T>
            <T s={28} c={SLATE} w={700}>
              {t.s}
            </T>
          </div>
        </At>
      ))}
      <At at={tNo} x={CX} y={1260}>
        <Banner bg={RED} s={54}>
          Value added to business: 0
        </Banner>
      </At>
      {ts.map((t, i) => (
        <Sfx key={i} name="pop" at={t} volume={0.12} />
      ))}
      <Sfx name="impact" at={tNo} volume={0.14} />
    </AbsoluteFill>
  );
};

// ============================================================ 3 OPPORTUNITY COST (s04)
const Clock: React.FC<{r?: number}> = ({r = 170}) => {
  const f = useCurrentFrame();
  const m = (f / 30) * 60;
  return (
    <svg width={r * 2 + 20} height={r * 2 + 20} viewBox={`${-r - 10} ${-r - 10} ${r * 2 + 20} ${r * 2 + 20}`}>
      <circle r={r} fill={CARD} stroke={GOLD} strokeWidth={12} />
      {new Array(12).fill(0).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.sin(a) * (r - 18)} y1={-Math.cos(a) * (r - 18)} x2={Math.sin(a) * (r - 36)} y2={-Math.cos(a) * (r - 36)} stroke={NAVY} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={Math.sin((m / 60) * Math.PI * 2 * 0.08) * r * 0.5} y2={-Math.cos((m / 60) * Math.PI * 2 * 0.08) * r * 0.5} stroke={NAVY} strokeWidth={12} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin((m / 60) * Math.PI * 2) * r * 0.75} y2={-Math.cos((m / 60) * Math.PI * 2) * r * 0.75} stroke={RED} strokeWidth={7} strokeLinecap="round" />
      <circle r={12} fill={NAVY} />
    </svg>
  );
};

export const FlOpp: React.FC = () => {
  const {f, at} = useBoard(4);
  const ops = [
    {l: 'New Markets', x: 200, y: 520},
    {l: 'Better Pricing', x: 830, y: 520},
    {l: 'Funding Deals', x: 200, y: 950},
    {l: 'Expansion', x: 830, y: 950},
  ];
  const tO = at('Opportunity') - 4;
  return (
    <AbsoluteFill>
      <Bg />
      <At at={0} x={CX} y={735}>
        <Clock />
      </At>
      {ops.map((o, i) => {
        const fade = ramp(f, 14 + i * 12, 40 + i * 12);
        return (
          <At key={o.l} at={2 + i * 3} x={o.x + (o.x < CX ? -40 : 40) * fade} y={o.y - 30 * fade} style={{opacity: 1 - 0.75 * fade}}>
            <div style={{width: 280, textAlign: 'center', background: CARD, borderRadius: 22, padding: '16px 0 10px', border: `3px ${fade > 0.5 ? 'dashed' : 'solid'} ${fade > 0.5 ? '#334155' : GREEN}`, boxShadow: LC.shadow, filter: `grayscale(${fade})`}}>
              <Ico3 name="up" s={50} c={GREEN_D} />
              <T s={34} c={fade > 0.5 ? SLATE : NAVY}>
                {o.l}
              </T>
            </div>
          </At>
        );
      })}
      <At at={at('लागत') - 4} x={CX} y={330}>
        <T s={54} c={SLATE}>
          अर्को ठूलो लागत
        </T>
      </At>
      <At at={tO} x={CX} y={1240} from="up">
        <div style={{textAlign: 'center'}}>
          <T s={110} c={GOLD} style={{letterSpacing: 1}}>
            OPPORTUNITY
          </T>
          <T s={110} c={RED} style={{letterSpacing: 1, marginTop: -10}}>
            COST
          </T>
        </div>
      </At>
      <Sfx name="tick" at={4} volume={0.1} />
      <Sfx name="impact" at={tO} volume={0.16} />
    </AbsoluteFill>
  );
};

// ============================================================ 4 FINANCE LEADER BURIED IN THE PAST (s05)
export const FlLeader: React.FC = () => {
  const {f, at} = useBoard(5);
  const papers = [
    {l: 'Reconciliation', w: 'हिसाब', x: 150, y: 560},
    {l: 'Audit', w: 'Audit', x: 330, y: 470},
    {l: 'Taxation', w: 'Taxation', x: 500, y: 560},
  ];
  const fut = [
    {l: 'Growth Strategy', i: 'up' as const},
    {l: 'Investment Decisions', i: 'chart' as const},
    {l: 'Funding Plan', i: 'flag' as const},
  ];
  const tQ = at('कहिले') - 6;
  return (
    <AbsoluteFill>
      <Bg />
      <Kick title="Finance Leader को समय कहाँ?" p={ramp(f, 0, 12)}>
        Finance Leader
      </Kick>
      {/* paper stacks piling up around the leader */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = ramp(f, at('पुरानो') + i * 10, at('पुरानो') + i * 10 + 10);
        return <div key={i} style={{position: 'absolute', left: i % 2 ? 470 : 70, top: 1230 - Math.floor(i / 2) * 34 - 20 * (1 - p), width: 170, height: 30, borderRadius: 4, background: CARD, border: `2px solid ${NAVY}30`, boxShadow: '0 3px 6px rgba(20,33,61,0.12)', opacity: p, transform: `rotate(${(i % 3) - 1}deg)`}} />;
      })}
      <Person look={CFO} x={320} y={1300} size={600} seed={3} poses={[{at: 0, pose: 'typing'}, {at: tQ, pose: 'thinking'}]} exprs={[{at: 0, expr: 'neutral'}, {at: at('Audit'), expr: 'sad'}, {at: tQ, expr: 'thinking'}]} />
      {papers.map((p) => (
        <At key={p.l} at={at(p.w) - 4} x={p.x} y={p.y + Math.sin((f + p.x) / 14) * 6}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, background: CARD, border: `2px solid ${NAVY}30`, borderRadius: 14, padding: '8px 14px 4px', boxShadow: LC.shadow}}>
            <Ico name="doc" s={36} c={NAVY} />
            <T s={28}>{p.l}</T>
          </div>
        </At>
      ))}
      <At at={at('भविष्यका') - 8} x={800} y={500}>
        <T s={34} c={SLATE}>
          Business Future
        </T>
      </At>
      {fut.map((c, i) => (
        <At key={c.l} at={at('भविष्यका') - 4 + i * 5} x={800} y={620 + i * 170}>
          <div style={{width: 280, background: CARD, borderRadius: 20, border: `3px dashed #334155`, padding: '14px 10px 8px', textAlign: 'center'}}>
            <Ico3 name={c.i} s={46} c="#94A3B8" />
            <T s={28} c={SLATE} style={{whiteSpace: 'normal'}}>
              {c.l}
            </T>
          </div>
        </At>
      ))}
      <At at={at('भविष्यका') + 12} x={800} y={1120}>
        <Chip c={AMBER} s={30}>
          Unattended
        </Chip>
      </At>
      <At at={tQ} x={CX} y={1400}>
        <Banner bg={DEEP} s={52}>
          भविष्यका लागि काम कहिले?
        </Banner>
      </At>
      {papers.map((p) => (
        <Sfx key={p.l} name="pop" at={at(p.w) - 4} volume={0.1} />
      ))}
    </AbsoluteFill>
  );
};

// ============================================================ 5 PAST vs FUTURE (s06)
export const FlSplit: React.FC = () => {
  const {f, at} = useBoard(6);
  const tL = 2;
  const tR = at('Strategic') - 4;
  const road = ramp(f, at('दिशा') - 10, at('सहयोग'));
  const ms = [
    {l: 'Plan', x: 600, y: 1050},
    {l: 'Invest', x: 740, y: 870},
    {l: 'Grow', x: 880, y: 690},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', left: 525, top: 300, width: 4, height: 1100 * ramp(f, 0, 14), background: `${NAVY}25`}} />
      {/* left: accounting = past */}
      <At at={tL} x={290} y={330}>
        <div style={{textAlign: 'center'}}>
          <T s={50}>Accounting</T>
          <Chip c={SLATE} s={30}>
            ← विगत (Past)
          </Chip>
        </div>
      </At>
      <At at={tL + 6} x={290} y={830}>
        <Box w={400} pad="18px 20px 12px">
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10}}>
            <Ico3 name="ledger" s={44} c={NAVY} />
            <T s={32}>Ledger FY 82/83</T>
          </div>
          {['Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir'].map((m, i) => (
            <div key={m} style={{display: 'flex', justifyContent: 'space-between', borderBottom: `1px dashed ${NAVY}22`, padding: '8px 0 4px', opacity: ramp(f, tL + 10 + i * 4, tL + 18 + i * 4)}}>
              <T s={26} c={SLATE} w={700}>
                {m}
              </T>
              <div style={{width: 120, height: 12, borderRadius: 6, background: '#334155', marginTop: 10}} />
            </div>
          ))}
          <div style={{marginTop: 12, textAlign: 'center'}}>
            <Chip c={NAVY} s={26}>
              What happened
            </Chip>
          </div>
        </Box>
      </At>
      {/* right: strategic finance = future */}
      <At at={tR} x={760} y={330}>
        <div style={{textAlign: 'center'}}>
          <T s={50} c={GREEN_D}>
            Strategic Finance
          </T>
          <Chip c={GREEN_D} s={30}>
            भविष्य (Future) →
          </Chip>
        </div>
      </At>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M570 1220 C 640 1100, 560 1060, 600 1050 S 700 900, 740 870 S 840 720, 880 690 L 920 560" fill="none" stroke={GREEN} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${road * 900} 2000`} />
      </svg>
      {ms.map((m, i) => (
        <At key={m.l} at={at('दिशा') - 6 + i * 8} x={m.x} y={m.y}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{width: 34, height: 34, borderRadius: 17, background: GREEN, border: `6px solid ${CARD}`, boxShadow: LC.shadow}} />
            <T s={30} c={GREEN_D}>
              {m.l}
            </T>
          </div>
        </At>
      ))}
      <At at={at('सहयोग') - 6} x={900} y={520}>
        <Ico3 name="flag" s={70} c={GREEN_D} />
      </At>
      <At at={at('सहयोग')} x={CX} y={1380}>
        <Banner bg={DEEP} s={46}>
          विगत देखाउने → दिशा तय गर्ने
        </Banner>
      </At>
      <Sfx name="whoosh" at={tR} volume={0.12} />
    </AbsoluteFill>
  );
};

// ============================================================ 6 SYSTEM DRIVEN (s07)
export const FlSystem: React.FC = () => {
  const {f, at} = useBoard(7);
  const tX = at('होइन') - 4;
  const tS = at('System') - 4;
  const flow = [
    {l: 'Data', i: <Ico3 name="ledger" s={54} c={NAVY} />},
    {l: 'Automated Workflow', i: <Ico3 name="gear" s={54} c={NAVY} />},
    {l: 'Dashboard', i: <Ico3 name="chart" s={54} c={GREEN_D} />},
  ];
  const checks = ['Monthly close', 'VAT & TDS filing', 'Audit-ready file'];
  return (
    <AbsoluteFill>
      <Bg />
      <Kick title="व्यक्ति होइन, System" p={ramp(f, 0, 12)}>
        Accounting & Compliance
      </Kick>
      <At at={at('नियमित') - 4} x={CX} y={540}>
        <Box w={820} pad="18px 28px 12px" style={{display: 'flex', alignItems: 'center', gap: 20, filter: `grayscale(${ramp(f, tX, tX + 10)})`}}>
          <div style={{width: 84, height: 84, borderRadius: 42, background: SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Ico name="user" s={56} c={NAVY} />
          </div>
          <div>
            <T s={40}>व्यक्ति केन्द्रित</T>
            <T s={28} c={SLATE} w={700}>
              Manual files • one person knows everything
            </T>
          </div>
          <div style={{marginLeft: 'auto', opacity: ramp(f, tX, tX + 8)}}>
            <Tick ok={false} s={66} />
          </div>
        </Box>
      </At>
      <Arrow x1={CX} y1={640} x2={CX} y2={740} p={ramp(f, tX + 4, tS)} c={GREEN} w={9} />
      {flow.map((n, i) => (
        <At key={n.l} at={tS + i * 6} x={210 + i * 305} y={850}>
          <div style={{width: 270, textAlign: 'center', background: CARD, borderRadius: 22, padding: '16px 8px 10px', boxShadow: LC.shadow, borderTop: `8px solid ${i === 2 ? GREEN : NAVY}`}}>
            {n.i}
            <T s={30} style={{whiteSpace: 'normal'}}>
              {n.l}
            </T>
          </div>
        </At>
      ))}
      {[0, 1].map((i) => (
        <Arrow key={i} x1={350 + i * 305} y1={850} x2={375 + i * 305} y2={850} p={ramp(f, tS + 6 + i * 6, tS + 12 + i * 6)} c={SLATE} w={6} />
      ))}
      <At at={tS + 16} x={CX} y={1120}>
        <Box w={820} pad="14px 28px 8px">
          {checks.map((c, i) => (
            <div key={c} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '6px 0', opacity: ramp(f, tS + 20 + i * 6, tS + 26 + i * 6)}}>
              <Tick s={44} />
              <T s={36}>{c}</T>
              <div style={{marginLeft: 'auto'}}>
                <T s={26} c={GREEN_D}>
                  On schedule
                </T>
              </div>
            </div>
          ))}
        </Box>
      </At>
      <At at={at('बनाउनुपर्छ') - 2} x={CX} y={1370}>
        <Banner bg={GREEN} s={56}>
          SYSTEM DRIVEN
        </Banner>
      </At>
      <Sfx name="impact" at={tX} volume={0.1} />
      <Sfx name="ding" at={tS} volume={0.14} />
    </AbsoluteFill>
  );
};

// ============================================================ 7 SCORECARD (s08)
const Mini: React.FC<{kind: 'cost' | 'cash' | 'risk' | 'growth'; at: number; c: string}> = ({kind, at, c}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at + 6, at + 30);
  const pts = kind === 'cost' || kind === 'risk' ? [70, 62, 55, 44, 36, 28] : [24, 30, 38, 44, 56, 70];
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${i * 50} ${80 - v}`).join(' ');
  return (
    <svg width={260} height={90} viewBox="-5 -5 260 90">
      <path d={d} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${p * 300} 600`} />
    </svg>
  );
};

export const FlKpi: React.FC = () => {
  const {f, at} = useBoard(8);
  const cards = [
    {l: 'Cost Optimization', s: 'कति लागत घटायो', w: 'लागत', c: GREEN_D, kind: 'cost' as const, i: <Ico3 name="down" s={50} c={GREEN_D} />},
    {l: 'Cash Flow', s: 'कति Cash Flow सुधार्‍यो', w: 'Cash', c: NAVY, kind: 'cash' as const, i: <Ico name="cash" s={50} c={NAVY} />},
    {l: 'Risk Management', s: 'कति जोखिम घटायो', w: 'जोखिम', c: AMBER, kind: 'risk' as const, i: <Ico3 name="shield" s={50} c={AMBER} />},
    {l: 'Business Growth', s: 'वृद्धिमा कति योगदान', w: 'वृद्धिमा', c: GREEN_D, kind: 'growth' as const, i: <Ico3 name="up" s={50} c={GREEN_D} />},
  ];
  const tA = at('Audit') - 4;
  const tN = at('मात्रै') - 2;
  return (
    <AbsoluteFill>
      <Bg />
      <Kick title="सफलता कसरी मापन गर्ने?" p={ramp(f, 0, 12)}>
        Finance Leader Scorecard
      </Kick>
      <At at={tA} x={CX} y={470}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Chip c={GREEN_D} s={36}>
            Audit completed
          </Chip>
          <Tick s={52} />
          <div style={{opacity: ramp(f, tN, tN + 8)}}>
            <Chip c={RED} s={36}>
              मात्रै होइन
            </Chip>
          </div>
        </div>
      </At>
      {cards.map((c, i) => {
        const t = at(c.w) - 4;
        return (
          <At key={c.l} at={t} x={CX - 220 + (i % 2) * 440} y={720 + Math.floor(i / 2) * 330}>
            <Box w={420} pad="18px 20px 10px" style={{borderTop: `8px solid ${c.c}`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                {c.i}
                <T s={36} c={c.c} style={{whiteSpace: 'normal', lineHeight: 1.1}}>
                  {c.l}
                </T>
              </div>
              <Mini kind={c.kind} at={t} c={c.c} />
              <T s={27} c={SLATE} w={700}>
                {c.s}
              </T>
            </Box>
          </At>
        );
      })}
      <At at={at('मापन') - 6} x={CX} y={1370}>
        <Banner bg={DEEP} s={46}>
          Compliance + Value Creation
        </Banner>
      </At>
      {cards.map((c) => (
        <Sfx key={c.l} name="pop" at={at(c.w) - 4} volume={0.12} />
      ))}
    </AbsoluteFill>
  );
};

// ============================================================ 8 QUOTE (s09-s10)
export const FlQuote: React.FC = () => {
  const {f, st} = useBoard(9);
  const scene = useScene();
  const {fps} = useVideoConfig();
  const wt = (i: number) => Math.round(((scene.words[i]?.startMs ?? 0) / 1000) * fps) - 3;
  // word index ranges per line (s10): Finance is the second business of a company, but business must be the first priority of finance.
  const lines = [
    {r: [0, 3], c: NAVY},
    {r: [4, 7], c: NAVY},
    {r: [8, 12], c: GREEN_D},
    {r: [13, 16], c: GREEN_D},
  ];
  const words = scene.words.map((w) => w.text);
  const end = st === 2 ? wt(14) + 4 : 0; // 'BUSINESS FIRST' lands on "priority"
  return (
    <AbsoluteFill>
      <Bg />
      {st === 1 && (
        <At at={2} x={CX} y={760}>
          <Banner bg={DEEP} s={80}>
            याद राख्नुहोस्
          </Banner>
        </At>
      )}
      {st === 2 && (
        <>
          <div style={{position: 'absolute', left: 90, top: 330, opacity: ramp(f, 0, 10)}}>
            <svg width={120} height={100} viewBox="0 0 120 100">
              <path d="M10 90 L10 50 C10 20 30 8 50 6 L50 24 C36 28 30 38 30 50 L50 50 L50 90 Z M66 90 L66 50 C66 20 86 8 106 6 L106 24 C92 28 86 38 86 50 L106 50 L106 90 Z" fill={`${NAVY}22`} />
            </svg>
          </div>
          {lines.map((l, li) => (
            <div key={li} style={{position: 'absolute', left: 90, top: 470 + li * 130, width: 860, display: 'flex', flexWrap: 'wrap', gap: '0 18px'}}>
              {words.slice(l.r[0], l.r[1] + 1).map((w, k) => {
                const i = l.r[0] + k;
                const p = ramp(f, wt(i), wt(i) + 8);
                const key = /^(first|business)/i.test(w) && li >= 2;
                return (
                  <span key={i} style={{fontFamily: FONT, fontWeight: 800, fontSize: 74, lineHeight: 1.2, color: key ? GREEN : l.c, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, display: 'inline-block'}}>
                    {w}
                  </span>
                );
              })}
            </div>
          ))}
          <At at={end - 2} x={CX} y={1160}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#0B0F19', background: GOLD, borderRadius: 26, padding: '18px 48px 6px', boxShadow: LC.shadow, letterSpacing: 2, whiteSpace: 'nowrap'}}>BUSINESS FIRST</div>
          </At>
          <Sfx name="impact" at={end - 2} volume={0.16} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ 9 CLOSE (s11)
export const FlClose: React.FC = () => {
  const {f, at} = useBoard(11);
  const tA = at('देखाउने') - 6;
  const tB = at('सुधार्ने') - 6;
  const tEnd = at('हो', 1, {end: true});
  const brand = ramp(f, tEnd + 18, tEnd + 32);
  return (
    <AbsoluteFill>
      <Bg />
      <At at={2} x={CX} y={340}>
        <T s={60}>Finance को भूमिका</T>
      </At>
      <At at={tA} x={CX} y={620}>
        <Box w={760} pad="26px 30px 18px" style={{display: 'flex', alignItems: 'center', gap: 24, borderLeft: `14px solid ${SLATE}`, filter: `grayscale(${ramp(f, tB, tB + 10) * 0.6})`}}>
          <Ico3 name="chart" s={80} c={NAVY} />
          <div>
            <T s={50}>Reporting Performance</T>
            <T s={30} c={SLATE} w={700}>
              नतिजा देखाउने
            </T>
          </div>
        </Box>
      </At>
      <Arrow x1={CX} y1={730} x2={CX} y2={880} p={ramp(f, tB - 8, tB + 4)} c={GREEN} w={12} />
      <At at={tB} x={CX} y={1000}>
        <Box w={760} glow={1} accent={GREEN} pad="26px 30px 18px" style={{display: 'flex', alignItems: 'center', gap: 24, borderLeft: `14px solid ${GREEN}`}}>
          <Ico3 name="up" s={80} c={GREEN_D} />
          <div>
            <T s={50} c={GREEN_D}>
              Improving Performance
            </T>
            <T s={30} c={SLATE} w={700}>
              नतिजा सुधार्ने
            </T>
          </div>
        </Box>
      </At>
      <At at={tEnd - 4} x={CX} y={1260}>
        <Chip c={NAVY} s={34}>
          Growth Grantha • Finance Leadership
        </Chip>
      </At>
      <EndCard p={brand} />
      <Sfx name="ding" at={tB} volume={0.16} />
      <Sfx name="ding" at={tEnd + 20} volume={0.18} />
    </AbsoluteFill>
  );
};

export const LEADERSHIP_SCENES: Record<string, React.FC> = {
  'fl-deadline': FlDeadline,
  'fl-cost': FlCost,
  'fl-opp': FlOpp,
  'fl-leader': FlLeader,
  'fl-split': FlSplit,
  'fl-system': FlSystem,
  'fl-kpi': FlKpi,
  'fl-quote': FlQuote,
  'fl-close': FlClose,
};
