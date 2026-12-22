import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {useAt} from '../../components/story/kit';
import {useScene} from '../../lib/context';
import {Figure, FILM_CAST, P, blend, walkPose, type FLook} from '../../components/film/Figure';
import {k, rp, Particles} from '../../components/film/kit';
import {Calendar, Room, Sofa, Table} from '../../components/film/Sets';
import {
  Arrow,
  At,
  BankBuilding,
  BankCounter,
  Bubble,
  Calculator,
  Chip,
  Coin,
  Count,
  DarkStage,
  dev,
  DK,
  FamilyPhoto,
  Grocery,
  inr,
  Jar,
  LineIcon,
  Medicine,
  Note,
  Notes,
  OfficeBuilding,
  Passbook,
  PassbookClosed,
  PriceTag,
  RateBoard,
  SANS,
  Shield,
  ShopStall,
  TeaCup,
  Typed,
  usePop,
} from '../../components/film/Money';

/**
 * "बुबाको २० लाख बचत" (Negative Real Return). Dark animated explainer: one illustrated set per scene,
 * scene transitions from project.json, and only the text and numbers animate (typed / counted) on spoken words.
 */

const C = FILM_CAST;
const FATHER: FLook = {...C.father, top: '#D9CDB4', accent: '#556B4A'};
const YOUNG: FLook = {...C.father, hair: '#1E140E', hairStyle: 'short', skin: '#C68B5E', top: '#B9AE98', bottom: '#3E4652'};
const MOTHER: FLook = C.mother;
const SON: FLook = C.pro;
const CLERK: FLook = {...C.pro, top: '#2F4A7A', topStyle: 'coat', accent: '#D4AF37', mustache: false};
const SHOP: FLook = {...C.elder, beard: false, mustache: true, top: '#7A5A3A', topi: true, hair: '#2A2A2A'};
const DISCLOSE = 'काल्पनिक कथा तथा उदाहरणात्मक वित्तीय दरहरू।';
const WORRY = {brow: 0.8, smile: -0.4, eye: 0.85};

const useDur = () => useScene().durationInFrames;

/** Gold heading line at the top of a scene. */
const Head: React.FC<{text: string; at: number; y?: number; c?: string; size?: number}> = ({text, at, y = 250, c = DK.goldL, size = 64}) => <Typed text={text} at={at} y={y} c={c} size={size} glow />;

/** Panel with rows of label + counted amount (ledger). */
const Ledger: React.FC<{y: number; h: number; o: number; children: React.ReactNode}> = ({y, h, o, children}) => (
  <div style={{position: 'absolute', left: 70, top: y, width: 880, height: h, borderRadius: 34, background: 'linear-gradient(180deg, rgba(24,35,58,0.92), rgba(12,18,32,0.92))', border: `3px solid ${DK.gold}55`, boxShadow: '0 24px 60px rgba(0,0,0,0.55)', opacity: o}}>
    {children}
  </div>
);
const Label: React.FC<{text: string; at: number; y: number; c?: string}> = ({text, at, y, c = DK.white}) => <Typed text={text} at={at} x={120} y={y} align="left" w={480} size={46} c={c} weight={700} caret={false} />;

// ============================================================ b01 RETIRE
export const BbRetire: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const D = useDur();
  const pop = usePop();
  const walk = rp(f, 4, D);
  return (
    <AbsoluteFill>
      <DarkStage floor={1230} glow={[400, 900]} seed="b01">
        <At x={370} y={850}>
          <OfficeBuilding s={1} t={f} />
        </At>
        <Figure look={FATHER} pose={walkPose(f / 4.2, 0.9)} x={k(f, [[0, 390], [D, 800]])} y={1035} h={400} face={{eye: 0.9, smile: 0.2}} t={f} farItem={<rect x={-7} y={0} width={14} height={18} rx={3} fill="#5A3A22" />} />
      </DarkStage>
      <Typed text="बुबाको २० लाख बचत" at={0} y={190} size={50} c={DK.dim} caret={false} cps={40} />
      <Count to={60} at={at('६०')} dur={22} fmt={(n) => dev(String(Math.round(n)))} post=" वर्ष" y={330} size={120} />
      <At x={540} y={470} s={pop(at('अवकाश'))}>
        <Chip text="अवकाश  •  RETIREMENT" />
      </At>
      <Note text={DISCLOSE} y={1440} />
    </AbsoluteFill>
  );
};

