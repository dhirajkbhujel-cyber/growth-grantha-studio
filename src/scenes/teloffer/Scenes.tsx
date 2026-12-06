import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {EndCard} from '../../components/EndCard';
import {At, ramp, useAt} from '../../components/story/kit';
import {Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {useScene} from '../../lib/context';
import {FONT, LC} from '../../theme';
import {AMBER, Arrow, Banner, Box, Foot, GREEN, GREEN_D, Ico, inr, NAVY, RED, SLATE, T, useCount} from '../udharo/kit';

/**
 * "१०० बचाउन ९०० खर्च?" - financial puzzle explainer (tl-*).
 * s01-s09 = one continuous board (tl-puzzle), s13-s16 = one checklist board (tl-test):
 * each scene keeps everything earlier steps revealed, so cuts between them are invisible.
 * Numbers: 5 x 250 = 1,250; offer 1,150; saving 100; 1,150 - 250 = 900;
 * 2,000 - 250 = 1,750 (12.5% spent); 2,000 - 1,150 = 850 (57.5% spent).
 */

const OIL = '#F2B705';
const Bg: React.FC = () => <LightBackground tint="neutral" />;

// ------------------------------------------------------------ reusable components
export const OilBottleIcon: React.FC<{s?: number; c?: string}> = ({s = 80, c = OIL}) => (
  <svg width={s * 0.55} height={s} viewBox="0 0 44 80">
    <rect x="16" y="2" width="12" height="8" rx="2" fill={NAVY} />
    <path d="M15 10 L29 10 L29 18 C38 22 40 28 40 34 L40 72 C40 76 37 78 34 78 L10 78 C7 78 4 76 4 72 L4 34 C4 28 6 22 15 18 Z" fill="#FFF" stroke={NAVY} strokeWidth="3" />
    <path d="M6 40 L38 40 L38 72 C38 75 36 76 34 76 L10 76 C8 76 6 75 6 72 Z" fill={c} />
    <rect x="9" y="48" width="26" height="14" rx="3" fill="#FFF" opacity="0.85" />
  </svg>
);

type IconName = 'basket' | 'calc' | 'wallet' | 'calendar' | 'shield' | 'food' | 'bus' | 'home' | 'tag' | 'bell';
export const Icon2: React.FC<{name: IconName; s?: number; c?: string}> = ({name, s = 80, c = NAVY}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={s} height={s} viewBox="0 0 64 64">
      {name === 'basket' && <path d="M6 24 L58 24 L52 54 L12 54 Z M20 24 L28 8 M44 24 L36 8 M22 34 L22 46 M32 34 L32 46 M42 34 L42 46" {...st} />}
      {name === 'calc' && <path d="M14 6 L50 6 L50 58 L14 58 Z M20 12 L44 12 L44 24 L20 24 Z M22 34 L23 34 M32 34 L33 34 M42 34 L43 34 M22 43 L23 43 M32 43 L33 43 M42 43 L43 50 M22 52 L23 52 M32 52 L33 52" {...st} />}
      {name === 'wallet' && <path d="M8 18 L48 18 C52 18 56 22 56 26 L56 50 C56 54 52 56 48 56 L12 56 C9 56 8 54 8 50 Z M8 18 L40 8 L44 18 M42 34 L56 34 L56 44 L42 44 Z" {...st} />}
      {name === 'calendar' && <path d="M8 14 L56 14 L56 56 L8 56 Z M8 26 L56 26 M20 8 L20 18 M44 8 L44 18 M18 36 L22 36 M30 36 L34 36 M42 36 L46 36 M18 46 L22 46 M30 46 L34 46" {...st} />}
      {name === 'shield' && <path d="M32 6 L54 14 L54 30 C54 44 44 54 32 58 C20 54 10 44 10 30 L10 14 Z M22 32 L29 39 L43 25" {...st} />}
      {name === 'food' && <path d="M6 32 L58 32 C58 46 46 54 32 54 C18 54 6 46 6 32 Z M20 24 C20 18 24 18 24 12 M32 24 C32 18 36 18 36 12 M44 24 C44 18 48 18 48 12" {...st} />}
      {name === 'bus' && <path d="M12 8 L52 8 L52 48 L12 48 Z M12 30 L52 30 M18 56 L18 48 M46 56 L46 48 M20 40 L22 40 M42 40 L44 40" {...st} />}
      {name === 'home' && <path d="M8 30 L32 10 L56 30 M14 26 L14 56 L50 56 L50 26 M26 56 L26 40 L38 40 L38 56" {...st} />}
      {name === 'tag' && <path d="M8 8 L30 8 L58 36 L36 58 L8 30 Z M20 20 L21 20" {...st} />}
      {name === 'bell' && <path d="M16 44 L16 28 C16 18 24 12 32 12 C40 12 48 18 48 28 L48 44 L54 50 L10 50 Z M26 56 C28 60 36 60 38 56" {...st} />}
    </svg>
  );
};

