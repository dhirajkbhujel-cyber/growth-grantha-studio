import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';

/**
 * Hybrid Annuity Model (HAM): The Economics of Infrastructure Financing - hm-* (18 boards).
 * Institutional documentary look: deep forest green, ivory type, gold only for key figures / terms / borders.
 * Numbers (illustrative): 100 cr project, govt 40 cr in construction, 60 cr private; 10% p.a., 15 equal annual
 * payments -> PMT = 60*0.1/(1-1.1^-15) = 7.888 cr; 15*PMT = 118.33; nominal total = 158.33 cr.
 * Accuracy: 40:60 is an illustrative Indian HAM structure, 10%/15 yrs hypothetical, nominal != present value,
 * no debt/equity ratio, the 58.33 difference is not labelled a loss, no claim that Nepal has implemented HAM.
 */
export const CX = 515;
export const BG1 = '#082D24';
export const BG2 = '#124C3B';
export const GOLD = '#D4AF37';
export const CHAMP = '#F2D68A';
export const IVORY = '#F5F3E9';
export const SAGE = '#A9BFB3';
export const MUTED = '#7E9A8D';
export const POS = '#5FD3A0'; // benefit
export const NEG = '#E08A74'; // cost / risk (muted)
export const CARD = 'rgba(6,34,27,0.78)';
const LINE = 'rgba(245,243,233,0.07)';
export const SH = '0 18px 40px rgba(0,0,0,0.35)';
const PMT = (60 * 0.1) / (1 - Math.pow(1.1, -15)); // 7.888
const TOT = 40 + PMT * 15; // 158.33

export const T: React.FC<{s?: number; c?: string; w?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 44, c = IVORY, w = 700, style, children}) => (
  <div style={{fontFamily: FONT, fontSize: s, color: c, fontWeight: w, lineHeight: 1.22, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
export const Box: React.FC<{w: number; h?: number; gold?: boolean; pad?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({w, h, gold, pad = '24px 32px 18px', style, children}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: CARD, borderRadius: 14, padding: pad, boxShadow: SH, border: `1.5px solid ${gold ? 'rgba(212,175,55,0.65)' : 'rgba(245,243,233,0.14)'}`, fontFamily: FONT, ...style}}>
    {children}
  </div>
);

export const Bg: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, ${BG2} 0%, ${BG1} 62%, #05201A 100%)`}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`, backgroundSize: '108px 108px', maskImage: 'radial-gradient(ellipse at 50% 45%, transparent 35%, black 100%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, transparent 35%, black 100%)'}} />
  </AbsoluteFill>
);

/** calm reveal: fade + 16px rise */
export const F: React.FC<{at: number | null; x: number; y: number; out?: number; dur?: number; anchor?: 'center' | 'left'; style?: React.CSSProperties; children: React.ReactNode}> = ({at, x, y, out, dur = 18, anchor = 'center', style, children}) => {
  const f = useCurrentFrame();
  const p = at === null ? 1 : interpolate(f, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const o = out !== undefined ? 1 - ramp(f, out, out + 14) : 1;
  if (p <= 0.001 || o <= 0.001) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `${anchor === 'left' ? 'translate(0, -50%)' : 'translate(-50%, -50%)'} translateY(${(1 - p) * 16}px)`, opacity: p * o, ...style}}>{children}</div>;
};

export const Kicker: React.FC<{children: React.ReactNode; title?: React.ReactNode; y?: number; still?: boolean}> = ({children, title, y = 210, still}) => {
  const f = useCurrentFrame();
  const p = still ? 1 : ramp(f, 0, 20);
  return (
    <div style={{position: 'absolute', left: 80, top: y, width: 840, opacity: p}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 25, color: GOLD, letterSpacing: 4}}>{children}</div>
      {title && <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 54, color: IVORY, lineHeight: 1.18, marginTop: 8}}>{title}</div>}
      <div style={{width: 80 * p, height: 2, background: GOLD, marginTop: 14}} />
    </div>
  );
};

/** small italic-style disclaimer line */
export const Note: React.FC<{at: number; y?: number; wrap?: boolean; children: React.ReactNode}> = ({at, y = 1440, wrap, children}) => (
  <F at={at} x={CX} y={y} dur={24}>
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: SAGE, border: '1px solid rgba(212,175,55,0.35)', borderRadius: 6, padding: '8px 18px 4px', whiteSpace: wrap ? 'normal' : 'nowrap', width: wrap ? 760 : undefined, lineHeight: 1.35, textAlign: 'center'}}>* {children}</div>
  </F>
);

export const Pill: React.FC<{c?: string; s?: number; children: React.ReactNode}> = ({c = GOLD, s = 28, children}) => (
  <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 700, fontSize: s, color: c, border: `1.5px solid ${c}88`, borderRadius: 8, padding: `${s * 0.24}px ${s * 0.5}px ${s * 0.1}px`, whiteSpace: 'nowrap'}}>{children}</div>
);

/** horizontal arrow (svg) drawn left->right by p */
export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; w?: number; dash?: boolean}> = ({x1, y1, x2, y2, p, c = GOLD, w = 4, dash}) => {
  if (p <= 0) return null;
  const x = x1 + (x2 - x1) * p;
  const y = y1 + (y2 - y1) * p;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 16;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x} y2={y} stroke={c} strokeWidth={w} strokeDasharray={dash ? '10 10' : undefined} />
      <polygon points={`${x},${y} ${x - h * Math.cos(a - 0.45)},${y - h * Math.sin(a - 0.45)} ${x - h * Math.cos(a + 0.45)},${y - h * Math.sin(a + 0.45)}`} fill={c} />
    </g>
  );
};
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    {children}
  </svg>
);