// ============================================================ b02 LIFETIME SAVINGS
export const BbSavings: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const D = useDur();
  const t20 = at('२०');
  const fill = k(f, [[0, 0.08], [D - 10, 0.86]]);
  const coins = Array.from({length: 10}).map((_, i) => {
    const s = i * 13;
    const p = (f - s) / 20;
    if (p < 0 || p > 1) return null;
    const x = 420 + (735 - 420) * p;
    const y = 920 - Math.sin(p * Math.PI) * 170 + 0 * p;
    return (
      <At key={i} x={x} y={y + p * -30} s={0.8} rot={p * 360}>
        <Coin />
      </At>
    );
  });
  return (
    <AbsoluteFill>
      <DarkStage floor={1250} glow={[700, 900]} seed="b02">
        <At x={760} y={1060}>
          <Jar fill={fill} s={1} label="बचत" />
        </At>
        <Figure look={YOUNG} pose={blend(P.give, P.stand, Math.max(0, Math.sin(f / 7)) * 0.4)} x={300} y={1050} h={400} face={{eye: 0.9, smile: 0.3}} t={f} />
        {coins}
      </DarkStage>
      <Head text="LIFETIME SAVINGS" at={4} y={250} />
      <Count to={2000000} at={t20} dur={34} pre="रु. " y={390} size={112} />
      <Typed text="इच्छा र रहर थाती राखेर" at={at('इच्छा')} y={520} size={44} c={DK.dim} weight={600} caret={false} />
    </AbsoluteFill>
  );
};

// ============================================================ b03 RETIREMENT DREAM
export const BbDream: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const b1 = at('बैंकमा');
  const b2 = at('ब्याजले');
  const b3 = at('छोराछोरीलाई');
  const bubble = (a: number, b: number) => Math.min(pop(a), 1 - rp(f, b - 6, b + 2));
  return (
    <AbsoluteFill>
      <Room wall="#1B2438" floor="#241A14" sky="dusk" window={[640, 330, 330, 400]} floorY={1300} lamp={0.8}>
        <At x={300} y={520}>
          <FamilyPhoto s={1} />
        </At>
        <Sofa x={500} y={1330} w={640} c="#5A2E2A" />
        <Figure look={FATHER} pose={P.sit} x={400} y={1170} h={400} face={{eye: 0.75, smile: 0.7}} t={f} />
        <Figure look={MOTHER} pose={P.sit} x={600} y={1175} h={380} facing={-1} face={{eye: 0.8, smile: 0.7}} t={f} />
        <Table x={830} y={1250} w={260} />
        <At x={790} y={1170}>
          <TeaCup s={0.8} t={f} />
        </At>
        <At x={880} y={1200} rot={-8}>
          <PassbookClosed s={0.5} />
        </At>
        <Particles kind="dust" n={14} seed="b03" o={0.5} />
      </Room>
      <At x={420} y={700} s={0.6 + 0.4 * bubble(b1, b2)} o={bubble(b1, b2)}>
        <Bubble w={520} tail="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <BankBuilding s={0.3} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: '#101827'}}>बैंकमा राख्छु</div>
          </div>
        </Bubble>
      </At>
      <At x={460} y={700} s={0.6 + 0.4 * bubble(b2, b3)} o={bubble(b2, b3)}>
        <Bubble w={600} tail="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Coin s={1.2} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: '#101827'}}>ब्याजले घर खर्च</div>
          </div>
        </Bubble>
      </At>
      <At x={480} y={700} s={0.6 + 0.4 * pop(b3)} o={pop(b3)}>
        <Bubble w={640} tail="left">
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: '#101827', textAlign: 'center'}}>
            छोराछोरीलाई <span style={{color: '#0F6B3E'}}>बोझ बन्नु पर्दैन</span>
          </div>
        </Bubble>
      </At>
      <Head text="सुरक्षित बुढेसकालको सपना" at={4} y={230} size={56} />
    </AbsoluteFill>
  );
};

