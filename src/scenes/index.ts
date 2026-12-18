import type React from 'react';
import {DonutScene} from './DonutScene';
import {GrowthScene} from './GrowthScene';
import {HookScene} from './HookScene';
import {BarsScene, CtaScene, PointsScene, TransferScene} from './MoreScenes';
import {LiFriends, LiHook, LiTrap} from './lifestyle/Act1';
import {LiContrast, LiDecisions, LiReveal} from './lifestyle/Act2';
import {LiEnding, LiSolution, LiWisdom} from './lifestyle/Act3';
import {MaBarrier, MaChoice, MaHook, MaRamesh} from './mental/Act1';
import {MaConcept, MaReveal, MaSolution, MaXray} from './mental/Act2';
import {MaEnding, MaLesson, MaSafety} from './mental/Act3';
import {FILM_SCENES} from './film';
import {UDHARO_SCENES} from './udharo/Scenes';
import {TELOFFER_SCENES} from './teloffer/Scenes';
import {EMI_SCENES} from './emi/Scenes';
import {HABITS_SCENES} from './habits/Scenes';
import {TAX_SCENES} from './tax/Scenes';
import {IMPORT_SCENES} from './import/Scenes';
import {LEADERSHIP_SCENES} from './leadership/Scenes';
import {VAT_SCENES} from './vat/Scenes';
import {HAM_SCENES} from './ham/Scenes';
import {POVERTY_SCENES} from './poverty/Scenes';
import {ECONPROFIT_SCENES} from './econprofit/Scenes';
import {CUSTPROFIT_SCENES} from './custprofit/Scenes';
import {REALESTATE_SCENES} from './realestate/Scenes';
import {WEALTH_SCENES} from './wealth/Scenes';
import {FONELOAN_SCENES} from './foneloan/Scenes';
import {FINFUNC_SCENES} from './finfunc/Scenes';
import {CARD_SCENES} from './card/Scenes';
import {BrandLine} from './brand/BrandFilm';

/**
 * Scene type registry: project.json `"type"` -> component.
 * Add a new scene: create a component that reads useScene()/useLayout()/useCue(),
 * then register it here.
 */
export const SCENES: Record<string, React.FC> = {
  hook: HookScene,
  donut: DonutScene,
  growth: GrowthScene,
  bars: BarsScene,
  points: PointsScene,
  tip: PointsScene,
  transfer: TransferScene,
  cta: CtaScene,
  // illustrated story scenes (light theme, characters) - Lifestyle Inflation
  'li-hook': LiHook,
  'li-trap': LiTrap,
  'li-friends': LiFriends,
  'li-decisions': LiDecisions,
  'li-reveal': LiReveal,
  'li-contrast': LiContrast,
  'li-solution': LiSolution,
  'li-wisdom': LiWisdom,
  'li-ending': LiEnding,
  // Mental Accounting
  'ma-hook': MaHook,
  'ma-barrier': MaBarrier,
  'ma-ramesh': MaRamesh,
  'ma-choice': MaChoice,
  'ma-xray': MaXray,
  'ma-reveal': MaReveal,
  'ma-concept': MaConcept,
  'ma-solution': MaSolution,
  'ma-safety': MaSafety,
  'ma-lesson': MaLesson,
  'ma-ending': MaEnding,
  // एक थोपा मह (cinematic film)
  ...FILM_SCENES,
  // ग्राहकलाई उधारो दिऊँ कि नदिऊँ? (chart explainer)
  ...UDHARO_SCENES,
  // १०० बचाउन ९०० खर्च? (puzzle explainer)
  ...TELOFFER_SCENES,
  // ०% EMI को नाममा १७% लागत?
  ...EMI_SCENES,
  // 5 Habits That Keep You Poor
  ...HABITS_SCENES,
  // पुरानो कर बक्यौतामा छुट (आर्थिक ऐन, २०८३)
  ...TAX_SCENES,
  // Import Business in Nepal
  ...IMPORT_SCENES,
  // Finance Leadership: Beyond Accounting & Taxation
  ...LEADERSHIP_SCENES,
  // The Economics Behind VAT Credit
  ...VAT_SCENES,
  // Hybrid Annuity Model
  ...HAM_SCENES,
  // Poverty Premium
  ...POVERTY_SCENES,
  // Accounting vs Economic Profit (CFO Perspective)
  ...ECONPROFIT_SCENES,
  // Customer Profitability (CFO Perspective)
  ...CUSTPROFIT_SCENES,
  ...REALESTATE_SCENES,
  ...WEALTH_SCENES,
  ...FONELOAN_SCENES,
  ...FINFUNC_SCENES,
  ...CARD_SCENES,
  'brand-line': BrandLine,
};
