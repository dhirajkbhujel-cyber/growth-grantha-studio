import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {Person} from '../../components/people/Person';
import {CAST} from '../../components/people/characters';
import {At, Head, Hi, NameTag, ramp, Sparkles, Tag, Toast, useAt, useShake, useSpring, Zoom} from '../../components/story/kit';
import {Bag, BankCard, Bill, Elevator, Gadget, HandPhone, Jar, npr, OfficeBackdrop, Treadmill} from '../../components/story/props';
import {Coin} from '../../components/charts';
import {Sfx} from '../../components/ui';
import {devDigits} from '../../lib/format';
import {FONT, LC} from '../../theme';

// =====================================================================================
// S1 HOOK: salary 30k -> 1 lakh, but the account is empty at month end
// =====================================================================================
export const LiHook: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSal = at('Salary');
  const t30 = at('३०');
  const tSave = at('बचाउनुहुन्थ्यो');
  const tToday = at('आज');
  const tLakh = at('लाख');
  const tBut = at('तर');
  const tBank = at('बैंक');
  const tNo = at('छैन');

  // balance: 0 -> 30k, then -> 1 lakh, then drained step by step to 0
  const drainTimes = [0, 1, 2, 3].map((i) => Math.round(tBut + 12 + ((tNo - 4 - (tBut + 12)) * i) / 3));
  const drainTo = [72000, 45000, 18000, 0];
  let bal = 30000 * ramp(f, t30 - 6, t30 + 12);
  if (f >= tToday) bal = interpolate(f, [tToday + 2, tLakh + 10], [30000, 100000], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  drainTimes.forEach((t, i) => {
    if (f >= t) bal = interpolate(f, [t, t + 8], [i === 0 ? 100000 : drainTo[i - 1], drainTo[i]], {extrapolateRight: 'clamp'});
  });
  const jarFill = ramp(f, tSave + 6, tSave + 20) * (1 - ramp(f, tBut, tBut + 10));

  // zoom to the shocked face
  const faceX = 790;
  const faceY = 1460 - 0.81 * 640;
  const zoom = 1 + 0.32 * ramp(f, tNo, tNo + 16);
  const shake = useShake(tNo, 16, 16);
  const flash = interpolate(f - tNo, [0, 3, 18], [0, 0.22, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ff = interpolate(f - tToday, [-2, 4, 16], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const items = [
    {el: <Bag size={130} label="Shopping" />, x: 130},
    {el: <Bill size={140} title="EMI" />, x: 285},
    {el: <Gadget size={130} />, x: 440},
    {el: <Bill size={140} title="भाडा" c={LC.goldDeep} />, x: 590},
  ];

  return (
    <AbsoluteFill>
      <LightBackground tint="emerald" />
      <Zoom s={zoom} cx={faceX} cy={faceY}>
        <AbsoluteFill style={{transform: `translateX(${shake}px)`}}>
          {/* headline: visible at frame 0 (works muted) */}
          <Head at={null} out={tToday - 4} y={210} size={86}>
            पहिले Salary: <Hi>{npr(30000)}</Hi>
          </Head>
          <Head at={tSave} out={tToday - 4} y={322} size={52} c={LC.muted}>
            बचत: <Hi c={LC.goldDeep}>{npr(5000)}</Hi> / महिना
          </Head>
          <Head at={tToday} out={tBut - 2} y={210} size={86}>
            आज Salary: <Hi>{npr(100000)}</Hi>
          </Head>
          <At at={tLakh - 4} out={tBut - 2} x={540} y={360}>
            <Tag bg={LC.gold} fg={LC.ink} size={46}>
              ३० हजार → १ लाख
            </Tag>
          </At>
          <Head at={tBut} out={tNo - 2} y={230} size={70} c={LC.muted}>
            तर महिनाको अन्त्यमा…
          </Head>

          {/* bank notifications */}
          <At at={tSal - 4} out={tToday - 4} x={540} y={500} from="down">
            <Toast title="Salary Credited" body={npr(30000)} />
          </At>
          <At at={tToday + 4} out={tBut - 2} x={540} y={500} from="down">
            <Toast title="Salary Credited" body={npr(100000)} />
          </At>

          {/* bank card */}
          <At at={null} x={330} y={790}>
            <BankCard amount={Math.round(bal / 10) * 10} w={520} danger={ramp(f, tBank, tNo)} shake={useShake(drainTimes[3], 10, 12)} />
          </At>
          {/* time-forward cue */}
          {ff > 0 && (
            <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${ff * 0.85})`}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 96, color: LC.emeraldDeep, opacity: ff}}>
                ▶▶ केही वर्षपछि
              </div>
            </div>
          )}

          {/* savings jar: fills when he saves, empties after "तर" */}
          <div style={{position: 'absolute', left: 140, top: 1010, opacity: 1 - ramp(f, tBut + 6, tBut + 14)}}>
            <Jar w={220} fill={jarFill * 0.55} label={jarFill > 0.5 ? 'बचत ५,०००' : 'बचत'} />
          </div>
          {f >= tSave && f < tSave + 22 && (
            <div style={{position: 'absolute', left: interpolate(f, [tSave, tSave + 18], [330, 250]), top: interpolate(f, [tSave, tSave + 9, tSave + 18], [880, 900, 1060]), transform: `scaleX(${Math.abs(Math.cos(f / 3))})`}}>
              <Coin size={64} />
            </div>
          )}

          {/* money drains to expenses */}
          {items.map((it, i) => {
            const t = drainTimes[i];
            const p = useSpring(t, 11, 190);
            if (f < t) return null;
            return (
              <div key={i} style={{position: 'absolute', left: it.x - 70, top: 1130, width: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${p}) rotate(${(1 - p) * 30}deg)`}}>
                {it.el}
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: LC.red}}>−रु.</div>
              </div>
            );
          })}

          {/* the employee */}
          <Person
            look={CAST.employee}
            x={790}
            y={1460}
            size={640}
            seed={1}
            poses={[
              {at: 0, pose: 'phone'},
              {at: tToday + 2, pose: 'celebrate'},
              {at: tBut, pose: 'phone'},
              {at: tNo, pose: 'shocked'},
            ]}
            exprs={[
              {at: 0, expr: 'happy'},
              {at: tToday + 2, expr: 'excited'},
              {at: tBut + 4, expr: 'neutral'},
              {at: tBank, expr: 'surprised'},
              {at: tNo, expr: 'shocked'},
            ]}
            rightItem={f < tToday + 2 || (f >= tBut && f < tNo) ? <HandPhone glow /> : null}
          />
          <Sparkles x={790} y={1000} r={260} at={tToday + 4} />
        </AbsoluteFill>
      </Zoom>
      {flash > 0 && <AbsoluteFill style={{background: LC.red, opacity: flash}} />}
      <div style={{transform: `translateX(${shake}px)`}}>
        <Head at={tNo} y={210} size={104} c={LC.red}>
          तर खाता खाली!
        </Head>
      </div>

      <Sfx name="notify" at={tSal - 4} volume={0.35} />
      <Sfx name="coin" at={tSave + 4} volume={0.3} />
      <Sfx name="rise" at={tToday - 4} volume={0.25} />
      <Sfx name="notify" at={tToday + 4} volume={0.35} />
      <Sfx name="cash" at={tLakh} volume={0.3} />
      {drainTimes.map((t, i) => (
        <Sfx key={i} name="pay" at={t} volume={0.25} />
      ))}
      <Sfx name="impact" at={tNo} volume={0.45} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S2 TRAP: income and expenses both rise -> running on a treadmill = Lifestyle Inflation
