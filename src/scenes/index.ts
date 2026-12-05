import type React from 'react';
import {DonutScene} from './DonutScene';
import {GrowthScene} from './GrowthScene';
import {HookScene} from './HookScene';
import {BarsScene, CtaScene, PointsScene, TransferScene} from './MoreScenes';
import {LiFriends, LiHook, LiTrap} from './lifestyle/Act1';
import {LiContrast, LiDecisions, LiReveal} from './lifestyle/Act2';
import {LiEnding, LiSolution, LiWisdom} from './lifestyle/Act3';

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
};