// ------------------------------------------------------------ icons (line style)
export const Icon: React.FC<{k: 'gov' | 'pvt' | 'bank' | 'road' | 'toll' | 'shield' | 'scale'; s?: number; c?: string}> = ({k, s = 64, c = IVORY}) => {
  const sw = 3.2;
  const p = {fill: 'none', stroke: c, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={s} height={s} viewBox="0 0 64 64">
      {k === 'gov' && (
        <g {...p}>
          <path d="M8 24 L32 10 L56 24 Z" />
          <path d="M14 28 V48 M25 28 V48 M39 28 V48 M50 28 V48" />
          <path d="M8 52 H56" />
        </g>
      )}
      {k === 'pvt' && (
        <g {...p}>
          <rect x="12" y="14" width="22" height="38" />
          <rect x="34" y="26" width="18" height="26" />
          <path d="M18 22 H28 M18 30 H28 M18 38 H28 M40 34 H46 M40 42 H46 M8 52 H56" />
        </g>
      )}
      {k === 'bank' && (
        <g {...p}>
          <path d="M8 24 L32 12 L56 24" />
          <path d="M12 24 H52 M16 28 V46 M28 28 V46 M36 28 V46 M48 28 V46 M10 50 H54" />
        </g>
      )}
      {k === 'road' && (
        <g {...p}>
          <path d="M22 54 L28 10 M42 54 L36 10" />
          <path d="M32 14 V20 M32 28 V34 M32 42 V50" />
        </g>
      )}
      {k === 'toll' && (
        <g {...p}>
          <rect x="10" y="22" width="14" height="30" />
          <path d="M24 30 H56 M8 52 H58" />
          <circle cx="17" cy="16" r="4" />
        </g>
      )}
      {k === 'shield' && (
        <g {...p}>
          <path d="M32 8 L52 16 V30 C52 44 42 52 32 56 C22 52 12 44 12 30 V16 Z" />
          <path d="M24 32 L30 38 L41 26" />
        </g>
      )}
      {k === 'scale' && (
        <g {...p}>
          <path d="M32 10 V52 M18 52 H46 M12 18 H52" />
          <path d="M12 18 L6 34 H18 Z M52 18 L46 34 H58 Z" />
        </g>
      )}
    </svg>
  );
};

/** party card: icon + label */
const Party: React.FC<{k: 'gov' | 'pvt' | 'bank' | 'road'; label: string; sub?: string; gold?: boolean; w?: number}> = ({k, label, sub, gold, w = 330}) => (
  <Box w={w} gold={gold} pad="20px 22px 14px" style={{display: 'flex', alignItems: 'center', gap: 16}}>
    <Icon k={k} s={58} c={gold ? GOLD : IVORY} />
    <div>
      <T s={32}>{label}</T>
      {sub && (
        <T s={22} c={SAGE} w={600}>
          {sub}
        </T>
      )}
    </div>
  </Box>
);

