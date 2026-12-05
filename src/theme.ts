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

/** Official brand assets + copy (public/brand/, references in public/brand/reference/). */
export const BRAND = {
  logo: 'brand/logo.png',
  endcard: 'brand/endcard-9x16.png',
  taglineA: 'वित्तीय निर्णय,',
  taglineB: 'बुझेर गरौं।',
  pillars: 'Finance • Business • Growth',
  footer: 'थप व्यावहारिक वित्तीय ज्ञानका लागि',
  green: '#0B4A1E',
  gold: '#E8A90C',
} as const;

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

/** Light "premium white" palette (project.json "theme": "light"). */
export const LC = {
  bg1: '#FBFAF6',
  bg2: '#EEF3EC',
  ink: '#13241A',
  muted: '#5E6E63',
  emerald: '#0E9F6E',
  emeraldDeep: '#05603A',
  emeraldSoft: '#D5F2E4',
  gold: '#E3A008',
  goldDeep: '#A86B00',
  goldSoft: '#FDF1C7',
  red: '#E5484D',
  redSoft: '#FDE2E1',
  blue: '#2F6FD6',
  card: '#FFFFFF',
  line: 'rgba(19,36,26,0.10)',
  shadow: '0 18px 40px rgba(19,36,26,0.12), 0 4px 10px rgba(19,36,26,0.06)',
} as const;
