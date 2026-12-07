import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {LightBackground} from '../../components/LightBackground';
import {EndCard} from '../../components/EndCard';
import {At, ramp, useAt} from '../../components/story/kit';
import {Scale} from '../../components/story/finance-props';
import {Ring} from '../../components/fx';
import {Sfx} from '../../components/ui';
import {FONT, LC} from '../../theme';
import {AMBER, Arrow, Banner, Box, Foot, GREEN, GREEN_D, Ico, NAVY, RED, SLATE, T} from '../udharo/kit';
import {Checklist, FlowDiagram, Icon2} from '../teloffer/Scenes';
import {Big, FormulaCard, useBoard} from '../emi/parts';

/**
 * पुरानो कर बक्यौतामा छुट (आर्थिक ऐन, २०८३) - tx-*.
 * Example (काल्पनिक): मूल कर 10,00,000 + ब्याज/जरिवाना 5,00,000 = 15,00,000;
 * relief: 10,00,000 x 1% = 10,000 -> 10,10,000; saving 15,00,000 - 10,10,000 = 4,90,000.
 * Deadlines: दफा ४४-४६ पुस मसान्त २०८३; दफा ४९ मंसिर मसान्त २०८३. Relief is conditional, never automatic.
 */
const Bg: React.FC = () => <LightBackground tint="neutral" />;
const DEV = '०१२३४५६७८९';
const d = (s: string | number) => String(s).replace(/[0-9]/g, (c) => DEV[Number(c)]);
const MUTED_RED = '#C2453F';

