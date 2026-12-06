import type React from 'react';
import {CvBoth, CvCompound, CvDepreciate, CvEnding, CvGrowth18, CvHook, CvInvest, CvNotWrong, CvOc, CvOptions, CvShowoff, CvSplit, CvWork} from './Scenes';

/** Scene types of "तपाईंको पहिलो गाडीले तपाईंको पहिलो करोड खाइरहेको छ?" (cv-*). */
export const CAR_SCENES: Record<string, React.FC> = {
  'cv-hook': CvHook,
  'cv-work': CvWork,
  'cv-options': CvOptions,
  'cv-invest': CvInvest,
  'cv-compound': CvCompound,
  'cv-depreciate': CvDepreciate,
  'cv-split': CvSplit,
  'cv-growth18': CvGrowth18,
  'cv-both': CvBoth,
  'cv-oc': CvOc,
  'cv-notwrong': CvNotWrong,
  'cv-showoff': CvShowoff,
  'cv-ending': CvEnding,
};
