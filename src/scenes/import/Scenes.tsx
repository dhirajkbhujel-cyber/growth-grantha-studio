import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {EndCard} from '../../components/EndCard';
import {Logo} from '../../components/Logo';
import {At, ramp} from '../../components/story/kit';
import {Sfx} from '../../components/ui';
import {FONT, LC} from '../../theme';
import {AMBER, Arrow, Banner, Box, GREEN, GREEN_D, Ico, inr, Line, NAVY, RED, SLATE, T, useCount} from '../udharo/kit';
import {Icon2} from '../teloffer/Scenes';
import {useBoard} from '../emi/parts';

/**
 * IMPORT BUSINESS IN NEPAL - ib-* (11 boards, corporate white / navy / emerald / red-amber).
 * Every number comes from the model below; projects/import-business/model.py asserts the same figures.
 */
// ------------------------------------------------------------ financial model (one model, all scenes)
const CAP = 2500000;
const Q = 1000;
const FIXED = {emp: 360000, rent: 240000, mkt: 120000, adm: 60000};
const FIX = FIXED.emp + FIXED.rent + FIXED.mkt + FIXED.adm;
const landed = (inv = 1000000) => {
  const cv = inv + 100000 + 10000;
  const duty = cv * 0.15;
  const lc = cv + duty + 25000 + 30000;
  const vat = (cv + duty) * 0.13;
  return {inv, cv, duty, lc, vat, cash: lc + vat, unit: lc / Q};
};
const year = (cycles = 3, price = 1800, bd = 0.01, il = 0.01, inv = 1000000) => {
  const L = landed(inv);
  const rev = cycles * Q * price;
  const cogs = cycles * L.lc;
  const gp = rev - cogs;
  const pbt = gp - FIX - rev * bd - cogs * il;
  const tax = Math.max(0, pbt * 0.25);
  const pat = pbt - tax;
  return {rev, cogs, gp, bdv: rev * bd, ilv: cogs * il, pbt, tax, pat, roi: (pat / CAP) * 100, pre: (pbt / CAP) * 100};
};
const L0 = landed();
const B = year();
const GPU = 1800 - L0.unit;
const CM = 1800 - L0.unit - 18 - L0.unit * 0.01;
const BE = Math.ceil(FIX / CM);
const SENS = [
  {l: 'Annual cycles: 3 to 2', v: B.pbt - year(2).pbt},
  {l: 'Selling price decreases 5%', v: B.pbt - year(3, 1710).pbt},
  {l: 'Bad debt increases 1% to 5%', v: B.pbt - year(3, 1800, 0.05).pbt},
  {l: 'Supplier invoice increases 5%', v: B.pbt - year(3, 1800, 0.01, 0.01, 1050000).pbt},
  {l: 'Inventory loss increases 1% to 5%', v: B.pbt - year(3, 1800, 0.01, 0.05).pbt},
];
const ADV = year(2, 1700, 0.03, 0.03);
const FAV = year(4, 1850, 0.005, 0.005);
const pct = (v: number, d = 2) => `${v.toFixed(d)}%`;
const rs = (v: number) => `Rs. ${inr(v)}`;
const rs2 = (v: number) => `Rs. ${v.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

// ------------------------------------------------------------ look
const CX = 515;
const NAVY2 = '#2B4C86';
const NAVY3 = '#7C93BF';
const NAVY_SOFT = '#E8EEF8';
const Bg: React.FC = () => (
  <AbsoluteFill style={{background: '#FFFFFF'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(20,33,61,0.06) 1.5px, transparent 1.5px)', backgroundSize: '48px 48px', maskImage: 'linear-gradient(180deg, black 0%, transparent 35%, transparent 75%, black 100%)', WebkitMaskImage: 'linear-gradient(180deg, black 0%, transparent 35%, transparent 75%, black 100%)'}} />
  </AbsoluteFill>
);

/** section header: "04 / 11" chip + title */
const Sec: React.FC<{n: number; kicker: string; children: React.ReactNode; p?: number}> = ({n, kicker, children, p = 1}) => (
  <div style={{position: 'absolute', left: 80, top: 215, width: 830, opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 6}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#FFF', background: NAVY, borderRadius: 10, padding: '5px 14px 0'}}>{String(n).padStart(2, '0')} / 11</div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: SLATE}}>{kicker}</div>
    </div>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 62, color: NAVY, lineHeight: 1.15}}>{children}</div>
    <div style={{width: 120, height: 7, borderRadius: 4, background: GREEN, marginTop: 8}} />
  </div>
);

const Note: React.FC<{y: number; children: React.ReactNode; c?: string; o?: number; s?: number}> = ({y, children, c = SLATE, o = 1, s = 27}) => (
  <div style={{position: 'absolute', left: 80, top: y, width: 860, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: s, lineHeight: 1.3, color: c, opacity: o}}>{children}</div>
);

const Chip: React.FC<{c?: string; s?: number; solid?: boolean; children: React.ReactNode}> = ({c = NAVY, s = 30, solid, children}) => (
  <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: s, color: solid ? '#FFF' : c, background: solid ? c : `${c}12`, border: `2px solid ${c}50`, borderRadius: s * 0.5, padding: `${s * 0.22}px ${s * 0.55}px ${s * 0.06}px`, whiteSpace: 'nowrap'}}>{children}</div>
);

const Count: React.FC<{v: number; at: number; s?: number; c?: string; pre?: string; post?: string; dec?: number; dur?: number}> = ({v, at, s = 60, c = NAVY, pre = 'Rs. ', post = '', dec = 0, dur = 22}) => {
  const n = useCount(v, at, dur);
  const txt = dec ? n.toLocaleString('en-IN', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : inr(n);
  return (
    <T s={s} c={c} style={{fontVariantNumeric: 'tabular-nums'}}>
      {pre}
      {txt}
      {post}
    </T>
  );
};

type RowT = {l: string; v: string; at: number; kind?: 'row' | 'sub' | 'total' | 'cash' | 'neg'; tag?: React.ReactNode};
/** financial statement table: rows slide in at their cue; totals get a band */
const Table: React.FC<{rows: RowT[]; y: number; head?: [string, string]; rowH?: number; w?: number; s?: number; hi?: number}> = ({rows, y, head = ['Particulars', 'NPR'], rowH = 64, w = 880, s = 34, hi = -1}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: CX - w / 2, top: y, width: w}}>
      <Box w={w} pad="10px 0 10px" style={{overflow: 'hidden'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '8px 30px 2px', background: NAVY, margin: '-10px 0 6px'}}>
          <T s={28} c="#FFF">
            {head[0]}
          </T>
          <T s={28} c="#FFF">
            {head[1]}
          </T>
        </div>
        {rows.map((r, i) => {
          const p = ramp(f, r.at, r.at + 10);
          const tot = r.kind === 'total' || r.kind === 'cash' || r.kind === 'sub';
          const c = r.kind === 'total' ? GREEN_D : r.kind === 'cash' ? AMBER : r.kind === 'neg' ? '#B4413C' : NAVY;
          const glow = i === hi ? 0.5 + 0.5 * Math.sin(f / 5) : 0;
          return (
            <div
              key={r.l}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: rowH,
                padding: '0 30px',
                opacity: p,
                transform: `translateX(${(1 - p) * -40}px)`,
                background: r.kind === 'total' ? LC.emeraldSoft : r.kind === 'cash' ? '#FDF1DC' : r.kind === 'sub' ? NAVY_SOFT : 'transparent',
                borderTop: tot ? `2px solid ${c}40` : `1px dashed ${NAVY}18`,
                boxShadow: glow ? `inset 0 0 0 ${3 + glow * 3}px ${c}` : undefined,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <T s={s} c={tot ? c : NAVY} w={tot ? 800 : 700}>
                  {r.l}
                </T>
                {r.tag}
              </div>
              <T s={tot ? s + 4 : s} c={c} w={tot ? 800 : 700} style={{fontVariantNumeric: 'tabular-nums'}}>
                {r.v}
              </T>
            </div>
          );
        })}
      </Box>
    </div>
  );
};

const Stat: React.FC<{l: string; v: React.ReactNode; c?: string; w?: number; s?: number; hi?: boolean}> = ({l, v, c = NAVY, w = 280, s = 48, hi}) => (
  <Box w={w} pad="18px 16px 12px" glow={hi ? 1 : 0} accent={hi ? c : undefined} style={{textAlign: 'center', borderLeft: undefined, borderTop: `8px solid ${c}`}}>
    <T s={25} c={SLATE} w={700} style={{whiteSpace: 'normal', lineHeight: 1.15}}>
      {l}
    </T>
    <div style={{marginTop: 6}}>
      <T s={s} c={c}>
        {v}
      </T>
    </div>
  </Box>
);

// ============================================================ 01 HOOK (s01-s03)
export const IbHook: React.FC = () => {
  const {f, at, st} = useBoard(1);
  const figs = [
    {l: 'Purchase', v: 'Rs. 10,00,000', c: NAVY, t: null as number | null},
    {l: 'Sales', v: 'Rs. 18,00,000', c: NAVY2, t: st > 1 ? -60 : at('अठार') - 4},
    {l: 'Profit', v: 'Rs. 8,00,000?', c: GREEN, t: st > 1 ? -60 : at('आठ') - 4},
  ];
  const out = st === 3 ? 1 - ramp(f, 0, 10) : 1;
  const cross = st === 1 ? 0 : st === 2 ? ramp(f, 4, 16) : 1;
  const t3 = st === 3 ? f : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {out > 0 && (
        <AbsoluteFill style={{opacity: out}}>
          <At at={null} x={CX} y={330}>
            <div style={{textAlign: 'center'}}>
              <Chip c={NAVY}>IMPORT BUSINESS</Chip>
              <T s={76} style={{marginTop: 14}}>
                8 लाख नाफा पक्का?
              </T>
            </div>
          </At>
          {figs.map((g, i) => (
            <At key={g.l} at={g.t} x={CX} y={600 + i * 250} from="left">
              <Box w={820} pad="20px 40px 12px" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderLeft: `14px solid ${g.c}`}}>
                <T s={44} c={SLATE}>
                  {g.l}
                </T>
                <T s={76} c={g.c}>
                  {g.v}
                </T>
              </Box>
            </At>
          ))}
          {[
            {s: '−', y: 725, t: figs[1].t},
            {s: '=', y: 975, t: figs[2].t},
          ].map((o) => (
            <At key={o.s} at={o.t} x={CX} y={o.y}>
              <T s={64} c={SLATE}>
                {o.s}
              </T>
            </At>
          ))}
          {cross > 0 && (
            <>
              <Line d="M150 1000 L880 1100" p={cross} c={RED} w={16} len={740} />
              <Line d="M150 1100 L880 1000" p={ramp(cross, 0.4, 1)} c={RED} w={16} len={740} />
            </>
          )}
          {st >= 2 && (
            <At at={st > 2 ? -60 : at('धनी') - 4} x={CX} y={1260}>
              <Banner bg={AMBER} s={54}>
                सबै Importer धनी?
              </Banner>
            </At>
          )}
        </AbsoluteFill>
      )}
      {st === 3 && (
        <>
          <At at={6} x={CX} y={560} from="up">
            <div style={{textAlign: 'center'}}>
              <T s={104} c={NAVY} style={{letterSpacing: 2}}>
                IMPORT BUSINESS
              </T>
              <T s={104} c={GREEN_D} style={{letterSpacing: 2}}>
                IN NEPAL
              </T>
            </div>
          </At>
          <div style={{position: 'absolute', left: CX - 330 * ramp(t3, 12, 30), top: 720, width: 660 * ramp(t3, 12, 30), height: 8, borderRadius: 4, background: NAVY}} />
          {[
            {l: 'The Business', w: 'चल्छ', c: NAVY, i: <Ico name="bank" s={70} c={NAVY} />},
            {l: 'The Numbers', w: 'नाफा', c: GREEN_D, i: <Icon2 name="calc" s={70} c={GREEN_D} />},
            {l: 'The Risks', w: 'जोखिम', c: RED, i: <Ico name="warn" s={70} c={RED} />},
          ].map((c, i) => (
            <At key={c.l} at={at(c.w) - 4} x={CX} y={880 + i * 150} from="left">
              <Box w={640} pad="14px 30px 8px" style={{display: 'flex', alignItems: 'center', gap: 26, borderLeft: `12px solid ${c.c}`}}>
                {c.i}
                <T s={54} c={c.c}>
                  {c.l}
                </T>
              </Box>
            </At>
          ))}
          {['चल्छ', 'नाफा', 'जोखिम'].map((w) => (
            <Sfx key={w} name="pop" at={at(w) - 4} volume={0.12} />
          ))}
        </>
      )}
      {st === 1 && <Sfx name="pop" at={at('आठ') - 4} volume={0.14} />}
      {st === 2 && <Sfx name="impact" at={4} volume={0.18} />}
    </AbsoluteFill>
  );
};

// ============================================================ 02 INVESTMENT (s04-s05)
const ALLOC = [
  {l: 'First shipment funding', v: 15, c: NAVY},
  {l: 'Office & warehouse setup', v: 2, c: NAVY2},
  {l: 'Operating reserve', v: 2, c: NAVY3},
  {l: 'Marketing setup', v: 1, c: AMBER},
  {l: 'Working capital reserve', v: 5, c: GREEN},
];
export const IbInvest: React.FC = () => {
  const {f, at, st, prog} = useBoard(4);
  const a0 = st > 1 ? -200 : at('Company') - 14;
  const rowsO = st === 2 ? 1 - ramp(f, 0, 10) : 1;
  const checks = [
    {l: 'Market demand', w: 'माग'},
    {l: 'Competition', w: 'प्रतिस्पर्धा'},
    {l: 'Product quality', w: 'सामान'},
    {l: 'Supplier verification', w: 'Supplier'},
    {l: 'MOQ (minimum order)', w: 'छनोटबाट', off: 0},
    {l: 'Payment terms', w: 'छनोटबाट', off: 8},
    {l: 'Lead time', w: 'छनोटबाट', off: 16},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={2} kicker="Investment & Business Foundation" p={prog(1, 0, 12)}>
        पूँजी कहाँ लाग्छ?
      </Sec>
      <At at={st > 1 ? -60 : at('पच्चीस') - 6} x={CX} y={480}>
        <div style={{textAlign: 'center'}}>
          <T s={32} c={SLATE}>
            Initial Investment (own capital)
          </T>
          <Count v={CAP} at={st > 1 ? -60 : at('पच्चीस') - 6} s={96} />
        </div>
      </At>
      <div style={{position: 'absolute', left: CX - 440, top: 600, width: 880, display: 'flex', height: 64, borderRadius: 14, overflow: 'hidden', background: '#EEF1F6'}}>
        {ALLOC.map((s, i) => (
          <div key={s.l} style={{width: (880 * s.v * ramp(f, a0 + i * 8, a0 + i * 8 + 14)) / 25, height: '100%', background: s.c, borderRight: '3px solid #FFF'}} />
        ))}
      </div>
      {rowsO > 0 &&
        ALLOC.map((s, i) => (
          <div key={s.l} style={{position: 'absolute', left: CX - 420, top: 720 + i * 92, width: 840, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: rowsO * ramp(f, a0 + i * 8 + 6, a0 + i * 8 + 16)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 30, height: 30, borderRadius: 8, background: s.c}} />
              <T s={38} w={700}>
                {s.l}
              </T>
            </div>
            <T s={42} c={s.c === AMBER ? AMBER : s.c === GREEN ? GREEN_D : NAVY}>
              Rs. {s.v} lakh
            </T>
          </div>
        ))}
      {st === 1 && <Note y={1200} o={ramp(f, a0 + 50, a0 + 60)}>15 + 2 + 2 + 1 + 5 = Rs. 25 lakh</Note>}
      {st === 2 && (
        <>
          <At at={4} x={CX} y={730}>
            <T s={40} c={SLATE}>
              पहिलो अर्डरअघि: Business foundation
            </T>
          </At>
          {checks.map((c, i) => (
            <At key={c.l} at={at(c.w) - 6 + (c.off ?? 0)} x={CX - 420} y={820 + i * 84} anchor="left" from="left">
              <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
                <div style={{width: 54, height: 54, borderRadius: 27, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Ico name="check" s={38} c="#FFF" />
                </div>
                <T s={42}>{c.l}</T>
              </div>
            </At>
          ))}
          {checks.slice(0, 5).map((c) => (
            <Sfx key={c.l} name="tick" at={at(c.w) - 6} volume={0.1} />
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ 03 LEGAL & IMPORT MECHANISM (s06-s07)
export const IbLegal: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(6);
  const steps: {l: string; t: number; chips?: {l: string; t: number}[]}[] = [
    {l: 'Business Registration', t: on(1, 'दर्ता', 1, -6)},
    {l: 'PAN / VAT', t: on(1, 'प्यान', 1, -6)},
    {l: 'EXIM Code', t: on(1, 'एक्जिम', 1, -6)},
    {l: 'Product-specific Permit', t: on(1, 'अनुमति', 1, -6)},
    {l: 'Supplier Order', t: on(1, 'लिएपछि', 1, -4)},
    {l: 'Bank Payment', t: on(1, 'एलसी', 1, -6), chips: [{l: 'LC / TT', t: on(1, 'एलसी', 1, 2)}, {l: 'Foreign Exchange', t: on(1, 'विदेशी', 1, -4)}]},
    {l: 'Shipment', t: on(2, 'ढुवानी', 1, -6), chips: [{l: 'Insurance', t: on(2, 'बीमा', 1, -4)}]},
    {l: 'Customs Clearance', t: on(2, 'भन्सार', 1, -6), chips: [{l: 'HS Code', t: on(2, 'भन्सार', 1, 4)}]},
    {l: 'Warehouse', t: on(2, 'आउँछन्', 1, -6)},
  ];
  const y0 = 420;
  const gap = 108;
  const shown = steps.filter((s) => f >= s.t).length;
  const lineP = Math.max(0, shown - 1);
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={3} kicker="Legal & Import Mechanism" p={prog(1, 0, 12)}>
        आयात प्रक्रिया: चरणबद्ध
      </Sec>
      <div style={{position: 'absolute', left: 127, top: y0, width: 6, height: lineP * gap, background: `${NAVY}30`, borderRadius: 3}} />
      {steps.map((s, i) => (
        <React.Fragment key={s.l}>
          <At at={s.t} x={100} y={y0 + i * gap} anchor="left" from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 60, height: 60, borderRadius: 30, background: i === shown - 1 ? GREEN : NAVY, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 4, boxSizing: 'border-box'}}>{i + 1}</div>
              <T s={42}>{s.l}</T>
            </div>
          </At>
          {s.chips && (
            <div style={{position: 'absolute', right: 1080 - 945, top: y0 + i * gap - 26, display: 'flex', gap: 10}}>
              {s.chips.map((c) => (
                <div key={c.l} style={{opacity: ramp(f, c.t, c.t + 8), transform: `scale(${0.8 + 0.2 * ramp(f, c.t, c.t + 8)})`}}>
                  <Chip c={GREEN_D} s={28}>
                    {c.l}
                  </Chip>
                </div>
              ))}
            </div>
          )}
        </React.Fragment>
      ))}
      {st === 2 && (
        <At at={at('प्रक्रिया') - 4} x={CX} y={1395}>
          <Box w={880} pad="14px 22px 8px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Ico name="doc" s={54} c={NAVY} />
            <T s={30} c={NAVY} w={700}>
              Commercial Invoice • Packing List • Certificate of Origin
            </T>
          </Box>
        </At>
      )}
      {steps.map((s) => (s.t > 0 && s.t < 1e8 ? <Sfx key={s.l} name="tick" at={s.t} volume={0.08} /> : null))}
    </AbsoluteFill>
  );
};

// ============================================================ 04 LANDED COST (s08-s13)
export const IbLanded: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(8);
  const vatTag = st >= 6 ? (
    <div style={{opacity: ramp(f, st > 6 ? -60 : 4, st > 6 ? -50 : 14)}}>
      <Chip c={AMBER} s={22}>
        Recoverable
      </Chip>
    </div>
  ) : undefined;
  const rows: RowT[] = [
    {l: 'Supplier Invoice', v: inr(L0.inv), at: on(2, 'दस', 1, -4)},
    {l: 'Freight', v: inr(100000), at: on(3, 'ढुवानी', 1, -4)},
    {l: 'Insurance', v: inr(10000), at: on(3, 'बीमामा', 1, -2)},
    {l: 'Customs Value', v: inr(L0.cv), at: on(3, 'भन्सारमा', 1, -14), kind: 'sub'},
    {l: 'Customs Duty @15%', v: inr(L0.duty), at: on(3, 'भन्सारमा', 1, -2)},
    {l: 'Clearing Expenses', v: inr(25000), at: on(3, 'अन्य', 1, -4)},
    {l: 'Local Transportation', v: inr(30000), at: on(3, 'अन्य', 1, 6)},
    {l: 'Landed Cost', v: inr(L0.lc), at: on(4, 'Landed', 1, -4), kind: 'total'},
    {l: 'Import VAT @13%', v: inr(Math.round(L0.vat)), at: on(5, 'भ्याटसमेत', 1, -4), tag: vatTag},
    {l: 'Total Cash Required', v: inr(Math.round(L0.cash)), at: on(5, 'नगद', 1, -4), kind: 'cash'},
  ];
  const hi = st === 4 ? 7 : st === 5 ? 9 : -1;
  const unitP = st === 4 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={4} kicker="Actual Landed Cost" p={prog(1, 0, 12)}>
        वास्तविक लागत कति?
      </Sec>
      <Table rows={rows} y={410} rowH={62} hi={hi} />
      {st === 2 && (
        <At at={at('हजार') - 4} x={CX} y={1210}>
          <Chip c={NAVY} s={40}>
            1,000 units × Rs. 1,000 = Rs. 10,00,000
          </Chip>
        </At>
      )}
      {unitP > 0 && (
        <>
          <At at={at('Landed') + 4} x={CX - 300} y={1235}>
            <Stat l="Supplier cost / unit" v="Rs. 1,000" w={270} s={42} />
          </At>
          <At at={at('तेह्र')} x={CX} y={1235}>
            <Stat l="Landed cost / unit" v={rs2(L0.unit)} w={290} s={42} c={GREEN_D} />
          </At>
          <At at={at('पाँच') + 4} x={CX + 305} y={1235}>
            <Stat l="Cost increase" v={`+${pct((L0.unit / 1000 - 1) * 100)}`} w={270} s={46} c={RED} />
          </At>
        </>
      )}
      {st >= 5 && (
        <>
          <At at={on(5, 'नगद', 1, 4)} x={CX - 220} y={1225}>
            <Stat l="Inventory cost" v={rs(L0.lc)} w={420} s={44} c={GREEN_D} />
          </At>
          <At at={on(5, 'नगद', 1, 12)} x={CX + 220} y={1225}>
            <Stat l="Cash needed now" v={rs(Math.round(L0.cash))} w={420} s={44} c={AMBER} hi={st === 5} />
          </At>
          <At at={on(5, 'नगद', 1, 12)} x={CX} y={1225}>
            <div style={{width: 46, height: 46, borderRadius: 23, background: NAVY, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 4, boxSizing: 'border-box'}}>≠</div>
          </At>
        </>
      )}
      {st === 6 && (
        <Note y={1340} c={AMBER} s={30} o={ramp(f, 6, 16)}>
          Recoverable input VAT is not inventory cost, but requires cash funding.
        </Note>
      )}
      <Note y={1418} o={prog(2, 0, 10)} s={25}>
        Customs duty (15%) and VAT (13%) assumptions are illustrative.
      </Note>
      {rows.map((r) => (r.at > 0 && r.at < 1e8 ? <Sfx key={r.l} name="tick" at={r.at} volume={0.08} /> : null))}
      {st === 4 && <Sfx name="ding" at={at('Landed') - 4} volume={0.16} />}
    </AbsoluteFill>
  );
};

// ============================================================ 05 INVENTORY, PRICING & DISTRIBUTION (s14-s15)
export const IbPrice: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(14);
  const chainO = st === 2 ? 1 - ramp(f, 0, 10) : 1;
  const chain = [
    {l: 'Warehouse', i: <Ico name="box" s={64} c={NAVY} />},
    {l: 'Distributor', i: <Icon2 name="bus" s={64} c={NAVY} />},
    {l: 'Retailer', i: <Ico name="shop" s={64} c={NAVY} />},
    {l: 'Customer', i: <Ico name="user" s={64} c={GREEN_D} />},
  ];
  const kw = ['Quality check', 'Stock ageing', 'Reorder level', 'Dealer margin', 'Credit sales', 'Warranty'];
  const econ: RowT[] = [
    {l: 'Landed cost / unit', v: rs2(L0.unit), at: on(1, 'प्रतिथान', 1, -6)},
    {l: 'Selling price / unit (excl. VAT)', v: 'Rs. 1,800.00', at: on(1, 'अठार', 1, -4)},
    {l: 'Gross profit / unit', v: rs2(GPU), at: on(1, 'Gross', 1, -6), kind: 'total'},
    {l: 'Sales: 1,000 units', v: rs(18 * 100000), at: on(1, 'अठार', 2, -4), kind: 'sub'},
    {l: 'Gross Profit', v: rs(GPU * Q), at: on(1, 'Profit', 1, 0), kind: 'total'},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={5} kicker="Inventory, Pricing & Distribution" p={prog(1, 0, 12)}>
        बिक्री र Unit Economics
      </Sec>
      {chainO > 0 && (
        <AbsoluteFill style={{opacity: chainO}}>
          {chain.map((c, i) => (
            <At key={c.l} at={2 + i * 7} x={150 + i * 240} y={490}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 220}}>
                <div style={{width: 112, height: 112, borderRadius: 56, background: '#FFF', boxShadow: LC.shadow, border: `3px solid ${i === 3 ? GREEN : NAVY}30`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{c.i}</div>
                <T s={30}>{c.l}</T>
              </div>
            </At>
          ))}
          {[0, 1, 2].map((i) => (
            <Arrow key={i} x1={222 + i * 240} y1={470} x2={318 + i * 240} y2={470} p={ramp(f, 6 + i * 7, 14 + i * 7) * (st === 1 ? 1 : 1)} c={SLATE} w={6} />
          ))}
          <div style={{position: 'absolute', left: CX - 440, top: 625, width: 880, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 14px'}}>
            {kw.map((k, i) => (
              <div key={k} style={{opacity: st > 1 ? 1 : ramp(f, 26 + i * 5, 34 + i * 5)}}>
                <Chip c={NAVY} s={28}>
                  {k}
                </Chip>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
      {st === 2 && (
        <>
          <At at={at('Gross') - 6} x={CX - 220} y={520}>
            <Stat l="Gross Margin = GP ÷ Selling price" v={pct((GPU / 1800) * 100)} w={420} s={64} c={GREEN_D} hi />
          </At>
          <At at={at('Margin') + 6} x={CX + 220} y={520}>
            <Stat l="Markup = GP ÷ Landed cost" v={pct((GPU / L0.unit) * 100)} w={420} s={64} c={NAVY} />
          </At>
          <Note y={650} c={NAVY} s={30} o={ramp(f, at('Margin') + 14, at('Margin') + 24)}>
            Margin ≠ Markup: 468.50 ÷ 1,800 vs 468.50 ÷ 1,331.50
          </Note>
        </>
      )}
      <Table rows={econ} y={760} head={['Unit economics', 'NPR']} rowH={74} s={36} hi={st === 2 ? 4 : -1} />
      <Note y={1418} s={26}>
        All selling prices exclude VAT.
      </Note>
      {econ.map((r) => (r.at > 0 && r.at < 1e8 ? <Sfx key={r.l} name="tick" at={r.at} volume={0.08} /> : null))}
      {st === 2 && <Sfx name="ding" at={at('Gross') - 6} volume={0.16} />}
    </AbsoluteFill>
  );
};

// ============================================================ 06 WORKING CAPITAL TRAP (s16-s17)
const SEGS = [
  {l: 'Supplier preparation', d: 15, c: NAVY, w: 'पन्ध्र'},
  {l: 'Shipment & customs', d: 20, c: NAVY2, w: 'बीस'},
  {l: 'Inventory holding', d: 30, c: AMBER, w: 'तीस'},
  {l: 'Receivable collection', d: 45, c: RED, w: 'पैँतालीस'},
];
export const IbCycle: React.FC = () => {
  const {f, at, st, prog} = useBoard(16);
  const loopO = st === 2 ? 1 - ramp(f, 0, 10) : 1;
  const nodes = [
    {l: 'Cash', x: CX, y: 560, c: GREEN_D},
    {l: 'Goods in Transit', x: CX + 260, y: 800, c: NAVY},
    {l: 'Inventory', x: CX, y: 1040, c: AMBER},
    {l: 'Receivables', x: CX - 260, y: 800, c: RED},
  ];
  const W = 860;
  let acc = 0;
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={6} kicker="Working Capital Trap" p={prog(1, 0, 12)}>
        नाफा ≠ नगद
      </Sec>
      {loopO > 0 && st === 1 && (
        <AbsoluteFill style={{opacity: loopO}}>
          {nodes.map((n, i) => {
            const m = nodes[(i + 1) % 4];
            const p = ramp(f, 8 + i * 8, 18 + i * 8);
            const dx = m.x - n.x;
            const dy = m.y - n.y;
            return <Arrow key={n.l} x1={n.x + dx * 0.28} y1={n.y + dy * 0.28} x2={n.x + dx * 0.72} y2={n.y + dy * 0.72} p={p} c={SLATE} w={7} />;
          })}
          {nodes.map((n, i) => (
            <At key={n.l} at={2 + i * 8} x={n.x} y={n.y}>
              <Banner bg={n.c} s={38}>
                {n.l}
              </Banner>
            </At>
          ))}
          <At at={at('चुनौती') - 4} x={CX} y={800}>
            <div style={{textAlign: 'center'}}>
              <Ico name="clock" s={90} c={AMBER} />
              <T s={34} c={AMBER}>
                Cash locked
              </T>
            </div>
          </At>
          <At at={at('बाँकी') - 4} x={CX} y={1250}>
            <div style={{textAlign: 'center'}}>
              <T s={28} c={SLATE}>
                Funded by
              </T>
              <div style={{display: 'flex', gap: 10, marginTop: 8}}>
                {['Own Capital', 'Bank Finance', 'Supplier Credit', 'Customer Advance'].map((l) => (
                  <Chip key={l} c={NAVY} s={26}>
                    {l}
                  </Chip>
                ))}
              </div>
            </div>
          </At>
        </AbsoluteFill>
      )}
      {st === 2 && (
        <>
          <div style={{position: 'absolute', left: CX - W / 2, top: 450, width: W, height: 80, borderRadius: 16, background: '#EEF1F6', overflow: 'hidden', display: 'flex'}}>
            {SEGS.map((s) => {
              const t = at(s.w) - 6;
              return <div key={s.l} style={{width: ((W * s.d) / 110) * ramp(f, t, t + 14), height: '100%', background: s.c, borderRight: '3px solid #FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 30, paddingTop: 4, boxSizing: 'border-box', overflow: 'hidden'}}>{s.d}d</div>;
            })}
          </div>
          {[0, 15, 35, 65, 110].map((d, i) => (
            <div key={d} style={{position: 'absolute', left: CX - W / 2 + (W * d) / 110 - 40, width: 80, top: 540, textAlign: 'center', opacity: i === 0 ? 1 : ramp(f, at(SEGS[i - 1].w) + 4, at(SEGS[i - 1].w) + 12)}}>
              <T s={24} c={SLATE} w={700}>
                Day {d}
              </T>
            </div>
          ))}
          {SEGS.map((s, i) => {
            acc += s.d;
            return (
              <At key={s.l} at={at(s.w) - 2} x={CX - 400} y={640 + i * 78} anchor="left" from="left">
                <div style={{display: 'flex', alignItems: 'center', gap: 18, width: 800, justifyContent: 'space-between'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                    <div style={{width: 28, height: 28, borderRadius: 7, background: s.c}} />
                    <T s={38} w={700}>
                      {s.l}
                    </T>
                  </div>
                  <T s={40} c={s.c}>
                    {s.d} days
                  </T>
                </div>
              </At>
            );
          })}
          <At at={at('लगानी') - 4} x={CX} y={1010}>
            <Box w={820} accent={RED} pad="16px 30px 10px" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <T s={40}>Capital locked per cycle</T>
              <T s={66} c={RED}>
                {acc} days
              </T>
            </Box>
          </At>
          <At at={at('सय') - 8} x={CX} y={1160}>
            <T s={44}>365 ÷ 110 = {(365 / 110).toFixed(2)} potential rotations / year</T>
          </At>
          <At at={at('सय') + 4} x={CX} y={1250}>
            <Chip c={GREEN_D} s={34}>
              Conservative assumption: 3 completed cycles a year
            </Chip>
          </At>
          <At at={at('सय') + 16} x={CX} y={1360}>
            <Banner bg={NAVY} s={44}>
              Profitability ≠ Liquidity
            </Banner>
          </At>
          {SEGS.map((s) => (
            <Sfx key={s.l} name="tick" at={at(s.w) - 6} volume={0.1} />
          ))}
          <Sfx name="impact" at={at('लगानी') - 4} volume={0.14} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ 07 ANNUAL P&L (s18-s19)
export const IbPnl: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(18);
  const neg = (v: number) => `(${inr(v)})`;
  const rows: RowT[] = [
    {l: 'Annual Revenue', v: inr(B.rev), at: on(1, 'चौवन्न', 1, -4)},
    {l: 'Cost of Goods Sold', v: neg(B.cogs), at: on(1, 'चौवन्न', 1, 10), kind: 'neg'},
    {l: 'Gross Profit', v: inr(B.gp), at: on(1, 'चौध', 1, -4), kind: 'sub'},
    {l: 'Employee Expenses', v: neg(FIXED.emp), at: on(2, 'कर्मचारी', 1, -4), kind: 'neg'},
    {l: 'Rent (warehouse/office)', v: neg(FIXED.rent), at: on(2, 'गोदाम', 1, -4), kind: 'neg'},
    {l: 'Marketing', v: neg(FIXED.mkt), at: on(2, 'मार्केटिङ', 1, -4), kind: 'neg'},
    {l: 'Administration & Depreciation', v: neg(FIXED.adm), at: on(2, 'प्रशासनिक', 1, -4), kind: 'neg'},
    {l: 'Bad Debt Allowance (1%)', v: neg(B.bdv), at: on(2, 'नउठ्ने', 1, -4), kind: 'neg'},
    {l: 'Inventory Loss Allowance (1%)', v: neg(Math.round(B.ilv)), at: on(2, 'स्टकको', 1, -4), kind: 'neg'},
    {l: 'Profit Before Tax', v: inr(Math.round(B.pbt)), at: on(2, 'करअघिको', 1, -4), kind: 'total'},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={7} kicker="Annual Profitability" p={prog(1, 0, 12)}>
        वार्षिक नाफा-नोक्सान
      </Sec>
      <At at={st > 1 ? -60 : 4} x={CX} y={440}>
        <Chip c={NAVY} s={32}>
          3 cycles × 1,000 units × Rs. 1,800
        </Chip>
      </At>
      <Table rows={rows} y={510} rowH={70} s={33} hi={st === 2 && f > at('करअघिको') ? 9 : st === 1 && f > at('चौध') ? 2 : -1} />
      <Note y={1300} o={prog(2, 0, 10)} s={26}>
        Bad debt 1% of sales • Inventory loss 1% of COGS
      </Note>
      <Note y={1345} o={prog(2, 0, 10)} s={26}>
        Equity financed: no bank interest in this model.
      </Note>
      {rows.map((r) => (r.at > 0 && r.at < 1e8 ? <Sfx key={r.l} name="tick" at={r.at} volume={0.08} /> : null))}
      {st === 2 && <Sfx name="ding" at={at('करअघिको') - 4} volume={0.16} />}
    </AbsoluteFill>
  );
};

// ============================================================ 08 RETURN & BREAK-EVEN (s20-s21)
export const IbRoi: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(20);
  const neg = (v: number) => `(${inr(v)})`;
  const o1 = st === 2 ? 1 - ramp(f, 0, 10) : 1;
  const rows: RowT[] = [
    {l: 'Profit Before Tax', v: inr(Math.round(B.pbt)), at: 2},
    {l: 'Illustrative Income Tax @25%', v: neg(Math.round(B.tax)), at: at('पच्चीस') - 4, kind: 'neg'},
    {l: 'Profit After Tax', v: inr(Math.round(B.pat)), at: at('खुद') - 4, kind: 'total'},
  ];
  const kpis = [
    {l: 'Gross Margin', v: pct((B.gp / B.rev) * 100), c: GREEN_D, t: on(2, 'छब्बीस', 1, -4)},
    {l: 'Net Profit Margin', v: pct((B.pat / B.rev) * 100), c: NAVY, t: on(2, 'Gross', 1, 2)},
    {l: 'Pre-tax ROI', v: pct(B.pre), c: NAVY, t: on(2, 'लगानीमा', 1, -2)},
    {l: 'Post-tax ROI', v: pct(B.roi), c: GREEN_D, t: on(2, 'सोह्र', 1, -4)},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={8} kicker="Return & Break-even" p={prog(1, 0, 12)}>
        लगानीमा वास्तविक Return
      </Sec>
      {st === 1 && o1 > 0 && (
        <>
          <Table rows={rows} y={470} rowH={84} s={38} hi={f > at('खुद') ? 2 : -1} />
          <At at={at('चार') - 2} x={CX} y={900}>
            <div style={{textAlign: 'center'}}>
              <T s={34} c={SLATE}>
                Annual Net Profit
              </T>
              <Count v={Math.round(B.pat)} at={at('चार') - 2} s={110} c={GREEN_D} />
            </div>
          </At>
          <Note y={1100} o={ramp(f, at('खुद'), at('खुद') + 10)}>
            ≈ 4 लाख (करिब)
          </Note>
        </>
      )}
      {st === 2 && (
        <>
          {kpis.map((k, i) => (
            <At key={k.l} at={k.t} x={CX - 220 + (i % 2) * 440} y={470 + Math.floor(i / 2) * 200}>
              <Stat l={k.l} v={k.v} c={k.c} w={420} s={66} hi={i === 3} />
            </At>
          ))}
          <At at={at('पच्चीस') - 4} x={CX} y={900} from="up">
            <T s={36} c={SLATE}>
              ROI = Annual Net Profit ÷ Initial Investment × 100
            </T>
          </At>
          <At at={at('लगानीमा') + 4} x={CX} y={975} from="up">
            <T s={46}>
              Rs. {inr(Math.round(B.pat))} ÷ Rs. {inr(CAP)} × 100 = <span style={{color: GREEN_D}}>{pct(B.roi)}</span>
            </T>
          </At>
          {[
            {l: 'Break-even quantity', v: `${inr(BE)} units`},
            {l: 'Break-even revenue', v: `Rs. ${((BE * 1800) / 100000).toFixed(2)} lakh`},
            {l: 'Margin of safety', v: `${(((3000 - BE) / 3000) * 100).toFixed(1)}%`},
          ].map((s, i) => (
            <At key={s.l} at={at('Return') + i * 6} x={CX - 300 + i * 300} y={1170}>
              <Stat l={s.l} v={s.v} w={285} s={40} c={i === 2 ? GREEN_D : NAVY} />
            </At>
          ))}
          <Note y={1300} o={ramp(f, at('Return') + 10, at('Return') + 20)} s={25}>
            Break-even: Rs. {inr(FIX)} fixed costs ÷ Rs. {CM.toFixed(2)} contribution per unit
          </Note>
          {kpis.map((k) => (
            <Sfx key={k.l} name="pop" at={k.t} volume={0.1} />
          ))}
          <Sfx name="ding" at={at('सोह्र') - 4} volume={0.16} />
        </>
      )}
      <Note y={1395} s={25} o={prog(1, 10, 20)}>
        Illustrative 25% income tax. Educational model, not a guaranteed return.
      </Note>
    </AbsoluteFill>
  );
};

// ============================================================ 09 RISK SENSITIVITY (s22-s25)
export const IbRisk: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(22);
  const end = st === 4 ? at('घुम्यो') + 14 : 0;
  const ts = [on(4, 'तीनपटक', 1, -4), on(2, 'पाँच', 1, -4), on(3, 'नउठ्ने', 1, -4), st === 4 ? end + 6 : st > 4 ? -60 : 1e9, st === 4 ? end + 16 : st > 4 ? -60 : 1e9];
  const max = SENS[0].v;
  const PX = 560;
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={9} kicker="Risk Sensitivity" p={prog(1, 0, 12)}>
        जोखिमले नाफा कति घटाउँछ?
      </Sec>
      <At at={st > 1 ? -60 : 6} x={CX} y={445}>
        <Chip c={NAVY} s={30}>
          Base pre-tax profit: {rs(Math.round(B.pbt))} • reduction shown per risk
        </Chip>
      </At>
      {SENS.map((s, i) => {
        const y = 530 + i * 160;
        const p = ramp(f, ts[i], ts[i] + 18);
        const big = i === 0 && p > 0.9;
        return (
          <div key={s.l} style={{position: 'absolute', left: 90, top: y, width: 860, opacity: (st > 1 ? 1 : ramp(f, 4 + i * 3, 12 + i * 3)) * (p > 0 ? 1 : 0.45)}}>
            <T s={34} c={p > 0 ? NAVY : SLATE} w={700}>
              {s.l}
            </T>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 8}}>
              <div style={{width: PX + 6, height: 56, borderRadius: 12, background: '#F1F3F7', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, top: 0, height: 56, width: (PX * s.v * p) / max, borderRadius: 12, background: i === 0 ? RED : i < 3 ? '#E5735F' : '#EE9A86', boxShadow: big ? `0 0 0 ${3 + 3 * Math.sin(f / 5)}px ${RED}40` : undefined}} />
              </div>
              <T s={38} c={RED} style={{opacity: ramp(f, ts[i] + 8, ts[i] + 18), fontVariantNumeric: 'tabular-nums'}}>
                − {rs(Math.round(s.v))}
              </T>
            </div>
          </div>
        );
      })}
      {st === 4 && (
        <At at={at('घुम्यो')} x={760} y={520}>
          <Chip c={RED} s={30} solid>
            LARGEST RISK
          </Chip>
        </At>
      )}
      <Note y={1340} s={25} o={prog(1, 10, 20)}>
        Each risk calculated independently; all other assumptions held constant.
      </Note>
      {st >= 2 && st <= 4 && <Sfx name="impact" at={ts[st === 2 ? 1 : st === 3 ? 2 : 0]} volume={0.12} />}
    </AbsoluteFill>
  );
};

// ============================================================ 10 RISK VS RETURN (s26)
export const IbScen: React.FC = () => {
  const {f, at} = useBoard(26);
  const cards = [
    {n: 'Adverse', c: RED, rows: ['2 annual cycles', 'Price: Rs. 1,700', 'Bad debt: 3%', 'Inventory loss: 3%'], rl: 'Annual loss', r: `(${inr(Math.round(-ADV.pbt))})`, roi: ADV.roi, t: at('विभिन्न') - 4, tr: at('नौ') - 4},
    {n: 'Base', c: NAVY, rows: ['3 annual cycles', 'Price: Rs. 1,800', 'Bad debt: 1%', 'Inventory loss: 1%'], rl: 'Net profit', r: inr(Math.round(B.pat)), roi: B.roi, t: 2, tr: 10},
    {n: 'Favourable', c: GREEN_D, rows: ['4 annual cycles', 'Price: Rs. 1,850', 'Bad debt: 0.5%', 'Inventory loss: 0.5%'], rl: 'Net profit', r: inr(Math.round(FAV.pat)), roi: FAV.roi, t: at('अनुकूल') - 4, tr: at('सैँतीस') - 4},
  ];
  const base = 1150;
  const k = 4.2;
  return (
    <AbsoluteFill>
      <Bg />
      <Sec n={10} kicker="Risk vs Return" p={ramp(f, 0, 12)}>
        तीन परिदृश्य
      </Sec>
      {cards.map((c, i) => (
        <At key={c.n} at={c.t} x={200 + i * 310} y={630} from="up">
          <Box w={290} pad="0 0 14px" style={{overflow: 'hidden', borderTop: `2px solid ${c.c}44`}}>
            <div style={{background: c.c, padding: '10px 0 2px', textAlign: 'center'}}>
              <T s={34} c="#FFF">
                {c.n}
              </T>
            </div>
            <div style={{padding: '10px 18px 0'}}>
              {c.rows.map((r) => (
                <T key={r} s={26} c={SLATE} w={700} style={{padding: '4px 0 0'}}>
                  {r}
                </T>
              ))}
              <div style={{borderTop: `2px dashed ${NAVY}22`, marginTop: 10, paddingTop: 8}}>
                <T s={24} c={SLATE} w={700}>
                  {c.rl}
                </T>
                <T s={32} c={c.c} style={{fontVariantNumeric: 'tabular-nums'}}>
                  Rs. {c.r}
                </T>
                <T s={46} c={c.c} style={{marginTop: 4}}>
                  ROI {c.roi < 0 ? '−' : ''}
                  {pct(Math.abs(c.roi))}
                </T>
              </div>
            </div>
          </Box>
        </At>
      ))}
      <div style={{position: 'absolute', left: 60, top: base, width: 900, height: 4, background: '#CBD5E1'}} />
      {cards.map((c, i) => {
        const p = ramp(f, c.tr, c.tr + 16);
        const h = Math.abs(c.roi) * k * p;
        const x = 200 + i * 310 - 70;
        return (
          <React.Fragment key={c.n}>
            <div style={{position: 'absolute', left: x, top: c.roi < 0 ? base + 4 : base - h, width: 140, height: h, background: c.c, borderRadius: c.roi < 0 ? '0 0 10px 10px' : '10px 10px 0 0'}} />
            <div style={{position: 'absolute', left: x - 30, width: 200, textAlign: 'center', top: c.roi < 0 ? base + 10 + h : base - h - 50, opacity: p}}>
              <T s={34} c={c.c}>
                {c.roi < 0 ? '−' : '+'}
                {pct(Math.abs(c.roi))}
              </T>
            </div>
          </React.Fragment>
        );
      })}
      <Note y={1310} s={24} o={ramp(f, 20, 30)}>
        Same capital, landed cost per unit and fixed expenses in all scenarios.
      </Note>
      <Note y={1350} s={24} o={ramp(f, at('अनुकूल'), at('अनुकूल') + 10)}>
        Favourable case needs an average capital cycle of ~91 days or less.
      </Note>
      <Note y={1390} s={27} c={RED} o={ramp(f, 20, 30)}>
        Scenario outcomes, not guaranteed returns.
      </Note>
      <Sfx name="impact" at={at('नौ') - 4} volume={0.12} />
      <Sfx name="ding" at={at('सैँतीस') - 4} volume={0.16} />
    </AbsoluteFill>
  );
};

// ============================================================ 11 CONCLUSION (s27-s32)
const CYCLE = ['CAPITAL', 'IMPORT', 'INVENTORY', 'SALES', 'COLLECTION', 'REINVESTMENT'];
const CycleRing: React.FC<{cx: number; cy: number; r: number; at: number; label?: React.ReactNode}> = ({cx, cy, r, at, label}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 30);
  const dot = (f - at) / 60;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={`${NAVY}22`} strokeWidth={10} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={GREEN} strokeWidth={10} strokeDasharray={`${2 * Math.PI * r * p} 9999`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
        {p >= 1 && <circle cx={cx + Math.sin(dot) * r} cy={cy - Math.cos(dot) * r} r={14} fill={GREEN_D} />}
      </svg>
      {CYCLE.map((l, i) => {
        const a = (i / CYCLE.length) * Math.PI * 2;
        return (
          <At key={l} at={at + i * 5} x={cx + Math.sin(a) * r} y={cy - Math.cos(a) * r}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#FFF', background: i === 0 || i === 5 ? GREEN_D : NAVY, borderRadius: 22, padding: '8px 18px 2px', boxShadow: LC.shadow, whiteSpace: 'nowrap'}}>{l}</div>
          </At>
        );
      })}
      {label && (
        <At at={at + 30} x={cx} y={cy}>
          {label}
        </At>
      )}
    </>
  );
};

export const IbClose: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(27);
  const ctrls = [
    {l: 'Supplier Management', w: 'Supplier'},
    {l: 'Inventory Control', w: 'Inventory'},
    {l: 'Pricing', w: 'Pricing'},
    {l: 'Credit Management', w: 'Dealer'},
    {l: 'Accounting & ERP', w: 'Accounting'},
    {l: 'Tax Compliance', w: 'Tax'},
    {l: 'Cash Flow Monitoring', w: 'Cash'},
    {l: 'Internal Control', w: 'महत्वपूर्ण'},
  ];
  const tEnd = st === 6 ? at('तर्कसहित', 1, {end: true}) : 0;
  const brand = st === 6 ? ramp(f, tEnd + 45, tEnd + 60) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {st === 1 && (
        <>
          <Sec n={11} kicker="Conclusion" p={ramp(f, 0, 12)}>
            सफलताको नियन्त्रण प्रणाली
          </Sec>
          <CycleRing cx={CX} cy={700} r={215} at={2} />
          {ctrls.map((c, i) => (
            <At key={c.l} at={at(c.w) - 4} x={CX - 222 + (i % 2) * 444} y={1040 + Math.floor(i / 2) * 92}>
              <Box w={428} pad="12px 14px 6px" style={{display: 'flex', alignItems: 'center', gap: 12, borderLeft: `8px solid ${GREEN}`}}>
                <Ico name="check" s={34} c={GREEN_D} />
                <T s={31}>{c.l}</T>
              </Box>
            </At>
          ))}
          {ctrls.map((c) => (
            <Sfx key={c.l} name="tick" at={at(c.w) - 4} volume={0.08} />
          ))}
        </>
      )}
      {st >= 2 && st <= 4 && (
        <>
          <At at={on(2, undefined, 1, 2)} x={CX} y={420}>
            <Banner bg={NAVY} s={66}>
              याद राख्नुहोस्
            </Banner>
          </At>
          {[
            {a: 'धेरै बिक्री', b: 'धेरै नाफा', s: 3, w: 'नाफा'},
            {a: 'नाफा', b: 'नगद', s: 4, w: 'नगद'},
          ].map((r, i) => (
            <At key={r.a} at={on(r.s, undefined, 1, 2)} x={CX} y={720 + i * 330} from="up">
              <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
                <Box w={360} pad="30px 20px 22px" style={{textAlign: 'center', borderTop: `10px solid ${NAVY}`}}>
                  <T s={56}>{r.a}</T>
                </Box>
                <div style={{width: 90, height: 90, borderRadius: 45, background: RED, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 6, boxSizing: 'border-box'}}>≠</div>
                <Box w={360} pad="30px 20px 22px" style={{textAlign: 'center', borderTop: `10px solid ${GREEN}`}}>
                  <T s={56} c={GREEN_D}>
                    {r.b}
                  </T>
                </Box>
              </div>
            </At>
          ))}
          {st === 3 && <Sfx name="pop" at={2} volume={0.14} />}
          {st === 4 && <Sfx name="pop" at={2} volume={0.14} />}
        </>
      )}
      {st === 5 && (
        <>
          <CycleRing
            cx={CX}
            cy={720}
            r={250}
            at={2}
            label={
              <div style={{textAlign: 'center'}}>
                <T s={36} c={SLATE}>
                  Capital
                </T>
                <T s={50}>Rotation</T>
              </div>
            }
          />
          {[
            {l: 'छिटो', w: 'छिटो', c: NAVY},
            {l: 'सुरक्षित', w: 'सुरक्षित', c: AMBER},
            {l: 'नाफासहित', w: 'नाफासहित', c: GREEN_D},
          ].map((c, i) => (
            <At key={c.l} at={at(c.w) - 4} x={CX - 300 + i * 300} y={1150}>
              <Banner bg={c.c} s={52}>
                {c.l}
              </Banner>
            </At>
          ))}
          <At at={at('जोखिम') - 4} x={CX} y={1290}>
            <Chip c={RED} s={34}>
              जोखिम नियन्त्रण गर्दै
            </Chip>
          </At>
        </>
      )}
      {st === 6 && (
        <>
          <At at={2} x={CX} y={400}>
            <Logo size={190} />
          </At>
          {[
            {l: 'CONTROL RISK.', c: RED},
            {l: 'ROTATE CAPITAL.', c: NAVY},
            {l: 'GENERATE PROFIT.', c: GREEN_D},
          ].map((r, i) => (
            <At key={r.l} at={6 + i * 8} x={CX} y={610 + i * 100} from="up">
              <T s={80} c={r.c}>
                {r.l}
              </T>
            </At>
          ))}
          <At at={at('व्यापार') - 4} x={CX} y={960}>
            <div style={{textAlign: 'center'}}>
              <T s={46} c={NAVY}>
                Growth Grantha
              </T>
              <T s={40} c={GREEN_D}>
                व्यापार र वित्त, तथ्य र तर्कसहित।
              </T>
            </div>
          </At>
          <At at={at('व्यापार') + 6} x={CX} y={1230}>
            <Box w={880} pad="16px 26px 12px" style={{textAlign: 'center', background: '#F8FAFC'}}>
              <T s={25} c={SLATE} w={600} style={{whiteSpace: 'normal', lineHeight: 1.3}}>
                Illustrative financial model for educational purposes. Actual customs duties, taxes, operating costs, demand, risks and returns vary by product and business conditions. Excise duty, advance income tax and other product-specific levies are excluded.
              </T>
              <T s={28} c={RED} style={{marginTop: 4}}>
                No guaranteed returns.
              </T>
            </Box>
          </At>
          <EndCard p={brand} />
          <Sfx name="ding" at={6} volume={0.16} />
          <Sfx name="ding" at={tEnd + 47} volume={0.18} />
        </>
      )}
    </AbsoluteFill>
  );
};

export const IMPORT_SCENES: Record<string, React.FC> = {
  'ib-hook': IbHook,
  'ib-invest': IbInvest,
  'ib-legal': IbLegal,
  'ib-landed': IbLanded,
  'ib-price': IbPrice,
  'ib-cycle': IbCycle,
  'ib-pnl': IbPnl,
  'ib-roi': IbRoi,
  'ib-risk': IbRisk,
  'ib-scen': IbScen,
  'ib-close': IbClose,
};