// ------------------------------------------------------------ reusable pieces
const Card: React.FC<{icon?: React.ReactNode; title: React.ReactNode; sub?: React.ReactNode; c?: string; w?: number}> = ({icon, title, sub, c = NAVY, w = 860}) => (
  <Box w={w} pad="22px 30px 16px" style={{display: 'flex', alignItems: 'center', gap: 26, borderLeft: `12px solid ${c}`}}>
    {icon && (
      <div style={{width: 110, height: 110, borderRadius: 55, background: `${c}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{icon}</div>
    )}
    <div>
      <T s={50} c={NAVY} style={{whiteSpace: 'normal'}}>
        {title}
      </T>
      {sub && (
        <T s={32} c={SLATE} w={700} style={{whiteSpace: 'normal'}}>
          {sub}
        </T>
      )}
    </div>
  </Box>
);

const Chip: React.FC<{c?: string; s?: number; children: React.ReactNode}> = ({c = NAVY, s = 42, children}) => (
  <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: s, color: c, background: `${c}14`, border: `3px solid ${c}55`, borderRadius: s * 0.6, padding: `${s * 0.2}px ${s * 0.55}px ${s * 0.08}px`, whiteSpace: 'nowrap'}}>{children}</div>
);

const Row: React.FC<{ok: boolean | null; children: React.ReactNode}> = ({ok, children}) => (
  <Box w={860} pad="18px 28px 12px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
    <div style={{width: 70, height: 70, borderRadius: 35, background: ok === null ? AMBER : ok ? GREEN : MUTED_RED, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      {ok === null ? <Ico name="clock" s={46} c="#FFF" /> : <Ico name={ok ? 'check' : 'cross'} s={46} c="#FFF" />}
    </div>
    <T s={44} style={{whiteSpace: 'normal'}}>
      {children}
    </T>
  </Box>
);

const Calendar: React.FC<{month: string; c: string; label: string}> = ({month, c, label}) => (
  <div style={{width: 520, borderRadius: 30, overflow: 'hidden', background: '#FFF', boxShadow: LC.shadow, textAlign: 'center', border: `3px solid ${c}55`}}>
    <div style={{background: c, padding: '14px 0 6px'}}>
      <T s={44} c="#FFF">
        २०८३ {month}
      </T>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, padding: '16px 18px 6px'}}>
      {new Array(28).fill(0).map((_, i) => (
        <div key={i} style={{height: 30, borderRadius: 6, background: i === 27 ? c : '#EEF1F6'}} />
      ))}
    </div>
    <T s={48} c={c} style={{padding: '8px 0 16px'}}>
      {label}
    </T>
  </div>
);

const Q: React.FC<{s?: number}> = ({s = 130}) => {
  const f = useCurrentFrame();
  return <div style={{fontFamily: FONT, fontWeight: 800, fontSize: s, color: AMBER, lineHeight: 1, transform: `rotate(${Math.sin(f / 9) * 7}deg)`}}>?</div>;
};

const DocIcon: React.FC<{c?: string; s?: number}> = ({c = NAVY, s = 80}) => <Ico name="doc" s={s} c={c} />;

// ============================================================ s01-s02 INTRO
export const TxIntro: React.FC = () => {
  const {f, at, st, on} = useBoard(1);
  const cards = [
    {t: 'Tax Due', s: 'पुरानो कर बक्यौता', w: 'बक्यौता', icon: <DocIcon c={MUTED_RED} />, c: MUTED_RED},
    {t: 'TDS Payable', s: 'बुझाउन बाँकी टीडीएस', w: 'टीडीएस', icon: <Icon2 name="calc" s={80} c={AMBER} />, c: AMBER},
    {t: 'Tax Dispute', s: 'कर निर्धारणमा मुद्दा', w: 'निर्धारणमा', icon: <Ico name="bank" s={80} c={NAVY} />, c: NAVY},
  ];
  const out = st === 2 ? 1 - ramp(f, 0, 10) : 1;
  return (
    <AbsoluteFill>
      <Bg />
      {out > 0 && (
        <AbsoluteFill style={{opacity: out}}>
          <At at={null} x={540} y={270}>
            <T s={66}>पुरानो कर बक्यौता छ?</T>
          </At>
          {cards.map((c, i) => (
            <At key={c.t} at={i === 0 ? 2 : on(1, c.w, 1, -6)} x={540} y={560 + i * 240} from="left">
              <Card icon={c.icon} title={c.t} sub={c.s} c={c.c} />
            </At>
          ))}
        </AbsoluteFill>
      )}
      {st === 2 && (
        <>
          <At at={4} x={360} y={720}>
            <div style={{position: 'relative', width: 300, height: 220}}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{position: 'absolute', left: i * 10, top: 120 - i * 26, width: 260, height: 110, borderRadius: 14, background: '#3FB67F', border: '4px solid #FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <T s={44} c="#FFF">
                    रु.
                  </T>
                </div>
              ))}
            </div>
          </At>
          <At at={8} x={760} y={700}>
            <Box w={260} h={320} pad="30px 24px" style={{textAlign: 'center'}}>
              <DocIcon s={120} />
              <T s={36}>कर विवरण</T>
            </Box>
          </At>
          <At at={at('लाखौँ') - 4} x={540} y={1080}>
            <Banner bg={GREEN} s={64}>
              लाखौँ बचत हुन सक्छ
            </Banner>
          </At>
          <Foot y={1190}>सर्त पूरा गरेमा मात्र</Foot>
          <Sfx name="ding" at={at('लाखौँ') - 4} volume={0.16} />
        </>
      )}
      {st === 1 && cards.slice(1).map((c) => <Sfx key={c.t} name="pop" at={at(c.w) - 6} volume={0.12} />)}
    </AbsoluteFill>
  );
};

// ============================================================ s03-s07 BACKGROUND / SCHEME
export const TxScheme: React.FC = () => {
  const {f, at, st, on, prog} = useBoard(3);
  const head = prog(1, 0, 14);
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', left: 0, width: 1080, top: st === 1 ? 640 - 400 * prog(2, 0, 1) : 240, textAlign: 'center', opacity: head}}>
        <Banner bg={NAVY} s={st === 1 ? 70 : 50}>
          आर्थिक ऐन, २०८३
        </Banner>
      </div>
      {st === 1 && (
        <>
          <div style={{position: 'absolute', left: 120, top: 860, width: 840 * ramp(f, 6, 26), height: 6, background: '#CBD5E1'}} />
          {['बक्यौता', 'सहुलियत', 'स्पष्टीकरण'].map((l, i) => (
            <At key={l} at={10 + i * 6} x={200 + i * 340} y={860}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50}}>
                <div style={{width: 34, height: 34, borderRadius: 17, background: [MUTED_RED, GREEN, NAVY][i], border: '5px solid #FFF', boxShadow: LC.shadow}} />
                <T s={34} c={SLATE}>
                  {l}
                </T>
              </div>
            </At>
          ))}
        </>
      )}
      {st === 2 && (
        <>
          <At at={4} x={540} y={700}>
            <Box w={520} h={560} pad="40px 40px" style={{position: 'relative'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 30}}>
                <Ico name="bank" s={70} />
                <T s={38}>नेपाल सरकार</T>
              </div>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{height: 14, borderRadius: 7, background: i === 3 ? 'transparent' : '#E2E8F0', width: `${90 - (i % 3) * 15}%`, marginBottom: 26}} />
              ))}
              <div style={{position: 'absolute', left: 30, top: 300, opacity: ramp(f, at('विशेष') - 4, at('विशेष') + 6)}}>
                <div style={{background: '#FDF1C7', padding: '6px 18px 0', borderRadius: 10}}>
                  <T s={42} c={NAVY}>
                    विशेष कर सहुलियत
                  </T>
                </div>
              </div>
            </Box>
          </At>
          <At at={at('फरफारक') - 4} x={540} y={1100}>
            <T s={40} c={SLATE}>
              पुरानो कर बक्यौता फरफारक
            </T>
          </At>
          <Sfx name="tick" at={at('विशेष') - 4} volume={0.14} />
        </>
      )}
      {st === 3 && (
        <>
          <At at={2} x={540} y={520}>
            <Box w={920} pad="26px 24px 18px" style={{textAlign: 'center'}}>
              <T s={52}>
                मूल कर <span style={{color: AMBER}}>+ १% थप रकम</span>
              </T>
              <T s={52} c={GREEN_D}>
                = तिर्नुपर्ने रकम
              </T>
            </Box>
          </At>
          {['ब्याज', 'जरिवाना', 'शुल्क'].map((l, i) => {
            const tw = at('मिनाहा') - 4 + i * 6;
            const gone = ramp(f, tw, tw + 12);
            return (
              <At key={l} at={at(l === 'शुल्क' ? 'शुल्क' : l) - 4} x={230 + i * 310} y={850}>
                <div style={{position: 'relative', opacity: 1 - 0.75 * gone, transform: `translateY(${gone * 30}px)`}}>
                  <Chip c={MUTED_RED} s={48}>
                    {l}
                  </Chip>
                  <div style={{position: 'absolute', left: -8, right: -8, top: '50%', height: 6, background: MUTED_RED, transform: `scaleX(${gone})`, transformOrigin: 'left'}} />
                </div>
              </At>
            );
          })}
          <At at={at('मिनाहा')} x={540} y={1060}>
            <Banner bg={GREEN} s={54}>
              मिनाहा हुने व्यवस्था
            </Banner>
          </At>
          <Sfx name="pop" at={at('मिनाहा')} volume={0.14} />
        </>
      )}
      {st === 4 && (
        <>
          <At at={4} x={540} y={620}>
            <Box w={860} pad="30px 30px 22px" style={{textAlign: 'center'}}>
              <T s={44} c={SLATE}>
                सबै करदाताले स्वतः?
              </T>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 14}}>
                <div style={{width: 110, height: 110, borderRadius: 55, background: MUTED_RED, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ramp(f, at('होइन') - 6, at('होइन') + 4)})`}}>
                  <Ico name="cross" s={70} c="#FFF" />
                </div>
              </div>
            </Box>
          </At>
          <At at={at('होइन')} x={540} y={940}>
            <Banner bg={AMBER} s={60}>
              सर्त लागू हुन्छन्
            </Banner>
          </At>
          <Sfx name="impact" at={at('होइन') - 4} volume={0.12} />
        </>
      )}
      {st === 5 &&
        ['४४', '४५', '४६'].map((n, i) => (
          <At key={n} at={on(5, 'तीनवटा', 1, -2 + i * 6)} x={220 + i * 320} y={720}>
            <Box w={280} h={320} pad="30px 20px" style={{textAlign: 'center', borderTop: `12px solid ${NAVY}`}}>
              <T s={34} c={SLATE}>
                अवस्था {d(i + 1)}
              </T>
              <Big c={NAVY} s={84}>
                दफा
              </Big>
              <Big c={NAVY} s={110}>
                {n}
              </Big>
            </Box>
          </At>
        ))}
      {st === 5 && <Sfx name="pop" at={at('तीनवटा')} volume={0.14} />}
    </AbsoluteFill>
  );
};

