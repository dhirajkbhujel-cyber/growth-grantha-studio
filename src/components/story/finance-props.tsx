import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT, LC} from '../../theme';

/**
 * Finance story props (light theme): cash stacks, calculator, loan agreement,
 * interest meter, weighing scale, shields, mind bubble, bank interior, wallet,
 * everyday-expense icons, question mark. Reusable across Growth Grantha videos.
 */
const abs = (x: number, y: number, w: number, h: number, s?: React.CSSProperties): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h, ...s});

// ------------------------------------------------------------------ money
/** Stack of banknotes; `n` bundles tall. */
export const CashStack: React.FC<{w?: number; n?: number; label?: string; tint?: string}> = ({w = 220, n = 6, label, tint = '#3FB67F'}) => {
  const bh = w * 0.16;
  return (
    <div style={{width: w, height: n * bh * 0.72 + bh + (label ? 56 : 0), position: 'relative', fontFamily: FONT}}>
      {new Array(n).fill(0).map((_, i) => (
        <div key={i} style={abs((i % 2) * 6 - 3, (n - 1 - i) * bh * 0.72, w, bh, {borderRadius: 8, background: `linear-gradient(180deg, #D7F5E3, ${tint})`, border: '2px solid #23855A', boxShadow: '0 4px 8px rgba(0,0,0,0.08)'})}>
          <div style={abs(w * 0.42, 0, w * 0.16, bh - 4, {background: LC.goldSoft, borderLeft: '2px solid #C9A227', borderRight: '2px solid #C9A227'})} />
        </div>
      ))}
      {label && <div style={{position: 'absolute', bottom: 0, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: w * 0.15, color: LC.ink}}>{label}</div>}
    </div>
  );
};

/** One banknote (e.g. flying into compartments). */
export const Note: React.FC<{w?: number; c?: string}> = ({w = 110, c = '#3FB67F'}) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 100 50">
    <rect x="1" y="1" width="98" height="48" rx="6" fill="#DFF6E8" stroke={c} strokeWidth="3" />
    <circle cx="50" cy="25" r="12" fill="none" stroke={c} strokeWidth="3" />
    <text x="50" y="31" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="16" fill={c}>
      रु
    </text>
    <rect x="8" y="8" width="16" height="6" rx="3" fill={c} opacity="0.5" />
    <rect x="76" y="36" width="16" height="6" rx="3" fill={c} opacity="0.5" />
  </svg>
);

export const Wallet: React.FC<{w?: number; open?: number}> = ({w = 200, open = 0}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 100 80" style={{overflow: 'visible'}}>
    {open > 0 && (
      <g transform={`translate(0 ${-open * 18})`}>
        <rect x="18" y="8" width="60" height="28" rx="4" fill="#DFF6E8" stroke="#3FB67F" strokeWidth="2.5" />
      </g>
    )}
    <rect x="6" y="20" width="88" height="56" rx="10" fill="#6B4226" />
    <rect x="6" y="20" width="88" height="16" rx="8" fill="#7E5232" />
    <rect x="62" y="40" width="34" height="20" rx="6" fill="#5A361E" />
    <circle cx="72" cy="50" r="4" fill={LC.gold} />
  </svg>
);