// ------------------------------------------------------------ 1. funding gap (s01-02)
const HmGap: React.FC = () => {
  const {f, on, prog, st} = useBoard(1);
  const W = 820;
  const x0 = 130;
  const pBudget = prog(1, on(1, '४०'), on(1, '४०') + 26);
  const pTotal = prog(1, on(1, '१००'), on(1, '१००') + 26);
  const pGap = prog(2, on(2, '६०'), on(2, '६०') + 30);
  const tQ = on(2, 'कसरी');
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="सडक: १०० करोड">THE FUNDING GAP</Kicker>
      {/* road perspective */}
      <Svg>
        <defs>
          <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0E3A2E" />
            <stop offset="1" stopColor="#1A4A3C" />
          </linearGradient>
        </defs>
        <polygon points="470,520 560,520 860,1000 170,1000" fill="url(#rd)" opacity={0.9} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = 540 + i * 80;
          const hh = 20 + i * 8;
          return <rect key={i} x={515 - (2 + i)} y={y} width={4 + i * 2} height={hh} fill={GOLD} opacity={0.55 * pTotal} />;
        })}
      </Svg>
      {/* bar */}
      <F at={on(1, '४०') - 6} x={x0} y={1110} anchor="left">
        <div style={{position: 'relative', width: W, height: 92, border: `1.5px solid rgba(245,243,233,0.35)`, borderRadius: 10, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W * 0.4 * pBudget, background: `linear-gradient(90deg, ${GOLD}, ${CHAMP})`}} />
          <div style={{position: 'absolute', left: W * 0.4, top: 0, bottom: 0, width: W * 0.6, opacity: pGap, background: `repeating-linear-gradient(135deg, rgba(224,138,116,0.30) 0 10px, transparent 10px 22px)`, borderLeft: `2px solid ${NEG}`}} />
        </div>
      </F>
      <F at={on(1, '४०') + 6} x={x0} y={1210} anchor="left">
        <T s={34} c={GOLD}>
          Budget: ४० करोड
        </T>
      </F>
      <F at={on(1, '१००')} x={x0 + W} y={1030} style={{transform: 'translate(-100%, -50%)'}}>
        <T s={30} c={SAGE} w={600}>
          Project Cost: १०० करोड
        </T>
      </F>
      <F at={on(2, '६०')} x={x0 + W * 0.7} y={1210}>
        <T s={36} c={NEG}>
          Funding Gap: ६० करोड
        </T>
      </F>
      <F at={tQ} x={CX} y={1340}>
        <T s={44} c={IVORY}>
          कसरी पूरा गर्ने?
        </T>
      </F>
      {f < 0 && null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. HAM intro (s03)
const HmIntro: React.FC = () => {
  const {f, at} = useBoard(3);
  const tH = at('Hybrid');
  const tHam = at('HAM');
  const line = ramp(f, tH + 10, tH + 40);
  return (
    <AbsoluteFill>
      <Bg />
      <F at={0} x={CX} y={470}>
        <T s={30} c={SAGE} w={600}>
          नेपालमा चर्चामा आएको एउटा विकल्प
        </T>
      </F>
      <F at={tH} x={CX} y={680} dur={24}>
        <div style={{textAlign: 'center'}}>
          <T s={92} w={700}>
            Hybrid Annuity
          </T>
          <T s={92} w={700}>
            Model
          </T>
        </div>
      </F>
      <div style={{position: 'absolute', left: CX - 170 * line, top: 820, width: 340 * line, height: 2, background: GOLD}} />
      <F at={tHam} x={CX} y={920} dur={24}>
        <T s={120} c={GOLD} w={700}>
          HAM
        </T>
      </F>
      <F at={tHam + 20} x={CX} y={1100}>
        <T s={28} c={MUTED} w={600}>
          Road Infrastructure Financing
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. three models (s04)
const HmModels: React.FC = () => {
  const {at} = useBoard(4);
  const t = at('तीनवटा');
  const items: [string, string, boolean][] = [
    ['Traditional EPC', 'सरकारी लगानी', false],
    ['BOT (Toll)', 'निजी लगानी, Toll Revenue', false],
    ['Hybrid Annuity (HAM)', 'मिश्रित स्वरूप', true],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="तीन Infrastructure Development Model">COMPARISON</Kicker>
      {items.map(([a, b, g], i) => (
        <F key={a} at={t + i * 12} x={CX} y={640 + i * 230}>
          <Box w={800} gold={g} pad="26px 34px 18px" style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <T s={46} c={g ? GOLD : MUTED}>
              {`0${i + 1}`}
            </T>
            <div>
              <T s={44} c={g ? GOLD : IVORY}>
                {a}
              </T>
              <T s={26} c={SAGE} w={600}>
                {b}
              </T>
            </div>
          </Box>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4. EPC (s05)
const HmEpc: React.FC = () => {
  const {f, at} = useBoard(5);
  const tG = at('सरकारले');
  const tC = at('Construction');
  const ar = ramp(f, tG + 10, tG + 36);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Traditional EPC Model">MODEL 01</Kicker>
      <F at={tG} x={CX} y={600}>
        <Party k="gov" label="सरकार" sub="Government" gold />
      </F>
      <Svg>
        <Arrow x1={CX} y1={680} x2={CX} y2={900} p={ar} />
      </Svg>
      <F at={tC - 4} x={CX + 30} y={790} anchor="left">
        <T s={28} c={GOLD}>
          १००% Construction Cost
        </T>
      </F>
      <F at={tC} x={CX} y={980}>
        <Party k="road" label="सडक निर्माण" sub="Engineering, Procurement, Construction" w={560} />
      </F>
      <F at={at('व्यहोर्छ') - 6} x={CX} y={1190}>
        <Pill>सम्पूर्ण लागत: सरकार</Pill>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 5. BOT (s06-07)
const HmBot: React.FC = () => {
  const {f, on, prog, st} = useBoard(6);
  const tInv = on(1, 'लगानी');
  const tToll = on(1, 'Toll', 2);
  const tRet = on(1, 'Return');
  const tRisk = on(2, 'Traffic');
  const a1 = prog(1, tInv, tInv + 26);
  const a2 = prog(1, tToll, tToll + 26);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="BOT Toll Model">MODEL 02</Kicker>
      <F at={on(1, 'Private')} x={300} y={620}>
        <Party k="pvt" label="Private Sector" w={380} gold />
      </F>
      <F at={tInv + 10} x={800} y={620}>
        <Party k="road" label="सडक" w={240} />
      </F>
      <Svg>
        <Arrow x1={495} y1={600} x2={675} y2={600} p={a1} />
        <path d={`M 800 690 C 800 900, 300 900, 300 ${700 + 0}`} fill="none" stroke={CHAMP} strokeWidth={3} strokeDasharray="10 10" opacity={a2} />
        {a2 > 0.9 && <polygon points="300,700 290,722 310,722" fill={CHAMP} />}
      </Svg>
      <F at={tInv + 4} x={585} y={560}>
        <T s={24} c={GOLD}>
          Investment
        </T>
      </F>
      <F at={tToll} x={CX} y={900}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <Icon k="toll" s={50} c={CHAMP} />
          <T s={30} c={CHAMP}>
            Toll Revenue (निश्चित अवधि)
          </T>
        </div>
      </F>
      <F at={tRet} x={CX} y={1010}>
        <T s={30} c={IVORY}>
          Investment + Return फिर्ता
        </T>
      </F>
      <F at={tRisk} x={CX} y={1200}>
        <Box w={720} gold pad="22px 30px 16px" style={{textAlign: 'center'}}>
          <T s={26} c={SAGE} w={600}>
            TRAFFIC RISK
          </T>
          <T s={44} c={GOLD}>
            Private Sector ले व्यहोर्छ
          </T>
        </Box>
      </F>
      {f < 0 && null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 6. hybrid (s08)
const HmHybrid: React.FC = () => {
  const {f, at} = useBoard(8);
  const t = at('यी');
  const m = ramp(f, at('मिश्रित') - 4, at('मिश्रित') + 30);
  const dx = 150 - 70 * m;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Hybrid = EPC + BOT">MODEL 03</Kicker>
      <Svg>
        <circle cx={CX - dx} cy={860} r={210} fill="rgba(245,243,233,0.04)" stroke={SAGE} strokeWidth={2} opacity={ramp(f, t, t + 16)} />
        <circle cx={CX + dx} cy={860} r={210} fill="rgba(245,243,233,0.04)" stroke={SAGE} strokeWidth={2} opacity={ramp(f, t + 8, t + 24)} />
      </Svg>
      <F at={t} x={CX - dx - 70} y={860}>
        <T s={44}>EPC</T>
      </F>
      <F at={t + 8} x={CX + dx + 70} y={860}>
        <T s={44}>BOT</T>
      </F>
      <F at={at('मिश्रित') + 10} x={CX} y={860}>
        <T s={50} c={GOLD}>
          HAM
        </T>
      </F>
      <F at={at('स्वरूप')} x={CX} y={1200}>
        <T s={36} c={IVORY}>
          दुई मोडलको मिश्रित स्वरूप
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 7. structure 40:60 (s09-10)
const HmStruct: React.FC = () => {
  const {on, prog, st} = useBoard(9);
  const W = 820;
  const x0 = 130;
  const p100 = prog(1, on(1, '१००'), on(1, '१००') + 22);
  const p40 = prog(1, on(1, '४०'), on(1, '४०') + 26);
  const p60 = prog(2, on(2, '६०'), on(2, '६०') + 26);
  const tDE = on(2, 'Debt');
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="१०० करोडको Project">ILLUSTRATIVE HAM STRUCTURE</Kicker>
      <F at={on(1, '१००') - 4} x={x0} y={700} anchor="left">
        <div style={{position: 'relative', width: W, height: 120, border: '1.5px solid rgba(245,243,233,0.35)', borderRadius: 10, overflow: 'hidden', opacity: 0.4 + 0.6 * p100}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W * 0.4 * p40, background: `linear-gradient(90deg, ${GOLD}, ${CHAMP})`}} />
          <div style={{position: 'absolute', left: W * 0.4, top: 0, bottom: 0, width: W * 0.6 * p60, background: 'rgba(245,243,233,0.16)', borderLeft: `2px solid ${IVORY}`}} />
        </div>
      </F>
      <F at={on(1, '४०') + 4} x={x0 + W * 0.2} y={700}>
        <T s={48} c={BG1}>
          ४०%
        </T>
      </F>
      <F at={on(1, '४०') + 8} x={x0} y={850} anchor="left">
        <div>
          <T s={34} c={GOLD}>
            सरकार: ४० करोड
          </T>
          <T s={24} c={SAGE} w={600}>
            Construction Period मा
          </T>
        </div>
      </F>
      <F at={on(2, '६०') + 4} x={x0 + W * 0.7} y={700}>
        <T s={48}>६०%</T>
      </F>
      <F at={on(2, 'Private')} x={x0 + W} y={850} style={{transform: 'translate(-100%, -50%)', textAlign: 'right'}}>
        <div>
          <T s={34}>Private Developer: ६० करोड</T>
          <T s={24} c={SAGE} w={600}>
            Construction Period मा जुटाउने
          </T>
        </div>
      </F>
      <F at={tDE} x={CX} y={1080}>
        <Box w={640} pad="22px 30px 16px" style={{textAlign: 'center'}}>
          <T s={40}>Debt + Equity</T>
          <T s={24} c={SAGE} w={600}>
            (अनुपात यहाँ तोकिएको छैन)
          </T>
        </Box>
      </F>
      <Note at={on(1, 'भारतमा') + 10}>Illustrative Indian HAM Structure</Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. annuity (s11-13)
const HmAnnuity: React.FC = () => {
  const {f, on, prog, st} = useBoard(11);
  const pBuild = prog(1, on(1, 'Project'), on(1, 'सम्पन्न') + 20);
  const tPay = on(1, 'Principal');
  const tA = on(2, 'Annuity');
  const tOM = on(3, 'Operation');
  const N = 10;
  const x0 = 120;
  const base = 980;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="सरकार → Private Developer">ANNUITY PAYMENT</Kicker>
      {/* construction phase block */}
      <F at={on(1, 'Project')} x={x0} y={base + 50} anchor="left">
        <div style={{width: 200, height: 6, background: `rgba(245,243,233,0.25)`}}>
          <div style={{width: 200 * pBuild, height: 6, background: IVORY}} />
        </div>
      </F>
      <F at={on(1, 'Project')} x={x0 + 100} y={base + 95}>
        <T s={22} c={SAGE} w={600}>
          Construction
        </T>
      </F>
      <F at={on(1, 'सम्पन्न') + 6} x={x0 + 560} y={base + 95}>
        <T s={22} c={SAGE} w={600}>
          निश्चित अवधिसम्म किस्ताबन्दी →
        </T>
      </F>
      <div style={{position: 'absolute', left: x0, top: base + 50, width: 840, height: 2, background: 'rgba(245,243,233,0.2)'}} />
      {Array.from({length: N}).map((_, i) => {
        const a = tPay + i * 5;
        const p = ramp(f, a, a + 14);
        const x = x0 + 230 + i * 60;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: base + 46 - 200 * p, width: 40, height: 200 * p, opacity: p}}>
            <div style={{height: '58%', background: GOLD, borderRadius: '4px 4px 0 0'}} />
            <div style={{height: '42%', background: CHAMP, opacity: 0.55}} />
          </div>
        );
      })}
      <F at={tPay + 8} x={x0 + 230} y={680} anchor="left">
        <div style={{display: 'flex', gap: 26}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 22, height: 22, background: GOLD}} />
            <T s={26}>Principal</T>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 22, height: 22, background: CHAMP, opacity: 0.55}} />
            <T s={26}>Interest</T>
          </div>
        </div>
      </F>
      <F at={tA} x={CX} y={1210}>
        <Pill s={38}>Annuity Payment</Pill>
      </F>
      <F at={tOM} x={CX} y={1340}>
        <T s={28} c={SAGE} w={600}>
          + Operation & Maintenance: सम्झौताअनुसार भुक्तानी
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. risk allocation (s14-15)
const HmRisk: React.FC = () => {
  const {on, st} = useBoard(14);
  const rows: [string, string, number, boolean][] = [
    ['Toll Revenue', 'सरकार', on(1, 'Toll'), true],
    ['Traffic Risk', 'सरकार', on(2, 'Traffic'), true],
    ['Construction Risk', 'Private Sector', on(2, 'Construction'), false],
    ['Financing Risk', 'Private Sector', on(2, 'Financing'), false],
    ['Maintenance Risk', 'Private Sector', on(2, 'Maintenance'), false],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="Risk Allocation">WHO BEARS WHAT</Kicker>
      <F at={on(1)} x={CX} y={520}>
        <div style={{width: 820, display: 'flex', justifyContent: 'space-between', borderBottom: `1.5px solid ${GOLD}`, paddingBottom: 8}}>
          <T s={24} c={GOLD}>
            ITEM
          </T>
          <T s={24} c={GOLD}>
            सामान्यतः
          </T>
        </div>
      </F>
      {rows.map(([a, b, t, g], i) => (
        <F key={a} at={t} x={CX} y={610 + i * 112}>
          <div style={{width: 820, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(245,243,233,0.12)', padding: '10px 0 8px'}}>
            <T s={36}>{a}</T>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <Icon k={g ? 'gov' : 'pvt'} s={40} c={g ? GOLD : IVORY} />
              <T s={34} c={g ? GOLD : IVORY}>
                {b}
              </T>
            </div>
          </div>
        </F>
      ))}
      <Note at={on(2, 'सम्झौताअनुसार')} y={1330}>
        Actual risk allocation depends on contractual terms
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. calculation (s16-19)
const HmCalc: React.FC = () => {
  const {f, on, st} = useBoard(16);
  const tIn = on(2, 'Private');
  const tPmt = on(3, 'Annual');
  const tTot = on(3, 'Total');
  const tEx = on(4, 'Maintenance');
  const inputs: [string, string, number][] = [
    ['Private Investment', '६० करोड', on(2, '६०')],
    ['Interest Rate', '१०% वार्षिक', on(2, '१०')],
    ['Tenure', '१५ वर्ष', on(2, '१५')],
    ['Repayment', 'समान वार्षिक किस्ता', on(2, 'समान')],
  ];
  const up = st >= 3 ? ramp(f, st > 3 ? -60 : tPmt - 10, (st > 3 ? -60 : tPmt) + 10) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="Financial Implication">THE NUMBERS</Kicker>
      <F at={tIn} x={CX} y={760 - 150 * up}>
        <Box w={820} pad="20px 30px 12px" style={{opacity: 1 - 0.35 * up}}>
          {inputs.map(([a, b, t]) => (
            <div key={a} style={{display: 'flex', justifyContent: 'space-between', padding: '6px 0 2px', opacity: ramp(f, t, t + 14), borderBottom: '1px solid rgba(245,243,233,0.08)'}}>
              <T s={30} c={SAGE} w={600}>
                {a}
              </T>
              <T s={32} c={a === 'Interest Rate' || a === 'Tenure' ? GOLD : IVORY}>
                {b}
              </T>
            </div>
          ))}
        </Box>
      </F>
      <F at={tPmt} x={CX} y={900}>
        <Box w={820} gold pad="18px 30px 12px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <T s={30} c={SAGE} w={600}>
            Annual Payment
          </T>
          <T s={48} c={GOLD}>
            ≈ ७.८९ करोड
          </T>
        </Box>
      </F>
      <F at={tTot} x={CX} y={1080}>
        <Box w={820} pad="18px 30px 12px">
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <T s={26} c={SAGE} w={600}>
              Construction Period (सरकार)
            </T>
            <T s={28}>४०.०० करोड</T>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <T s={26} c={SAGE} w={600}>
              Annuity: ७.८९ × १५
            </T>
            <T s={28}>११८.३३ करोड</T>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', borderTop: `1.5px solid ${GOLD}`, marginTop: 8, paddingTop: 8}}>
            <T s={30}>Total Nominal Payment</T>
            <T s={40} c={GOLD}>
              ≈ १५८.३३ करोड
            </T>
          </div>
        </Box>
      </F>
      <F at={tEx} x={CX} y={1270}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <T s={26} c={SAGE} w={600}>
            समावेश छैनन्:
          </T>
          <Pill c={NEG} s={24}>
            Maintenance Cost
          </Pill>
          <Pill c={NEG} s={24}>
            Other Cost Adjustments
          </Pill>
        </div>
      </F>
      <Note at={tIn + 10} y={1380}>
        Hypothetical Equal Annual Payment Scenario
      </Note>
      <F at={tTot + 30} x={CX} y={1445}>
        <T s={22} c={MUTED} w={600}>
          Nominal Total ≠ Present Value · वास्तविक HAM संरचना फरक हुन सक्छ
        </T>
      </F>
      {Math.abs(PMT - 7.888) > 0.01 || Math.abs(TOT - 158.33) > 0.01 ? <T>CHECK</T> : null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11. cash vs liability (s20)
const HmCash: React.FC = () => {
  const {f, at} = useBoard(20);
  const t1 = at('Immediate');
  const t2 = at('Long-term');
  const bars = 15;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="आज बनाम भविष्य">FISCAL TIMING</Kicker>
      <F at={t1} x={80} y={620} anchor="left">
        <Box w={400} h={420} pad="24px 26px 16px">
          <T s={24} c={SAGE} w={600}>
            आज
          </T>
          <T s={34}>Immediate Cash Outflow</T>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 30, marginTop: 30, height: 180}}>
            <div style={{width: 90, height: 180, border: '1.5px dashed rgba(245,243,233,0.35)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
              <T s={24} c={SAGE} w={600}>
                १००
              </T>
            </div>
            <div style={{width: 90, height: 180 * (1 - 0.6 * ramp(f, at('घटाउँछ'), at('घटाउँछ') + 24)), background: POS, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
              <T s={24} c={BG1}>
                ४०
              </T>
            </div>
          </div>
          <T s={30} c={POS} style={{marginTop: 8}}>
            घट्छ
          </T>
        </Box>
      </F>
      <F at={t2} x={530} y={620} anchor="left">
        <Box w={420} h={420} gold pad="24px 26px 16px">
          <T s={24} c={SAGE} w={600}>
            भविष्य (१५ वर्ष)
          </T>
          <T s={34}>Long-term Fiscal Liability</T>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 6, marginTop: 30, height: 180}}>
            {Array.from({length: bars}).map((_, i) => {
              const p = ramp(f, t2 + i * 3, t2 + i * 3 + 12);
              return <div key={i} style={{width: 17, height: 120 * p, background: GOLD, opacity: 0.85}} />;
            })}
          </div>
          <T s={30} c={GOLD} style={{marginTop: 8}}>
            सिर्जना हुन्छ
          </T>
        </Box>
      </F>
      <F at={at('सिर्जना') + 6} x={CX} y={1050}>
        <Box w={820} gold pad="22px 30px 16px" style={{textAlign: 'center'}}>
          <T s={40} c={CHAMP}>
            Deferred Payment ≠ Cost Elimination
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 12. bankability (s21-22)
const HmBank: React.FC = () => {
  const {f, on, st} = useBoard(21);
  const tP = on(1, 'Predictable');
  const tB = on(1, 'बैंकहरूका');
  const tK = on(2, 'Bankability');
  const pillars: [string, number][] = [
    ['Payment Capacity', on(2, 'Payment')],
    ['Contractual Security', on(2, 'Contractual')],
    ['Risk Allocation', on(2, 'Risk')],
  ];
  const up = st >= 2 ? ramp(f, st > 2 ? -60 : tK - 12, (st > 2 ? -60 : tK) + 8) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="Opportunity & Bankability">FOR INVESTORS & BANKS</Kicker>
      <div style={{position: 'absolute', left: 0, top: -140 * up, width: 1080, height: 1920, opacity: 1 - 0.4 * up}}>
        <F at={tP} x={80} y={640} anchor="left">
          <Box w={410} pad="22px 24px 16px">
            <Icon k="pvt" s={54} c={GOLD} />
            <T s={26} c={SAGE} w={600}>
              Private Sector
            </T>
            <T s={32}>Predictable Cash Flow</T>
          </Box>
        </F>
        <F at={tB} x={540} y={640} anchor="left">
          <Box w={410} pad="22px 24px 16px">
            <Icon k="bank" s={54} c={GOLD} />
            <T s={26} c={SAGE} w={600}>
              बैंकहरू
            </T>
            <T s={32}>Infrastructure Financing</T>
          </Box>
        </F>
      </div>
      <F at={tK} x={CX} y={800}>
        <div style={{textAlign: 'center'}}>
          <T s={26} c={SAGE} w={600}>
            तर, BANKABILITY निर्भर हुन्छ:
          </T>
        </div>
      </F>
      {pillars.map(([a, t], i) => (
        <F key={a} at={t} x={CX} y={920 + i * 130}>
          <Box w={720} gold pad="18px 28px 12px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Icon k={i === 0 ? 'gov' : i === 1 ? 'shield' : 'scale'} s={50} c={GOLD} />
            <T s={38}>{a}</T>
          </Box>
        </F>
      ))}
      <Note at={tP + 30} y={1390} wrap>
        Cash flow predictability remains subject to government payment performance and contractual conditions.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13. the question (s23)
const HmQuestion: React.FC = () => {
  const {f, at} = useBoard(23);
  const t1 = at('१००');
  const t2 = at('१५८');
  const p2 = ramp(f, t2, t2 + 30);
  const H = 520;
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="आर्थिक रूपमा उचित हो त?">THE KEY QUESTION</Kicker>
      <div style={{position: 'absolute', left: 120, top: 1150, width: 820, height: 2, background: 'rgba(245,243,233,0.25)'}} />
      <F at={t1} x={300} y={1150 - (H * 100) / 158.33 / 2} dur={22}>
        <div style={{width: 200, height: (H * 100) / 158.33, background: 'rgba(245,243,233,0.18)', border: '1.5px solid rgba(245,243,233,0.4)'}} />
      </F>
      <F at={t1} x={300} y={1200}>
        <T s={30}>Project: १०० करोड</T>
      </F>
      <div style={{position: 'absolute', left: 640, top: 1150 - H * p2, width: 200, height: H * p2, background: `linear-gradient(180deg, ${CHAMP}, ${GOLD})`, opacity: p2 > 0 ? 1 : 0}} />
      <F at={t2} x={740} y={1200}>
        <T s={30} c={GOLD}>
          Payment: ≈ १५८ करोड
        </T>
      </F>
      <F at={t2 + 30} x={740} y={1150 - H - 50}>
        <T s={24} c={SAGE} w={600}>
          Nominal, १५ वर्षमा
        </T>
      </F>
      <F at={at('उचित')} x={CX} y={1330}>
        <T s={60} c={CHAMP}>
          ?
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 14. evaluation (s24-25)
const HmEval: React.FC = () => {
  const {f, on, st} = useBoard(24);
  const tTP = on(1, 'Total');
  const x = st >= 1 ? ramp(f, st > 1 ? -60 : on(1, 'आउँदैन') - 6, (st > 1 ? -60 : on(1, 'आउँदैन')) + 14) : 0;
  const items: [string, number][] = [
    ['Net Present Value', on(2, 'Net')],
    ['Cost of Capital', on(2, 'Cost')],
    ['Lifecycle Cost', on(2, 'Lifecycle')],
    ['Economic Return', on(2, 'Economic')],
    ['Value for Money', on(2, 'Value', 2)],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="तुलनात्मक विश्लेषण">HOW TO JUDGE</Kicker>
      <F at={tTP} x={CX} y={520}>
        <div style={{position: 'relative'}}>
          <T s={44} c={SAGE}>
            Total Payment मात्र
          </T>
          <div style={{position: 'absolute', left: -10, top: '52%', width: `${(100 + 6) * x}%`, height: 3, background: NEG}} />
        </div>
      </F>
      {items.map(([a, t], i) => (
        <F key={a} at={t} x={170} y={680 + i * 120} anchor="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <svg width={40} height={40} viewBox="0 0 40 40">
              <rect x={2} y={2} width={36} height={36} rx={6} fill="none" stroke={GOLD} strokeWidth={2.5} />
              <path d="M10 21 L17 28 L30 13" fill="none" stroke={GOLD} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <T s={44}>{a}</T>
          </div>
        </F>
      ))}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 15. economic value (s26)
const HmValue: React.FC = () => {
  const {at} = useBoard(26);
  const rows: [string, string, string, number][] = [
    ['Transportation Cost', '↓', 'घट्छ', at('Transportation')],
    ['Economic Activity', '↑', 'बढ्छ', at('Economic')],
    ['आर्थिक लाभ', '↑', 'पर्याप्त', at('पर्याप्त')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="समयमै सडक निर्माण भए">IF THE ROAD DELIVERS</Kicker>
      {rows.map(([a, ar, b, t], i) => (
        <F key={a} at={t} x={CX} y={620 + i * 150}>
          <Box w={820} pad="20px 30px 14px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <T s={40}>{a}</T>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <T s={48} c={POS}>
                {ar}
              </T>
              <T s={32} c={POS}>
                {b}
              </T>
            </div>
          </Box>
        </F>
      ))}
      <F at={at('यस्तो')} x={CX} y={1130}>
        <Box w={820} gold pad="22px 30px 16px" style={{textAlign: 'center'}}>
          <T s={26} c={SAGE} w={600}>
            तब मात्र
          </T>
          <T s={40} c={GOLD}>
            Financing Model उचित हुन सक्छ
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 16. fiscal pressure (s27)
const HmFiscal: React.FC = () => {
  const {f, at} = useBoard(27);
  const t1 = at('कमजोर');
  const t2 = at('अत्यधिक');
  const t3 = at('Fiscal');
  const tilt = 12 * ramp(f, at('दबाब') - 6, at('दबाब') + 30);
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker title="Fiscal Sustainability मा दबाब">THE RISK SIDE</Kicker>
      <F at={t1} x={CX} y={570}>
        <Pill c={NEG} s={34}>
          कमजोर Project Selection
        </Pill>
      </F>
      <F at={t2} x={CX} y={680}>
        <Pill c={NEG} s={34}>
          अत्यधिक Future Payment Commitment
        </Pill>
      </F>
      <F at={t3} x={CX} y={1000}>
        <div style={{transform: `rotate(${tilt}deg)`}}>
          <svg width={560} height={260} viewBox="0 0 560 260">
            <line x1={40} y1={60} x2={520} y2={60} stroke={IVORY} strokeWidth={4} />
            <rect x={40} y={70} width={150} height={70} fill="rgba(245,243,233,0.10)" stroke={SAGE} strokeWidth={2} />
            <rect x={370} y={70} width={150} height={110} fill="rgba(224,138,116,0.22)" stroke={NEG} strokeWidth={2} />
          </svg>
        </div>
      </F>
      <div style={{position: 'absolute', left: CX - 4, top: 920, width: 8, height: 200, background: GOLD, opacity: ramp(f, t3, t3 + 16)}} />
      <F at={t3} x={CX} y={1170}>
        <T s={36} c={IVORY}>
          Fiscal Sustainability
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 17. strategy (s28-29)
const HmStrategy: React.FC = () => {
  const {f, on, st} = useBoard(28);
  const strike = st >= 1 ? ramp(f, st > 1 ? -60 : on(1, 'होइन') - 4, (st > 1 ? -60 : on(1, 'होइन')) + 16) : 0;
  const pills: [string, number][] = [
    ['Capital Mobilization', on(2, 'Capital')],
    ['Risk Allocation', on(2, 'Risk')],
    ['Long-term Financial Commitment', on(2, 'Long-term')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Kicker still={st > 1} title="HAM भनेको के हो?">THE BIGGER PICTURE</Kicker>
      <F at={on(1, 'खर्च')} x={CX} y={540}>
        <div style={{position: 'relative'}}>
          <T s={42} c={SAGE}>
            खर्च घटाउने माध्यम मात्र
          </T>
          <div style={{position: 'absolute', left: -10, top: '52%', width: `${106 * strike}%`, height: 3, background: NEG}} />
        </div>
      </F>
      {pills.map(([a, t], i) => (
        <F key={a} at={t} x={CX} y={700 + i * 140}>
          <Box w={780} pad="22px 30px 14px" style={{textAlign: 'center'}}>
            <T s={40}>{a}</T>
          </Box>
        </F>
      ))}
      <F at={on(2, 'रणनीति')} x={CX} y={1170}>
        <div style={{textAlign: 'center'}}>
          <div style={{width: 120, height: 2, background: GOLD, margin: '0 auto 16px'}} />
          <T s={52} c={GOLD}>
            व्यवस्थापनको रणनीति
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 18. close (s30-31)
const HmClose: React.FC = () => {
  const {f, on, st, dur} = useBoard(30);
  const tA = on(1, 'कति');
  const tB = on(1, 'कति', 2);
  const dim = st >= 1 ? ramp(f, st > 1 ? -60 : tB - 4, (st > 1 ? -60 : tB) + 16) : 0;
  const fadeOut = st === 2 ? 1 - ramp(f, 0, 16) : st > 2 ? 0 : 1;
  const tBrand = st === 2 ? 8 : 1e9;
  const sep = st === 2 ? ramp(f, 26, 60) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{opacity: fadeOut}}>
        <Kicker still={st > 1} title="Infrastructure Financing को सफलता">CONCLUSION</Kicker>
        <F at={tA} x={CX} y={680}>
          <div style={{textAlign: 'center', opacity: 1 - 0.6 * dim}}>
            <T s={28} c={SAGE} w={600}>
              होइन
            </T>
            <T s={44} c={SAGE}>
              कति पैसा जुटाइयो
            </T>
          </div>
        </F>
        <F at={tB} x={CX} y={930}>
          <Box w={820} gold pad="26px 30px 18px" style={{textAlign: 'center'}}>
            <T s={28} c={SAGE} w={600}>
              बरु, परिचालित पूँजीबाट
            </T>
            <T s={50} c={GOLD}>
              कति Economic Value
            </T>
            <T s={36}>सिर्जना भयो</T>
          </Box>
        </F>
      </div>
      <F at={tBrand} x={CX} y={820} dur={30}>
        <div style={{textAlign: 'center'}}>
          <Logo size={120} style={{margin: '0 auto 34px'}} />
          <T s={64} w={700} style={{letterSpacing: 6}}>
            GROWTH GRANTHA
          </T>
          <div style={{width: 420 * sep, height: 1.5, background: GOLD, margin: '24px auto'}} />
          <T s={32} c={CHAMP} w={600} style={{letterSpacing: 8}}>
            BEYOND THE NUMBERS
          </T>
        </div>
      </F>
      {dur < 0 && null}
    </AbsoluteFill>
  );
};

export const HAM_SCENES: Record<string, React.FC> = {
  'hm-gap': HmGap,
  'hm-intro': HmIntro,
  'hm-models': HmModels,
  'hm-epc': HmEpc,
  'hm-bot': HmBot,
  'hm-hybrid': HmHybrid,
  'hm-struct': HmStruct,
  'hm-annuity': HmAnnuity,
  'hm-risk': HmRisk,
  'hm-calc': HmCalc,
  'hm-cash': HmCash,
  'hm-bank': HmBank,
  'hm-question': HmQuestion,
  'hm-eval': HmEval,
  'hm-value': HmValue,
  'hm-fiscal': HmFiscal,
  'hm-strategy': HmStrategy,
  'hm-close': HmClose,
};
