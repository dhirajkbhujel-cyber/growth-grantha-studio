// Mukta (SIL Open Font License 1.1 - free for commercial use), bundled in public/fonts.
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

const weights = [
  ['Regular', '400'],
  ['Medium', '500'],
  ['SemiBold', '600'],
  ['Bold', '700'],
  ['ExtraBold', '800'],
] as const;

export const fontsLoaded = Promise.all([
  ...weights.map(([name, weight]) =>
    loadFont({family: 'Mukta', url: staticFile(`fonts/Mukta-${name}.ttf`), weight, format: 'truetype'}),
  ),
  // Tiro Devanagari Hindi (OFL 1.1): elegant serif for cinematic titles
  loadFont({family: 'Tiro Devanagari Hindi', url: staticFile('fonts/TiroDevanagariHindi-Regular.ttf'), weight: '400', format: 'truetype'}),
]);
