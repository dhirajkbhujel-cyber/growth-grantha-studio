import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {Person} from '../../components/people/Person';
import {CAST} from '../../components/people/characters';
import {At, Head, Hi, NameTag, ramp, Sparkles, Tag, Toast, useAt, Wipe, Zoom} from '../../components/story/kit';
import {BankCard, House, HandPhone, npr, Tank} from '../../components/story/props';
import {BankInterior, Calculator, CashStack, HomeRoom, LoanDoc, Meter, MindBubble, QuestionMark} from '../../components/story/finance-props';
import {Coin} from '../../components/charts';
import {Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {FONT, LC} from '../../theme';

const R = CAST.rameshLight;

/** small cash bundle held in a hand */
const HandCash: React.FC = () => (
  <g transform="translate(-22,-14)">
    <rect x="0" y="0" width="44" height="26" rx="4" fill="#BFEBD2" stroke="#23855A" strokeWidth="2.5" />
    <rect x="18" y="0" width="8" height="26" fill={LC.goldSoft} />
  </g>
);

// =====================================================================================
// S1 HOOK: 10 lakh in the bank, but takes a 1 lakh loan?
// =====================================================================================
export const MaHook: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t10 = at('१०');
  const tBut = at('तर');
  const tLoan = at('ऋण');
  const tTook = at('लिनुभयो');
  const tWhy = at('किन');
  const youX = interpolate(f, [tBut, tBut + 26], [330, 560], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const walking = f > tBut && f < tBut + 26;
  const faceY = 1440 - 0.81 * 600;
  const zoom = 1 + 0.3 * ramp(f, tWhy, tWhy + 14);

  return (
    <AbsoluteFill>
      <LightBackground />
      <Zoom s={zoom} cx={youX} cy={faceY}>
        <BankInterior counterX={640} sign="LOAN" floorY={1420} />
        <Person look={CAST.employee} x={860} y={1330} size={560} seed={21} poses={[{at: 0, pose: 'typing'}, {at: tTook, pose: 'shocked'}]} exprs={[{at: 0, expr: 'smile'}, {at: tTook, expr: 'surprised'}]} />
        <div style={{position: 'absolute', left: 640, top: 1170, width: 440, height: 250, background: 'linear-gradient(180deg,#FFFFFF,#EEF2F4)', borderTop: `10px solid ${LC.emerald}`}} />
        <At at={t10 - 2} x={200} y={1300} from="up">
          <CashStack w={230} n={8} label="रु. १० लाख" />
        </At>
        <At at={tLoan - 2} x={760} y={930}>
          <LoanDoc w={270} amount={npr(100000)} sign={ramp(f, tLoan + 4, tWhy - 2)} />
        </At>
        <Person
          look={CAST.youth}
          x={youX}
          y={1440}
          size={600}
          seed={22}
          walk={walking}
          facing={walking ? 'right' : 'front'}
          poses={[
            {at: 0, pose: 'phone'},
            {at: tLoan, pose: 'point'},
            {at: tWhy, pose: 'shocked'},
          ]}
          exprs={[
            {at: 0, expr: 'happy'},
            {at: tBut, expr: 'neutral'},
            {at: tLoan, expr: 'confident'},
            {at: tWhy, expr: 'surprised'},
          ]}
          rightItem={f < tLoan ? <HandPhone glow /> : null}
        />
      </Zoom>
      {/* headline visible at frame 0 */}
      <Head at={null} out={tBut - 2} y={200} size={100}>
        बैंकमा <Hi>१० लाख!</Hi>
      </Head>
      <Head at={tBut} y={200} size={96} c={LC.red}>
        फेरि १ लाख ऋण?
      </Head>
      <At at={null} out={tBut - 2} x={540} y={430}>
        <Toast title="Mobile Banking · Balance" body={npr(1000000)} />
      </At>
      {f >= tWhy - 2 && (
        <>
          <At at={tWhy - 2} x={540} y={560}>
            <QuestionMark s={260} />
          </At>
          <Ring x={540} y={560} at={tWhy} size={700} />
        </>
      )}
      <Sfx name="notify" at={2} volume={0.35} />
      <Sfx name="cash" at={t10} volume={0.25} />
      <Sfx name="pop" at={tLoan} volume={0.25} />
      <Sfx name="impact" at={tWhy} volume={0.4} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S2 MENTAL BARRIER: Home Fund vs Personal Expenses -> calculator
// =====================================================================================
export const MaBarrier: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tHome = at('घर');
  const tAni = at('अनि');
  const tLoan = at('ऋण');
  const tPers = at('व्यक्तिगत');
  const tNormal = at('सुन्दा');
  const tCalc = at('हिसाब');

  const out = ramp(f, tCalc - 4, tCalc + 12);
  const calcIn = ramp(f, tCalc - 2, tCalc + 16);
  // coin tries to cross the barrier and bounces back
  const ct = f - tAni;
  const cx = ct < 0 ? null : ct < 14 ? interpolate(ct, [0, 14], [240, 440]) : ct < 30 ? interpolate(ct, [14, 30], [440, 260]) : null;
  const cy = ct < 14 ? 170 - Math.sin((ct / 14) * Math.PI) * 90 : 170 - Math.sin(((ct - 14) / 16) * Math.PI) * 50;
  const loanLvl = 0.35 * ramp(f, tLoan + 8, tLoan + 30);

  return (
    <AbsoluteFill>
      <LightBackground tint="emerald" />
      <Head at={tNormal} out={tCalc - 4} y={190} size={66} c={LC.muted}>
        सुन्दा सामान्य लाग्छ…
      </Head>
      <Head at={tCalc} y={200} size={90} c={LC.emeraldDeep}>
        अब <Hi c={LC.goldDeep}>हिसाब</Hi> हेरौं
      </Head>
      <div style={{position: 'absolute', left: 70, top: 300, transform: `scale(${1 - out * 0.4})`, transformOrigin: '540px 0', opacity: 1 - out}}>
        <MindBubble w={940} h={660} tailX={0.84}>
          {/* home fund */}
          <div style={{position: 'absolute', left: 100, top: 130}}>
            <Tank w={250} h={340} level={0.85} />
          </div>
          <At at={tHome} x={225} y={110} from="down">
            <House size={120} />
          </At>
          <div style={{position: 'absolute', left: 40, top: 500, width: 370, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: LC.ink, lineHeight: 1.15}}>
            Home Fund
            <br />
            <span style={{color: LC.emerald}}>रु. १० लाख</span>
          </div>
          {/* personal expenses */}
          <div style={{position: 'absolute', left: 590, top: 130, opacity: f >= tPers - 6 ? 1 : 0.35}}>
            <Tank w={250} h={340} level={loanLvl} c={LC.red} />
          </div>
          <div style={{position: 'absolute', left: 530, top: 500, width: 370, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: LC.ink, lineHeight: 1.15, opacity: f >= tPers - 6 ? 1 : 0.35}}>
            Personal Expenses
            <br />
            <span style={{color: LC.red}}>रु. १ लाख</span>
          </div>
          {/* the mental barrier */}
          {f >= tAni - 4 && (
            <div style={{position: 'absolute', left: 462, top: 90, width: 16, height: 400, opacity: ramp(f, tAni - 4, tAni + 4), background: `repeating-linear-gradient(180deg, ${LC.red} 0 26px, transparent 26px 40px)`, borderRadius: 8}}>
              <div style={{position: 'absolute', left: -32, top: 170, width: 80, height: 80, borderRadius: 40, background: LC.red, color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width="44" height="44" viewBox="0 0 24 24">
                  <rect x="5" y="11" width="14" height="10" rx="2" fill="#FFF" />
                  <path d="M8 11 V8 a4 4 0 0 1 8 0 V11" stroke="#FFF" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
            </div>
          )}
          {cx !== null && (
            <div style={{position: 'absolute', left: cx - 26, top: cy - 26}}>
              <Coin size={52} />
            </div>
          )}
          {/* loan provider drops money into personal expenses */}
          <At at={tLoan} out={tLoan + 40} x={715} y={70} from="down">
            <Tag bg={LC.red} size={36}>
              LOAN रु. १ लाख
            </Tag>
          </At>
        </MindBubble>
      </div>
      <Person look={CAST.youth} x={850} y={1500} size={440} seed={23} poses={[{at: 0, pose: 'thinking'}, {at: tLoan, pose: 'point'}, {at: tCalc, pose: 'present'}]} exprs={[{at: 0, expr: 'thinking'}, {at: tLoan, expr: 'neutral'}]} />
      {calcIn > 0 && (
        <div style={{position: 'absolute', left: 540 - 190, top: interpolate(calcIn, [0, 1], [1920, 560]), transform: `rotate(${(1 - calcIn) * 10}deg)`}}>
          <Calculator w={380} display={f > tCalc + 20 ? '5% vs 15%' : '0'} press={ramp(f, tCalc + 14, tCalc + 18) * (1 - ramp(f, tCalc + 20, tCalc + 26))} />
        </div>
      )}
      <Sfx name="pop" at={tHome} volume={0.25} />
      <Sfx name="impact" at={tAni + 13} volume={0.18} />
      <Sfx name="pay" at={tLoan + 6} volume={0.22} />
      <Sfx name="tick" at={tNormal} volume={0.2} />
      <Sfx name="rise" at={tCalc - 4} volume={0.2} />
      <Sfx name="tick" at={tCalc + 14} volume={0.3} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S3 RAMESH: deposit 10 lakh @5% -> suddenly needs 1 lakh
// =====================================================================================
export const MaRamesh: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const t10 = at('१०');
  const t5 = at('५');
  const tBank = at('बैंकमा');
  const tSud = at('अचानक');
  const tOne = at('एक');

  const bal = Math.round(1000000 * ramp(f, t10, tBank + 10) / 1000) * 1000;
  const deposit = (
    <AbsoluteFill>
      <LightBackground tint="emerald" />
      <BankInterior counterX={620} sign="DEPOSIT" />
      <Head at={0} y={200} size={78}>
        Bank Deposit: <Hi>रु. १० लाख</Hi>
      </Head>
      <At at={6} x={540} y={520}>
        <BankCard amount={bal} w={560} label="रमेशको बचत खाता" />
      </At>
      <At at={t5 - 2} x={800} y={760}>
        <Tag bg={LC.emerald} size={44}>
          Interest Rate: 5% ↑
        </Tag>
      </At>
      {[0, 1, 2, 3, 4].map((i) => {
        const t0 = t10 + i * 5;
        const p = ramp(f, t0, t0 + 16);
        if (f < t0 || p >= 1) return null;
        return (
          <div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [430, 420 + i * 30]), top: interpolate(p, [0, 0.5, 1], [1120, 800, 600])}}>
            <CashStack w={90} n={1} />
          </div>
        );
      })}
      <Person look={R} x={360} y={1440} size={600} seed={24} poses={[{at: 0, pose: 'holdBox'}, {at: t10 + 24, pose: 'thumbsUp'}]} exprs={[{at: 0, expr: 'smile'}, {at: t10 + 24, expr: 'happy'}]} rightItem={f < t10 + 10 ? <HandCash /> : null} />
      <NameTag name="रमेश" c={LC.blue} at={2} x={360} y={790} />
      <Sparkles x={540} y={520} r={300} at={tBank + 6} />
    </AbsoluteFill>
  );
  const sway = Math.sin((f - tSud) / 22);
  const home = (
    <AbsoluteFill>
      <LightBackground tint="gold" />
      <HomeRoom />
      <Head at={tSud} y={200} size={78}>
        Required Cash: <Hi c={LC.red}>रु. १ लाख</Hi>
      </Head>
      <At at={tOne - 2} x={540} y={430} from="down">
        <Toast title="अचानक खर्च" body={<span style={{color: LC.red}}>{npr(100000)} चाहियो!</span>} accent={LC.red} icon="!" />
      </At>
      <Person
        look={R}
        x={540 + sway * 200}
        y={1460}
        size={600}
        seed={25}
        walk={f > tOne + 8}
        facing={f > tOne + 8 ? (Math.cos((f - tSud) / 22) > 0 ? 'right' : 'left') : 'front'}
        poses={[{at: 0, pose: 'idle'}, {at: tOne, pose: 'thinking'}]}
        exprs={[{at: 0, expr: 'smile'}, {at: tOne, expr: 'surprised'}, {at: tOne + 14, expr: 'thinking'}]}
      />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Wipe at={tSud - 4} a={deposit} b={home} />
      <Sfx name="cash" at={t10 + 4} volume={0.25} />
      <Sfx name="ding" at={t5} volume={0.25} />
      <Sfx name="notify" at={tOne - 2} volume={0.35} />
      <Sfx name="rise" at={tOne + 6} volume={0.15} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// S4 EXPENSIVE CHOICE: protects the savings, signs a 15% loan; hidden interest meter
// =====================================================================================
export const MaChoice: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tSave = at('बचत');
  const tNo = at('चाहेनन्');
  const tInstead = at('बरु');
  const t15 = at('१५');
  const tLoan = at('ऋण');
  const pan = ramp(f, tInstead - 4, tInstead + 16);
  const rx = interpolate(f, [tInstead - 4, tInstead + 16], [330, 1080 + 300], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const walking = f > tInstead - 4 && f < tInstead + 16;
  const lid = ramp(f, tSave, tSave + 10);
  const reveal = ramp(f, tLoan, tLoan + 24);

  return (
    <AbsoluteFill>
      <LightBackground />
      <Zoom s={1.12 - 0.12 * reveal} cx={540} cy={1200}>
        <div style={{position: 'absolute', left: -pan * 1080, top: 0, width: 2160, height: 1920}}>
          {/* left: savings */}
          <div style={{position: 'absolute', left: 0, top: 1420, width: 2160, height: 500, background: 'linear-gradient(180deg,#E9EEF0,#DCE3E6)'}} />
          <div style={{position: 'absolute', left: 600, top: 860}}>
            <Tank w={290} h={430} level={0.85} />
            <div style={{position: 'absolute', left: -10, top: -14 - (1 - lid) * 60, width: 310, height: 34, borderRadius: 12, background: LC.emeraldDeep, opacity: lid}} />
            {lid > 0.5 && (
              <div style={{position: 'absolute', left: 105, top: 170, width: 80, height: 80, borderRadius: 40, background: LC.emeraldDeep, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width="44" height="44" viewBox="0 0 24 24">
                  <rect x="5" y="11" width="14" height="10" rx="2" fill="#FFF" />
                  <path d="M8 11 V8 a4 4 0 0 1 8 0 V11" stroke="#FFF" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
            )}
            <div style={{position: 'absolute', left: -20, top: 440, width: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: LC.ink}}>बचत रु. १० लाख</div>
          </div>
          <div style={{position: 'absolute', left: 680, top: 700 + Math.sin(f / 10) * 10}}>
            <House size={140} c={LC.emerald} />
          </div>
          {/* right: loan counter */}
          <div style={{position: 'absolute', left: 1080 + 560, top: 1170, width: 520, height: 250, background: 'linear-gradient(180deg,#FFFFFF,#EEF2F4)', borderTop: `10px solid ${LC.red}`, boxShadow: LC.shadow}} />
          <div style={{position: 'absolute', left: 1080 + 620, top: 560, width: 300, height: 90, background: LC.ink, color: '#FFF', borderRadius: 16, fontFamily: FONT, fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>LOAN</div>
          <div style={{position: 'absolute', left: 1080 + 640, top: 760}}>
            <LoanDoc w={300} amount={npr(100000)} rate="15% वार्षिक" sign={ramp(f, t15, tLoan + 4)} stamp={f > tLoan + 6} />
          </div>
          {/* hidden cost growing behind him */}
          <div style={{position: 'absolute', left: 1080 + 20, top: 700, opacity: reveal}}>
            <Meter w={300} v={reveal * 0.82} label="ब्याज ↑" />
          </div>
          <Person
            look={R}
            x={rx}
            y={1440}
            size={600}
            seed={26}
            walk={walking}
            facing={walking ? 'right' : 'front'}
            poses={[
              {at: 0, pose: 'idle'},
              {at: tSave, pose: 'armsCrossed'},
              {at: tInstead + 16, pose: 'point'},
              {at: tLoan + 6, pose: 'thumbsUp'},
            ]}
            exprs={[
              {at: 0, expr: 'thinking'},
              {at: tNo, expr: 'confident'},
              {at: tLoan + 6, expr: 'happy'},
            ]}
            rightItem={f > tLoan + 6 ? <HandCash /> : null}
          />
        </div>
      </Zoom>
      <At at={0} x={540} y={250}>
        <Tag bg={LC.emerald} size={52}>
          Savings Interest: 5%
        </Tag>
      </At>
      <At at={t15 - 2} x={540} y={360}>
        <Tag bg={LC.red} size={52}>
          Loan Interest: 15%
        </Tag>
      </At>
      <Sfx name="tick" at={tSave + 6} volume={0.25} />
      <Sfx name="whoosh" at={tInstead - 4} volume={0.2} />
      <Sfx name="pay" at={tLoan + 6} volume={0.25} />
      <Sfx name="rise" at={tLoan + 10} volume={0.15} />
    </AbsoluteFill>
  );
};
