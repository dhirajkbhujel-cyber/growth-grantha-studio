import {Doc} from '../doc/Doc';
import type React from 'react';
import {EmCatch, EmForest, EmHook, EmTrapped} from './Act1';
import {EmHoney, EmIllusion, EmMice, EmReveal} from './Act2';
import {EmForget, EmLesson, EmMatter, EmMeaning, EmModern} from './Act3';
import {BACHAT_SCENES} from './Bachat';
import {DkPanel} from './DarkPanel';
import {EmEnding, EmFinal, EmPaths, EmPurpose, EmReality, EmSpirit} from './Act4';

/** Scene types of the film "एक थोपा मह" (em-*). */
export const FILM_SCENES: Record<string, React.FC> = {
  'em-hook': EmHook,
  'em-forest': EmForest,
  'em-catch': EmCatch,
  'em-trapped': EmTrapped,
  'em-mice': EmMice,
  'em-honey': EmHoney,
  'em-illusion': EmIllusion,
  'em-reveal': EmReveal,
  'em-meaning': EmMeaning,
  'em-modern': EmModern,
  'em-forget': EmForget,
  'em-lesson': EmLesson,
  'em-matter': EmMatter,
  'em-spirit': EmSpirit,
  'em-purpose': EmPurpose,
  'em-reality': EmReality,
  'em-paths': EmPaths,
  'em-ending': EmEnding,
  'em-final': EmFinal,
  ...BACHAT_SCENES,
  'dk-panel': DkPanel,
  doc: Doc,
};