// ============================================================ s08-s10 SECTIONS 44/45/46
export const TxSections: React.FC = () => {
  const {at, st} = useBoard(8);
  const tabs = ['४४', '४५', '४६'];
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', left: 0, width: 1080, top: 240, display: 'flex', justifyContent: 'center', gap: 20}}>
        {tabs.map((t, i) => (
          <div key={t} style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, padding: '10px 34px 2px', borderRadius: 30, background: i === st - 1 ? NAVY : '#FFF', color: i === st - 1 ? '#FFF' : SLATE, boxShadow: LC.shadow}}>
            दफा {t}
          </div>
        ))}
      </div>
      {st === 1 && (
        <>
          <At at={at('भ्याट') - 4} x={540} y={430}>
            <div style={{display: 'flex', gap: 16}}>
              {['भ्याट', 'आयकर', 'अन्तःशुल्क'].map((x) => (
                <Chip key={x} s={40}>
                  {x}
                </Chip>
              ))}
            </div>
          </At>
          <At at={at('विवरण') - 4} x={540} y={620} from="left">
            <Row ok>Tax Return Submitted</Row>
          </At>
          <At at={at('तिर्न') - 4} x={540} y={800} from="left">
            <Row ok={false}>Tax Payment Pending</Row>
          </At>
          <At at={at('जेठ') - 4} x={540} y={1010}>
            <Chip c={AMBER} s={56}>
              Cut-off: २०८३ जेठ १५
            </Chip>
          </At>
          <Sfx name="tick" at={at('विवरण') - 4} volume={0.14} />
          <Sfx name="tick" at={at('तिर्न') - 4} volume={0.14} />
          <Sfx name="ding" at={at('जेठ') - 4} volume={0.14} />
        </>
      )}
      {st === 2 && (
        <>
          <FlowDiagram
            nodes={[
              {l: 'कर कार्यालय', c: NAVY},
              {l: 'कर निर्धारण', c: NAVY},
              {l: 'रकम तिर्न बाँकी', c: MUTED_RED},
            ]}
            ts={[at('कार्यालयबाट') - 4, at('निर्धारण') - 4, at('बुझाउन') - 4]}
            y0={470}
            gap={200}
          />
          <At at={at('जेठ') - 4} x={540} y={1040}>
            <Chip c={AMBER} s={52}>
              २०८३ जेठ १५ सम्म निर्धारण
            </Chip>
          </At>
          <Sfx name="ding" at={at('जेठ') - 4} volume={0.14} />
        </>
      )}
      {st === 3 && (
        <FlowDiagram
          nodes={[
            {l: 'कर निर्धारण', c: NAVY},
            {l: 'विवाद (पुनरावलोकन / न्यायिक निकाय)', c: AMBER},
            {l: 'मुद्दा फिर्ता', c: NAVY},
            {l: 'सर्तअनुसार सुविधा', c: GREEN},
          ]}
          ts={[at('निर्धारणमा') - 4, at('प्रशासनिक') - 4, at('फिर्ता') - 4, at('अवस्था') - 4]}
          y0={450}
          gap={190}
        />
      )}
    </AbsoluteFill>
  );
};

