import type React from 'react';
import {DonutScene} from './DonutScene';
import {GrowthScene} from './GrowthScene';
import {HookScene} from './HookScene';
import {BarsScene, CtaScene, PointsScene, TransferScene} from './MoreScenes';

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
};