// ============================================================ b04 CHANGING REALITY
export const BbChange: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const tTime = at('समय');
  const tRate = at('ब्याजदर');
  const tMed = at('औषधि');
  const tRice = at('चामल');
  const tOil = at('तेल');
  const tVeg = at('तरकारी');
  const tRise = at('मूल्य');
  const rate = k(f, [[tRate, 8], [tRate + 30, 4]]);
  const medP = k(f, [[tMed + 6, 1200], [tMed + 40, 1850]]);
  const g = (a: number) => k(f, [[tRise - 4, 0], [tRise + 26, 1]]) * a;
  const calO = 1 - rp(f, tRate - 8, tRate + 4);
  return (
    <AbsoluteFill>
      <DarkStage floor={1330} glow={[540, 800]} warm={0.1} seed="b04">
        {calO > 0 && (
          <div style={{opacity: calO}}>
            <Calendar x={540} y={830} s={1.6} page={k(f, [[tTime, 0], [tTime + 40, 4]])} />
          </div>
        )}
      </DarkStage>
      <Typed text="समय बदलियो" at={tTime} y={250} size={66} c={DK.white} caret={false} o={calO} />
      {f >= tRate - 4 && (
        <>
          <Typed text="INTEREST RATE ↓" at={tRate} y={220} size={58} c={DK.red} glow caret={false} />
          <Typed text="COST OF LIVING ↑" at={tMed} y={300} size={58} c={DK.red} glow caret={false} />
          <At x={290} y={640} s={pop(tRate)}>
            <RateBoard label="बैंक ब्याजदर" value={`${dev(rate.toFixed(0))}%`} c={DK.red} arrow="down" w={400} />
          </At>
          <At x={790} y={600} s={pop(tMed)}>
            <Medicine s={1.3} />
          </At>
          <At x={790} y={800} s={pop(tMed + 4)}>
            <PriceTag text={`औषधि रु. ${inr(medP)}`} />
          </At>
          {[
            ['rice', tRice, 200, 1100, 1500, 2300],
            ['oil', tOil, 540, 1100, 280, 420],
            ['veg', tVeg, 880, 1100, 100, 160],
          ].map(([kind, t, x, y, a, b]) => (
            <React.Fragment key={kind as string}>
              <At x={x as number} y={y as number} s={pop(t as number) * 1.15}>
                <Grocery kind={kind as 'rice' | 'oil' | 'veg'} />
              </At>
              <At x={x as number} y={(y as number) + 175} s={pop((t as number) + 6) * 0.85}>
                <PriceTag text={`रु. ${inr((a as number) + ((b as number) - (a as number)) * g(1))}`} />
              </At>
              <At x={(x as number) + 105} y={(y as number) - 110} o={g(1)} s={0.55}>
                <Arrow up c={DK.red} />
              </At>
            </React.Fragment>
          ))}
        </>
      )}
      <Note text="* उदाहरणका लागि मात्र" y={1450} o={f >= tMed ? 1 : 0} />
    </AbsoluteFill>
  );
};