// ============================================================ s11-s14 QUESTIONS
export const TxQuestions: React.FC = () => {
  const {f, at, st} = useBoard(11);
  return (
    <AbsoluteFill>
      <Bg />
      <At at={0} x={540} y={250}>
        <T s={60} c={AMBER}>
          केही अन्योल
        </T>
      </At>
      {st === 1 &&
        ['४४', '४५', '४६'].map((n, i) => (
          <React.Fragment key={n}>
            <At at={2 + i * 3} x={220 + i * 320} y={760}>
              <Box w={280} h={260} pad="30px 20px" style={{textAlign: 'center', borderTop: `12px solid ${NAVY}`}}>
                <Big c={NAVY} s={70}>
                  दफा
                </Big>
                <Big c={NAVY} s={100}>
                  {n}
                </Big>
              </Box>
            </At>
            <At at={at('अन्योल') - 6 + i * 5} x={300 + i * 320} y={600}>
              <Q s={110} />
            </At>
          </React.Fragment>
        ))}
      {st === 2 && (
        <>
          <At at={2} x={250} y={560}>
            <div style={{textAlign: 'center'}}>
              <div style={{width: 160, height: 160, borderRadius: 80, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'}}>
                <Ico name="shop" s={96} />
              </div>
              <T s={36}>व्यवसाय</T>
            </div>
          </At>
          <Arrow x1={350} y1={560} x2={720} y2={560} p={ramp(f, 6, 18)} c={NAVY} w={7} />
          <At at={8} x={540} y={510}>
            <T s={30} c={SLATE} w={700}>
              भुक्तानी
            </T>
          </At>
          <At at={10} x={830} y={560}>
            <div style={{textAlign: 'center'}}>
              <div style={{width: 160, height: 160, borderRadius: 80, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'}}>
                <Ico name="user" s={96} />
              </div>
              <T s={36}>कर्मचारी</T>
            </div>
          </At>
          <At at={at('काटेको') - 4} x={540} y={820} from="left">
            <Row ok>TDS काटेको</Row>
          </At>
          <At at={at('बुझाउन') - 4} x={540} y={990} from="left">
            <Row ok={null}>सरकारलाई बुझाउन बाँकी</Row>
          </At>
          <At at={at('सुविधा') - 4} x={540} y={1200}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <T s={56}>सुविधा पाइन्छ?</T>
              <Q s={100} />
            </div>
          </At>
        </>
      )}
      {(st === 3 || st === 4) && (
        <>
          <At at={4} x={540} y={700}>
            <Box w={560} h={460} pad="40px 40px" style={{textAlign: 'center', borderTop: `12px solid ${st === 3 ? AMBER : NAVY}`}}>
              <DocIcon s={130} c={st === 3 ? AMBER : NAVY} />
              <T s={44} style={{whiteSpace: 'normal', marginTop: 10}}>
                {st === 3 ? 'Advance Tax Payable' : 'राजस्व अनुसन्धान विभाग'}
              </T>
              <T s={34} c={SLATE} w={700}>
                {st === 3 ? 'अग्रिम कर बाँकी' : 'कर निर्धारण'}
              </T>
            </Box>
          </At>
          <At at={12} x={820} y={480}>
            <Q s={150} />
          </At>
          <At at={at(st === 3 ? 'के' : 'सुविधा') - 4} x={540} y={1080}>
            <T s={54}>सुविधा पाइन्छ?</T>
          </At>
        </>
      )}
      <Sfx name="notify" at={4} volume={0.1} />
    </AbsoluteFill>
  );
};

// ============================================================ s15-s20 OFFICIAL CLARIFICATION
export const TxClarify: React.FC = () => {
  const {f, at, st} = useBoard(15);
  return (
    <AbsoluteFill>
      <Bg />
      {st > 1 && (
        <div style={{position: 'absolute', left: 80, top: 240}}>
          <Chip c={GREEN_D} s={38}>
            विभागको स्पष्टीकरण · २०८३ भदौ २२
          </Chip>
        </div>
      )}
      {st === 1 && <NoticeZoom />}
      {st === 2 && (
        <>
          <At at={2} x={540} y={600}>
            <Box w={860} pad="22px 30px 14px">
              <T s={36} c={SLATE}>
                आय विवरण · दायित्व (Liabilities)
              </T>
              {[
                ['Sundry Creditors', '•••'],
                ['TDS Payable', 'दायित्व'],
                ['Other Payables', '•••'],
              ].map(([a, b]) => {
                const hi = a === 'TDS Payable' ? ramp(f, at('दायित्वको') - 6, at('दायित्वको') + 4) : 0;
                return (
                  <div key={a} style={{display: 'flex', justifyContent: 'space-between', padding: '10px 14px 4px', borderRadius: 10, background: `rgba(253,241,199,${hi})`, borderBottom: `2px dashed ${NAVY}14`}}>
                    <T s={42} c={hi > 0.5 ? NAVY : SLATE}>
                      {a}
                    </T>
                    <T s={40} c={hi > 0.5 ? AMBER : SLATE}>
                      {b}
                    </T>
                  </div>
                );
              })}
            </Box>
          </At>
          <At at={at('सर्तअनुसार') - 6} x={540} y={960} from="left">
            <Row ok>दफा ४४ का सर्तअनुसार सुविधा</Row>
          </At>
          <Foot y={1080}>सर्त पूरा गरेमा मात्र</Foot>
          <Sfx name="tick" at={at('दायित्वको') - 6} volume={0.14} />
        </>
      )}
      {st === 3 && (
        <>
          <At at={2} x={540} y={560}>
            <Banner bg={AMBER} s={56}>
              अग्रिम कर (Advance Tax) · दफा ९५ क
            </Banner>
          </At>
          <At at={at('सर्त') - 6} x={540} y={780} from="left">
            <Row ok={null}>सम्बन्धित सर्त पूरा गरेमा</Row>
          </At>
          <At at={at('सुविधा') - 4} x={540} y={950} from="left">
            <Row ok>सुविधा लिन सकिन्छ</Row>
          </At>
          <Sfx name="tick" at={at('सुविधा') - 4} volume={0.14} />
        </>
      )}
      {st === 4 && (
        <>
          <At at={2} x={290} y={500}>
            <Chip c={MUTED_RED} s={40}>
              TDS नकाटेको
            </Chip>
          </At>
          <At at={at('काटेर') - 4} x={790} y={500}>
            <Chip c={MUTED_RED} s={40}>
              काटेर नबुझाएको
            </Chip>
          </At>
          <Arrow x1={290} y1={550} x2={500} y2={700} p={ramp(f, at('कर') - 8, at('कर'))} c={SLATE} w={6} />
          <Arrow x1={790} y1={550} x2={580} y2={700} p={ramp(f, at('कर') - 8, at('कर'))} c={SLATE} w={6} />
          <At at={at('कर')} x={540} y={760}>
            <Banner bg={NAVY} s={52}>
              कर निर्धारण
            </Banner>
          </At>
          <Arrow x1={540} y1={810} x2={540} y2={930} p={ramp(f, at('अवस्थाअनुसार') - 8, at('अवस्थाअनुसार'))} c={SLATE} w={6} />
          <At at={at('अवस्थाअनुसार')} x={540} y={1000}>
            <Banner bg={GREEN} s={56}>
              दफा ४५ वा ४६
            </Banner>
          </At>
          <Foot y={1100}>अवस्थाअनुसार</Foot>
        </>
      )}
      {st === 5 && (
        <>
          <At at={2} x={540} y={520}>
            <Card icon={<DocIcon s={80} />} title="राजस्व अनुसन्धान विभाग" sub="प्रत्यायोजित अधिकार प्रयोग गरी गरेको निर्धारण" />
          </At>
          {[
            {l: 'भ्याट', w: 'भ्याट', x: 330},
            {l: 'अन्तःशुल्क', w: 'अन्तःशुल्क', x: 750},
          ].map((x) => (
            <React.Fragment key={x.l}>
              <Arrow x1={540} y1={620} x2={x.x} y2={740} p={ramp(f, at(x.w) - 8, at(x.w))} c={SLATE} w={6} />
              <At at={at(x.w) - 2} x={x.x} y={800}>
                <Chip s={50}>{x.l} निर्धारण</Chip>
              </At>
            </React.Fragment>
          ))}
          <At at={at('लागू') - 4} x={540} y={1000}>
            <Banner bg={GREEN} s={54}>
              दफा ४५ र ४६ को सुविधा लागू
            </Banner>
          </At>
          <Foot y={1100}>सम्बन्धित निर्धारणमा मात्र</Foot>
        </>
      )}
      {st === 6 && (
        <>
          {['प्रारम्भिक', 'अन्तिम'].map((l, i) => (
            <At key={l} at={at(l) - 4} x={290 + i * 500} y={500}>
              <Box w={440} pad="22px 20px 16px" style={{textAlign: 'center', borderTop: `10px solid ${NAVY}`}}>
                <T s={44}>{l}</T>
                <T s={36} c={SLATE}>
                  कर निर्धारण
                </T>
              </Box>
            </At>
          ))}
          <Arrow x1={290} y1={590} x2={500} y2={720} p={ramp(f, at('पुनरावलोकन') - 8, at('पुनरावलोकन'))} c={SLATE} w={6} />
          <Arrow x1={790} y1={590} x2={580} y2={720} p={ramp(f, at('पुनरावलोकन') - 8, at('पुनरावलोकन'))} c={SLATE} w={6} />
          <At at={at('पुनरावलोकन')} x={540} y={780}>
            <Banner bg={AMBER} s={46}>
              पुनरावलोकन / पुनरावेदन
            </Banner>
          </At>
          <At at={at('फिर्ता') - 4} x={540} y={920}>
            <Banner bg={NAVY} s={46}>
              विवाद फिर्ता
            </Banner>
          </At>
          <At at={at('सर्तअनुसार') - 4} x={540} y={1060}>
            <Banner bg={GREEN} s={52}>
              तोकिएका सर्तअनुसार सुविधा
            </Banner>
          </At>
        </>
      )}
    </AbsoluteFill>
  );
};

/** the real uploaded notice (page 45 of the IRD booklet): full page, then zoom to heading + date */
const NoticeZoom: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tDate = at('भदौ') - 6;
  const z = ramp(f, tDate, tDate + 20);
  const BW = 860;
  const BH = 900;
  const s0 = BW / 1080;
  const sc = interpolate(z, [0, 1], [s0, 1.55]);
  const [cx, cy] = [700, 236];
  const left = Math.min(0, Math.max(BW - 1080 * sc, BW / 2 - cx * sc));
  const top = interpolate(z, [0, 1], [0, Math.min(0, BH * 0.35 - cy * sc)]);
  const hi = ramp(f, 6, 16);
  const hd = ramp(f, tDate + 14, tDate + 24);
  return (
    <>
      <At at={0} x={540} y={780}>
        <div style={{width: BW, height: BH, overflow: 'hidden', position: 'relative', background: '#FFF', borderRadius: 18, boxShadow: LC.shadow, border: `2px solid ${NAVY}22`}}>
          <div style={{position: 'absolute', left, top, width: 1080, height: 1531, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
            <Img src={staticFile('notices/ird-2083-05-22-p45.jpg')} style={{width: 1080, height: 1531}} />
            <div style={{position: 'absolute', left: 108, top: 178, width: 870, height: 124, border: `5px solid ${AMBER}`, borderRadius: 10, opacity: hi * (1 - 0.5 * hd)}} />
            <div style={{position: 'absolute', left: 640, top: 214, width: 186, height: 46, border: `6px solid ${MUTED_RED}`, borderRadius: 10, background: 'rgba(253,241,199,0.45)', opacity: hd}} />
          </div>
        </div>
      </At>
      <At at={tDate + 16} x={540} y={1180}>
        <Chip c={MUTED_RED} s={50}>
          २०८३ भदौ २२ (२०८३/०५/२२)
        </Chip>
      </At>
      <At at={at('सातवटा') - 4} x={540} y={1330}>
        <Banner bg={GREEN} s={54}>
          ७ विषयमा स्पष्टीकरण
        </Banner>
      </At>
      <Foot y={1240}>स्रोत: आन्तरिक राजस्व विभाग, जानकारीमूलक पुस्तिका, पृष्ठ ४५</Foot>
      <Sfx name="tick" at={tDate} volume={0.12} />
      <Sfx name="ding" at={at('सातवटा') - 4} volume={0.16} />
    </>
  );
};

// ============================================================ s21-s26 CALCULATION
export const TxCalc: React.FC = () => {
  const {f, at, st, on} = useBoard(21);
  const showStmt = st >= 2 && st <= 4;
  const removed = st === 4 ? ramp(f, at('मिनाहा') - 4, at('मिनाहा') + 10) : st > 4 ? 1 : 0;
  const k = 840 / 1500000;
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', right: 150, top: 250}}>
        <Chip c={SLATE} s={30}>
          काल्पनिक उदाहरण
        </Chip>
      </div>
      {st === 1 && (
        <>
          <At at={2} x={540} y={720}>
            <div style={{width: 280, height: 280, borderRadius: 140, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon2 name="calc" s={180} />
            </div>
          </At>
          <At at={8} x={540} y={1000}>
            <Banner bg={NAVY} s={60}>
              सरल हिसाब
            </Banner>
          </At>
        </>
      )}
      {showStmt && (
        <At at={on(2)} x={540} y={470}>
          <Box w={900} pad="20px 30px 12px">
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: st > 2 ? 1 : ramp(f, at('१०') - 4, at('१०') + 4)}}>
              <T s={42} c={SLATE}>
                मूल कर
              </T>
              <T s={48} c={NAVY}>
                रु. १०,००,०००
              </T>
            </div>
            <div style={{position: 'relative', display: 'flex', justifyContent: 'space-between', opacity: (st > 2 ? 1 : ramp(f, at('५') - 4, at('५') + 4)) * (1 - 0.6 * removed)}}>
              <T s={42} c={SLATE}>
                ब्याज तथा जरिवाना
              </T>
              <T s={48} c={MUTED_RED}>
                रु. ५,००,०००
              </T>
              <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 6, background: MUTED_RED, transform: `scaleX(${removed})`, transformOrigin: 'left'}} />
            </div>
          </Box>
        </At>
      )}
      {st === 2 && <Sfx name="tick" at={at('५') - 4} volume={0.14} />}
      {st === 3 && (
        <>
          <FormulaCard y={720} lines={[{t: <>१०,००,००० + ५,००,००० = <span style={{color: MUTED_RED}}>१५,००,०००</span></>, at: 2, s: 54}]} />
          <At at={10} x={540} y={900}>
            <div style={{width: 900}}>
              <div style={{display: 'flex', height: 80, borderRadius: 14, overflow: 'hidden'}}>
                <div style={{width: 1000000 * k * ramp(f, 10, 24), background: NAVY}} />
                <div style={{width: 500000 * k * ramp(f, 22, 34), background: MUTED_RED}} />
              </div>
              <div style={{display: 'flex', gap: 30, marginTop: 10}}>
                <T s={30} c={NAVY}>
                  ■ मूल कर १० लाख
                </T>
                <T s={30} c={MUTED_RED}>
                  ■ ब्याज/जरिवाना ५ लाख
                </T>
              </div>
            </div>
          </At>
          <At at={at('१५') - 4} x={540} y={1100}>
            <T s={50}>
              सामान्य अवस्थामा: <span style={{color: MUTED_RED}}>रु. १५,००,०००</span>
            </T>
          </At>
          <Sfx name="tick" at={2} volume={0.14} />
        </>
      )}
      {st === 4 && (
        <>
          <FormulaCard
            y={720}
            gap={120}
            lines={[
              {t: <>१०,००,००० × १% = <span style={{color: AMBER}}>१०,०००</span></>, at: at('प्रतिशत') - 4, s: 56},
              {t: <>१०,००,००० + १०,००० = <span style={{color: GREEN_D}}>१०,१०,०००</span></>, at: at('बुझाएर') - 4, s: 56},
            ]}
          />
          <At at={at('मिनाहा')} x={540} y={1040}>
            <Banner bg={GREEN} s={48}>
              ५ लाख ब्याज/जरिवाना मिनाहा
            </Banner>
          </At>
          <Foot y={1140}>योग्य भएमा मात्र</Foot>
          <Sfx name="tick" at={at('प्रतिशत') - 4} volume={0.14} />
          <Sfx name="tick" at={at('बुझाएर') - 4} volume={0.14} />
          <Sfx name="ding" at={at('मिनाहा')} volume={0.16} />
        </>
      )}
      {st === 5 && (
        <At at={2} x={540} y={700}>
          <div style={{width: 900, display: 'flex', flexDirection: 'column', gap: 40}}>
            {[
              {l: 'Before (सामान्य)', v: 1500000, txt: 'रु. १५,००,०००', c: MUTED_RED, t: 2},
              {l: 'After (सुविधासहित)', v: 1010000, txt: 'रु. १०,१०,०००', c: GREEN, t: at('१०') - 4},
            ].map((b) => (
              <div key={b.l}>
                <T s={38} c={SLATE}>
                  {b.l}
                </T>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 8}}>
                  <div style={{width: b.v * k * 0.78 * ramp(f, b.t, b.t + 18), height: 80, background: b.c, borderRadius: 14}} />
                  <T s={44} c={b.c} style={{opacity: ramp(f, b.t + 10, b.t + 18)}}>
                    {b.txt}
                  </T>
                </div>
              </div>
            ))}
          </div>
        </At>
      )}
      {st === 6 && (
        <>
          <FormulaCard y={560} lines={[{t: '१५,००,००० − १०,१०,००० = ४,९०,०००', at: 2, s: 52}]} />
          <At at={at('४') - 4} x={540} y={820}>
            <div style={{textAlign: 'center'}}>
              <T s={44} c={SLATE}>
                खुद बचत हुन सक्छ
              </T>
              <Big c={GREEN_D} s={150}>
                रु. ४,९०,०००
              </Big>
            </div>
          </At>
          <Ring x={540} y={850} at={at('४')} c={GREEN} size={800} />
          <Foot y={1080}>काल्पनिक उदाहरण · सर्त पूरा गरेमा मात्र</Foot>
          <Sfx name="ding" at={at('४') - 4} volume={0.2} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ s27-s29 DEADLINES
export const TxDeadline: React.FC = () => {
  const {f, at, st} = useBoard(27);
  return (
    <AbsoluteFill>
      <Bg />
      {st === 1 && (
        <>
          <At at={at('दफा') - 4} x={540} y={400}>
            <div style={{display: 'flex', gap: 18}}>
              {['४४', '४५', '४६'].map((n) => (
                <Chip key={n} s={46}>
                  दफा {n}
                </Chip>
              ))}
            </div>
          </At>
          <At at={at('पुस') - 6} x={540} y={800}>
            <Calendar month="पुस" c={MUTED_RED} label="पुस मसान्तभित्र" />
          </At>
          <At at={at('बुझाउनुपर्छ') - 6} x={540} y={1150}>
            <T s={44}>सर्त पूरा गरी रकम बुझाउनुपर्छ</T>
          </At>
          <Sfx name="ding" at={at('पुस') - 6} volume={0.18} />
        </>
      )}
      {st === 2 && (
        <>
          <At at={2} x={540} y={420}>
            <Box w={500} pad="20px 20px 12px" style={{textAlign: 'center', borderTop: `12px solid ${NAVY}`}}>
              <Big c={NAVY} s={90}>
                दफा ४९
              </Big>
              <T s={32} c={SLATE} w={700}>
                सालबसाली आर्थिक ऐन
              </T>
            </Box>
          </At>
          {[
            {l: 'शुल्क', icon: <Icon2 name="tag" s={80} />},
            {l: 'दस्तुर', icon: <DocIcon s={80} />},
            {l: 'कर', icon: <Ico name="bank" s={80} />},
          ].map((x, i) => (
            <At key={x.l} at={at(x.l === 'कर' ? 'करमा' : x.l) - 4} x={230 + i * 310} y={800}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
                <div style={{width: 160, height: 160, borderRadius: 80, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{x.icon}</div>
                <T s={44}>{x.l}</T>
              </div>
            </At>
          ))}
          <At at={at('विशेष') - 4} x={540} y={1060}>
            <Banner bg={GREEN} s={50}>
              विशेष सुविधा
            </Banner>
          </At>
        </>
      )}
      {st === 3 && (
        <>
          <At at={2} x={540} y={300}>
            <Chip s={40}>दफा ४९</Chip>
          </At>
          <At at={at('विचाराधीन') - 4} x={540} y={420}>
            <Banner bg={AMBER} s={44}>
              विचाराधीन मुद्दा
            </Banner>
          </At>
          {['बक्यौता कायम भएको', 'कायम नभएको'].map((l, i) => (
            <At key={l} at={at(i ? 'नभइसकेको' : 'कायम') - 4} x={290 + i * 500} y={560}>
              <Chip s={36}>{l}</Chip>
            </At>
          ))}
          <At at={at('फिर्ता') - 4} x={540} y={690}>
            <Banner bg={NAVY} s={44}>
              मुद्दा फिर्ता → सम्बन्धित सुविधा
            </Banner>
          </At>
          <At at={at('मंसिर') - 6} x={540} y={940}>
            <div style={{transform: 'scale(0.75)'}}>
              <Calendar month="मंसिर" c={AMBER} label="मंसिर मसान्त" />
            </div>
          </At>
          <At at={at('मंसिर') + 10} x={540} y={1260}>
            <Box w={860} pad="14px 30px 6px">
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <T s={40}>दफा ४४–४६</T>
                <T s={40} c={MUTED_RED}>
                  पुस मसान्त
                </T>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <T s={40}>दफा ४९</T>
                <T s={40} c={AMBER}>
                  मंसिर मसान्त
                </T>
              </div>
            </Box>
          </At>
          <Sfx name="ding" at={at('मंसिर') - 6} volume={0.18} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================ s30-s33 CHECKLIST
const CHECKS = ['करको प्रकार', 'सुविधाको योग्यता', 'अन्तिम मिति'];
const HINTS = ['भ्याट · आयकर · अन्तःशुल्क · टीडीएस · अग्रिम कर?', 'दफा ४४ · ४५ · ४६ · ४९?', 'पुस मसान्त · मंसिर मसान्त'];
export const TxCheck: React.FC = () => {
  const {f, st} = useBoard(30);
  const q = st - 1;
  const shown = CHECKS.map((_, i) => (q > i + 1 ? 1 : q === i + 1 ? ramp(f, 0, 10) : q === 0 ? 0.35 * ramp(f, 8 + i * 6, 18 + i * 6) : 0.35));
  return (
    <AbsoluteFill>
      <Bg />
      <At at={-60} x={540} y={260}>
        <T s={60}>३ कुरा जाँच गर्नुहोस्</T>
      </At>
      <div style={{position: 'absolute', left: 100, top: 400}}>
        <Checklist items={CHECKS.map((c, i) => `${d(i + 1)}. ${c}`)} shown={shown} active={q - 1} done={[0, 1, 2].filter((i) => q > i + 1)} />
      </div>
      {q > 0 && (
        <At at={6} x={540} y={900}>
          <Box w={880} pad="26px 30px 18px" style={{textAlign: 'center', borderTop: `10px solid ${GREEN}`}}>
            <T s={44} style={{whiteSpace: 'normal'}}>
              {HINTS[q - 1]}
            </T>
          </Box>
        </At>
      )}
      {q > 0 && <Sfx name="pop" at={0} volume={0.12} />}
    </AbsoluteFill>
  );
};

// ============================================================ s34-s36 ADVICE + CLOSE
export const TxClose: React.FC = () => {
  const {f, at, st} = useBoard(34);
  const tEnd = st === 3 ? at('हुन्छ', 1, {end: true}) : 0;
  const brand = st === 3 ? ramp(f, tEnd + 20, tEnd + 36) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {st === 1 && (
        <>
          <At at={2} x={540} y={300}>
            <T s={50}>मुद्दा फिर्ता लिनुअघि</T>
          </At>
          <At at={4} x={540} y={760}>
            <Scale
              w={760}
              tilt={Math.sin(f / 14) * 0.25 * (1 - ramp(f, at('मूल्याङ्कन') - 4, at('मूल्याङ्कन') + 10))}
              left={<Chip c={GREEN_D} s={30}>आर्थिक फाइदा</Chip>}
              right={<Chip c={NAVY} s={30}>कानुनी प्रभाव</Chip>}
            />
          </At>
          <At at={at('मूल्याङ्कन') - 4} x={540} y={1180}>
            <Banner bg={NAVY} s={50}>
              मूल्याङ्कन गरेर निर्णय
            </Banner>
          </At>
        </>
      )}
      {st === 2 && (
        <>
          {[
            {l: 'व्यवसायी', icon: <Ico name="shop" s={110} />, x: 250},
            {l: 'कर विज्ञ / कर कार्यालय', icon: <Ico name="bank" s={110} />, x: 830},
          ].map((p, i) => (
            <At key={p.l} at={2 + i * 8} x={p.x} y={680}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: 380}}>
                <div style={{width: 210, height: 210, borderRadius: 105, background: '#FFF', boxShadow: LC.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{p.icon}</div>
                <T s={38} style={{whiteSpace: 'normal', textAlign: 'center'}}>
                  {p.l}
                </T>
              </div>
            </At>
          ))}
          <Arrow x1={380} y1={650} x2={700} y2={650} p={ramp(f, 12, 24)} c={GREEN} w={7} />
          <Arrow x1={700} y1={720} x2={380} y2={720} p={ramp(f, 18, 30)} c={NAVY} w={7} />
          <At at={at('समयमै') - 4} x={540} y={1000}>
            <Banner bg={GREEN} s={58}>
              समयमै परामर्श
            </Banner>
          </At>
        </>
      )}
      {st === 3 && (
        <>
          <At at={2} x={540} y={420}>
            <Card icon={<Icon2 name="wallet" s={80} c={GREEN_D} />} title="कमाउनु मात्र होइन" c={GREEN} />
          </At>
          <At at={at('सुविधा') - 4} x={540} y={650}>
            <Card icon={<DocIcon s={80} c={NAVY} />} title="कानुनी सुविधा बुझ्नु" c={NAVY} />
          </At>
          <At at={at('भार') - 4} x={540} y={880}>
            <Card icon={<Ico name="check" s={80} c={GREEN_D} />} title="अनावश्यक वित्तीय भार घटाउनु" c={GREEN_D} />
          </At>
          <At at={at('भार') + 8} x={540} y={1150}>
            <Box w={900} pad="16px 26px 10px" style={{textAlign: 'center'}}>
              <T s={26} c={SLATE} w={700} style={{whiteSpace: 'normal'}}>
                स्रोत: आर्थिक ऐन, २०८३ तथा आन्तरिक राजस्व विभागको २०८३/०५/२२ को सार्वजनिक सूचना, जानकारीमूलक पुस्तिका, पृष्ठ ४५–४८।
              </T>
              <T s={28} c={MUTED_RED} style={{whiteSpace: 'normal', marginTop: 6}}>
                सुविधा प्राप्त गर्न सम्बन्धित कानुनी सर्तहरू पूरा गर्नुपर्नेछ।
              </T>
            </Box>
          </At>
          <EndCard p={brand} />
          <Sfx name="ding" at={tEnd + 22} volume={0.2} />
        </>
      )}
    </AbsoluteFill>
  );
};

export const TAX_SCENES: Record<string, React.FC> = {
  'tx-intro': TxIntro,
  'tx-scheme': TxScheme,
  'tx-sections': TxSections,
  'tx-questions': TxQuestions,
  'tx-clarify': TxClarify,
  'tx-calc': TxCalc,
  'tx-deadline': TxDeadline,
  'tx-check': TxCheck,
  'tx-close': TxClose,
};