/** count-up number with prefix */
export const NumberReveal: React.FC<{v: number; at: number; from?: number; s?: number; c?: string; pre?: string; dur?: number}> = ({v, at, from = 0, s = 64, c = NAVY, pre = 'Rs. ', dur = 20}) => {
  const n = useCount(v, at, dur, from);
  return (
    <T s={s} c={c}>
      {pre}
      {inr(n)}
    </T>
  );
};

/** purchase option card */
export const ComparisonCard: React.FC<{opt: 'A' | 'B'; strike?: number; offer?: number; hi?: number; f?: number}> = ({opt, strike = 0, offer = 0, hi = 0}) => {
  const A = opt === 'A';
  return (
    <Box w={460} h={560} pad="26px 24px 20px" glow={hi} accent={hi > 0 ? GREEN : undefined} style={{textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${1 + 0.04 * hi})`, borderLeft: hi > 0 ? `2px solid ${GREEN}44` : undefined}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#FFF', background: NAVY, borderRadius: 18, padding: '6px 22px 0'}}>Option {opt}</div>
      <div style={{height: 150, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4, marginTop: 10}}>
        {new Array(A ? 1 : 5).fill(0).map((_, i) => (
          <OilBottleIcon key={i} s={A ? 140 : 110} />
        ))}
      </div>
      <T s={46}>{A ? '1 Litre' : '5 Litres'}</T>
      {A ? (
        <T s={66} style={{marginTop: 20}}>
          Rs. 250
        </T>
      ) : (
        <>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <T s={offer > 0 ? 40 : 66} c={offer > 0 ? SLATE : NAVY}>
              Rs. 1,250
            </T>
            <div style={{position: 'absolute', left: -6, right: -6, top: '48%', height: 6, background: RED, borderRadius: 3, transform: `scaleX(${strike})`, transformOrigin: 'left'}} />
          </div>
          <div style={{opacity: offer, transform: `scale(${0.6 + 0.4 * offer})`}}>
            <T s={66} c={NAVY}>
              Rs. 1,150
            </T>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#FFF', background: GREEN, borderRadius: 18, padding: '6px 20px 0', marginTop: 4}}>Savings: Rs. 100</div>
          </div>
        </>
      )}
    </Box>
  );
};

/** horizontal cash bar: spent (red) vs remaining (green) out of a 2,000 balance */
export const BalanceBar: React.FC<{label: string; spent: number; at: number; total?: number}> = ({label, spent, at, total = 2000}) => {
  const f = useCurrentFrame();
  const W = 880;
  const p = ramp(f, at, at + 22);
  const left = total - spent;
  return (
    <div style={{width: W}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <T s={40}>{label}</T>
        <T s={34} c={RED} style={{opacity: p}}>
          − Rs. {inr(spent)} ({((spent / total) * 100).toFixed(1)}%)
        </T>
      </div>
      <div style={{position: 'relative', width: W, height: 62, borderRadius: 16, background: GREEN, overflow: 'hidden', marginTop: 8}}>
        <div style={{width: W * (spent / total) * p, height: '100%', background: RED}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'flex-end', gap: 14, marginTop: 8, opacity: ramp(f, at + 10, at + 20)}}>
        <T s={34} c={SLATE} w={700}>
          Remaining Cash:
        </T>
        <NumberReveal v={left} from={total} at={at} s={44} c={GREEN_D} dur={22} />
        <T s={30} c={SLATE} w={700} style={{alignSelf: 'center'}}>
          ({((left / total) * 100).toFixed(1)}%)
        </T>
      </div>
    </div>
  );
};

/** numbered checklist (active row highlighted, done rows ticked) */
export const Checklist: React.FC<{items: string[]; shown: number[]; active: number; done: number[]}> = ({items, shown, active, done}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
    {items.map((it, i) => {
      const on = i === active;
      const ok = done.includes(i);
      return (
        <div key={it} style={{opacity: shown[i], transform: `translateX(${(1 - shown[i]) * -60}px)`}}>
          <Box w={880} accent={on ? GREEN : ok ? GREEN_D : '#CBD5E1'} glow={on ? 1 : 0} pad="14px 26px 8px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 60, height: 60, borderRadius: 30, background: on || ok ? GREEN : '#E2E8F0', color: on || ok ? '#FFF' : NAVY, fontFamily: FONT, fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: ok ? 0 : 5, boxSizing: 'border-box'}}>
              {ok ? <Ico name="check" s={44} c="#FFF" /> : i + 1}
            </div>
            <T s={42} c={on ? NAVY : SLATE}>
              {it}
            </T>
          </Box>
        </div>
      );
    })}
  </div>
);

/** vertical flow of boxes connected by arrows; node i appears at ts[i] */
export const FlowDiagram: React.FC<{nodes: {l: string; c: string}[]; ts: number[]; y0: number; gap: number}> = ({nodes, ts, y0, gap}) => {
  const f = useCurrentFrame();
  return (
    <>
      {nodes.map((n, i) => (
        <React.Fragment key={n.l}>
          {i > 0 && <Arrow x1={540} y1={y0 + (i - 1) * gap + 52} x2={540} y2={y0 + i * gap - 52} p={ramp(f, ts[i] - 8, ts[i])} c={SLATE} w={7} />}
          <At at={ts[i]} x={540} y={y0 + i * gap}>
            <Banner bg={n.c === NAVY ? '#FFFFFF' : n.c} c={n.c === NAVY ? NAVY : '#FFF'} s={50}>
              {n.l}
            </Banner>
          </At>
        </React.Fragment>
      ))}
    </>
  );
};

const Head: React.FC<{children: React.ReactNode; y?: number; s?: number; at?: number | null; c?: string}> = ({children, y = 250, s = 72, at = 0, c = NAVY}) => (
  <At at={at} x={540} y={y}>
    <T s={s} c={c}>
      {children}
    </T>
  </At>
);

// ============================================================ s01-s09 PUZZLE BOARD
export const TlPuzzle: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const scene = useScene();
  const st = Number(scene.id.slice(1));
  /** frame an element of step `s` appears: earlier steps = already there, later = hidden */
  const on = (s: number, word?: string, n = 1, off = 0) => (st > s ? -60 : st < s ? 1e9 : word ? at(word, n) + off : off);
  /** element hidden from the start of step `s` (fades out over its first frames) */
  const off = (s: number) => (st > s ? -60 : st === s ? 0 : undefined);
  const prog = (s: number, a: number, b: number) => (st > s ? 1 : st < s ? 0 : ramp(f, a, b));

  const tCut = st === 2 ? at('छुट') : 0;
  const strike = prog(2, tCut - 4, tCut + 6);
  const offer = prog(2, tCut + 2, tCut + 14);
  const hiB = st === 4 ? ramp(f, 0, 10) : 0;
  const move = prog(5, 0, 16);
  const cardY = interpolate(move, [0, 1], [760, 470]);
  const cardS = interpolate(move, [0, 1], [1, 0.62]);
  const cardX = (x: number) => interpolate(move, [0, 1], [x, x === 290 ? 380 : 700]);
  const dur = scene.durationInFrames;
  const count = 3 - Math.min(2, Math.floor((3 * f) / Math.max(1, dur)));
  const board = st === 9 ? 1 - ramp(f, 0, 10) : 1;

  return (
    <AbsoluteFill>
      <Bg />
      {board > 0 && (
        <AbsoluteFill style={{opacity: board}}>
          <Head at={null} y={240} s={76}>
            <span style={{color: GREEN}}>१००</span> बचाउन <span style={{color: RED}}>९००</span> खर्च?
          </Head>
          {/* s01 basket */}
          <At at={on(1, undefined, 1, 4)} out={off(2)} x={540} y={800}>
            <div style={{width: 300, height: 300, borderRadius: 150, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon2 name="basket" s={190} c={NAVY} />
            </div>
          </At>
          {/* s02 cards (shrink + move up at s05) */}
          {(['A', 'B'] as const).map((o, i) => (
            <div key={o} style={{position: 'absolute', left: cardX(i ? 790 : 290), top: cardY, transform: `translate(-50%, -50%) scale(${cardS})`}}>
              <At at={on(2, i ? 'पाँच' : undefined, 1, i ? -4 : 2)} x={0} y={0}>
                <ComparisonCard opt={o} strike={i ? strike : 0} offer={i ? offer : 0} hi={i ? hiB : st === 3 ? 0.6 + 0.4 * Math.sin(f / 4) : 0} />
              </At>
            </div>
          ))}
          {/* s03 choice + countdown */}
          <At at={on(3)} out={off(4)} x={540} y={1180}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
              <Banner bg={NAVY} s={58}>
                तपाईंको रोजाइ?
              </Banner>
              <div style={{width: 100, height: 100, borderRadius: 50, border: `6px solid ${AMBER}`, background: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 58, color: AMBER, paddingTop: 8, boxSizing: 'border-box'}}>
                {st === 3 ? count : 1}
              </div>
            </div>
          </At>
          {/* s04 saving calc */}
          <At at={on(4, 'फाइदाजनक', 1, -4)} out={off(5)} x={540} y={1180}>
            <div style={{textAlign: 'center'}}>
              <T s={52}>Rs. 1,250 − Rs. 1,150</T>
              <div style={{display: 'flex', justifyContent: 'center', gap: 14}}>
                <T s={66} c={GREEN_D}>
                  =
                </T>
                <NumberReveal v={100} at={st === 4 ? at('फाइदाजनक') : -60} s={66} c={GREEN_D} />
                <T s={66} c={GREEN_D}>
                  Savings
                </T>
              </div>
            </div>
          </At>
          {/* s05 twist */}
          <At at={on(5, 'अर्को', 1, -2)} x={540} y={760} from="up">
            <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#FFF7E6', border: `3px solid ${AMBER}`, borderRadius: 30, padding: '16px 34px 8px', boxShadow: LC.shadow}}>
              <Icon2 name="bell" s={60} c={AMBER} />
              <T s={54} c={NAVY}>
                तर एउटा कुरा छुट्यो!
              </T>
            </div>
          </At>
          {/* s06 balance + 7 days */}
          <At at={on(6, 'खातामा', 1, -2)} x={540} y={900}>
            <Box w={880} accent={NAVY} pad="18px 30px 10px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Icon2 name="wallet" s={56} />
                <T s={38} c={SLATE}>
                  Available Balance
                </T>
              </div>
              <T s={58}>Rs. 2,000</T>
            </Box>
          </At>
          {new Array(7).fill(0).map((_, i) => (
            <At key={i} at={on(6, 'सात', 1, -6 + i * 2)} out={off(7)} x={150 + i * 130} y={1090}>
              <div style={{width: 108, height: 108, borderRadius: 18, background: '#FFF', border: `3px solid ${NAVY}22`, boxShadow: LC.shadow, overflow: 'hidden', textAlign: 'center'}}>
                <div style={{height: 26, background: NAVY}} />
                <T s={46} style={{marginTop: 10}}>
                  {i + 1}
                </T>
              </div>
            </At>
          ))}
          <At at={on(6, 'बाँकी', 2)} out={off(7)} x={540} y={1240}>
            <Banner bg="#FFFFFF" c={NAVY} s={46}>
              Next Salary: 7 Days
            </Banner>
          </At>
          {/* s07 + s08 balance bars */}
          <At at={on(7)} x={540} y={1110}>
            <BalanceBar label="Option A (1 Litre)" spent={250} at={on(7, '१७', 1, -6)} />
          </At>
          <At at={on(8)} x={540} y={1330}>
            <BalanceBar label="Option B (5 Litres)" spent={1150} at={on(8, '८५०', 1, -6)} />
          </At>
        </AbsoluteFill>
      )}
      {st === 9 && <Reveal />}
      {st === 2 && <Sfx name="tick" at={tCut} volume={0.2} />}
      {st === 2 && <Sfx name="pop" at={at('पाँच') - 4} volume={0.16} />}
      {st === 3 && [0, 1, 2].map((i) => <Sfx key={i} name="tick" at={Math.round((i * dur) / 3)} volume={0.14} />)}
      {st === 4 && <Sfx name="coin" at={at('फाइदाजनक')} volume={0.18} />}
      {st === 5 && <Sfx name="notify" at={at('अर्को') - 2} volume={0.2} />}
      {st === 6 && <Sfx name="pop" at={at('खातामा') - 2} volume={0.16} />}
      {st === 7 && <Sfx name="tick" at={at('१७') - 6} volume={0.18} />}
      {st === 8 && <Sfx name="tick" at={at('८५०') - 6} volume={0.18} />}
    </AbsoluteFill>
  );
};

/** s09 main reveal: 100 saved vs 900 extra cash parked in stock */
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t100 = at('१००');
  const t900 = at('९००');
  const tCash = at('नगद');
  const tPark = at('अड्काउनुभयो');
  const fly = ramp(f, tCash - 4, tCash + 18);
  return (
    <>
      <At at={t100 - 2} x={290} y={420} from="up">
        <Box w={440} bg={LC.emeraldSoft} accent={GREEN} pad="22px 24px 14px" style={{textAlign: 'center'}}>
          <T s={36} c={GREEN_D}>
            Savings
          </T>
          <NumberReveal v={100} at={t100} s={70} c={GREEN_D} />
        </Box>
      </At>
      <At at={t900 - 2} x={790} y={420} from="up">
        <Box w={440} bg="#FEF3C7" accent={AMBER} pad="22px 24px 14px" style={{textAlign: 'center'}}>
          <T s={30} c={AMBER} style={{whiteSpace: 'normal'}}>
            Additional Cash Spent Today
          </T>
          <NumberReveal v={900} at={t900} s={70} c={AMBER} />
        </Box>
      </At>
      <At at={t900 + 6} x={540} y={620}>
        <T s={58}>
          1,150 − 250 = <span style={{color: AMBER}}>900</span>
        </T>
      </At>
      <At at={tCash - 10} x={220} y={860}>
        <div style={{width: 170, height: 170, borderRadius: 85, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon2 name="wallet" s={110} />
        </div>
      </At>
      <Arrow x1={330} y1={860} x2={520} y2={860} p={ramp(f, tCash - 6, tCash + 6)} c={SLATE} w={6} dash />
      {fly > 0 && fly < 1 && (
        <div style={{position: 'absolute', left: interpolate(fly, [0, 1], [220, 760]) - 80, top: 860 - 30 - Math.sin(fly * Math.PI) * 90, opacity: 1 - ramp(f, tCash + 14, tCash + 18)}}>
          <Banner bg={AMBER} s={40}>
            Rs. 900
          </Banner>
        </div>
      )}
      <At at={tCash - 8} x={760} y={860}>
        <div style={{display: 'flex', gap: 8, padding: '18px 26px', background: '#FFF', borderRadius: 26, boxShadow: LC.shadow}}>
          {[0, 1, 2, 3].map((i) => (
            <OilBottleIcon key={i} s={120} />
          ))}
        </div>
      </At>
      <At at={tPark} x={760} y={1000}>
        <T s={30} c={SLATE} w={700}>
          +4 Litres = भविष्यको लागि सामान
        </T>
      </At>
      <At at={tPark + 8} x={540} y={1210}>
        <Banner bg={NAVY} s={56}>
          <span style={{color: '#7CE0B4'}}>१०० बचत</span>, <span style={{color: '#FCD34D'}}>९०० अतिरिक्त खर्च!</span>
        </Banner>
      </At>
      <Foot y={1330} opacity={ramp(f, tPark + 16, tPark + 26)}>
        ९०० नोक्सानी होइन: नगद भविष्यमा प्रयोग हुने सामान (inventory) मा अड्कियो।
      </Foot>
      <Sfx name="coin" at={t100} volume={0.18} />
      <Sfx name="tick" at={t900} volume={0.2} />
      <Sfx name="whoosh" at={tCash - 4} volume={0.12} />
      <Sfx name="ding" at={tPark + 8} volume={0.2} />
    </>
  );
};

// ============================================================ s10 CONCEPT
export const TlConcept: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tL = at('Liquidity');
  const tC = at('Cost');
  const tT = at('Trade-off');
  const side = (x: number, t: number, icon: IconName, title: string, sub: string, c: string) => (
    <At at={t - 2} x={x} y={820}>
      <Box w={400} pad="30px 20px 22px" accent={c} style={{textAlign: 'center', borderLeft: `2px solid ${c}44`, borderTop: `10px solid ${c}`}}>
        <Icon2 name={icon} s={110} c={c} />
        <T s={54} c={NAVY} style={{marginTop: 8}}>
          {title}
        </T>
        <T s={34} c={SLATE} w={700} style={{whiteSpace: 'normal', marginTop: 6}}>
          {sub}
        </T>
      </Box>
    </At>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Head y={300} s={60} c={SLATE}>
        Trade-off
      </Head>
      {side(285, tL, 'wallet', 'Liquidity', 'Cash available today', NAVY)}
      {side(795, tC, 'tag', 'Cost Saving', 'Lower total purchase cost', GREEN)}
      <Arrow x1={540} y1={820} x2={505} y2={820} p={ramp(f, tT - 6, tT + 4)} c={AMBER} w={8} />
      <Arrow x1={540} y1={820} x2={575} y2={820} p={ramp(f, tT - 6, tT + 4)} c={AMBER} w={8} />
      <At at={tT} x={540} y={1190}>
        <Banner bg={NAVY} s={58}>
          Liquidity <span style={{color: '#FCD34D'}}>vs.</span> Cost Saving
        </Banner>
      </At>
      <Sfx name="pop" at={tL - 2} volume={0.16} />
      <Sfx name="pop" at={tC - 2} volume={0.16} />
      <Sfx name="ding" at={tT} volume={0.18} />
    </AbsoluteFill>
  );
};

// ============================================================ s11 BALANCED
export const TlBalanced: React.FC = () => {
  const at = useAt();
  const tMany = at('धेरै');
  const tNot = at('होइन');
  return (
    <AbsoluteFill>
      <Bg />
      <At at={tMany - 4} x={540} y={720}>
        <div style={{display: 'flex', gap: 14, padding: '30px 40px', background: '#FFF', borderRadius: 34, boxShadow: LC.shadow}}>
          {[0, 1, 2, 3, 4].map((i) => (
            <OilBottleIcon key={i} s={170} />
          ))}
        </div>
      </At>
      <At at={tNot - 10} x={540} y={940}>
        <div style={{width: 120, height: 120, borderRadius: 60, background: SLATE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: LC.shadow}}>
          <Ico name="check" s={80} c="#FFF" />
        </div>
      </At>
      <At at={tNot - 4} x={540} y={1170}>
        <Banner bg="#FFFFFF" c={NAVY} s={60}>
          Bulk Purchase <span style={{color: SLATE}}>≠</span> Bad Decision
        </Banner>
      </At>
      <Sfx name="pop" at={tMany - 4} volume={0.16} />
      <Sfx name="ding" at={tNot - 4} volume={0.18} />
    </AbsoluteFill>
  );
};

// ============================================================ s12 SMART BULK
export const TlSmart: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const items = [
    {icon: 'calendar' as const, l: 'नियमित आवश्यकता', t: at('नियमित')},
    {icon: 'shield' as const, l: 'बिग्रिने जोखिम छैन', t: at('बिग्रिने')},
    {icon: 'wallet' as const, l: 'पर्याप्त नगद', t: at('पर्याप्त')},
  ];
  const tGood = at('राम्रो');
  return (
    <AbsoluteFill>
      <Bg />
      <Head y={290} s={64}>
        कहिले फाइदाजनक?
      </Head>
      {items.map((it, i) => {
        const x = 200 + i * 340;
        return (
          <React.Fragment key={it.l}>
            <At at={it.t - 2} x={x} y={620}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: 300}}>
                <div style={{width: 160, height: 160, borderRadius: 80, background: '#FFF', border: `5px solid ${GREEN}`, boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Icon2 name={it.icon} s={96} c={GREEN_D} />
                </div>
                <T s={36}>{it.l}</T>
              </div>
            </At>
            <Arrow x1={x} y1={760} x2={540 + (x - 540) * 0.12} y2={930} p={ramp(f, tGood - 10, tGood)} c={GREEN} w={6} />
          </React.Fragment>
        );
      })}
      <At at={tGood} x={540} y={1010}>
        <div style={{width: 150, height: 150, borderRadius: 75, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: LC.shadow}}>
          <Ico name="check" s={100} c="#FFF" />
        </div>
      </At>
      <Ring x={540} y={1010} at={tGood} c={GREEN} size={500} />
      <At at={tGood + 6} x={540} y={1220}>
        <Banner bg={GREEN} s={60}>
          Smart Bulk Purchase
        </Banner>
      </At>
      {items.map((it) => (
        <Sfx key={it.l} name="pop" at={it.t - 2} volume={0.16} />
      ))}
      <Sfx name="ding" at={tGood} volume={0.2} />
    </AbsoluteFill>
  );
};

// ============================================================ s13-s16 3-QUESTION TEST (one board)
const QUESTIONS = ['कति बचत हुन्छ?', 'आजै कति अतिरिक्त खर्च?', 'बाँकी नगदले पुग्छ?'];
export const TlTest: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const st = Number(useScene().id.slice(1)) - 13; // 0 = intro, 1..3 = questions
  const shown = QUESTIONS.map((_, i) => (st > i + 1 ? 1 : st === i + 1 ? ramp(f, 0, 10) : st === 0 ? 0.35 * ramp(f, 10 + i * 6, 20 + i * 6) : 0.35));
  const done = [0, 1, 2].filter((i) => st > i + 1);
  const calc = (a: string, b: string, v: number, c: string, label: string) => {
    const t1 = 4;
    const t2 = Math.min(at(st === 1 ? 'बचत' : 'खर्च') + 2, 30);
    return (
      <>
        <At at={t1} x={540} y={830}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <Icon2 name="calc" s={90} />
            <T s={42} c={SLATE}>
              {a}
            </T>
          </div>
        </At>
        <At at={t1 + 6} x={540} y={960}>
          <T s={66}>{b}</T>
        </At>
        <At at={t2} x={540} y={1080}>
          <div style={{display: 'flex', gap: 14}}>
            <T s={80} c={c}>
              =
            </T>
            <NumberReveal v={v} at={t2} s={80} c={c} />
          </div>
        </At>
        <At at={t2 + 12} x={540} y={1240}>
          <Banner bg={c} s={54}>
            {label}
          </Banner>
        </At>
        <Sfx name="tick" at={t2} volume={0.2} />
      </>
    );
  };
  return (
    <AbsoluteFill>
      <Bg />
      <Head at={st === 0 ? 0 : -60} y={240} s={66}>
        3-Question Financial Test
      </Head>
      <div style={{position: 'absolute', left: 100, top: 330, transform: `scale(${st === 0 ? 1 : 0.9})`, transformOrigin: 'top center'}}>
        <Checklist items={QUESTIONS} shown={shown} active={st - 1} done={done} />
      </div>
      {st === 0 && (
        <At at={at('हिसाब') - 4} x={540} y={1050}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Icon2 name="calc" s={110} />
            <T s={50}>सानो हिसाब, ठूलो फरक</T>
          </div>
        </At>
      )}
      {st === 1 && calc('Regular Price − Offer Price', '1,250 − 1,150', 100, GREEN_D, 'Actual Savings')}
      {st === 2 && calc('Bulk Purchase − Immediate Requirement', '1,150 − 250', 900, RED, 'Additional Cash Outflow')}
      {st === 3 && <Q3 />}
      {st > 0 && <Sfx name="pop" at={0} volume={0.14} />}
    </AbsoluteFill>
  );
};

const Q3: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSpend = at('खर्च', 2);
  const tAsk = at('सक्छु');
  return (
    <>
      <At at={4} x={540} y={860}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Box w={520} accent={GREEN} pad="18px 28px 10px">
            <T s={34} c={SLATE}>
              Remaining Cash
            </T>
            <T s={70} c={GREEN_D}>
              Rs. 850
            </T>
          </Box>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 130, color: AMBER, transform: `rotate(${Math.sin(f / 8) * 8}deg)`, lineHeight: 1}}>?</div>
        </div>
      </At>
      {[
        {i: 'food' as const, l: 'Food'},
        {i: 'bus' as const, l: 'Transportation'},
        {i: 'home' as const, l: 'Household'},
      ].map((x, k) => (
        <At key={x.l} at={tSpend - 6 + k * 5} x={240 + k * 300} y={1080}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
            <div style={{width: 120, height: 120, borderRadius: 60, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon2 name={x.i} s={74} />
            </div>
            <T s={34}>{x.l}</T>
          </div>
        </At>
      ))}
      <At at={tAsk - 4} x={540} y={1280}>
        <Banner bg={NAVY} s={54}>
          Is Remaining Cash Enough?
        </Banner>
      </At>
      <Sfx name="pop" at={tSpend - 6} volume={0.14} />
      <Sfx name="ding" at={tAsk - 4} volume={0.16} />
    </>
  );
};

// ============================================================ s17 WARNING FLOW
export const TlWarn: React.FC = () => {
  const at = useAt();
  const ts = [at('१००') - 4, at('खोज्दा'), at('सापटी') - 4, at('अवस्था')];
  const tNo = at('होइन');
  return (
    <AbsoluteFill>
      <Bg />
      <FlowDiagram
        nodes={[
          {l: 'Rs. 100 Discount', c: NAVY},
          {l: 'Cash Shortage', c: NAVY},
          {l: 'Potential Borrowing', c: RED},
          {l: 'Additional Financial Cost', c: RED},
        ]}
        ts={ts}
        y0={360}
        gap={220}
      />
      <At at={tNo - 6} x={540} y={1290}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Ico name="warn" s={64} c={RED} />
          <T s={48}>यो राम्रो वित्तीय निर्णय होइन</T>
        </div>
      </At>
      {ts.map((t, i) => (
        <Sfx key={i} name={i > 1 ? 'tick' : 'pop'} at={t} volume={0.16} />
      ))}
    </AbsoluteFill>
  );
};

// ============================================================ s18 TWO CARDS
export const TlCards: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tCheap = at('सस्तोमा');
  const tSmart = at('बुद्धिमानीपूर्वक');
  const tDiff = at('फरक');
  const hi = ramp(f, tDiff - 4, tDiff + 8);
  const card = (t: number, title: string, pts: string[], c: string, glow: number, dim: number) => (
    <At at={t} x={540} y={title.startsWith('Cheap') ? 600 : 1040} from="up">
      <Box w={860} accent={c} glow={glow} pad="28px 36px 20px" style={{opacity: 1 - 0.4 * dim, transform: `scale(${1 + 0.04 * glow})`}}>
        <T s={56} c={NAVY}>
          {title}
        </T>
        {pts.map((p) => (
          <div key={p} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10}}>
            <Ico name="check" s={44} c={c} />
            <T s={44} c={SLATE}>
              {p}
            </T>
          </div>
        ))}
      </Box>
    </At>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Head y={290} s={64}>
        याद राख्नुहोस्
      </Head>
      {card(tCheap - 2, 'Cheap Purchase', ['Lower Price'], SLATE, 0, hi)}
      {card(tSmart - 4, 'Smart Financial Decision', ['Lower Cost', 'Adequate Cash'], GREEN, hi, 0)}
      <At at={tDiff} x={540} y={820}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 64, color: AMBER}}>≠</div>
      </At>
      <Sfx name="pop" at={tCheap - 2} volume={0.16} />
      <Sfx name="pop" at={tSmart - 4} volume={0.16} />
      <Sfx name="ding" at={tDiff} volume={0.2} />
    </AbsoluteFill>
  );
};

// ============================================================ s19 FINAL + END CARD
export const TlFinal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tCost = at('घटाउँछ');
  const tSec = at('सुरक्षा');
  const tKeep = at('राख्छ');
  const tEnd = at('राख्छ', 1, {end: true});
  const brand = ramp(f, tEnd + 22, tEnd + 38);
  const pill = (l: string, c: string) => (
    <Box w={400} pad="22px 16px 14px" accent={c} style={{textAlign: 'center', borderLeft: `2px solid ${c}44`, borderTop: `10px solid ${c}`}}>
      <T s={44}>{l}</T>
    </Box>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <At at={tCost - 4} x={290} y={460}>
        {pill('Cost Saving', GREEN)}
      </At>
      <At at={tSec - 8} x={540} y={460}>
        <T s={80} c={SLATE}>
          +
        </T>
      </At>
      <At at={tSec - 4} x={790} y={460}>
        {pill('Financial Security', NAVY)}
      </At>
      <At at={tKeep - 4} x={540} y={680}>
        <Banner bg={GREEN} s={58}>
          = Smart Financial Decision
        </Banner>
      </At>
      <At at={tKeep + 6} x={540} y={980} from="up">
        <Box w={900} pad="34px 30px 26px" style={{textAlign: 'center'}}>
          <T s={60}>खर्च पनि घटोस्।</T>
          <T s={60} c={GREEN_D} style={{marginTop: 10}}>
            आर्थिक सुरक्षा पनि कायम रहोस्।
          </T>
        </Box>
      </At>
      <EndCard p={brand} />
      <Sfx name="pop" at={tCost - 4} volume={0.16} />
      <Sfx name="pop" at={tSec - 4} volume={0.16} />
      <Sfx name="ding" at={tKeep - 4} volume={0.2} />
      <Sfx name="ding" at={tEnd + 24} volume={0.22} />
    </AbsoluteFill>
  );
};

export const TELOFFER_SCENES: Record<string, React.FC> = {
  'tl-puzzle': TlPuzzle,
  'tl-concept': TlConcept,
  'tl-balanced': TlBalanced,
  'tl-smart': TlSmart,
  'tl-test': TlTest,
  'tl-warn': TlWarn,
  'tl-cards': TlCards,
  'tl-final': TlFinal,
};
