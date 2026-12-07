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
  // Noto Sans Devanagari + Inter (both OFL 1.1): theme "ink" finance dashboards
  ...([['Regular', '400'], ['SemiBold', '600'], ['Bold', '700'], ['ExtraBold', '800']] as const).flatMap(([name, weight]) => [
    loadFont({family: 'Noto Sans Devanagari', url: staticFile(`fonts/NotoSansDevanagari-${name}.ttf`), weight, format: 'truetype'}),
    loadFont({family: 'Inter', url: staticFile(`fonts/Inter-${name}.otf`), weight, format: 'opentype'}),
  ]),
  // Tiro Devanagari Hindi (OFL 1.1): elegant serif for cinematic titles
  loadFont({family: 'Tiro Devanagari Hindi', url: staticFile('fonts/TiroDevanagariHindi-Regular.ttf'), weight: '400', format: 'truetype'}),
]);