// ============================================================ b05 THE QUESTION (passbook)
export const BbQuestion: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const tBook = at('पासबुक');
  const tUp = at('बढिरहेको');
  const tWhy = at('किन');
  const bal = k(f, [[tUp, 2000000], [tUp + 30, 2080000]]);
  return (
    <AbsoluteFill>
      <Room wall="#141B2C" floor="#1E1610" sky="dusk" skyTo="night" skyT={rp(f, 0, 60)} window={[650, 320, 320, 380]} floorY={1330} lamp={1}>
        <Table x={640} y={1180} w={440} />
        <Figure look={FATHER} pose={blend(P.sit, P.holdHands, 0.6)} x={360} y={1150} h={400} face={f > tWhy ? WORRY : {eye: 0.8, brow: 0.2}} t={f} nearItem={<rect x={-10} y={-6} width={22} height={16} rx={2} fill="#1F4A3A" />} />
        <At x={620} y={1170}>
          <div style={{width: 60, height: 60, borderRadius: 30, background: 'radial-gradient(circle, rgba(255,214,140,0.9), rgba(255,214,140,0) 70%)'}} />
        </At>
      </Room>
      <At x={540} y={680} s={0.7 + 0.3 * pop(tBook)} o={pop(tBook)}>
        <Passbook
          w={700}
          title="बचत खाता"
          rows={[
            ['मिति', 'मौज्दात (रु.)'],
            ['सुरु', inr(2000000)],
            ['ब्याज', f >= tUp ? `+ ${inr(bal - 2000000)}` : ''],
            ['मौज्दात', f >= tUp ? inr(bal) : ''],
          ]}
          hi={3}
          glow={rp(f, tUp, tUp + 20)}
        />
      </At>
      <Typed text="MONEY INCREASED." at={tUp} y={220} size={60} c={DK.green} glow caret={false} />
      <Typed text="PURCHASING POWER DECREASED." at={tWhy} y={300} size={54} c={DK.red} glow caret={false} />
    </AbsoluteFill>
  );
};

// ============================================================ b06 THE HIDDEN TRUTH
export const BbTruth: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const coins = Array.from({length: 7}).map((_, i) => {
    const p = ((f + i * 15) % 100) / 100;
    const x = 540 + Math.sin(i * 2.1) * 220 * p;
    return (
      <At key={i} x={x} y={980 - p * 620} s={1.1 - p * 0.8} o={Math.min(1, (1 - p) * 2)}>
        <div style={{filter: `grayscale(${p})`}}>
          <Coin />
        </div>
      </At>
    );
  });
  return (
    <AbsoluteFill>
      <DarkStage glow={[540, 1000]} warm={0.25} seed="b06" specks={26}>
        {coins}
        <At x={540} y={1080} s={1.6 * pop(2)}>
          <PassbookClosed />
        </At>
      </DarkStage>
      <Typed text="THE HIDDEN COST" at={at('गहिरो') - 12} y={330} size={84} c={DK.goldL} glow caret={false} />
      <Typed text="OF INFLATION" at={at('गहिरो') + 6} y={430} size={84} c={DK.goldL} glow caret={false} />
      <Typed text="पैसाभित्र लुकेको सत्य" at={at('लुकेको')} y={1370} size={48} c={DK.white} weight={600} caret={false} />
    </AbsoluteFill>
  );
};

// ============================================================ b07 INTEREST vs INFLATION
export const BbRates: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const t4 = at('४');
  const t6 = at('६');
  const i4 = k(f, [[t4, 0], [t4 + 24, 4]]);
  const i6 = k(f, [[t6, 0], [t6 + 28, 6]]);
  const bar = (v: number, x: number, c: string) => (
    <div style={{position: 'absolute', left: x - 70, top: 1250 - v * 60, width: 140, height: v * 60, borderRadius: '14px 14px 0 0', background: `linear-gradient(180deg, ${c}, ${c}55)`, boxShadow: `0 0 30px ${c}55`}} />
  );
  return (
    <AbsoluteFill>
      <DarkStage floor={1250} glow={[540, 900]} seed="b07">
        <At x={280} y={560} s={0.72}>
          <BankBuilding />
        </At>
        <At x={800} y={560} s={0.66}>
          <ShopStall w={560} label="बजार" />
        </At>
        {bar(i4, 280, DK.green)}
        {bar(i6, 800, DK.red)}
        <div style={{position: 'absolute', left: 120, top: 1250 - 4 * 60, width: 840, borderTop: `3px dashed ${DK.green}88`, opacity: rp(f, t6 + 10, t6 + 24)}} />
      </DarkStage>
      <At x={540} y={220} s={pop(2)}>
        <Chip text="मानौँ  •  ILLUSTRATIVE RATES" />
      </At>
      <Count to={4} at={t4} dur={24} fmt={(n) => dev(n.toFixed(0))} post="%" x={280} y={850} size={110} c={DK.green} w={400} />
      <Typed text="बैंक ब्याज" at={t4} x={280} y={950} w={400} size={44} c={DK.white} caret={false} />
      <Count to={6} at={t6} dur={28} fmt={(n) => dev(n.toFixed(0))} post="%" x={800} y={850} size={110} c={DK.red} w={400} />
      <Typed text="महँगी (मुद्रास्फीति)" at={t6} x={800} y={950} w={420} size={44} c={DK.white} caret={false} />
      <Note text="* उदाहरणात्मक दर, हालको बजार दर होइन।" y={1445} />
    </AbsoluteFill>
  );
};

