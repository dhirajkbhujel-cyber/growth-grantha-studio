import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {LightBackground} from '../components/LightBackground';
import {Logo} from '../components/Logo';
import {Person} from '../components/people/Person';
import {CAST} from '../components/people/characters';
import {BankCard, Bike, Bill, Bag, GoldBars, Treadmill} from '../components/story/props';
import {Coin} from '../components/charts';
import {FONT, LC, outline} from '../theme';

/**
 * Light-theme story thumbnails (TikTok cover 1080x1920, YouTube 1280x720).
 * Rules: <= 3 main elements, 2-5 big words, an emotional face, same brand layout.
 * variant 0: "खाता खाली?" shocked employee + empty card
 * variant 1: "बाइक कि करोड?" Ramesh + bike vs Suresh + gold
 * variant 2: "LIFESTYLE INFLATION" employee running on a treadmill
 */
export const LifestyleThumb: React.FC<{variant?: number}> = ({variant = 0}) => {
  const {width: W, height: H} = useVideoConfig();
  const v = W < H; // vertical TikTok cover
  const k = v ? 1 : 0.62; // text scale for 1280x720

  const title = (lines: {t: string; c: string}[], size: number) => (
    <div style={{fontFamily: FONT, fontWeight: 800, lineHeight: 1.02, textAlign: v ? 'center' : 'left'}}>
      {lines.map((l, i) => (
        <div key={i} style={{fontSize: size * k, color: l.c, textShadow: outline(size * k * 0.07, '#FFFFFF', '0 14px 30px rgba(19,36,26,0.25)')}}>
          {l.t}
        </div>
      ))}
    </div>
  );
  const pill = (t: string, bg: string, fg = '#FFF', size = 64) => (
    <div style={{display: 'inline-block', background: bg, color: fg, fontFamily: FONT, fontWeight: 800, fontSize: size * k, padding: `${size * k * 0.2}px ${size * k * 0.6}px ${size * k * 0.08}px`, borderRadius: size * k, boxShadow: '0 12px 30px rgba(19,36,26,0.22)', whiteSpace: 'nowrap'}}>{t}</div>
  );

  // text block position: vertical = top centre (inside the centre 3:4 safe area), horizontal = left half
  const textBox: React.CSSProperties = v
    ? {position: 'absolute', left: 40, right: 40, top: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}
    : {position: 'absolute', left: 50, top: 70, width: 700, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14};

  let text: React.ReactNode = null;
  let art: React.ReactNode = null;
  if (variant === 0) {
    text = (
      <>
        {pill('तलब १ लाख, तर…', LC.red)}
        {title([{t: 'खाता', c: LC.ink}, {t: 'खाली?', c: LC.red}], 250)}
      </>
    );
    art = v ? (
      <>
        <div style={{position: 'absolute', left: 60, top: 1010, transform: 'rotate(-8deg)'}}>
          <BankCard amount={0} w={500} danger={1} />
        </div>
        {[[90, 1380, -20], [300, 1450, 14]].map(([x, y, r], i) => (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `rotate(${r}deg)`}}>{i ? <Bag size={150} label="Shopping" /> : <Bill size={170} title="EMI" />}</div>
        ))}
        <Person look={CAST.employee} x={760} y={1720} size={900} seed={1} poses={[{at: 0, pose: 'shocked'}]} exprs={[{at: 0, expr: 'shocked'}]} />
      </>
    ) : (
      <>
        <div style={{position: 'absolute', left: 70, top: 470, transform: 'rotate(-6deg)'}}>
          <BankCard amount={0} w={360} danger={1} />
        </div>
        <Person look={CAST.employee} x={990} y={740} size={700} seed={1} poses={[{at: 0, pose: 'shocked'}]} exprs={[{at: 0, expr: 'shocked'}]} />
      </>
    );
  } else if (variant === 1) {
    text = (
      <>
        {pill('एउटै Salary, दुई बाटो', LC.ink)}
        {title([{t: 'बाइक कि', c: LC.blue}, {t: '३ करोड?', c: LC.goldDeep}], 210)}
      </>
    );
    const gold = (
      <>
        <GoldBars size={v ? 230 : 160} />
        {[0, 1, 2].map((i) => (
          <Coin key={i} size={v ? 70 : 50} style={{position: 'absolute', left: (v ? 40 : 20) + i * (v ? 70 : 50), top: -(v ? 60 : 40) - (i % 2) * 30}} />
        ))}
      </>
    );
    art = v ? (
      <>
        <div style={{position: 'absolute', left: 540, top: 1000, width: 6, height: 760, background: 'rgba(19,36,26,0.12)'}} />
        <div style={{position: 'absolute', left: 10, top: 1420}}>
          <Bike w={330} c={LC.red} />
        </div>
        <Person look={CAST.ramesh} x={330} y={1760} size={700} seed={3} poses={[{at: 0, pose: 'thinking'}]} exprs={[{at: 0, expr: 'sad'}]} />
        <div style={{position: 'absolute', left: 760, top: 1080}}>{gold}</div>
        <Person look={CAST.suresh} x={790} y={1760} size={700} seed={4} poses={[{at: 0, pose: 'celebrate'}]} exprs={[{at: 0, expr: 'excited'}]} />
      </>
    ) : (
      <>
        <div style={{position: 'absolute', left: 720, top: 540}}>
          <Bike w={210} c={LC.red} />
        </div>
        <Person look={CAST.ramesh} x={870} y={740} size={560} seed={3} poses={[{at: 0, pose: 'thinking'}]} exprs={[{at: 0, expr: 'sad'}]} />
        <div style={{position: 'absolute', left: 940, top: 150}}>{gold}</div>
        <Person look={CAST.suresh} x={1130} y={740} size={560} seed={4} poses={[{at: 0, pose: 'celebrate'}]} exprs={[{at: 0, expr: 'excited'}]} />
      </>
    );
  } else {
    text = (
      <>
        {pill('Salary बढ्यो, बचत ०?', LC.red)}
        {title([{t: 'LIFESTYLE', c: LC.emeraldDeep}, {t: 'INFLATION', c: LC.goldDeep}], 170)}
      </>
    );
    art = v ? (
      <>
        <div style={{position: 'absolute', left: 120, top: 1300}}>
          <Treadmill w={840} />
        </div>
        <Person look={CAST.employee} x={470} y={1570} size={820} run facing="right" seed={2} exprs={[{at: 0, expr: 'sad'}]} />
      </>
    ) : (
      <>
        <div style={{position: 'absolute', left: 690, top: 430}}>
          <Treadmill w={540} />
        </div>
        <Person look={CAST.employee} x={890} y={600} size={520} run facing="right" seed={2} exprs={[{at: 0, expr: 'sad'}]} />
      </>
    );
  }

  return (
    <AbsoluteFill>
      <LightBackground tint={variant === 1 ? 'gold' : 'emerald'} />
      {art}
      <div style={textBox}>{text}</div>
      <div style={{position: 'absolute', top: v ? 90 : 24, right: v ? 50 : 24}}>
        <Logo size={v ? 130 : 84} />
      </div>
    </AbsoluteFill>
  );
};
