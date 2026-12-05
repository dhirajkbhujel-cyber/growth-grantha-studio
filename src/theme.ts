// Growth Grantha brand tokens (from the growth-grantha-video skill).
export const C = {
  green: '#41A802', // needs / main
  bronze: '#E89228', // secondary
  gold: '#FDC00C', // savings / highlights
  red: '#FF5C50', // warnings
  white: '#FFFFFF',
  bgTop: 'rgb(0,66,14)',
  bgBottom: 'rgb(0,22,8)',
  stroke: '#03300B', // dark green text stroke
  card: 'rgba(255,255,255,0.08)',
  cardBorder: 'rgba(255,255,255,0.16)',
} as const;

export type ColorName = 'green' | 'bronze' | 'gold' | 'red' | 'white';
export const color = (c?: string): string => (c && c in C ? (C as Record<string, string>)[c] : c ?? C.gold);

export const FONT = "'Mukta', 'Noto Sans Devanagari', sans-serif";

/** Solid text outline built from shadows (renders reliably in headless Chrome, unlike -webkit-text-stroke on HTML text). */
export const outline = (px: number, c: string = C.stroke, glow = '0 6px 18px rgba(0,0,0,0.4)'): string => {
  if (px <= 0) return glow;
  const steps = 16;
  const parts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    parts.push(`${(Math.cos(a) * px).toFixed(1)}px ${(Math.sin(a) * px).toFixed(1)}px 0 ${c}`);
  }
  return [...parts, glow].join(', ');
};