// =====================================================================================
export const LiTrap: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tInc = at('आम्दानी');
  const tPov = at('गरिबी');
  const tFin = at('Finance');
  const tLife = at('Lifestyle');

  const inc = interpolate(f, [0, tFin], [0.08, 0.55], {extrapolateRight: 'clamp'});
  const exp = interpolate(f, [0, tPov, tFin], [0.0, 0.42, 0.78], {extrapolateRight: 'clamp'});
  const out = ramp(f, tFin - 4, tFin + 14);
  const runIn = useSpring(tFin + 2, 14, 120);

  return (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      <Head at={0} out={tFin - 4} y={210} size={86}>
        आम्दानी ↑ कि <Hi c={LC.red}>गरिबी?</Hi>
      </Head>
      {/* elevators */}
      <div style={{position: 'absolute', left: 110 - out * 700, top: 560, transform: `scale(${1 - out * 0.3})`, opacity: 1 - out}}>
        <Elevator w={400} h={860} level={inc} label="आम्दानी" c={LC.emerald} floor={`${devDigits(Math.round(inc * 10))}↑`} />
        <div style={{position: 'absolute', top: 870, width: 400, textAlign: 'center'}}>
          <Tag bg={LC.emeraldSoft} fg={LC.emeraldDeep} size={42}>
            Income ↑
          </Tag>
        </div>
      </div>
      <div style={{position: 'absolute', left: 570 + out * 700, top: 560, transform: `scale(${1 - out * 0.3})`, opacity: 1 - out}}>
        <Elevator w={400} h={860} level={exp} label="खर्च" c={LC.red} floor={`${devDigits(Math.round(exp * 10))}↑`} />
        <div style={{position: 'absolute', top: 870, width: 400, textAlign: 'center'}}>
          <Tag bg={LC.redSoft} fg={LC.red} size={42}>
            Expenses ↑
          </Tag>
        </div>
      </div>

      {/* pull back: running on the spot */}
      {f >= tFin - 2 && (
        <AbsoluteFill style={{transform: `translateY(${(1 - runIn) * 900}px)`}}>
          <Head at={tFin} out={tLife - 2} y={260} size={62} c={LC.muted}>
            Finance मा यसलाई भनिन्छ…
          </Head>
          <Head at={tLife} y={210} size={124} c={LC.emeraldDeep}>
            LIFESTYLE
          </Head>
          <Head at={tLife + 6} y={350} size={124} c={LC.goldDeep}>
            INFLATION
          </Head>
          <At at={tLife + 14} x={540} y={540}>
            <Tag bg={LC.ink} size={40}>
              जति कमायो, उति खर्च
            </Tag>
          </At>
          <div style={{position: 'absolute', left: 230, top: 1110}}>
            <Treadmill w={640} />
          </div>
          {/* coins slipping out behind him */}
          {[0, 1, 2, 3].map((i) => {
            const t = (f - tFin + i * 11) % 44;
            if (f < tFin + 6) return null;
            return (
              <div key={i} style={{position: 'absolute', left: 520 - t * 9, top: 1250 + Math.min(t, 10) * 8, opacity: 1 - t / 44}}>
                <Coin size={46} />
              </div>
            );
          })}
          <Person look={CAST.employee} x={520} y={1370} size={600} run facing="right" seed={2} exprs={[{at: 0, expr: 'sad'}]} />
        </AbsoluteFill>
      )}
      <Sfx name="rise" at={tInc - 6} volume={0.22} />
      <Sfx name="tick" at={tPov} volume={0.3} />
      <Sfx name="pop" at={tLife} volume={0.3} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S3 FRIENDS: Ramesh & Suresh, same increment 50k -> 1 lakh
// =====================================================================================
export const LiFriends: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tR = at('रमेश');
  const tS = at('सुरेश');
  const tFr = at('साथी');
  const tBoth = at('दुवैको');
  const t50 = at('५०');
  const tUp = at('बढेर');
  const tLakh = at('लाख');

  const rx = interpolate(f, [0, tR + 14], [-180, 330], {extrapolateRight: 'clamp'});
  const sx = interpolate(f, [tR, tS + 16], [1300, 735], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rWalk = f < tR + 14;
  const sWalk = f >= tR && f < tS + 16;
  const split = ramp(f, tUp - 4, tUp + 14);

  const bell = (x: number, t: number) => (
    <At at={t} x={x} y={610}>
      <svg width="86" height="86" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="19" fill={LC.gold} />
        <path d="M20 9 c-5 0 -8 4 -8 9 v5 l-2 3 h20 l-2 -3 v-5 c0 -5 -3 -9 -8 -9 z M17 28 a3 3 0 0 0 6 0 z" fill="#FFF" />
      </svg>
    </At>
  );

  return (
    <AbsoluteFill>
      <LightBackground />
      <OfficeBackdrop winY={600} />
      {/* split-screen tint foreshadowing their different choices */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, background: LC.blue, opacity: split * 0.08}} />
      <div style={{position: 'absolute', left: 540, top: 0, width: 540, height: 1920, background: LC.emerald, opacity: split * 0.08}} />
      <div style={{position: 'absolute', left: 536, top: 560, width: 8, height: 900 * split, background: '#FFF', borderRadius: 4, boxShadow: LC.shadow}} />

      <Head at={tFr - 6} out={tBoth - 4} y={230} size={84}>
        दुई साथी
      </Head>
      <Head at={tBoth} y={210} size={92}>
        Same <Hi>Salary</Hi>
      </Head>
      <At at={t50 - 2} x={540} y={410}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 60, whiteSpace: 'nowrap', background: '#FFF', padding: '14px 34px 6px', borderRadius: 30, boxShadow: LC.shadow}}>
          <span style={{color: LC.muted}}>{npr(50000)}</span>
          <span style={{color: LC.gold, transform: `translateX(${Math.sin(f / 4) * 6}px)`}}>→</span>
          <span style={{color: f >= tLakh ? LC.emerald : LC.muted}}>{f >= tLakh ? npr(100000) : '…'}</span>
        </div>
      </At>
      {bell(330, at('Salary') + 4)}
      {bell(735, at('Salary') + 8)}

      <Person
        look={CAST.ramesh}
        x={rx}
        y={1400}
        size={600}
        seed={3}
        walk={rWalk}
        facing={rWalk ? 'right' : 'front'}
        poses={[
          {at: 0, pose: 'idle'},
          {at: tFr, pose: 'handshake'},
          {at: tBoth + 6, pose: 'phone'},
          {at: tLakh, pose: 'celebrate'},
        ]}
        exprs={[
          {at: 0, expr: 'smile'},
          {at: tFr, expr: 'happy'},
          {at: tBoth + 6, expr: 'surprised'},
          {at: tLakh, expr: 'excited'},
        ]}
        rightItem={f >= tBoth + 6 && f < tLakh ? <HandPhone glow /> : null}
      />
      <Person
        look={CAST.suresh}
        x={sx}
        y={1400}
        size={600}
        seed={4}
        walk={sWalk}
        facing={sWalk ? 'left' : f >= tFr && f < tBoth + 6 ? 'right' : 'front'}
        poses={[
          {at: 0, pose: 'idle'},
          {at: tFr, pose: 'handshake'},
          {at: tBoth + 6, pose: 'phone'},
          {at: tLakh + 3, pose: 'thumbsUp'},
        ]}
        exprs={[
          {at: 0, expr: 'smile'},
          {at: tFr, expr: 'happy'},
          {at: tBoth + 8, expr: 'surprised'},
          {at: tLakh + 3, expr: 'happy'},
        ]}
        rightItem={f >= tBoth + 6 && f < tLakh + 3 ? <HandPhone glow /> : null}
      />
      <NameTag name="रमेश" c={LC.blue} at={tR} x={330} y={740} />
      <NameTag name="सुरेश" c={LC.emerald} at={tS} x={735} y={740} />
      <Sparkles x={540} y={1000} r={330} at={tLakh} />
      <Sfx name="pop" at={tR} volume={0.25} />
      <Sfx name="pop" at={tS} volume={0.25} />
      <Sfx name="notify" at={at('Salary') + 4} volume={0.3} />
      <Sfx name="ding" at={tLakh} volume={0.3} />
    </AbsoluteFill>
  );
};
