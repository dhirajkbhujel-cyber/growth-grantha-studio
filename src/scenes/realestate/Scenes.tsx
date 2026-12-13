import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Art} from '../../components/Art';
import {Logo} from '../../components/Logo';
import {ramp} from '../../components/story/kit';
import {Sfx, SfxName} from '../../components/ui';
import {FONT} from '../../theme';
import {useBoard} from '../emi/parts';
import {Bg, BG1, Box, CHAMP, CX, F, GOLD, IVORY, Kicker, MUTED, NEG, Note, POS, SAGE, Svg, T} from '../ham/Scenes';

/**
 * Real Estate Economics (CFO Perspective) - re-* (14 boards over 26 sentences). Cast from public/art/lib.
 * Illustrative, NPR lakh (checked): 10 -> 50 = 5x. 10 floors x 3,000 = 30,000 sq. ft. (10x of 3,000).
 * Buy 50, sell 100 (price +100%), gross gain 50; loan 30 x 10% x 5 = 15 (principal unchanged);
 * other transaction costs 5 -> net profit before tax 50 - 15 - 5 = 30. Capital gains tax excluded.
 * SFX are selective (sfx.transition = 0 in project.json, so no automatic whoosh on every cut).
 */

/** a sound only while its own step is on screen (boards re-mount per sentence) */
const useS = (st: number) => (s: number, name: SfxName, at: number, volume = 0.22) => (st === s && at < 1e8 ? <Sfx name={name} at={at} volume={volume} /> : null);

const Lakh: React.FC<{from: number; to: number; at: number; dur?: number}> = ({from, to, at, dur = 26}) => {
  const f = useCurrentFrame();
  const v = interpolate(ramp(f, at, at + dur), [0, 1], [from, to]);
  return <>{`Rs. ${Math.round(v)} Lakh`}</>;
};

/** a fenced plot of land with an n-storey building drawn floor by floor (n may be fractional while stacking) */
const Tower: React.FC<{x: number; base: number; w: number; floors: number; fh?: number; label?: string; glow?: number}> = ({x, base, w, floors, fh = 56, label, glow = 0}) => {
  const bw = w * 0.62;
  const full = Math.floor(floors);
  const part = floors - full;
  const fl = [];
  for (let i = 0; i < Math.min(10, Math.ceil(floors)); i++) {
    const p = i < full ? 1 : part;
    const drop = (1 - p) * -70;
    const y = base - 18 - (i + 1) * fh + drop;
    fl.push(
      <g key={i} opacity={p}>
        <rect x={x - bw / 2} y={y} width={bw} height={fh - 4} rx={3} fill={i % 2 ? '#E9DFC6' : '#F1E8D2'} stroke={GOLD} strokeOpacity={0.55} strokeWidth={1.5} />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={x - bw / 2 + 16 + k * ((bw - 32) / 4)} y={y + 12} width={(bw - 32) / 4 - 12} height={fh - 30} rx={2} fill="#2E6B86" opacity={0.85} />
        ))}
        <text x={x - bw / 2 - 14} y={y + fh / 2 + 6} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={20} fill={SAGE}>
          {i + 1}
        </text>
      </g>,
    );
  }
  return (
    <g>
      <rect x={x - w / 2} y={base - 18} width={w} height={36} rx={8} fill="#3F8A4A" stroke={GOLD} strokeWidth={2 + 2 * glow} />
      <rect x={x - w / 2 + 6} y={base + 18} width={w - 12} height={16} rx={4} fill="#6B4A2B" />
      {fl}
      {label && (
        <text x={x} y={base + 74} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={SAGE}>
          {label}
        </text>
      )}
    </g>
  );
};

