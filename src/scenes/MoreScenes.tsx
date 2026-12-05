import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BarChart, Coin, CoinFly} from '../components/charts';
import {Logo} from '../components/Logo';
import {Mascot} from '../components/Mascot';
import {Card, Pill, PopIn, Sfx, Txt, usePunch} from '../components/ui';
import {Burst, Glass, KineticText} from '../components/fx';
import {useCue, useIsTalking, useLayout, useScene, useTimeline} from '../lib/context';
import {C, color} from '../theme';

// ================================================================= BARS
/** BARS - compare values. data: { heading, bars:[{label,value,display?,color,on}], note?, mascot? } */
export const BarsScene: React.FC = () => {
  const s = useScene();
  const L = useLayout();
  const cue = useCue();
  const d = s.data;
  const talking = useIsTalking(s.words);
  const bars = (d.bars ?? []).map((b: any, i: number) => ({...b, at: cue(b.on, 0.15 + i * 0.2)}));
  const zoom = usePunch(bars.slice(1).map((b: any) => b.at), 0.035);
  const V = L.vertical;
  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`}}>
      <PopIn at={0} from="up" style={{position: 'absolute', top: V ? 250 : 80, left: V ? 0 : 120, width: V ? '100%' : undefined, textAlign: V ? 'center' : 'left'}}>
        <Txt size={V ? 88 : 80} stroke={8} c={C.gold}>
          {d.heading}
        </Txt>
      </PopIn>
      <div style={{position: 'absolute', left: V ? 80 : 160, top: V ? 440 : 230}}>
        <BarChart width={V ? 850 : 1150} height={V ? 800 : 640} bars={bars} />
      </div>
      <div style={{position: 'absolute', left: V ? 780 : 1450, top: V ? 1270 : 420}}>
        <Mascot expression={d.mascot ?? 'happy'} size={V ? 220 : 380} talking={talking} enterAt={4} flip={V} />
      </div>
      {d.note && (
        <PopIn at={bars[bars.length - 1]?.at ?? 10} style={{position: 'absolute', top: V ? 1255 : 880, left: V ? 80 : 160, width: V ? 680 : 1150}}>
          <Txt size={V ? 30 : 28} weight={500} c="rgba(255,255,255,0.75)">
            {d.note}
          </Txt>
        </PopIn>
      )}
      {bars.map((b: any, i: number) => (
        <Sfx key={i} name="pop" at={b.at} volume={0.25} />
      ))}
    </AbsoluteFill>
  );
};

// ================================================================= POINTS / TIP
/**
 * POINTS - heading + bullet cards that pop in on cue words. Also used as a TIP
 * (data.icon "tip" shows a light-bulb badge, "warn" a red warning badge).
 * data: { heading, icon?, points:[{text, on?, color?}], mascot? }
 */
export const PointsScene: React.FC = () => {
  const s = useScene();
  const L = useLayout();
  const cue = useCue();
  const d = s.data;
  const talking = useIsTalking(s.words);
  const V = L.vertical;
  const pts = (d.points ?? []).map((p: any, i: number) => ({...p, at: cue(p.on, 0.12 + i * 0.22)}));
  const bulb = (
    <svg width="56" height="56" viewBox="0 0 24 24">
      <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" fill={C.white} />
      <rect x="8.5" y="18" width="7" height="2" rx="1" fill={C.white} />
      <rect x="9.5" y="21" width="5" height="1.6" rx="0.8" fill={C.white} />
    </svg>
  );
  const badge = d.icon === 'warn' ? {bg: 'red', t: '!' as React.ReactNode} : d.icon === 'tip' ? {bg: 'gold', t: bulb} : null;
  return (
    <AbsoluteFill>
      <PopIn at={0} from="up" style={{position: 'absolute', top: V ? 250 : 90, left: V ? 70 : 120, right: V ? 130 : 600, display: 'flex', alignItems: 'center', gap: 24, justifyContent: V ? 'center' : 'flex-start'}}>
        {badge && (
          <div style={{width: 96, height: 96, borderRadius: '50%', background: color(badge.bg), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, fontWeight: 800, color: C.white, flexShrink: 0}}>
            {badge.t}
          </div>
        )}
        <Txt size={V ? 84 : 78} stroke={8} c={C.gold}>
          {d.heading}
        </Txt>
      </PopIn>
      <div style={{position: 'absolute', top: V ? 560 : 260, left: V ? 80 : 120, width: V ? 820 : 1100, display: 'flex', flexDirection: 'column', gap: V ? 30 : 26}}>
        {pts.map((p: any, i: number) => (
          <PopIn key={i} at={p.at} from="left">
            <Glass shineAt={p.at + 4} style={{padding: V ? '26px 34px' : '22px 34px', display: 'flex', gap: 24, alignItems: 'center', borderLeft: `14px solid ${color(p.color ?? 'green')}`}}>
              <Coin size={V ? 64 : 56} />
              <Txt size={V ? 56 : 52} weight={700}>
                {p.text}
              </Txt>
            </Glass>
          </PopIn>
        ))}
      </div>
      <div style={{position: 'absolute', left: V ? 680 : 1420, top: V ? 1150 : 330}}>
        <Mascot expression={d.mascot ?? (d.icon === 'warn' ? 'worried' : 'think')} size={V ? 300 : 450} talking={talking} enterAt={3} />
      </div>
      {pts.map((p: any, i: number) => (
        <Sfx key={i} name="tick" at={p.at} volume={0.3} />
      ))}
    </AbsoluteFill>
  );
};

// ================================================================= TRANSFER
/**
 * TRANSFER - coins fly from one account to another (salary -> savings, etc).
 * data: { from:{label, amount?}, to:{label, amount?}, on?, caption?, mascot? }
 */
export const TransferScene: React.FC = () => {
  const s = useScene();
  const L = useLayout();
  const cue = useCue();
  const d = s.data;
  const talking = useIsTalking(s.words);
  const V = L.vertical;
  const at = cue(d.on, 0.3);
  const a = V ? {x: 540, y: 560} : {x: 520, y: 470};
  const b = V ? {x: 540, y: 1150} : {x: 1400, y: 470};
  const box = (side: any, pos: {x: number; y: number}, highlight: boolean, enter: number) => (
    <PopIn at={enter} style={{position: 'absolute', left: pos.x - 260, top: pos.y - 130, width: 520}}>
      <Glass shineAt={enter + 6} accent={highlight ? 'gold' : undefined} style={{padding: 30, textAlign: 'center'}}>
        <Txt size={52} weight={700}>
          {side.label}
        </Txt>
        {side.amount && (
          <Txt size={68} c={highlight ? 'gold' : 'white'}>
            {side.amount}
          </Txt>
        )}
      </Glass>
    </PopIn>
  );
  return (
    <AbsoluteFill>
      {box(d.from, a, false, 0)}
      {box(d.to, b, true, 6)}
      <CoinFly x0={a.x} y0={a.y + (V ? 110 : 0)} x1={b.x} y1={b.y - (V ? 110 : 0)} at={at} count={4} size={84} />
      {d.caption && (
        <PopIn at={at + 20} style={{position: 'absolute', top: V ? 1330 : 750, width: '100%', textAlign: 'center'}}>
          <Pill bg="gold" fg={C.stroke} size={52}>
            {d.caption}
          </Pill>
        </PopIn>
      )}
      <div style={{position: 'absolute', left: V ? 820 : 870, top: V ? 760 : 560}}>
        <Mascot expression={d.mascot ?? 'happy'} size={V ? 200 : 240} talking={talking} enterAt={2} />
      </div>
      <Sfx name="coin" at={at + 22} volume={0.3} />
      <Sfx name="coin" at={at + 32} volume={0.22} />
    </AbsoluteFill>
  );
};

// ================================================================= CTA
const Icon: React.FC<{kind: 'save' | 'plus'; c: string}> = ({kind, c}) => (
  <svg width="44" height="44" viewBox="0 0 24 24">
    {kind === 'save' ? (
      <path d="M6 3h12v18l-6-4.5L6 21z" fill={c} />
    ) : (
      <path d="M12 4v16M4 12h16" stroke={c} strokeWidth="3.4" strokeLinecap="round" />
    )}
  </svg>
);

/** CTA - big logo + tagline + save/follow buttons + waving mascot. data: { tagline, buttons[], mascot? } */
export const CtaScene: React.FC = () => {
  const s = useScene();
  const tl = useTimeline();
  const L = useLayout();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const d = s.data;
  const talking = useIsTalking(s.words);
  const V = L.vertical;
  const spin = interpolate(frame, [0, 300], [0, 360]);
  const logoPop = spring({frame, fps, config: {damping: 10, stiffness: 120}});
  const buttons: string[] = d.buttons ?? ['सेभ गर्नुहोस्', 'फलो गर्नुहोस्'];
  const btnAt = (i: number) => Math.round((s.words[Math.min(s.words.length - 1, i * 2)]?.startMs ?? 0) / (1000 / fps));
  const logoSize = V ? 420 : 400;
  const logo = (
    <div style={{position: 'relative', width: logoSize, height: logoSize, transform: `scale(${logoPop})`}}>
      <div
        style={{
          position: 'absolute',
          inset: -60,
          borderRadius: '50%',
          background: `conic-gradient(from ${spin}deg, rgba(253,192,12,0.0), rgba(253,192,12,0.55), rgba(253,192,12,0.0) 40%, rgba(65,168,2,0.5), rgba(253,192,12,0.0) 80%)`,
          filter: 'blur(18px)',
        }}
      />
      <Logo size={logoSize} src={tl.brand?.logo} style={{position: 'relative'}} />
      {/* light sweep across the logo */}
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: '40%',
            left: `${interpolate(frame, [10, 34], [-50, 130], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}%`,
            transform: 'skewX(-20deg)',
            background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))',
          }}
        />
      </div>
    </div>
  );
  const btn = (t: string, i: number) => {
    const pulse = 1 + 0.04 * Math.sin((frame - btnAt(i)) / 4);
    return (
      <PopIn key={i} at={btnAt(i)} from="up">
        <div style={{transform: `scale(${pulse})`}}>
          <Pill bg={i === 0 ? 'gold' : 'green'} fg={i === 0 ? C.stroke : 'white'} size={V ? 58 : 52} style={{minWidth: V ? 420 : 380, textAlign: 'center'}}>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 18}}>
              {i === 0 ? <Icon kind="save" c={C.stroke} /> : <Icon kind="plus" c={C.white} />}
              {t}
            </span>
          </Pill>
        </div>
      </PopIn>
    );
  };
  return (
    <AbsoluteFill>
      {V ? (
        <>
          <div style={{position: 'absolute', top: 250, left: L.W / 2 - logoSize / 2}}>{logo}</div>
          <PopIn at={6} from="up" style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center'}}>
            <KineticText text="ग्रोथ ग्रन्थ" size={108} at={6} stagger={5} c={C.gold} stroke={8} />
            <Txt size={50} weight={600} c="rgba(255,255,255,0.9)" style={{whiteSpace: 'pre'}}>
              {d.tagline}
            </Txt>
          </PopIn>
          <div style={{position: 'absolute', top: 1080, right: 120, display: 'flex', flexDirection: 'column', gap: 30, alignItems: 'flex-end'}}>{buttons.map(btn)}</div>
          <div style={{position: 'absolute', left: 70, top: 1080}}>
            <Mascot expression={d.mascot ?? 'wave'} size={330} talking={talking} enterAt={4} />
          </div>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', top: 200, left: 220}}>{logo}</div>
          <PopIn at={6} from="right" style={{position: 'absolute', top: 200, left: 800}}>
            <KineticText text="ग्रोथ ग्रन्थ" size={124} at={6} stagger={5} c={C.gold} stroke={9} align="left" />
            <Txt size={52} weight={600} c="rgba(255,255,255,0.9)" style={{whiteSpace: 'pre'}}>
              {d.tagline}
            </Txt>
          </PopIn>
          <div style={{position: 'absolute', top: 560, left: 800, display: 'flex', gap: 30}}>{buttons.map(btn)}</div>
          <div style={{position: 'absolute', left: 1560, top: 470}}>
            <Mascot expression={d.mascot ?? 'wave'} size={360} talking={talking} enterAt={4} />
          </div>
        </>
      )}
      {tl.brand?.handle && (
        <PopIn at={14} style={{position: 'absolute', top: V ? 1430 : 790, left: V ? 0 : 800, width: V ? '100%' : 900, textAlign: V ? 'center' : 'left'}}>
          <Txt size={V ? 40 : 34} weight={600} c="rgba(255,255,255,0.75)">
            {tl.brand.handle}
          </Txt>
        </PopIn>
      )}
      <Burst x={V ? L.W / 2 : 420} y={V ? 460 : 400} at={4} count={22} seed="cta" />
      <Sfx name="rise" at={0} volume={0.14} />
      <Sfx name="ding" at={6} volume={0.18} />
      {buttons.map((_, i) => (
        <Sfx key={i} name="pop" at={btnAt(i)} volume={0.25} />
      ))}
    </AbsoluteFill>
  );
};