// ============================================================ b08 NOMINAL GROWTH (bank counter)
export const BbNominal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const t1 = at('२०');
  const t2 = at('८०');
  const tYr = at('वर्षमा');
  const t3 = at('खातामा');
  return (
    <AbsoluteFill>
      <DarkStage floor={1360} glow={[540, 1000]} seed="b08">
        <Figure look={CLERK} pose={P.give} x={540} y={1040} h={400} facing={-1} face={{smile: 0.6, eye: 0.9}} t={f} />
        <At x={540} y={1180}>
          <BankCounter w={1080} />
        </At>
        <At x={300} y={1030} s={0.8 + 0.2 * pop(t2)} o={pop(t1)}>
          <Notes n={Math.round(k(f, [[t1, 3], [t2 + 20, 6]]))} />
        </At>
        <At x={800} y={1040} s={pop(t3)} rot={-6}>
          <Passbook w={300} rows={[['मौज्दात', inr(2080000)]]} hi={0} />
        </At>
      </DarkStage>
      <Ledger y={190} h={520} o={pop(t1)}>
        <div />
      </Ledger>
      <Label text="जम्मा रकम" at={t1} y={290} />
      <Count to={2000000} at={t1} dur={26} pre="रु. " x={900} y={290} w={480} size={58} align="right" c={DK.white} glow={false} />
      <Label text="ब्याज (४%, १ वर्ष)" at={t2} y={400} />
      <Count to={80000} at={t2} dur={26} pre="+ रु. " x={900} y={400} w={480} size={58} align="right" c={DK.green} />
      <div style={{position: 'absolute', left: 120, top: 470, width: 780, height: 3, background: DK.gold, opacity: rp(f, t3 - 10, t3)}} />
      <Label text="बैंक खातामा" at={t3} y={560} c={DK.goldL} />
      <Count from={2000000} to={2080000} at={t3} dur={30} pre="रु. " x={900} y={560} w={520} size={70} align="right" />
      <At x={540} y={770} s={pop(tYr)}>
        <Chip text="२०,००,००० × ४% = ८०,०००" c={DK.green} size={36} />
      </At>
    </AbsoluteFill>
  );
};