// ------------------------------------------------------------------ tools
/** Big calculator; `display` text on its screen, `press` 0..1 highlights a key. */
export const Calculator: React.FC<{w?: number; display?: string; press?: number}> = ({w = 300, display = '0', press = 0}) => {
  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
  const kw = (w - 60) / 4;
  return (
    <div style={{width: w, height: w * 1.38, borderRadius: w * 0.09, background: 'linear-gradient(180deg,#22313F,#141E28)', boxShadow: '0 26px 50px rgba(19,36,26,0.3)', position: 'relative', fontFamily: FONT}}>
      <div style={abs(20, 20, w - 40, w * 0.3, {borderRadius: 14, background: '#CFF2DF', color: LC.ink, fontWeight: 800, fontSize: w * 0.13, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 16px', boxSizing: 'border-box', whiteSpace: 'nowrap', overflow: 'hidden'})}>{display}</div>
      {keys.map((k, i) => {
        const hot = k === '=' && press > 0;
        return (
          <div key={k} style={abs(20 + (i % 4) * (kw + 6.5), w * 0.38 + Math.floor(i / 4) * (kw * 0.86 + 6), kw, kw * 0.86, {borderRadius: 12, background: hot ? LC.gold : k.match(/[0-9.]/) ? '#3A4A5A' : LC.emerald, color: '#FFF', fontWeight: 800, fontSize: kw * 0.42, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: hot ? `scale(${1 - press * 0.1})` : undefined})}>
            {k}
          </div>
        );
      })}
    </div>
  );
};

/** Loan agreement with fields; `sign` 0..1 draws the signature. */
export const LoanDoc: React.FC<{w?: number; amount: string; rate?: string; sign?: number; stamp?: boolean}> = ({w = 360, amount, rate, sign = 0, stamp}) => (
  <div style={{width: w, height: w * 1.25, background: '#FFF', borderRadius: 18, boxShadow: LC.shadow, border: `1px solid ${LC.line}`, position: 'relative', fontFamily: FONT, overflow: 'hidden'}}>
    <div style={abs(0, 0, w, w * 0.2, {background: LC.red, color: '#FFF', fontWeight: 800, fontSize: w * 0.09, display: 'flex', alignItems: 'center', justifyContent: 'center'})}>LOAN AGREEMENT</div>
    <div style={abs(w * 0.08, w * 0.27, w * 0.84, 40, {fontSize: w * 0.065, color: LC.muted, fontWeight: 700})}>रकम</div>
    <div style={abs(w * 0.08, w * 0.35, w * 0.84, 60, {fontSize: w * 0.12, color: LC.ink, fontWeight: 800})}>{amount}</div>
    {rate && <div style={abs(w * 0.08, w * 0.53, w * 0.84, 40, {fontSize: w * 0.065, color: LC.muted, fontWeight: 700})}>वार्षिक ब्याज</div>}
    {rate && <div style={abs(w * 0.08, w * 0.61, w * 0.84, 60, {fontSize: w * 0.12, color: LC.red, fontWeight: 800})}>{rate}</div>}
    <div style={abs(w * 0.08, w * 1.08, w * 0.84, 3, {background: LC.ink, opacity: 0.4})} />
    <svg width={w} height={w * 0.3} viewBox="0 0 100 30" style={{position: 'absolute', left: 0, top: w * 0.86}}>
      <path d="M12 22 C18 6 22 26 28 14 S38 6 42 20 S52 24 58 12 S70 8 74 18 L86 16" fill="none" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - sign} />
    </svg>
    {stamp && (
      <div style={abs(w * 0.55, w * 0.7, w * 0.36, w * 0.36, {borderRadius: '50%', border: `5px solid ${LC.emerald}`, color: LC.emerald, fontWeight: 800, fontSize: w * 0.07, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-14deg)', opacity: 0.85})}>APPROVED</div>
    )}
  </div>
);

/** Pen (for signing); place its tip with the wrapper. */
export const Pen: React.FC<{w?: number}> = ({w = 120}) => (
  <svg width={w} height={w} viewBox="0 0 100 100">
    <path d="M10 90 L18 70 L78 10 L90 22 L30 82 Z" fill="#1E3A8A" />
    <path d="M10 90 L18 70 L30 82 Z" fill="#F3D9A4" />
    <path d="M70 18 L82 30" stroke="#FFF" strokeWidth="3" />
  </svg>
);

/** Half-circle gauge, value 0..1 (red = cost). */
export const Meter: React.FC<{w?: number; v: number; label?: string; c?: string}> = ({w = 300, v, label, c = LC.red}) => {
  const a = Math.PI * (1 - Math.max(0, Math.min(1, v)));
  return (
    <div style={{width: w, height: w * 0.68, position: 'relative', fontFamily: FONT}}>
      <svg width={w} height={w * 0.56} viewBox="0 0 100 56">
        <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke="rgba(19,36,26,0.1)" strokeWidth="9" strokeLinecap="round" />
        <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - v} />
        <line x1="50" y1="50" x2={50 + Math.cos(a) * 34} y2={50 - Math.sin(a) * 34} stroke={LC.ink} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="50" cy="50" r="5" fill={LC.ink} />
      </svg>
      {label && <div style={{position: 'absolute', bottom: 0, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: w * 0.11, color: c}}>{label}</div>}
    </div>
  );
};

/** Balance scale; tilt -1..1 (positive = right side heavier). Pans hold `left`/`right` nodes. */
export const Scale: React.FC<{w?: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode}> = ({w = 640, tilt, left, right}) => {
  const ang = tilt * 12;
  const arm = w * 0.42;
  const dy = Math.sin((ang * Math.PI) / 180) * arm;
  const pan = (x: number, y: number, node: React.ReactNode, key: string) => (
    <div key={key} style={abs(x - w * 0.17, y, w * 0.34, w * 0.4)}>
      <svg width={w * 0.34} height={w * 0.4} viewBox="0 0 100 118" style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M50 0 L10 84 M50 0 L90 84" stroke="#9AA5B1" strokeWidth="2.5" />
        <path d="M2 84 L98 84 Q90 108 50 108 Q10 108 2 84 Z" fill={LC.gold} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: w * 0.12, display: 'flex', justifyContent: 'center'}}>{node}</div>
    </div>
  );
  return (
    <div style={{width: w, height: w * 0.86, position: 'relative'}}>
      <div style={abs(w / 2 - 10, w * 0.12, 20, w * 0.66, {background: '#7B8794', borderRadius: 10})} />
      <div style={abs(w / 2 - w * 0.14, w * 0.76, w * 0.28, 24, {background: '#52606D', borderRadius: 12})} />
      <div style={abs(w / 2 - arm, w * 0.12, arm * 2, 14, {background: '#52606D', borderRadius: 7, transform: `rotate(${ang}deg)`})} />
      <div style={abs(w / 2 - 18, w * 0.12 - 12, 36, 36, {background: LC.gold, borderRadius: 18})} />
      {pan(w / 2 - arm, w * 0.12 - dy, left, 'l')}
      {pan(w / 2 + arm, w * 0.12 + dy, right, 'r')}
    </div>
  );
};

/** Shield with an icon and a label underneath. */
export const Shield: React.FC<{w?: number; c?: string; icon: React.ReactNode; label: string; glow?: number}> = ({w = 220, c = LC.emerald, icon, label, glow = 0}) => (
  <div style={{width: w, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: FONT}}>
    <div style={{position: 'relative', width: w, height: w * 1.1, filter: glow ? `drop-shadow(0 0 ${24 * glow}px ${c})` : undefined}}>
      <svg width={w} height={w * 1.1} viewBox="0 0 100 110" style={{position: 'absolute'}}>
        <path d="M50 4 L92 18 L92 52 C92 80 72 98 50 106 C28 98 8 80 8 52 L8 18 Z" fill={c} />
        <path d="M50 12 L84 24 L84 52 C84 75 68 90 50 97 C32 90 16 75 16 52 L16 24 Z" fill="#FFF" opacity="0.92" />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: w * 0.06}}>{icon}</div>
    </div>
    <div style={{marginTop: 8, fontWeight: 800, fontSize: w * 0.15, color: LC.ink, textAlign: 'center', lineHeight: 1.15, whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);

/** Simple line icons used inside shields / compartments. */
export const Icon: React.FC<{name: 'medical' | 'home' | 'edu' | 'family' | 'bank' | 'tax' | 'penalty' | 'salary' | 'chart' | 'umbrella' | 'cart'; s?: number; c?: string}> = ({name, s = 70, c = LC.ink}) => {
  const p: Record<string, React.ReactNode> = {
    medical: <path d="M38 14 h24 v24 h24 v24 h-24 v24 h-24 v-24 h-24 v-24 h24 z" fill={LC.red} />,
    home: (
      <g fill="none" stroke={c} strokeWidth="7" strokeLinejoin="round">
        <path d="M14 50 L50 18 L86 50" />
        <path d="M24 44 V86 H76 V44" />
        <rect x="42" y="60" width="16" height="26" fill={c} />
      </g>
    ),
    edu: (
      <g fill={c}>
        <path d="M50 18 L94 38 L50 58 L6 38 Z" />
        <path d="M24 48 V68 Q50 84 76 68 V48 L50 60 Z" />
      </g>
    ),
    family: (
      <g fill={c}>
        <circle cx="32" cy="30" r="11" />
        <circle cx="68" cy="30" r="11" />
        <circle cx="50" cy="52" r="8" />
        <path d="M14 86 Q14 50 32 46 Q50 50 50 86 Z" />
        <path d="M50 86 Q50 50 68 46 Q86 50 86 86 Z" />
      </g>
    ),
    bank: (
      <g fill={c}>
        <path d="M50 10 L90 32 H10 Z" />
        {[20, 40, 60, 74].map((x) => (
          <rect key={x} x={x} y="38" width="8" height="38" />
        ))}
        <rect x="10" y="80" width="80" height="9" />
      </g>
    ),
    tax: (
      <g>
        <text x="50" y="68" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="58" fill={c}>
          %
        </text>
      </g>
    ),
    penalty: (
      <g fill="none" stroke={LC.red} strokeWidth="8" strokeLinecap="round">
        <circle cx="50" cy="50" r="34" />
        <path d="M26 26 L74 74" />
      </g>
    ),
    salary: (
      <g>
        <rect x="10" y="26" width="80" height="48" rx="8" fill="#DFF6E8" stroke={LC.emerald} strokeWidth="6" />
        <circle cx="50" cy="50" r="12" fill={LC.emerald} />
      </g>
    ),
    chart: (
      <g fill={LC.emerald}>
        <rect x="14" y="56" width="16" height="30" rx="3" />
        <rect x="40" y="40" width="16" height="46" rx="3" />
        <rect x="66" y="20" width="16" height="66" rx="3" fill={LC.gold} />
      </g>
    ),
    umbrella: (
      <g>
        <path d="M10 50 Q50 0 90 50 Z" fill={LC.blue} />
        <path d="M50 50 V82 Q50 92 40 88" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
    ),
    cart: (
      <g fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 18 H22 L32 64 H80 L88 32 H26" />
        <circle cx="38" cy="80" r="6" fill={c} />
        <circle cx="74" cy="80" r="6" fill={c} />
      </g>
    ),
  };
  return (
    <svg width={s} height={s} viewBox="0 0 100 100">
      {p[name]}
    </svg>
  );
};

/** Everyday expenses (purchasing power visual). */
export const Grocery: React.FC<{kind: 'rice' | 'gas' | 'veg' | 'bag'; s?: number}> = ({kind, s = 150}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {kind === 'rice' && (
      <g>
        <path d="M22 26 Q50 14 78 26 L84 90 Q50 98 16 90 Z" fill="#F3E6C8" stroke="#B89B5E" strokeWidth="3" />
        <path d="M26 24 Q50 34 74 24" stroke="#B89B5E" strokeWidth="3" fill="none" />
        <text x="50" y="68" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="18" fill="#7A5B1E">
          चामल
        </text>
      </g>
    )}
    {kind === 'gas' && (
      <g>
        <rect x="26" y="26" width="48" height="66" rx="20" fill="#E5484D" />
        <rect x="38" y="10" width="24" height="18" rx="4" fill="#9AA5B1" />
        <rect x="30" y="52" width="40" height="8" fill="#FFF" opacity="0.6" />
      </g>
    )}
    {kind === 'veg' && (
      <g>
        <path d="M14 46 H86 L76 90 H24 Z" fill="#C8A27A" />
        <circle cx="34" cy="40" r="12" fill="#E5484D" />
        <circle cx="54" cy="36" r="13" fill="#3FB67F" />
        <path d="M70 46 L84 18 L76 46 Z" fill="#F59E0B" />
      </g>
    )}
    {kind === 'bag' && (
      <g>
        <rect x="22" y="30" width="56" height="60" rx="12" fill={LC.blue} />
        <path d="M36 30 Q36 14 50 14 Q64 14 64 30" stroke={LC.ink} strokeWidth="5" fill="none" />
        <rect x="32" y="56" width="36" height="18" rx="5" fill="#FFF" opacity="0.5" />
      </g>
    )}
  </svg>
);

/** Big bouncing question mark. */
export const QuestionMark: React.FC<{s?: number; c?: string}> = ({s = 280, c = LC.gold}) => {
  const f = useCurrentFrame();
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{transform: `rotate(${Math.sin(f / 5) * 6}deg)`, filter: 'drop-shadow(0 16px 26px rgba(168,107,0,0.35))'}}>
      <circle cx="50" cy="50" r="47" fill={c} />
      <text x="50" y="72" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="70" fill="#FFF">
        ?
      </text>
    </svg>
  );
};