// ------------------------------------------------------------ 1. belief (s01-02)
const ReBelief: React.FC = () => {
  const {f, on, st} = useBoard(1);
  const S = useS(st);
  const z = 1 + 0.05 * ramp(f + (st - 1) * 70, 0, 148);
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'impact', 2, 0.16)}
      {S(1, 'coin', on(1, 'पैसा'), 0.2)}
      <Kicker still={st > 1}>REAL ESTATE ECONOMICS · THE CFO PERSPECTIVE</Kicker>
      <F at={on(1, 'माटोमा', 1, -6)} x={CX} y={420}>
        <div style={{textAlign: 'center', width: 900}}>
          <T s={74}>माटोमा हालेको पैसा</T>
          <T s={84} c={GOLD}>
            कहिल्यै डुब्दैन?
          </T>
        </div>
      </F>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: '50% 45%'}}>
        <F at={on(1, 'माटोमा')} x={CX} y={st === 1 ? 830 : 780}>
          <Art name="icons/land_plot" w={st === 1 ? 620 : 470} />
        </F>
        <F at={on(1, 'पैसा')} x={CX + 40} y={st === 1 ? 760 : 720}>
          <Art name="icons/cash_coins" h={st === 1 ? 170 : 130} />
        </F>
      </div>
      {st === 1 && (
        <F at={on(1, 'कहिल्यै')} x={CX} y={1240}>
          <Art name="characters/landowner_deed" h={300} float={2} />
        </F>
      )}
      <F at={on(2, 'समाजमा', 1, -4)} x={290} y={1130}>
        <Art name="characters/family" w={420} float={2} />
      </F>
      <F at={on(2, 'पुस्तौँदेखि', 1, -4)} x={790} y={1120}>
        <Art name="characters/landowner_thumbsup" h={330} float={3} />
      </F>
      <F at={on(2, 'भनाइ', 1, -6)} x={CX} y={1410}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: GOLD, border: `1.5px solid ${GOLD}88`, borderRadius: 8, padding: '8px 22px 2px', whiteSpace: 'nowrap'}}>
          पुस्तौँदेखिको विश्वास · GENERATIONAL BELIEF
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 2. belief vs economics (s03)
const ReQuestion: React.FC = () => {
  const {f, at} = useBoard(3);
  const tE = at('अर्थशास्त्रले');
  const q = ramp(f, at('भन्छ') - 8, at('भन्छ') + 10);
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={0} volume={0.18} />
      <Sfx name="impact" at={tE} volume={0.14} />
      <F at={2} x={270} y={560}>
        <Box w={380} pad="26px 20px 18px" style={{textAlign: 'center'}}>
          <T s={50}>BELIEF</T>
          <T s={28} c={SAGE} w={600}>
            विश्वास
          </T>
        </Box>
      </F>
      <F at={tE - 4} x={760} y={560}>
        <Box w={380} gold pad="26px 20px 18px" style={{textAlign: 'center'}}>
          <T s={50} c={GOLD}>
            ECONOMICS
          </T>
          <T s={28} c={SAGE} w={600}>
            अर्थशास्त्र
          </T>
        </Box>
      </F>
      <F at={tE} x={CX} y={560}>
        <T s={40} c={SAGE}>
          vs
        </T>
      </F>
      <F at={4} x={330} y={1060}>
        <Art name="characters/owner_full_thinking" h={460} float={3} />
      </F>
      <div style={{position: 'absolute', left: 620, top: 820, opacity: q, transform: `scale(${0.7 + 0.3 * q})`}}>
        <Art name="icons/question" h={400} />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 3. development around a fixed plot (s04-07)
const ReDevelop: React.FC = () => {
  const {f, on, st} = useBoard(4);
  const S = useS(st);
  const t50 = on(4, '50');
  const glow = st === 4 ? ramp(f, t50, t50 + 14) : 0;
  const plotY = st === 1 ? 760 : 880;
  const ring = st >= 2 ? 0.5 + 0.5 * Math.sin(f / 9) : 0;
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh_lo', 0, 0.16)}
      {S(1, 'coin', on(1, '10'), 0.22)}
      {S(2, 'engine', on(2, 'सडक'), 0.07)}
      {S(2, 'pop', on(2, 'अस्पताल'), 0.12)}
      {S(2, 'pop', on(2, 'विद्यालय'), 0.12)}
      {S(2, 'pop', on(2, 'व्यवसायहरू'), 0.12)}
      {S(4, 'rise', on(4, 'मूल्य', 1, -12), 0.14)}
      {S(4, 'impact', t50, 0.16)}
      <Kicker still={st > 1}>{st === 1 ? 'INITIAL INVESTMENT' : st < 4 ? 'THE NEIGHBOURHOOD GROWS' : 'THE PROPERTY VALUE'}</Kicker>
      {st === 1 && (
        <>
          <F at={on(1, '10', 1, -6)} x={CX} y={440}>
            <Box w={820} gold pad="20px 32px 14px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <T s={28} c={SAGE} w={600}>
                INITIAL INVESTMENT
              </T>
              <T s={58} c={GOLD}>
                Rs. 10,00,000
              </T>
            </Box>
          </F>
          <F at={on(1, 'किन्नुभयो', 1, -10)} x={CX} y={1230}>
            <Art name="characters/owner_pay_landowner" h={330} float={2} />
          </F>
        </>
      )}
      <F at={st === 1 ? on(1, 'जग्गा', 1, -8) : null} x={CX} y={plotY}>
        <div style={{position: 'relative'}}>
          <div style={{position: 'absolute', inset: -10, borderRadius: 30, boxShadow: `0 0 ${40 + 60 * glow}px rgba(212,175,55,${0.15 + 0.25 * ring + 0.4 * glow})`}} />
          <Art name="icons/land_plot" w={st === 1 ? 520 : 400} />
        </div>
      </F>
      <F at={on(2, 'अस्पताल', 1, -6)} x={250} y={560}>
        <Art name="scenes/hospital" w={330} />
      </F>
      <F at={on(2, 'विद्यालय', 1, -6)} x={790} y={560}>
        <Art name="scenes/school" w={300} />
      </F>
      <F at={on(2, 'सडक', 1, -6)} x={240} y={1180}>
        <Art name="scenes/road_roller" w={330} />
      </F>
      <F at={on(2, 'व्यवसायहरू', 1, -6)} x={800} y={1180}>
        <Art name="scenes/shops" w={350} />
      </F>
      {st >= 2 && st <= 3 && (
        <F at={st === 2 ? on(2, 'सडक') : null} x={CX} y={1060}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: st === 3 ? GOLD : SAGE, border: `1.5px solid ${st === 3 ? GOLD : MUTED}88`, borderRadius: 8, padding: '6px 16px 0', background: 'rgba(6,34,27,0.8)'}}>
            {st === 3 ? 'YOUR PLOT · NO CHANGE' : 'YOUR PLOT · Rs. 10 Lakh'}
          </div>
        </F>
      )}
      {st === 3 && (
        <F at={on(3, 'केही', 1, -4)} x={CX} y={1360}>
          <T s={30} c={IVORY}>
            जग्गा उस्तै छ, वरिपरि विकास भयो
          </T>
        </F>
      )}
      {st === 4 && (
        <F at={on(4, 'मूल्य', 1, -6)} x={CX} y={1360}>
          <Box w={860} gold pad="18px 30px 12px" style={{textAlign: 'center'}}>
            <T s={58}>
              <span style={{color: SAGE}}>Rs. 10 Lakh → </span>
              <span style={{color: GOLD}}>
                <Lakh from={10} to={50} at={t50} dur={12} />
              </span>
            </T>
            <T s={34} c={CHAMP} style={{opacity: ramp(f, t50 + 6, t50 + 14)}}>
              5× PROPERTY VALUE
            </T>
          </Box>
        </F>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 4. value capture (s08)
const ReCapture: React.FC = () => {
  const {f, at} = useBoard(8);
  const chain: [string, string, number][] = [
    ['ECONOMIC DEVELOPMENT', 'आर्थिक गतिविधि', at('आर्थिक')],
    ['PROPERTY DEMAND', 'जग्गाको माग', at('गतिविधिबाट') + 8],
    ['LAND VALUE', 'तपाईंको सम्पत्ति', at('सम्पत्ति')],
  ];
  const tB = at('बढ्यो');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh" at={0} volume={0.16} />
      <Sfx name="ding" at={tB} volume={0.12} />
      <Kicker title="अरूको विकास, तपाईंको मूल्य">VALUE CAPTURE</Kicker>
      <F at={at('अरूले', 1) - 6} x={CX} y={560}>
        <Art name="scenes/neighborhood" w={680} />
      </F>
      {chain.map(([t, s, a], i) => (
        <React.Fragment key={t}>
          <F at={a - 4} x={330} y={840 + i * 170}>
            <Box w={500} gold={i === 2} pad="14px 24px 8px" style={{textAlign: 'center'}}>
              <T s={34} c={i === 2 ? GOLD : IVORY}>
                {t}
              </T>
              <T s={24} c={SAGE} w={600}>
                {s}
              </T>
            </Box>
          </F>
          {i < 2 && (
            <F at={chain[i + 1][2] - 8} x={330} y={840 + i * 170 + 85}>
              <T s={34} c={GOLD}>
                ↓
              </T>
            </F>
          )}
        </React.Fragment>
      ))}
      <F at={at('सम्पत्ति') + 4} x={800} y={1000}>
        <div style={{position: 'relative'}}>
          <Art name="icons/land_plot" w={300} />
          <div style={{position: 'absolute', right: -20, top: -60, opacity: ramp(f, tB, tB + 14)}}>
            <Art name="icons/chart_up_gold" h={130} />
          </div>
        </div>
      </F>
      <F at={tB + 6} x={CX} y={1380}>
        <T s={28} c={CHAMP} w={600}>
          Location Value & Economic Rent
        </T>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 5. the driver (s09)
const ReDriver: React.FC = () => {
  const {at, dur} = useBoard(9);
  const items: [string, string][] = [
    ['ECONOMIC GROWTH', 'icons/chart_up_gold'],
    ['LIMITED LAND SUPPLY', 'icons/land_plot'],
    ['GROWING DEMAND', 'characters/family'],
  ];
  const tR = at('Fundamental');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="ding" at={tR} volume={0.12} />
      <Sfx name="rise" at={dur - 22} volume={0.16} />
      <Kicker title="धनी बनाउने आधारभूत कारण">THE FUNDAMENTAL DRIVER</Kicker>
      {items.map(([t, img], i) => (
        <React.Fragment key={t}>
          <F at={6 + i * 12} x={360} y={520 + i * 170}>
            <Box w={600} h={130} pad="10px 24px 6px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 130, display: 'flex', justifyContent: 'center'}}>
                <Art name={img} h={100} w={130} shadow={false} />
              </div>
              <T s={34}>{t}</T>
            </Box>
          </F>
          {i < 2 && (
            <F at={14 + i * 12} x={360} y={605 + i * 170}>
              <T s={40} c={GOLD}>
                +
              </T>
            </F>
          )}
        </React.Fragment>
      ))}
      <F at={10} x={840} y={700}>
        <Art name="characters/owner_full_presenting" h={360} float={3} />
      </F>
      <F at={tR - 6} x={CX} y={1020}>
        <T s={44} c={GOLD}>
          ↓
        </T>
      </F>
      <F at={tR} x={CX} y={1140}>
        <Box w={860} gold pad="22px 30px 16px" style={{textAlign: 'center'}}>
          <T s={46} c={GOLD}>
            POTENTIAL LAND VALUE APPRECIATION
          </T>
        </Box>
      </F>
      <Note at={at('यही') - 4} y={1300}>
        Not guaranteed: it depends on location and real demand.
      </Note>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 6. but wait (s10)
const ReTwist: React.FC = () => {
  const {f, at} = useBoard(10);
  const tT = at('Twist');
  const p = ramp(f, tT - 4, tT + 8);
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{background: 'rgba(2,14,11,0.55)'}} />
      <Sfx name="impact" at={tT} volume={0.2} />
      <F at={0} x={CX} y={640} dur={10}>
        <div style={{textAlign: 'center', transform: `scale(${1.15 - 0.15 * p})`}}>
          <T s={110} c={GOLD}>
            BUT WAIT...
          </T>
          <T s={44} style={{marginTop: 10, opacity: p}}>
            एउटा Twist
          </T>
        </div>
      </F>
      <F at={2} x={CX} y={1120} dur={10}>
        <Art name="characters/owner_full_surprised" h={460} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 7. land vs floor space (s11-14)
const ReSpace: React.FC = () => {
  const {f, on, st, at} = useBoard(11);
  const S = useS(st);
  const t10 = on(3, 'दशतले');
  const floors = st === 3 ? Math.min(10, Math.max(0, (f - t10) / 7)) : 10;
  const pops = st === 3 ? Array.from({length: 10}, (_, i) => t10 + i * 7) : [];
  const t30 = on(3, '30,000');
  const tX = on(4, 'गुणा');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh_lo', 0, 0.16)}
      {S(1, 'impact', on(1, 'प्रयोगयोग्य'), 0.12)}
      {S(2, 'tick', on(2, '5,000'), 0.3)}
      {S(2, 'tick', on(2, '3,000'), 0.3)}
      {S(3, 'engine', on(3, 'निर्माण'), 0.05)}
      {pops.map((t, i) => (
        <Sfx key={i} name={i % 2 ? 'pop' : 'tick'} at={t} volume={i % 2 ? 0.1 : 0.22} />
      ))}
      {S(3, 'tick', t30, 0.3)}
      {S(4, 'impact', tX, 0.18)}
      <Kicker still={st > 1} title={st === 1 ? 'जग्गा सीमित, Space होइन' : undefined}>
        LAND SUPPLY ≠ FLOOR SPACE SUPPLY
      </Kicker>

      {st === 1 && (
        <>
          <F at={on(1, 'जग्गा', 1, -4)} x={270} y={760}>
            <div style={{textAlign: 'center', width: 400}}>
              <Art name="icons/land_plot" w={360} style={{margin: '0 auto'}} />
              <T s={34} style={{marginTop: 18}}>
                LAND SUPPLY
              </T>
              <T s={28} c={NEG}>
                FIXED
              </T>
            </div>
          </F>
          <F at={on(1, 'प्रयोगयोग्य')} x={CX} y={760}>
            <T s={90} c={GOLD}>
              ≠
            </T>
          </F>
          <F at={on(1, 'प्रयोगयोग्य', 1, 6)} x={770} y={740}>
            <div style={{textAlign: 'center', width: 400}}>
              <Art name="scenes/apartment_tower" h={330} style={{margin: '0 auto'}} />
              <T s={34} style={{marginTop: 10}}>
                FLOOR SPACE
              </T>
              <T s={28} c={POS}>
                EXPANDABLE
              </T>
            </div>
          </F>
          <F at={on(1, 'सकिन्छ', 1, -6)} x={CX} y={1250}>
            <T s={36} c={CHAMP}>
              प्रयोगयोग्य Real Estate Space थप्न सकिन्छ
            </T>
          </F>
        </>
      )}

      {st === 2 && (
        <>
          <F at={0} x={CX} y={860}>
            <Art name="scenes/house_single_storey" w={760} />
          </F>
          <Svg>
            <rect x={100} y={630} width={830} height={490} rx={18} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="14 10" opacity={ramp(f, at('5,000') - 4, at('5,000') + 12)} />
          </Svg>
          <F at={at('5,000') - 2} x={CX} y={500}>
            <Box w={620} gold pad="12px 24px 6px" style={{display: 'flex', justifyContent: 'space-between'}}>
              <T s={30} c={SAGE} w={600}>
                LAND AREA
              </T>
              <T s={38} c={GOLD}>
                5,000 sq. ft.
              </T>
            </Box>
          </F>
          <F at={at('3,000') - 2} x={CX} y={1220}>
            <Box w={620} pad="12px 24px 6px" style={{display: 'flex', justifyContent: 'space-between'}}>
              <T s={30} c={SAGE} w={600}>
                FLOOR AREA
              </T>
              <T s={38}>3,000 sq. ft.</T>
            </Box>
          </F>
          <F at={at('एकतले') - 2} x={CX} y={1340}>
            <T s={30} c={CHAMP}>
              1 FLOOR
            </T>
          </F>
        </>
      )}

      {st === 3 && (
        <>
          <F at={on(3, 'मापदण्डले', 1, -6)} x={220} y={560}>
            <Art name="scenes/blueprint_regulation" w={250} />
          </F>
          <F at={on(3, 'अनुमति', 1, -4)} x={220} y={760}>
            <T s={26} c={SAGE} w={600}>
              FAR · APPROVAL
            </T>
          </F>
          <Svg>
            <Tower x={640} base={1180} w={460} floors={floors} fh={54} />
          </Svg>
          <F at={t10} x={220} y={980}>
            <div style={{textAlign: 'center'}}>
              <T s={26} c={SAGE} w={600}>
                FLOORS
              </T>
              <T s={96} c={GOLD}>
                {Math.max(1, Math.ceil(floors))}
              </T>
            </div>
          </F>
          <F at={t30 - 6} x={CX} y={1320}>
            <Box w={880} gold pad="14px 24px 8px" style={{textAlign: 'center'}}>
              <T s={40}>
                10 Floors × 3,000 sq. ft. = <span style={{color: GOLD}}>30,000 sq. ft.</span>
              </T>
            </Box>
          </F>
          <Note at={on(3, 'Floor', 1, 0)} y={1440}>
            Subject to FAR, building regulations and approvals.
          </Note>
        </>
      )}

      {st === 4 && (
        <>
          <Svg>
            <line x1={CX} y1={430} x2={CX} y2={1250} stroke={GOLD} strokeOpacity={0.35} strokeWidth={2} />
            <Tower x={280} base={1150} w={360} floors={1} fh={52} />
            <Tower x={760} base={1150} w={360} floors={10} fh={52} />
          </Svg>
          <F at={0} x={280} y={480}>
            <T s={30} c={SAGE} w={600}>
              1 FLOOR
            </T>
          </F>
          <F at={0} x={760} y={480}>
            <T s={30} c={SAGE} w={600}>
              10 FLOORS
            </T>
          </F>
          <F at={0} x={280} y={1240}>
            <T s={40}>3,000 sq. ft.</T>
          </F>
          <F at={0} x={760} y={1240}>
            <T s={40} c={GOLD}>
              30,000 sq. ft.
            </T>
          </F>
          <F at={at('उति') - 4} x={CX} y={1310}>
            <T s={26} c={CHAMP} w={600}>
              SAME LAND · 5,000 sq. ft.
            </T>
          </F>
          <F at={tX - 4} x={CX} y={1400}>
            <Box w={620} gold pad="12px 24px 6px" style={{textAlign: 'center'}}>
              <T s={52} c={GOLD}>
                10× FLOOR SPACE
              </T>
            </Box>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 8. the real return: buy 50, sell 100 (s15-18)
const ReGain: React.FC = () => {
  const {f, on, st, prog} = useBoard(15);
  const S = useS(st);
  const m = prog(2, 0, 18);
  const tB = on(2, '50');
  const t5 = on(3, '5');
  const tS = on(3, 'करोडमा');
  const fill = st < 3 ? 0 : st > 3 ? 1 : ramp(f, t5, t5 + 30);
  const tG = on(4, '50');
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh', 0, 0.16)}
      {S(1, 'tick', 12, 0.25)}
      {S(2, 'coin', tB, 0.2)}
      {S(3, 'cash', tS, 0.16)}
      {S(4, 'tick', 2, 0.28)}
      {S(4, 'tick', tG, 0.28)}
      <Kicker still={st > 1} title={st === 1 ? 'अब अर्को हिसाब' : undefined}>
        THE REAL FINANCIAL RETURN
      </Kicker>
      <F at={st === 1 ? 2 : null} x={interpolate(m, [0, 1], [CX, 800])} y={interpolate(m, [0, 1], [820, 470])}>
        <div style={{transform: `scale(${1 - 0.5 * m})`}}>
          <Art name="characters/owner_calculator_desk" h={420} float={2} />
        </div>
      </F>
      {st === 1 && (
        <F at={8} x={CX} y={1190}>
          <Art name="icons/ledger_open" h={180} />
        </F>
      )}
      {st >= 2 && (
        <>
          <F at={on(2, 'जग्गा', 1, -10)} x={CX} y={800}>
            <div style={{position: 'relative', width: 880}}>
              <Art name="icons/timeline_5" w={880} />
              <div style={{position: 'absolute', left: 30, top: 186, height: 8, borderRadius: 4, width: 780 * fill, background: GOLD, boxShadow: `0 0 14px ${GOLD}`}} />
              {[1, 2, 3, 4, 5].map((y, i) => (
                <div key={y} style={{position: 'absolute', left: 55 + i * 173, top: 82, width: 64, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 38, color: fill * 5 >= y - 0.5 ? '#0B3A2E' : '#B9A27A'}}>
                  {y}
                </div>
              ))}
            </div>
          </F>
          <F at={tB - 4} x={230} y={1060}>
            <Box w={340} pad="14px 22px 8px" style={{textAlign: 'center'}}>
              <T s={26} c={SAGE} w={600}>
                PURCHASE · TODAY
              </T>
              <T s={46}>Rs. 50 Lakh</T>
            </Box>
          </F>
          <F at={on(3, '5', 1, -4)} x={CX} y={1060}>
            <T s={30} c={CHAMP} w={600}>
              5 YEARS →
            </T>
          </F>
          <F at={tS - 4} x={800} y={1060}>
            <Box w={340} gold pad="14px 22px 8px" style={{textAlign: 'center'}}>
              <T s={26} c={SAGE} w={600}>
                SALE · YEAR 5
              </T>
              <T s={46} c={GOLD}>
                Rs. 100 Lakh
              </T>
            </Box>
          </F>
        </>
      )}
      {st === 4 && (
        <>
          <F at={0} x={CX} y={1240}>
            <T s={44}>
              100 − 50 = <span style={{color: GOLD}}>50</span>
            </T>
          </F>
          <F at={tG - 4} x={CX} y={1360}>
            <Box w={760} gold pad="14px 24px 8px" style={{textAlign: 'center'}}>
              <T s={40} c={GOLD}>
                Gross Price Gain: Rs. 50 Lakh
              </T>
              <T s={22} c={SAGE} w={600}>
                before interest and costs, not net profit
              </T>
            </Box>
          </F>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 9. interest + waterfall (s19-20)
const ReWater: React.FC = () => {
  const {f, on, st} = useBoard(19);
  const S = useS(st);
  const rows: [string, string, number][] = [
    ['Loan', 'Rs. 30 Lakh', on(1, '30')],
    ['Interest rate', '× 10% per year', on(1, 'प्रतिशत')],
    ['Period', '× 5 years', on(1, 'वर्षमा')],
  ];
  const t15 = on(1, '15');
  const t5 = on(2, '5');
  const tN = on(2, 'खुद');
  const K = 11;
  const Z = 1150;
  const steps: {l: string; from: number; to: number; c: string; t: number; tot?: boolean}[] = [
    {l: 'Gross Price\nGain', from: 0, to: 50, c: GOLD, t: 2, tot: true},
    {l: 'Loan\nInterest', from: 50, to: 35, c: NEG, t: 12},
    {l: 'Transaction\nCosts', from: 35, to: 30, c: NEG, t: t5},
    {l: 'Net Profit\nBefore Tax', from: 0, to: 30, c: POS, t: on(2, '30') - 4, tot: true},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'whoosh_rev', 0, 0.2)}
      {rows.map(([, , t], i) => (
        <React.Fragment key={i}>{S(1, 'tick', t, 0.26)}</React.Fragment>
      ))}
      {S(1, 'tick', t15, 0.3)}
      {S(2, 'tick', t5, 0.28)}
      {S(2, 'impact', tN, 0.12)}
      <Kicker still={st > 1} title={st === 1 ? 'लुकेको खर्च: ब्याज' : 'खर्चपछि बाँकी के?'}>
        {st === 1 ? 'COST OF CAPITAL' : 'FROM GROSS GAIN TO NET PROFIT'}
      </Kicker>
      {st === 1 && (
        <>
          <F at={2} x={280} y={560}>
            <Art name="icons/loan_document" h={210} />
          </F>
          <F at={8} x={760} y={560}>
            <Art name="icons/bank_classic" h={210} />
          </F>
          {rows.map(([l, v, t], i) => (
            <F key={l} at={t - 4} x={CX} y={780 + i * 110}>
              <div style={{display: 'flex', justifyContent: 'space-between', width: 780, borderBottom: '1px solid rgba(245,243,233,0.14)', paddingBottom: 6}}>
                <T s={30} c={SAGE} w={600}>
                  {l}
                </T>
                <T s={42}>{v}</T>
              </div>
            </F>
          ))}
          <F at={t15 - 4} x={CX} y={1150}>
            <Box w={820} pad="16px 30px 10px" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `1.5px solid ${NEG}99`}}>
              <T s={28} c={SAGE} w={600}>
                INTEREST IN 5 YEARS
              </T>
              <T s={54} c={NEG}>
                − Rs. 15 Lakh
              </T>
            </Box>
          </F>
          <Note at={t15 + 10} y={1300}>
            Assumes the loan principal stays unchanged for 5 years.
          </Note>
        </>
      )}
      {st === 2 && (
        <>
          <Svg>
            <line x1={90} y1={Z} x2={950} y2={Z} stroke={IVORY} strokeOpacity={0.5} strokeWidth={2} />
            {steps.map((s, i) => {
              const x = 120 + i * 210;
              const p = ramp(f, s.t, s.t + 18);
              const b = s.from + (s.to - s.from) * p;
              const y1 = Z - Math.max(s.from, b) * K;
              const y2 = Z - Math.min(s.from, b) * K;
              const v = s.tot ? s.to : s.to - s.from;
              return (
                <g key={i} opacity={p > 0 ? 1 : 0}>
                  <rect x={x} y={y1} width={160} height={Math.max(2, y2 - y1)} fill={s.c} opacity={s.tot ? 0.95 : 0.8} rx={3} />
                  {i < 3 && p >= 1 && <line x1={x + 160} y1={Z - s.to * K} x2={x + 210} y2={Z - s.to * K} stroke={SAGE} strokeDasharray="4 4" strokeWidth={1.5} />}
                  <text x={x + 80} y={y1 - 16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={s.c} opacity={ramp(f, s.t + 8, s.t + 22)}>
                    {v > 0 ? '+' : '−'}
                    {Math.abs(v)}L
                  </text>
                  {s.l.split('\n').map((ln, j) => (
                    <text key={j} x={x + 80} y={Z + 44 + j * 30} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={24} fill={SAGE}>
                      {ln}
                    </text>
                  ))}
                </g>
              );
            })}
          </Svg>
          <F at={tN} x={CX} y={1300}>
            <T s={30} c={SAGE} w={600}>
              Running: 50 → 35 → <span style={{color: POS}}>30 Lakh</span>
            </T>
          </F>
          <Note at={tN + 10} y={1390}>
            Illustrative example. Capital gains tax excluded.
          </Note>
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 10. appreciation != return (s21)
const ReTwist2: React.FC = () => {
  const {f, at} = useBoard(21);
  const tM = at('मूल्य');
  const tP = at('प्रतिफल');
  const tH = at('होइन');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="impact" at={tH} volume={0.18} />
      <Kicker title="मूल्य बढ्नु ≠ राम्रो प्रतिफल">THE KEY DIFFERENCE</Kicker>
      <F at={tM - 4} x={280} y={640}>
        <Box w={420} h={300} gold pad="26px 22px 16px" style={{textAlign: 'center'}}>
          <T s={26} c={SAGE} w={600}>
            PROPERTY PRICE GROWTH
          </T>
          <T s={96} c={GOLD}>
            100%
          </T>
          <T s={26} c={SAGE} w={600}>
            Rs. 50 L → Rs. 100 L
          </T>
        </Box>
      </F>
      <F at={tP - 4} x={760} y={640}>
        <Box w={420} h={300} pad="26px 22px 16px" style={{textAlign: 'center', border: `1.5px solid ${POS}88`}}>
          <T s={26} c={SAGE} w={600}>
            NET PROFIT BEFORE TAX
          </T>
          <T s={74} c={POS} style={{marginTop: 10}}>
            Rs. 30 L
          </T>
          <T s={26} c={SAGE} w={600} style={{marginTop: 6}}>
            after interest & costs
          </T>
        </Box>
      </F>
      <F at={tH - 6} x={CX} y={980}>
        <div style={{textAlign: 'center', transform: `scale(${1 + 0.04 * (1 - ramp(f, tH, tH + 14))})`}}>
          <T s={46}>ASSET APPRECIATION</T>
          <T s={64} c={GOLD}>
            ≠
          </T>
          <T s={46} c={GOLD}>
            NET INVESTMENT RETURN
          </T>
        </div>
      </F>
      <F at={tP} x={CX} y={1310}>
        <Art name="characters/owner_chart_board" h={250} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 11. same scarcity, different demand (s22)
const ReDemand: React.FC = () => {
  const {at} = useBoard(22);
  const tM = at('माग');
  return (
    <AbsoluteFill>
      <Bg />
      <Sfx name="swoosh_lo" at={0} volume={0.16} />
      <Sfx name="ding" at={at('बढ्दैन')} volume={0.1} />
      <Kicker title="सबै जग्गा सीमित, माग फरक">LOCATION MATTERS</Kicker>
      <F at={4} x={CX} y={680}>
        <Art name="scenes/land_compare" w={900} />
      </F>
      <F at={at('सीमित') - 4} x={290} y={940}>
        <div style={{textAlign: 'center', width: 400}}>
          <T s={32}>PROPERTY A</T>
          <T s={24} c={SAGE} w={600}>
            Developing area
          </T>
        </div>
      </F>
      <F at={at('सीमित')} x={740} y={940}>
        <div style={{textAlign: 'center', width: 400}}>
          <T s={32}>PROPERTY B</T>
          <T s={24} c={SAGE} w={600}>
            Remote area
          </T>
        </div>
      </F>
      <F at={tM - 2} x={290} y={1060}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: POS, border: `1.5px solid ${POS}88`, borderRadius: 8, padding: '6px 18px 0'}}>DEMAND ↑</div>
      </F>
      <F at={tM + 6} x={740} y={1060}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: MUTED, border: `1.5px solid ${MUTED}88`, borderRadius: 8, padding: '6px 18px 0'}}>DEMAND —</div>
      </F>
      <F at={at('बढ्दैन') - 4} x={CX} y={1260}>
        <div style={{textAlign: 'center'}}>
          <T s={50}>Same Scarcity.</T>
          <T s={50} c={GOLD}>
            Different Demand.
          </T>
        </div>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 12. four things to understand (s23)
const ReFour: React.FC = () => {
  const {at} = useBoard(23);
  const cards: [string, string, string, number][] = [
    ['LOCATION', 'ठाउँ', 'icons/map_pin', at('Location')],
    ['FUTURE DEMAND', 'भविष्यको माग', 'icons/chart_up_gold', at('Future')],
    ['PURCHASE PRICE', 'किन्ने मूल्य', 'icons/price_tags_property', at('Purchase')],
    ['COST OF CAPITAL', 'पैसाको लागत', 'icons/interest_growth', at('Cost')],
  ];
  return (
    <AbsoluteFill>
      <Bg />
      {cards.map(([t, , , a]) => (
        <Sfx key={t} name="tick" at={a} volume={0.26} />
      ))}
      <Kicker title="माटो मात्र होइन, यी चार कुरा">WHAT TO UNDERSTAND</Kicker>
      {cards.map(([t, s, img, a], i) => (
        <F key={t} at={a - 6} x={290 + (i % 2) * 450} y={620 + Math.floor(i / 2) * 330}>
          <Box w={420} h={300} gold={i === 3} pad="18px 18px 12px" style={{textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <Art name={img} h={150} />
            <T s={32} style={{marginTop: 10}}>
              {t}
            </T>
            <T s={24} c={SAGE} w={600}>
              {s}
            </T>
          </Box>
        </F>
      ))}
      <F at={at('माटो') - 4} x={CX} y={1300}>
        <Art name="characters/owner_magnify_land" h={250} float={2} />
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 13. final insight (s24-25)
const ReFinal: React.FC = () => {
  const {on, st} = useBoard(24);
  const S = useS(st);
  return (
    <AbsoluteFill>
      <Bg />
      {S(1, 'swoosh', 0, 0.15)}
      {S(2, 'ding', on(2, 'सही'), 0.2)}
      <Kicker still={st > 1}>THE CFO TAKEAWAY</Kicker>
      <F at={on(1, 'माटोमा', 1, -6)} x={CX} y={500}>
        <T s={60}>{"Don't just buy land."}</T>
      </F>
      <F at={on(1, 'बन्दैन', 1, -8)} x={CX} y={610}>
        <T s={60} c={GOLD}>
          Understand the economics.
        </T>
      </F>
      <F at={on(1, 'पैसा', 1, -4)} x={CX} y={st === 1 ? 980 : 900}>
        <Art name={st === 1 ? 'characters/owner_full_thinking' : 'characters/owner_growth_arrow'} h={st === 1 ? 420 : 360} float={3} />
      </F>
      <F at={on(2, 'सही', 1, -6)} x={CX} y={1260}>
        <Box w={900} gold pad="22px 26px 14px" style={{textAlign: 'center'}}>
          <T s={44} c={CHAMP}>
            सही आर्थिक अवसरले सम्पत्ति निर्माण गर्छ।
          </T>
        </Box>
      </F>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 14. outro (s26)
const ReOutro: React.FC = () => {
  const f = useCurrentFrame();
  const sep = ramp(f, 24, 56);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: BG1}} />
      <div style={{position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, border: `1.5px solid rgba(212,175,55,${0.6 * ramp(f, 0, 30)})`}} />
      <F at={6} x={CX + 25} y={780} dur={30}>
        <div style={{textAlign: 'center'}}>
          <Logo size={110} style={{margin: '0 auto 34px'}} />
          <T s={68} c={GOLD} style={{letterSpacing: 8}}>
            GROWTH GRANTHA
          </T>
          <div style={{width: 420 * sep, height: 1.5, background: GOLD, margin: '24px auto'}} />
          <T s={32} c={CHAMP} w={600} style={{letterSpacing: 8}}>
            BEYOND THE NUMBERS
          </T>
        </div>
      </F>
      <F at={50} x={CX + 25} y={1140} dur={30}>
        <T s={28} c={SAGE} w={600} style={{letterSpacing: 2}}>
          Business Finance | Personal Finance | Investment
        </T>
      </F>
    </AbsoluteFill>
  );
};

export const REALESTATE_SCENES: Record<string, React.FC> = {
  're-belief': ReBelief,
  're-question': ReQuestion,
  're-develop': ReDevelop,
  're-capture': ReCapture,
  're-driver': ReDriver,
  're-twist': ReTwist,
  're-space': ReSpace,
  're-gain': ReGain,
  're-water': ReWater,
  're-twist2': ReTwist2,
  're-demand': ReDemand,
  're-four': ReFour,
  're-final': ReFinal,
  're-outro': ReOutro,
};