// ============================================================ b09 REAL PURCHASING POWER (grocery)
export const BbReal: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const tAdj = at('समायोजन');
  const tReal = at('वास्तविक');
  const tNum = at('आजको');
  const items: ('rice' | 'oil' | 'veg')[] = ['rice', 'oil', 'veg', 'rice', 'oil', 'veg'];
  const gone = rp(f, tNum + 10, tNum + 40);
  return (
    <AbsoluteFill>
      <DarkStage floor={1330} glow={[540, 900]} seed="b09">
        <At x={600} y={900} s={0.95}>
          <ShopStall w={560} />
        </At>
        <Figure look={FATHER} pose={blend(P.stand, P.reach, 0.3)} x={190} y={1130} h={380} face={f > tNum ? WORRY : {eye: 0.9}} t={f} />
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <At key={i} x={340 + i * 112} y={1250} s={0.5 * pop(4 + i * 3)} o={last ? 1 - gone * 0.75 : 1}>
              <div style={{filter: last ? `grayscale(${gone})` : undefined}}>
                <Grocery kind={it} />
              </div>
            </At>
          );
        })}
        {gone > 0 && (
          <At x={340 + 5 * 112} y={1250} s={1} o={gone}>
            <svg width={120} height={120} viewBox="0 0 120 120">
              <path d="M20 20 L100 100 M100 20 L20 100" stroke={DK.red} strokeWidth="12" strokeLinecap="round" />
            </svg>
          </At>
        )}
      </DarkStage>
      <Ledger y={170} h={470} o={1}>
        <div />
      </Ledger>
      <Label text="बैंक खातामा" at={0} y={260} />
      <div style={{position: 'absolute', left: 420, top: 222, width: 480, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 58, color: DK.white}}>रु. {inr(2080000)}</div>
      <Label text="महँगी ६% समायोजन" at={tAdj} y={370} c={DK.red} />
      <div style={{position: 'absolute', left: 600, top: 332, width: 300, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 58, color: DK.red, opacity: rp(f, tAdj + 6, tAdj + 16)}}>÷ १.०६</div>
      <div style={{position: 'absolute', left: 120, top: 440, width: 780, height: 3, background: DK.gold, opacity: rp(f, tReal - 10, tReal)}} />
      <Label text="वास्तविक क्रयशक्ति" at={tReal} y={540} c={DK.goldL} />
      <Count from={2080000} to={1962264} at={tNum} dur={34} pre="रु. " x={900} y={540} w={520} size={70} align="right" />
      <Note text="२०,८०,००० ÷ १.०६ = १९,६२,२६४  (आजको मूल्यमा)" y={1440} o={rp(f, tNum + 30, tNum + 40)} />
    </AbsoluteFill>
  );
};

// ============================================================ b10 THE HIDDEN LOSS
export const BbLoss: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const tTax = at('कर');
  const t38 = at('३८');
  const tLost = at('गुमेको');
  const drops = Array.from({length: 6}).map((_, i) => {
    const p = ((f - t38 + i * 9) % 54) / 54;
    if (f < t38 - 10) return null;
    return (
      <At key={i} x={560 + p * 30} y={1160 + p * 220} s={0.6} o={1 - p} rot={p * 200}>
        <Coin />
      </At>
    );
  });
  return (
    <AbsoluteFill>
      <DarkStage floor={1380} glow={[540, 1000]} warm={0.12} seed="b10">
        <At x={540} y={1010} s={1.25}>
          <Jar fill={k(f, [[t38 - 10, 0.8], [tLost + 30, 0.62]])} crack={rp(f, t38 - 10, t38)} label="क्रयशक्ति" />
        </At>
        {drops}
      </DarkStage>
      <Typed text="REAL PURCHASING POWER LOSS" at={4} y={230} size={56} c={DK.red} glow caret={false} />
      <Count to={37736} at={t38} dur={30} pre="− रु. " y={380} size={112} c={DK.red} />
      <At x={540} y={500} s={pop(t38 + 30)}>
        <Typed text="(२०,००,००० − १९,६२,२६४ ≈ ३८ हजार)" at={t38 + 30} y={0} x={0} size={38} c={DK.dim} weight={600} caret={false} />
      </At>
      <At x={540} y={620} s={pop(tLost)}>
        <Chip text="Real Return: −1.89%" c={DK.red} size={50} />
      </At>
      <At x={830} y={820} s={pop(tTax)} rot={6}>
        <Chip text="कर कट्टी अघि नै" c={DK.goldL} size={34} />
      </At>
    </AbsoluteFill>
  );
};