/** Thought bubble (cloud) with child content. */
export const MindBubble: React.FC<{w: number; h: number; children?: React.ReactNode; tailX?: number}> = ({w, h, children, tailX = 0.2}) => (
  <div style={{width: w, height: h, position: 'relative'}}>
    <div style={abs(0, 0, w, h, {borderRadius: Math.min(w, h) * 0.22, background: 'rgba(255,255,255,0.96)', boxShadow: LC.shadow, border: `3px dashed rgba(14,159,110,0.35)`})} />
    {[0, 1, 2].map((i) => (
      <div key={i} style={abs(w * tailX - i * 26, h + 14 + i * 34, 34 - i * 8, 34 - i * 8, {borderRadius: '50%', background: '#FFF', boxShadow: LC.shadow})} />
    ))}
    <div style={{position: 'absolute', inset: 0}}>{children}</div>
  </div>
);

/** Modern bank interior: floor, glass wall, counter with sign. */
export const BankInterior: React.FC<{counterX?: number; sign?: string; floorY?: number}> = ({counterX = 640, sign = 'LOAN', floorY = 1420}) => (
  <>
    <div style={abs(0, floorY, 1080, 1920 - floorY, {background: 'linear-gradient(180deg,#E9EEF0,#DCE3E6)'})} />
    {[0, 1, 2, 3].map((i) => (
      <div key={i} style={abs(40 + i * 250, 520, 220, floorY - 560, {background: 'linear-gradient(180deg, rgba(196,226,240,0.55), rgba(232,244,250,0.35))', borderRadius: 8, border: '3px solid rgba(255,255,255,0.9)'})} />
    ))}
    <div style={abs(0, 500, 1080, 14, {background: '#FFF'})} />
    <div style={abs(counterX, floorY - 250, 1080 - counterX, 250, {background: 'linear-gradient(180deg,#FFFFFF,#EEF2F4)', borderTop: `10px solid ${LC.emerald}`, boxShadow: LC.shadow})} />
    <div style={abs(counterX + 60, 560, 300, 90, {background: LC.ink, color: '#FFF', borderRadius: 16, fontFamily: FONT, fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'})}>{sign}</div>
  </>
);

/** Cosy living room (home scene). */
export const HomeRoom: React.FC<{floorY?: number}> = ({floorY = 1420}) => (
  <>
    <div style={abs(0, floorY, 1080, 1920 - floorY, {background: 'linear-gradient(180deg,#EADFCF,#DED1BE)'})} />
    <div style={abs(120, 560, 360, 420, {background: 'linear-gradient(180deg,#DCEFF8,#F4FAFC)', border: '14px solid #FFF', borderRadius: 10, boxShadow: LC.shadow})} />
    <div style={abs(640, floorY - 230, 360, 230)}>
      <div style={abs(0, 60, 360, 130, {background: '#C2417A', borderRadius: 30, opacity: 0.85})} />
      <div style={abs(-10, 110, 380, 90, {background: '#A8336A', borderRadius: 26})} />
      <div style={abs(10, 190, 20, 40, {background: '#6B4226'})} />
      <div style={abs(330, 190, 20, 40, {background: '#6B4226'})} />
    </div>
    <div style={abs(560, 620, 8, floorY - 620, {background: '#9AA5B1'})} />
    <div style={abs(510, 580, 110, 70, {background: LC.goldSoft, borderRadius: '50% 50% 10px 10px', border: `3px solid ${LC.gold}`})} />
  </>
);
