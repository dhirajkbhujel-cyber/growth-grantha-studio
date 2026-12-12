import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {EndCard} from '../../components/EndCard';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {FONT} from '../../theme';
import {Ico, inr} from '../udharo/kit';
import {useBoard} from '../emi/parts';

/**
 * The Economics Behind VAT Credit - vt-* (8 boards). Documentary tone: Growth Grantha dark navy + gold, white type, slow fades, no SFX.
 * Example: car Rs. 50,00,000 + VAT 13% = 6,50,000; 40% creditable = 2,60,000; 60% not = 3,90,000 -> asset cost 53,90,000.
 * The 40% cap rationale is presented as an economic interpretation only.
 */
const CX = 515;
// Growth Grantha theme: deep navy background, gold accents, white type; emerald = benefit, red = cost
const NAVY = '#F4F6FB'; // primary ink on navy
const GOLD = '#E2B54A';
const INK2 = '#C9D3E3';
const SLATE = '#93A3BC';
const GREEN = '#10B981';
const GREEN_D = '#34D399';
const RED = '#F05252';
const CARD = '#0E1D38';
const DARK = '#0A1224';
const LINE = 'rgba(255,255,255,0.10)';
const DSH = '0 18px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06)';
const LC = {shadow: DSH};
const T: React.FC<{s?: number; c?: string; w?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 44, c = NAVY, w = 800, style, children}) => (
  <div style={{fontFamily: FONT, fontSize: s, color: c, fontWeight: w, lineHeight: 1.2, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Box: React.FC<{w: number; h?: number; accent?: string; pad?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({w, h, accent, pad = '26px 34px 20px', style, children}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: CARD, borderRadius: 22, padding: pad, boxShadow: DSH, border: `1.5px solid ${accent ? `${accent}66` : 'rgba(226,181,74,0.22)'}`, fontFamily: FONT, ...style}}>
    {children}
  </div>
);
const BASE = 5000000;
const VAT = BASE * 0.13;
const REC = VAT * 0.4;
const NREC = VAT - REC;

const Bg: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 28%, #12305E 0%, #0A1B3A 50%, #050D1E 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 90% 5%, rgba(226,181,74,0.14) 0%, rgba(0,0,0,0) 36%)'}} />
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`, backgroundSize: '96px 96px', opacity: 0.35, maskImage: 'radial-gradient(ellipse at 50% 45%, transparent 40%, black 100%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, transparent 40%, black 100%)'}} />
  </AbsoluteFill>
);

/** calm reveal: fade + 18px rise, no spring */
const F: React.FC<{at: number | null; x: number; y: number; out?: number; dur?: number; anchor?: 'center' | 'left'; style?: React.CSSProperties; children: React.ReactNode}> = ({at, x, y, out, dur = 16, anchor = 'center', style, children}) => {
  const f = useCurrentFrame();
  const p = at === null ? 1 : interpolate(f, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const o = out !== undefined ? 1 - ramp(f, out, out + 12) : 1;
  if (p <= 0.001 || o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `${anchor === 'left' ? 'translate(0, -50%)' : 'translate(-50%, -50%)'} translateY(${(1 - p) * 18}px)`, opacity: p * o, ...style}}>{children}</div>
  );
};

const Kicker: React.FC<{children: React.ReactNode; title?: React.ReactNode; p?: number; y?: number}> = ({children, title, p = 1, y = 230}) => (
  <div style={{position: 'absolute', left: 80, top: y, width: 840, opacity: p}}>
    <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: GOLD, letterSpacing: 3}}>{children}</div>
    {title && <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, color: NAVY, lineHeight: 1.15, marginTop: 6}}>{title}</div>}
    <div style={{width: 90 * p, height: 4, background: GOLD, marginTop: 12}} />
  </div>
);

const Tag: React.FC<{c?: string; s?: number; solid?: boolean; children: React.ReactNode}> = ({c = NAVY, s = 28, solid, children}) => (
  <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 700, fontSize: s, color: solid ? DARK : c, background: solid ? c : `${c}0F`, border: `1.5px solid ${c}40`, borderRadius: 8, padding: `${s * 0.22}px ${s * 0.5}px ${s * 0.08}px`, whiteSpace: 'nowrap'}}>{children}</div>
);

// ------------------------------------------------------------ vehicles (side view, flat-realistic)
const Wheel: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#14171C" />
    <circle cx={x} cy={y} r={r * 0.62} fill="url(#rim)" stroke="#8C96A5" strokeWidth={2} />
    {[0, 1, 2, 3, 4].map((i) => {
      const a = (i / 5) * Math.PI * 2;
      return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * r * 0.55} y2={y + Math.sin(a) * r * 0.55} stroke="#7A8494" strokeWidth={4} />;
    })}
    <circle cx={x} cy={y} r={r * 0.16} fill="#5B6575" />
  </g>
);
const Defs: React.FC = () => (
  <defs>
    <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#F1F3F6" />
      <stop offset="0.55" stopColor="#C3CBD7" />
      <stop offset="1" stopColor="#8D98AA" />
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#3A5078" />
      <stop offset="1" stopColor="#142545" />
    </linearGradient>
    <radialGradient id="rim">
      <stop offset="0" stopColor="#E7EBF0" />
      <stop offset="1" stopColor="#AAB3C0" />
    </radialGradient>
    <linearGradient id="box" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#F4F6F9" />
      <stop offset="1" stopColor="#D9DFE7" />
    </linearGradient>
  </defs>
);
export const Car: React.FC<{w?: number}> = ({w = 460}) => (
  <svg width={w} height={w * 0.38} viewBox="0 0 520 196">
    <Defs />
    <ellipse cx={262} cy={178} rx={240} ry={10} fill="rgba(0,0,0,0.35)" />
    <path d="M24 146 L24 116 Q26 100 54 94 L138 84 Q176 46 232 40 L332 40 Q374 42 404 82 L470 92 Q500 98 504 120 L506 144 Q506 154 494 154 L36 154 Q24 154 24 146 Z" fill="url(#carBody)" />
    <path d="M150 86 Q184 54 234 50 L264 50 L264 86 Z" fill="url(#glass)" />
    <path d="M274 50 L328 50 Q360 52 386 84 L274 86 Z" fill="url(#glass)" />
    <path d="M60 104 L490 112" stroke="rgba(255,255,255,0.5)" strokeWidth={3} />
    <path d="M268 50 L268 150 M150 90 L150 148" stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
    <rect x={220} y={100} width={26} height={5} rx={2} fill="#6B7688" />
    <rect x={330} y={100} width={26} height={5} rx={2} fill="#6B7688" />
    <path d="M478 104 L502 110 L502 122 L480 118 Z" fill="#F7E7B0" />
    <rect x={24} y={108} width={14} height={14} rx={3} fill="#C9413E" />
    <Wheel x={124} y={152} r={34} />
    <Wheel x={414} y={152} r={34} />
  </svg>
);
export const Truck: React.FC<{w?: number}> = ({w = 520}) => (
  <svg width={w} height={w * 0.43} viewBox="0 0 560 240">
    <Defs />
    <ellipse cx={280} cy={226} rx={262} ry={10} fill="rgba(0,0,0,0.35)" />
    <rect x={20} y={28} width={340} height={156} rx={6} fill="url(#box)" stroke="#B5BFCC" strokeWidth={2} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <line key={i} x1={20 + 57 * (i + 1)} y1={32} x2={20 + 57 * (i + 1)} y2={180} stroke="#C9D1DC" strokeWidth={2} />
    ))}
    <rect x={20} y={150} width={340} height={10} fill={GOLD} opacity={0.9} />
    <path d="M368 64 L468 64 Q490 66 502 96 L524 140 L524 184 L368 184 Z" fill="url(#carBody)" />
    <path d="M384 78 L462 78 Q476 80 486 102 L498 128 L384 128 Z" fill="url(#glass)" />
    <rect x={506} y={150} width={18} height={10} rx={2} fill="#F7E7B0" />
    <rect x={14} y={184} width={514} height={16} rx={3} fill="#2A2F38" />
    <Wheel x={92} y={204} r={30} />
    <Wheel x={162} y={204} r={30} />
    <Wheel x={458} y={204} r={30} />
  </svg>
);

// ============================================================ 1 HOOK (s01-s02)
export const VtHook: React.FC = () => {
  const {f, at, st, on} = useBoard(1);
  const t40 = on(1, '४०', 1, -4);
  const t100 = on(1, 'शतप्रतिशतसम्म', 1, -4);
  const rows = [
    {l: 'CAR', sub: 'Passenger vehicle', v: '40%', p: 0.4, c: NAVY, t: t40, img: <Car w={430} />, y: 640},
    {l: 'TRUCK', sub: 'Goods transport', v: 'Up to 100%', p: 1, c: GREEN_D, t: t100, img: <Truck w={430} />, y: 1050},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title={st === 2 ? 'आखिर यो भिन्नता किन?' : 'VAT Credit: एउटै कर, फरक व्यवहार'}>THE ECONOMICS BEHIND VAT CREDIT</Kicker>
      {rows.map((r) => {
        const p = ramp(f, r.t, r.t + 24, Easing.out(Easing.cubic));
        return (
          <React.Fragment key={r.l}>
            <F at={null} x={300} y={r.y - 40}>
              {r.img}
            </F>
            <div style={{position: 'absolute', left: 620, top: r.y - 120, width: 320}}>
              <T s={30} c={SLATE} w={700} style={{letterSpacing: 3}}>
                {r.l}
              </T>
              <T s={22} c={SLATE} w={600}>
                {r.sub}
              </T>
              <div style={{opacity: p, marginTop: 6}}>
                <T s={r.v.length > 4 ? 58 : 84} c={r.c}>
                  {r.v}
                </T>
                <T s={24} c={SLATE} w={600}>
                  input VAT credit
                </T>
              </div>
            </div>
            <div style={{position: 'absolute', left: 90, top: r.y + 110, width: 840, height: 14, borderRadius: 7, background: '#1E2F50', overflow: 'hidden'}}>
              <div style={{width: `${r.p * 100 * p}%`, height: '100%', background: r.c, borderRadius: 7}} />
            </div>
          </React.Fragment>
        );
      })}
      {st === 2 && (
        <F at={at('भिन्नता') - 4} x={CX} y={1370}>
          <T s={44} c={NAVY}>
            40% <span style={{color: SLATE}}>vs</span> <span style={{color: GREEN_D}}>100%</span> <span style={{color: GOLD}}>· Why?</span>
          </T>
        </F>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ 2 ECONOMIC PERSPECTIVE (s03)
export const VtEcon: React.FC = () => {
  const {f, at} = useBoard(3);
  const tE = at('आर्थिक') - 6;
  const book = 1 - ramp(f, tE - 6, tE + 14);
  const chain = ramp(f, tE, tE + 30, Easing.out(Easing.cubic));
  const nodes = [180, 393, 606, 820];
  return (
    <AbsoluteFill>
      <Bg />
      <F at={2} x={CX} y={420}>
        <T s={46} c={SLATE} w={700} style={{textDecoration: f > tE ? 'line-through' : 'none', textDecorationColor: `${SLATE}99`}}>
          Beyond Tax Rules
        </T>
      </F>
      <F at={tE} x={CX} y={520}>
        <T s={84} c={NAVY}>
          Tax Economics
        </T>
      </F>
      <div style={{position: 'absolute', left: CX - 150, top: 700, width: 300, height: 380, opacity: book, transform: `scale(${0.85 + 0.15 * book})`}}>
        <Box w={300} h={380} pad="30px 26px" style={{borderLeft: `16px solid ${NAVY}`}}>
          <T s={34}>VAT Rules</T>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{height: 10, borderRadius: 5, background: '#22355A', width: `${92 - (i % 3) * 18}%`, marginTop: 24}} />
          ))}
        </Box>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: chain}}>
        <line x1={nodes[0]} y1={900} x2={nodes[0] + (nodes[3] - nodes[0]) * chain} y2={900} stroke={NAVY} strokeWidth={4} />
        {nodes.map((x, i) => (
          <circle key={x} cx={x} cy={900} r={22 * ramp(chain, i * 0.2, i * 0.2 + 0.3)} fill={i === 3 ? GOLD : NAVY} />
        ))}
      </svg>
      {['Production', 'Distribution', 'Retail', 'Consumption'].map((l, i) => (
        <div key={l} style={{position: 'absolute', left: nodes[i] - 110, width: 220, top: 950, textAlign: 'center', opacity: ramp(chain, i * 0.2 + 0.1, i * 0.2 + 0.4)}}>
          <T s={28} c={i === 3 ? GOLD : INK2} w={700}>
            {l}
          </T>
        </div>
      ))}
      <F at={at('बुझ्नुपर्छ') - 4} x={CX} y={1180}>
        <T s={32} c={SLATE} w={600}>
          कर नियम मात्र होइन, आर्थिक सिद्धान्त
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ============================================================ 3 VAT PHILOSOPHY (s04-s05)
const CHAIN = [
  {l: 'Manufacturer', sale: 100, vat: 13, credit: 0, net: 13},
  {l: 'Distributor', sale: 150, vat: 19.5, credit: 13, net: 6.5},
  {l: 'Retailer', sale: 200, vat: 26, credit: 19.5, net: 6.5},
];
export const VtChain: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(4);
  const tC = on(1, 'उपभोगमा', 1, -4);
  const tI = on(2, 'Input', 1, -6);
  const tB = on(2, 'भार', 1, -4);
  const ys = [500, 700, 900, 1120];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Tax on Final Consumption" p={prog(1, 0, 14)}>
        VAT PHILOSOPHY
      </Kicker>
      <div style={{position: 'absolute', left: 138, top: ys[0], width: 4, height: (ys[3] - ys[0]) * prog(1, 0, 30), background: `${NAVY}30`}} />
      {CHAIN.map((c, i) => (
        <React.Fragment key={c.l}>
          <F at={st > 1 ? -60 : 4 + i * 6} x={110} y={ys[i]} anchor="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 60, height: 60, borderRadius: 30, background: NAVY, border: `5px solid ${CARD}`, boxShadow: LC.shadow}} />
              <div>
                <T s={38}>{c.l}</T>
                <T s={24} c={SLATE} w={600}>
                  Sells at {c.sale} + VAT {c.vat}
                </T>
              </div>
            </div>
          </F>
          <F at={tI + i * 8} x={940} y={ys[i]} style={{transform: 'translate(-100%, -50%)'}}>
            <div style={{textAlign: 'right'}}>
              <Tag c={GREEN_D}>{c.credit ? `Input credit − ${c.credit}` : 'No input VAT'}</Tag>
              <T s={28} c={NAVY} style={{marginTop: 6}}>
                Net VAT paid: {c.net}
              </T>
            </div>
          </F>
        </React.Fragment>
      ))}
      <F at={st > 1 ? -60 : tC} x={110} y={ys[3]} anchor="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 60, height: 60, borderRadius: 30, background: GOLD, border: `5px solid ${CARD}`, boxShadow: LC.shadow}} />
          <div>
            <T s={38} c={GOLD}>
              Consumer
            </T>
            <T s={24} c={SLATE} w={600}>
              Pays 200 + VAT 26
            </T>
          </div>
        </div>
      </F>
      <F at={st > 1 ? -60 : tC + 8} x={940} y={ys[3]} style={{transform: 'translate(-100%, -50%)'}}>
        <Tag c={GOLD} s={30} solid>
          Bears the full VAT: 26
        </Tag>
      </F>
      <F at={tB} x={CX} y={1300}>
        <Box w={860} pad="16px 26px 10px" style={{textAlign: 'center'}}>
          <T s={32}>13 + 6.5 + 6.5 = 26 → no tax on tax for businesses</T>
        </Box>
      </F>
      <F at={tI} x={CX} y={1400}>
        <T s={24} c={SLATE} w={600}>
          Illustrative values, VAT @13%
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ============================================================ 4 POLICY RATIONALE (s06-s07)
export const VtPolicy: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(6);
  const tL = on(1, 'व्यावसायिक', 1, -6);
  const tR = on(1, 'व्यक्तिगत', 1, -6);
  const tV = on(1, 'छुट्याउन', 1, -6);
  const venn = ramp(f, tV, tV + 24, Easing.out(Easing.cubic));
  const reasons = [
    {l: 'Risk of misuse', t: on(2, 'दुरुपयोगको', 1, -4)},
    {l: 'Administrative practicality', t: on(2, 'व्यावहारिकतालाई', 1, -4)},
  ];
  const tCap = on(2, '४०', 1, -4);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Business Use vs. Personal Use" p={prog(1, 0, 14)}>
        POLICY RATIONALE
      </Kicker>
      <F at={st > 1 ? -60 : 4} x={CX} y={560}>
        <Car w={380} />
      </F>
      <F at={tL} x={170} y={560}>
        <div style={{textAlign: 'center', width: 200}}>
          <div style={{width: 96, height: 96, borderRadius: 48, margin: '0 auto', background: CARD, border: `2px solid ${NAVY}30`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Ico name="bank" s={52} c={NAVY} />
          </div>
          <T s={26} w={700} style={{whiteSpace: 'normal', marginTop: 8}}>
            Client meetings
          </T>
        </div>
      </F>
      <F at={tR} x={860} y={560}>
        <div style={{textAlign: 'center', width: 180}}>
          <div style={{width: 96, height: 96, borderRadius: 48, margin: '0 auto', background: CARD, border: `2px solid ${GOLD}55`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Ico name="user" s={52} c={GOLD} />
          </div>
          <T s={26} c={GOLD} w={700} style={{whiteSpace: 'normal', marginTop: 8}}>
            Personal travel
          </T>
        </div>
      </F>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={430} cy={890} r={160} fill={`${NAVY}14`} stroke={NAVY} strokeWidth={3} opacity={venn} />
        <circle cx={600} cy={890} r={160} fill={`${GOLD}1A`} stroke={GOLD} strokeWidth={3} opacity={venn} />
      </svg>
      <div style={{position: 'absolute', left: 290, top: 875, opacity: venn}}>
        <T s={30}>Business</T>
      </div>
      <div style={{position: 'absolute', left: 640, top: 875, opacity: venn}}>
        <T s={30} c={GOLD}>
          Personal
        </T>
      </div>
      <div style={{position: 'absolute', left: 515 - 60, width: 120, top: 860, textAlign: 'center', opacity: ramp(venn, 0.6, 1)}}>
        <T s={24} c={RED} w={700} style={{whiteSpace: 'normal', lineHeight: 1.1}}>
          Hard to separate
        </T>
      </div>
      {reasons.map((r, i) => (
        <F key={r.l} at={r.t} x={CX - 215 + i * 430} y={1145}>
          <Box w={410} pad="14px 18px 8px" style={{textAlign: 'center'}}>
            <T s={30}>{r.l}</T>
          </Box>
        </F>
      ))}
      <F at={tCap} x={CX} y={1275}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <T s={34} c={SLATE} w={700}>
            Policy response:
          </T>
          <Tag c={GOLD} s={36} solid>
            40% credit cap
          </Tag>
        </div>
      </F>
      <F at={tCap + 10} x={CX} y={1380}>
        <T s={24} c={SLATE} w={600} style={{fontStyle: 'italic'}}>
          An economic interpretation, not an official reason for the exact 40% rate.
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ============================================================ 5 FINANCIAL IMPACT (s08)
export const VtImpact: React.FC = () => {
  const {f, at} = useBoard(8);
  const rows = [
    {l: 'Vehicle Base Price', v: BASE, t: at('व्यावसायिक') - 4},
    {l: 'VAT (13%)', v: VAT, t: at('कारमा') - 4},
    {l: 'Recoverable VAT (40%)', v: REC, t: at('सीमा') - 4, c: GREEN_D},
    {l: 'Non-recoverable VAT (60%)', v: NREC, t: at('नपाइने') - 4, c: RED},
  ];
  const tA = at('पूँजीगत') - 4;
  const bar = ramp(f, tA, tA + 24, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="पूर्ण व्यावसायिक प्रयोगमा पनि" p={ramp(f, 0, 14)}>
        FINANCIAL IMPACT
      </Kicker>
      <div style={{position: 'absolute', left: 90, top: 450, width: 840}}>
        {rows.map((r) => {
          const p = ramp(f, r.t, r.t + 16);
          return (
            <div key={r.l} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '18px 6px 10px', borderBottom: `1.5px solid ${LINE}`, opacity: p, transform: `translateY(${(1 - p) * 12}px)`}}>
              <T s={36} c={INK2} w={700}>
                {r.l}
              </T>
              <T s={44} c={r.c ?? NAVY} style={{fontVariantNumeric: 'tabular-nums'}}>
                Rs. {inr(r.v)}
              </T>
            </div>
          );
        })}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '20px 6px 10px', borderTop: `4px solid ${GOLD}`, marginTop: 6, opacity: ramp(f, tA, tA + 16)}}>
          <T s={38}>Effective Asset Cost</T>
          <T s={56} c={NAVY} style={{fontVariantNumeric: 'tabular-nums'}}>
            Rs. {inr(BASE + NREC)}
          </T>
        </div>
      </div>
      {/* capitalised cost bar: base + non-recoverable VAT */}
      <div style={{position: 'absolute', left: 90, top: 1050, width: 840, opacity: bar}}>
        <div style={{display: 'flex', height: 46, borderRadius: 8, overflow: 'hidden'}}>
          <div style={{width: `${(BASE / (BASE + NREC)) * 100}%`, background: GOLD}} />
          <div style={{width: `${(NREC / (BASE + NREC)) * 100 * bar}%`, background: RED}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10}}>
          <T s={24} c={SLATE} w={600}>
            Base price 50,00,000
          </T>
          <T s={24} c={RED} w={700}>
            + 3,90,000 capitalised
          </T>
        </div>
      </div>
      <F at={tA + 10} x={CX} y={1250}>
        <Box w={860} accent={RED} pad="16px 26px 10px" style={{textAlign: 'center', borderLeft: `2px solid ${RED}44`}}>
          <T s={34}>Non-recoverable VAT = Additional Capital Cost</T>
        </Box>
      </F>
      <F at={tA + 16} x={CX} y={1380}>
        <T s={24} c={SLATE} w={600}>
          Illustrative: base price excludes VAT; 40% of input VAT creditable.
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ============================================================ 6 POLICY TRADE-OFF (s09-s10)
export const VtTrade: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(9);
  const P = [
    {l: 'Tax Neutrality', x: CX, y: 760, w: 'Neutrality'},
    {l: 'Revenue Protection', x: 235, y: 1240, w: 'Revenue'},
    {l: 'Administrative Simplicity', x: 790, y: 1240, w: 'Administrative'},
  ];
  const ts = P.map((p) => on(2, p.w, 1, -4));
  const edge = (i: number) => ramp(f, ts[i], ts[i] + 20);
  const tri = prog(2, 0, 1) > 0 || st > 2;
  const k = f / 40;
  const bx = CX + Math.sin(k) * 40;
  const by = 1080 + Math.cos(k * 0.8) * 30;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="The Policy Trade-off" p={prog(1, 0, 14)}>
        POLICY ECONOMICS
      </Kicker>
      <F at={st > 1 ? -60 : on(1, 'सरल', 1, -6)} x={CX - 215} y={520}>
        <Box w={400} pad="16px 18px 10px" style={{textAlign: 'center'}}>
          <T s={24} c={SLATE} w={600}>
            Policy goal
          </T>
          <T s={32}>Simpler administration</T>
        </Box>
      </F>
      <F at={st > 1 ? -60 : on(1, 'लगानीको', 1, -6)} x={CX + 215} y={520}>
        <Box w={400} pad="16px 18px 10px" style={{textAlign: 'center', borderTop: `4px solid ${RED}`}}>
          <T s={24} c={SLATE} w={600}>
            Side effect
          </T>
          <T s={32} c={RED}>
            Higher investment cost
          </T>
        </Box>
      </F>
      {tri && (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            {[
              [0, 1],
              [1, 2],
              [2, 0],
            ].map(([a, b], i) => {
              const p = edge(Math.max(a, b) === 2 && i === 2 ? 2 : Math.max(a, b));
              return <line key={i} x1={P[a].x} y1={P[a].y} x2={P[a].x + (P[b].x - P[a].x) * p} y2={P[a].y + (P[b].y - P[a].y) * p} stroke={`${NAVY}55`} strokeWidth={3} />;
            })}
            <circle cx={bx} cy={by} r={14 * edge(2)} fill={GOLD} />
          </svg>
          {P.map((p, i) => (
            <F key={p.l} at={ts[i]} x={p.x} y={p.y}>
              <div style={{width: 300, textAlign: 'center', background: CARD, borderRadius: 16, padding: '14px 10px 8px', border: `2px solid ${GOLD}`, boxShadow: LC.shadow}}>
                <T s={30} style={{whiteSpace: 'normal', lineHeight: 1.1}}>
                  {p.l}
                </T>
              </div>
            </F>
          ))}
          <F at={on(2, 'सन्तुलनको', 1, -4)} x={CX} y={1380}>
            <T s={30} c={GOLD} w={700}>
              Policy = choosing a balance point
            </T>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ 7 BUSINESS PERSPECTIVE (s11)
export const VtBiz: React.FC = () => {
  const {f, at} = useBoard(11);
  const cards = [
    {l: 'Capital Cost', s: 'Price + non-recoverable VAT', i: <Ico name="cash" s={44} c={GOLD} />},
    {l: 'Operating Cost', s: 'Fuel • maintenance • insurance', i: <Ico name="clock" s={44} c={GOLD} />},
    {l: 'Business Utility', s: 'Usage • productivity', i: <Ico name="box" s={44} c={GOLD} />},
    {l: 'Expected Returns', s: 'Cash flow • payback', i: <Ico name="check" s={44} c={GREEN_D} />},
  ];
  const t0 = at('खरिद') - 6;
  const tOne = at('एउटा') - 4;
  const tAll = at('सम्पूर्ण') - 4;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Beyond Tax Savings" p={ramp(f, 0, 14)}>
        INVESTMENT EVALUATION
      </Kicker>
      {cards.map((c, i) => {
        const t = t0 + i * 6;
        const p = ramp(f, t + 6, t + 30, Easing.out(Easing.cubic));
        return (
          <F key={c.l} at={t} x={CX - 215 + (i % 2) * 430} y={590 + Math.floor(i / 2) * 260}>
            <Box w={410} pad="20px 22px 14px">
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                {c.i}
                <T s={32}>{c.l}</T>
              </div>
              <div style={{height: 8, borderRadius: 4, background: '#1E2F50', marginTop: 16}}>
                <div style={{width: `${[78, 55, 64, 70][i] * p}%`, height: '100%', borderRadius: 4, background: i === 3 ? GREEN : GOLD}} />
              </div>
              <T s={22} c={SLATE} w={600} style={{marginTop: 10}}>
                {c.s}
              </T>
            </Box>
          </F>
        );
      })}
      <F at={tOne} x={CX} y={1090}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Tag c={GOLD} s={32} solid>
            VAT Credit
          </Tag>
          <T s={32} c={INK2} w={700}>
            = one input of the decision
          </T>
        </div>
      </F>
      <F at={tAll} x={CX} y={1200}>
        <T s={30} c={SLATE} w={700}>
          not the whole decision
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ============================================================ 8 CLOSING (s12)
export const VtClose: React.FC = () => {
  const {f, at} = useBoard(12);
  const t1 = at('घटाउन') - 8;
  const t2 = at('औचित्य') - 8;
  const tEnd = at('गर्छ', 1, {end: true});
  const tBrand = tEnd + 6;
  const line = ramp(f, t2, t2 + 50, Easing.inOut(Easing.cubic));
  const pts = [
    [140, 1180],
    [300, 1150],
    [440, 1120],
    [580, 1060],
    [720, 1010],
    [900, 930],
  ];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const brand = ramp(f, tEnd + 40, tEnd + 56);
  return (
    <AbsoluteFill>
      <Bg />
      <F at={t1} x={CX} y={520}>
        <div style={{textAlign: 'center'}}>
          <T s={30} c={SLATE} w={700} style={{letterSpacing: 2}}>
            TAX SAVINGS
          </T>
          <T s={74}>Reduce Cost.</T>
        </div>
      </F>
      <F at={t2} x={CX} y={760}>
        <div style={{textAlign: 'center'}}>
          <T s={30} c={GOLD} w={700} style={{letterSpacing: 2}}>
            ECONOMIC VALUE
          </T>
          <T s={74} c={NAVY}>
            Justifies Investment.
          </T>
        </div>
      </F>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={d} fill="none" stroke={GREEN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${line * 900} 2000`} opacity={0.9} />
        <line x1={120} y1={1220} x2={940} y2={1220} stroke={LINE} strokeWidth={3} />
      </svg>
      <F at={tBrand} x={CX} y={1360}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Logo size={90} />
          <div>
            <T s={40}>Growth Grantha</T>
            <T s={26} c={SLATE} w={700}>
              Beyond Accounting. Beyond Compliance.
            </T>
          </div>
        </div>
      </F>
      <EndCard p={brand} />
    </AbsoluteFill>
  );
};

export const VAT_SCENES: Record<string, React.FC> = {
  'vt-hook': VtHook,
  'vt-econ': VtEcon,
  'vt-chain': VtChain,
  'vt-policy': VtPolicy,
  'vt-impact': VtImpact,
  'vt-trade': VtTrade,
  'vt-biz': VtBiz,
  'vt-close': VtClose,
};