// ============================================================ b11 NEGATIVE REAL RETURN (term + formula)
export const BbTerm: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tNeg = at('Negative');
  const draw = rp(f, 0, 70);
  const pts = [
    [120, 1080],
    [260, 1120],
    [400, 1110],
    [540, 1180],
    [680, 1220],
    [820, 1270],
    [960, 1330],
  ];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return (
    <AbsoluteFill>
      <DarkStage glow={[540, 520]} warm={0.22} seed="b11">
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
          {[1000, 1100, 1200, 1300].map((y) => (
            <line key={y} x1="100" x2="980" y1={y} y2={y} stroke={DK.line} strokeWidth="2" />
          ))}
          <path d={d} stroke={DK.red} strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - draw)} />
        </svg>
      </DarkStage>
      <Typed text="NEGATIVE" at={tNeg - 4} y={420} size={120} c={DK.goldL} glow caret={false} cps={20} />
      <Typed text="REAL RETURN" at={tNeg + 8} y={550} size={104} c={DK.goldL} glow caret={false} cps={20} />
      <Typed text="Real Return = (1 + ब्याजदर) ÷ (1 + महँगी) − 1" at={tNeg + 14} y={720} size={40} c={DK.white} weight={600} caret={false} cps={110} />
      <Typed text="= 1.04 ÷ 1.06 − 1 = −1.89%" at={tNeg + 30} y={800} size={50} c={DK.red} caret={false} cps={70} />
    </AbsoluteFill>
  );
};

// ============================================================ b12 FINANCIAL PLANNING (4 icons)
export const BbPlan: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const tPlan = at('आर्थिक');
  const cells: [('rate' | 'inflation' | 'risk' | 'future'), string, number, number, number][] = [
    ['rate', 'ब्याजदर', at('ब्याजदर'), 300, 640],
    ['inflation', 'मुद्रास्फीति', at('मुद्रास्फीति'), 780, 640],
    ['risk', 'लगानीको जोखिम', at('लगानीको'), 300, 1060],
    ['future', 'भविष्यको खर्च', at('भविष्यको'), 780, 1060],
  ];
  const tTick = at('ध्यान');
  return (
    <AbsoluteFill>
      <DarkStage glow={[540, 850]} seed="b12" />
      <Head text="आर्थिक योजना बनाउँदा" at={tPlan} y={250} size={62} />
      <Typed text="ब्याजदर मात्र होइन..." at={at('मात्र')} y={340} size={46} c={DK.dim} weight={600} caret={false} />
      {cells.map(([kind, label, t, x, y], i) => (
        <React.Fragment key={kind}>
          <div style={{position: 'absolute', left: x - 210, top: y - 170, width: 420, height: 360, borderRadius: 30, border: `3px solid ${DK.gold}${f >= t ? '88' : '22'}`, background: 'rgba(16,24,39,0.8)', opacity: 0.4 + 0.6 * pop(t)}} />
          <At x={x} y={y - 30} s={0.4 + 0.6 * pop(t)} o={pop(t)}>
            <LineIcon kind={kind} s={1.15} />
          </At>
          <Typed text={label} at={t} x={x} y={y + 120} w={400} size={44} c={DK.white} caret={false} />
          <At x={x + 160} y={y - 130} s={pop(tTick + i * 5)}>
            <svg width={60} height={60} viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="28" fill={DK.green} />
              <path d="M17 31 L26 40 L44 21" stroke="#FFF" strokeWidth="7" fill="none" strokeLinecap="round" />
            </svg>
          </At>
        </React.Fragment>
      ))}
      <At x={540} y={1330} s={pop(tTick)}>
        <Calculator s={0.42} display="−1.89%" />
      </At>
    </AbsoluteFill>
  );
};

// ============================================================ b13 GENERATIONS (son holds father's hand)
export const BbGen: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const t1 = at('बुबाको');
  const t2 = at('अब');
  return (
    <AbsoluteFill>
      <Room wall="#1E2234" floor="#2A1E16" sky="gold" window={[700, 600, 260, 300]} floorY={1300} lamp={1}>
        <At x={300} y={700}>
          <FamilyPhoto s={1.05} />
        </At>
        <Sofa x={530} y={1330} w={660} c="#5A2E2A" />
        <Figure look={FATHER} pose={P.holdHands} x={420} y={1172} h={400} face={{eye: 0.7, smile: 0.8}} t={f} />
        <Figure look={SON} pose={blend(P.sit, P.holdHands, rp(f, t2 - 10, t2 + 10))} x={650} y={1172} h={410} facing={-1} face={{eye: 0.85, smile: 0.7}} t={f} />
        <Particles kind="gold" n={20} seed="b13" o={0.6} />
      </Room>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 70%, rgba(255,190,100,0.18), rgba(0,0,0,0) 60%)'}} />
      <At x={190} y={260} s={pop(t1) * 0.55}>
        <Jar fill={0.7} />
      </At>
      <Typed text="पैसा बचाउन सिक्यौं" at={t1} x={630} y={260} w={700} size={58} c={DK.white} caret={false} />
      <At x={190} y={420} s={pop(t2) * 0.42}>
        <Shield />
      </At>
      <Typed text="पैसाको मूल्य जोगाउन सिकौं" at={t2} x={630} y={420} w={720} size={54} c={DK.goldL} glow caret={false} />
    </AbsoluteFill>
  );
};

// ============================================================ b14 FINAL MESSAGE
export const BbFinal: React.FC = () => {
  const at = useAt();
  const pop = usePop();
  return (
    <AbsoluteFill>
      <DarkStage glow={[540, 600]} warm={0.2} seed="b14" specks={24} />
      <At x={540} y={560} s={pop(at('याद'))}>
        <Shield s={1} />
      </At>
      <Typed text="याद राख्नुहोस्," at={at('याद')} y={860} size={48} c={DK.dim} weight={600} caret={false} />
      <Typed text="पैसा सुरक्षित राख्नु" at={at('पैसा')} y={980} size={70} c={DK.white} caret={false} />
      <Typed text="र" at={at('र', 1)} y={1075} size={56} c={DK.dim} caret={false} />
      <Typed text="पैसाको मूल्य सुरक्षित राख्नु" at={at('पैसाको')} y={1170} size={70} c={DK.goldL} glow caret={false} />
      <Typed text="एउटै कुरा होइन।" at={at('एउटै')} y={1300} size={80} c={DK.goldL} glow caret={false} />
    </AbsoluteFill>
  );
};

// ============================================================ b15 BRAND OUTRO
export const BbOutro: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const pop = usePop();
  const tB = at('Beyond');
  const tT = at('Towards');
  return (
    <AbsoluteFill>
      <DarkStage glow={[540, 640]} warm={0.3} seed="b15" specks={30} />
      <At x={540} y={620} s={0.6 + 0.4 * pop(2, 10, 120)} o={pop(2)}>
        <div style={{width: 340, height: 340, borderRadius: 170, boxShadow: '0 0 80px rgba(212,175,55,0.45)'}}>
          <Img src={staticFile('brand/logo.png')} style={{width: 340, height: 340}} />
        </div>
      </At>
      <Typed text="GROWTH GRANTHA" at={6} y={920} size={84} c={DK.goldL} glow caret={false} cps={22} />
      <Typed text="BEYOND KNOWLEDGE." at={tB} y={1040} size={54} c={DK.white} caret={false} cps={30} />
      <Typed text="TOWARDS REAL GROWTH." at={tT} y={1115} size={54} c={DK.white} caret={false} cps={30} />
      <Typed text="Learn • Connect • Collaborate • Grow" at={tT + 30} y={1240} size={40} c={DK.gold} weight={600} caret={false} cps={40} />
    </AbsoluteFill>
  );
};

export const BACHAT_SCENES: Record<string, React.FC> = {
  'bb-retire': BbRetire,
  'bb-savings': BbSavings,
  'bb-dream': BbDream,
  'bb-change': BbChange,
  'bb-question': BbQuestion,
  'bb-truth': BbTruth,
  'bb-rates': BbRates,
  'bb-nominal': BbNominal,
  'bb-real': BbReal,
  'bb-loss': BbLoss,
  'bb-term': BbTerm,
  'bb-plan': BbPlan,
  'bb-gen': BbGen,
  'bb-final': BbFinal,
  'bb-outro': BbOutro,
};
