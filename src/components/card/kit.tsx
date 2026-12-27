import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useTimeline} from '../../lib/context';
import type {TimelineScene} from '../../types';
import {FONT} from '../../theme';

/**
 * "Card" look (project.json "theme": "card"), the channel's default from Dec 2026:
 * light mint background, a rounded MEDIA CARD at the top (the creator's camera recording, or library art),
 * a white INFO CARD below with one idea per scene (big number, compare, table, checklist, steps ...),
 * small captions inside the media card with the spoken word on a dark-green chip.
 * The stage (background + media card + captions) is drawn once in Video.tsx; scenes only draw panels.
 */

// ------------------------------------------------------------ palette + geometry
const MINT = {
  bg1: '#F3FAF5',
  bg2: '#E2F1E7',
  ink: '#10261A',
  muted: '#5F7468',
  green: '#16804A', // positive / brand
  deep: '#0C4F2B', // pills, headings
  soft: '#E6F4EA',
  red: '#E0352B', // cost / risk
  redSoft: '#FCE9E7',
  gold: '#D99A06', // brand accent, use sparingly
  goldSoft: '#FDF3D2',
  card: '#FFFFFF',
  line: 'rgba(16,38,26,0.09)',
  shadow: '0 22px 50px rgba(12,79,43,0.14), 0 4px 12px rgba(12,79,43,0.08)',
  stripe: 'rgba(22,128,74,0.07)', // background light stripes
  stageBg: 'radial-gradient(circle at 50% 42%, #FFFFFF 0%, #DDEFE3 70%, #CBE6D4 100%)', // behind cut-out art
  frame: '#16804A', // media card border
  frameGlow: 'rgba(22,128,74,0.35)',
  capBg: 'rgba(12,38,24,0.9)', // bottom subtitle strip
  capHi: '#F5C542', // spoken word
  hookBg: 'radial-gradient(ellipse at 50% 30%, #145C34 0%, #0A3A20 55%, #06261A 100%)',
  accent2: '#16804A', // outro sub line
};
/** project.json "palette": "navy" = premium corporate (white, navy #142D4E, gold #B39554; green/red stay for +/-) */
const NAVY: typeof MINT = {
  bg1: '#FFFFFF',
  bg2: '#EDF1F6',
  ink: '#142D4E',
  muted: '#5B6B80',
  green: '#1E8A4C',
  deep: '#142D4E',
  soft: '#E9EEF5',
  red: '#D6332A',
  redSoft: '#FCE9E7',
  gold: '#B39554',
  goldSoft: '#F6F0E2',
  card: '#FFFFFF',
  line: 'rgba(20,45,78,0.10)',
  shadow: '0 22px 50px rgba(20,45,78,0.14), 0 4px 12px rgba(20,45,78,0.08)',
  stripe: 'rgba(20,45,78,0.045)',
  stageBg: 'radial-gradient(circle at 50% 42%, #FFFFFF 0%, #EEF2F7 70%, #DDE5EF 100%)',
  frame: '#142D4E',
  frameGlow: 'rgba(179,149,84,0.45)',
  capBg: 'rgba(20,45,78,0.93)',
  capHi: '#E3C77E',
  hookBg: 'radial-gradient(ellipse at 50% 30%, #23466F 0%, #142D4E 55%, #0B1C33 100%)',
  accent2: '#B39554',
};
export const PALETTES: Record<string, typeof MINT> = {mint: MINT, navy: NAVY};
/** card colours; switched per video by applyPalette (project.json "palette") before anything renders */
export const CC: typeof MINT = {...MINT};
export const applyPalette = (name?: string | null) => {
  Object.assign(CC, PALETTES[name ?? 'mint'] ?? MINT);
};
export type Tone = 'pos' | 'neg' | 'ink' | 'gold' | 'muted' | 'deep';
export const tone = (t?: Tone | string) =>
  t === 'neg' ? CC.red : t === 'gold' ? CC.gold : t === 'muted' ? CC.muted : t === 'ink' ? CC.ink : t === 'deep' ? CC.deep : t && t.startsWith('#') ? t : CC.green;
export const toneSoft = (t?: Tone | string) => (t === 'neg' ? CC.redSoft : t === 'gold' ? CC.goldSoft : CC.soft);

/** content column (keeps clear of the TikTok right rail x > 950) */
export const X0 = 60;
export const X1 = 940;
export const CXC = (X0 + X1) / 2;
/** media card in "card" mode */
export const MC = {x: CXC - 300, y: 170, w: 600, h: 660, r: 36};
/** top of the info card */
export let INFO_Y = 890;
/** card geometry per video (project.json "cardShape"): portrait (default 600x660) or "wide" (880x600, for landscape photos) */
const SHAPES: Record<string, {mc: typeof MC; info: number}> = {
  portrait: {mc: {x: CXC - 300, y: 170, w: 600, h: 660, r: 36}, info: 890},
  wide: {mc: {x: X0, y: 170, w: X1 - X0, h: 600, r: 36}, info: 830},
};

type Rect = {x: number; y: number; w: number; h: number; r: number; o: number; rot: number};
const RECTS: Record<string, Rect> = {
  card: {...MC, o: 1, rot: 0},
  full: {x: 0, y: 0, w: 1080, h: 1920, r: 0, o: 1, rot: 0},
  small: {x: CXC - 190, y: 170, w: 380, h: 420, r: 30, o: 1, rot: 0},
  hidden: {x: MC.x + 60, y: MC.y + 60, w: MC.w - 120, h: MC.h - 120, r: 36, o: 0, rot: 0},
};
export const applyShape = (name?: string | null) => {
  const sh = SHAPES[name ?? 'portrait'] ?? SHAPES.portrait;
  Object.assign(MC, sh.mc);
  INFO_Y = sh.info;
  Object.assign(RECTS.card, {...MC, o: 1, rot: 0});
  Object.assign(RECTS.hidden, {x: MC.x + 60, y: MC.y + 60, w: MC.w - 120, h: MC.h - 120, r: 36, o: 0, rot: 0});
};
const mix = (a: Rect, b: Rect, p: number): Rect => ({
  x: a.x + (b.x - a.x) * p,
  y: a.y + (b.y - a.y) * p,
  w: a.w + (b.w - a.w) * p,
  h: a.h + (b.h - a.h) * p,
  r: a.r + (b.r - a.r) * p,
  o: a.o + (b.o - a.o) * p,
  rot: a.rot + (b.rot - a.rot) * p,
});

/** top of the bottom subtitle strip (project "captions": "bottom"); notes sit above it */
export const CAP_BOTTOM_Y = 1505;
export const NOTE_Y_BOTTOM = 1440;

export const ramp = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});

/** stage mode of a scene: data.stage = card | full | small | hidden (default card) */
export const stageOf = (s: TimelineScene) => (s.data?.stage as string) ?? (s.type === 'card-hook' || s.type === 'card-outro' || s.type === 'flow' ? 'hidden' : 'card');

// ------------------------------------------------------------ background
export const CardBackground: React.FC = () => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 90) * 30;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${CC.bg1} 0%, ${CC.bg2} 100%)`}}>
      {/* soft blurred vertical light stripes */}
      {[90, 300, 520, 760, 980].map((x, i) => (
        <div key={x} style={{position: 'absolute', left: x + drift * (i % 2 ? 1 : -1) - 70, top: -100, width: 140, height: 2200, background: i % 2 ? 'rgba(255,255,255,0.75)' : CC.stripe, filter: 'blur(38px)'}} />
      ))}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 60%)'}} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ media (camera recording or library art)
const MediaFill: React.FC<{media: string | null; presenter: {src: string; fromFrame: number} | null | undefined; fit?: string}> = ({media, presenter, fit}) => {
  if (media) {
    // scenes/photos fill the card (cover); cut-outs and fit: "contain" sit whole on a soft backdrop
    const panel = fit !== 'contain' && (media.startsWith('scenes/') || media.startsWith('photo/'));
    const src = media.startsWith('photo/') ? staticFile(media.replace(/^photo\//, '')) : staticFile(`art/lib/${media}.png`);
    return panel ? (
      <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    ) : (
      <AbsoluteFill style={{background: CC.stageBg, alignItems: 'center', justifyContent: 'center'}}>
        <Img src={src} style={{width: fit === 'contain' ? '94%' : '82%', height: '82%', objectFit: 'contain', filter: 'drop-shadow(0 18px 26px rgba(12,79,43,0.25))'}} />
      </AbsoluteFill>
    );
  }
  if (presenter) {
    return (
      <Sequence from={presenter.fromFrame} layout="none">
        <OffthreadVideo src={staticFile(presenter.src)} muted style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
    );
  }
  return <AbsoluteFill style={{background: CC.stageBg}} />;
};

/** which media each scene shows: data.media (art / photo) wins, else the camera, else the previous scene's art */
const mediaList = (scenes: TimelineScene[], hasPresenter: boolean, fitAll?: string): {m: string | null; fit?: string}[] => {
  let last: {m: string | null; fit?: string} = {m: null};
  return scenes.map((s) => {
    const m = s.data?.media as string | undefined;
    if (m) {
      const it = {m, fit: (s.data?.fit as string) ?? fitAll};
      const nx = s.data?.mediaNext as {media: string; fit?: string} | undefined;
      if (!hasPresenter) last = nx ? {m: nx.media, fit: nx.fit ?? fitAll} : it;
      return it;
    }
    return hasPresenter ? {m: null} : last;
  });
};

/** media card + its captions, animated between scene stage modes. Drawn behind the scenes. */
export const CardStage: React.FC = () => {
  const tl = useTimeline();
  const f = useCurrentFrame();
  const scenes = tl.scenes;
  const idx = Math.max(0, scenes.findIndex((s) => f >= s.from && f < s.from + s.durationInFrames));
  const cur = scenes[idx] ?? scenes[0];
  const prev = scenes[idx - 1];
  const medias = mediaList(scenes, !!tl.presenter, tl.cardFit ?? undefined);
  const T = 12;
  const p = prev ? ramp(f, cur.from - 4, cur.from - 4 + T) : 1;
  const rect = mix(RECTS[prev ? stageOf(prev) : stageOf(cur)] ?? RECTS.card, RECTS[stageOf(cur)] ?? RECTS.card, p);
  const mCur = medias[idx] ?? {m: null};
  const pn = prev?.data?.mediaNext as {media: string; fit?: string} | undefined;
  const mPrev = prev ? (pn ? {m: pn.media, fit: pn.fit ?? tl.cardFit ?? undefined} : medias[idx - 1] ?? {m: null}) : mCur;
  const mp = mPrev.m === mCur.m ? 1 : ramp(f, cur.from - 2, cur.from + 8);
  const full = rect.w > 900;
  // data.mediaNext {media, fit, on, n}: crossfade to a second picture on a spoken word inside the scene
  const nx = cur.data?.mediaNext as {media: string; fit?: string; on?: string; n?: number} | undefined;
  let nxAt = 1e9;
  if (nx) {
    let k = 0;
    const w = cur.words.find((x) => x.text.replace(/[,।!?:;]+$/u, '').startsWith(nx.on ?? '') && ++k === (nx.n ?? 1));
    nxAt = cur.from + (w ? Math.round((w.startMs / 1000) * 30) : Math.round(cur.durationInFrames / 2)) - 4;
  }
  const np = nx ? ramp(f, nxAt, nxAt + 10) : 0;
  if (rect.o <= 0.01) return null;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: rect.h,
          borderRadius: rect.r,
          overflow: 'hidden',
          opacity: rect.o,
          boxShadow: full ? undefined : `0 0 0 5px ${CC.frame}, 0 0 40px ${CC.frameGlow}, ${CC.shadow}`,
        }}
      >
        {mp < 1 && (
          <AbsoluteFill>
            <MediaFill media={mPrev.m} fit={mPrev.fit} presenter={tl.presenter} />
          </AbsoluteFill>
        )}
        <AbsoluteFill style={{opacity: mp}}>
          <MediaFill media={mCur.m} fit={mCur.fit} presenter={tl.presenter} />
        </AbsoluteFill>
        {nx && np > 0 && (
          <AbsoluteFill style={{opacity: np}}>
            <MediaFill media={nx.media} fit={nx.fit} presenter={tl.presenter} />
          </AbsoluteFill>
        )}
        {/* caption scrim (only when the captions sit inside the media card) */}
        {tl.captions !== 'bottom' && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,0.42) 100%)'}} />}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ captions (inside the card)
type CW = {text: string; startMs: number; endMs: number};
const cleanW = (t: string) => t.replace(/[,।:;]+$/u, '');
/** split a scene's words into lines of at most `max` characters */
const lines = (ws: CW[], max: number) => {
  const out: CW[][] = [];
  let cur: CW[] = [];
  let len = 0;
  for (const w of ws) {
    if (cur.length && len + 1 + w.text.length > max) {
      out.push(cur);
      cur = [];
      len = 0;
    }
    cur.push(w);
    len += (len ? 1 : 0) + w.text.length;
    if (/[,।!?]$/u.test(w.text) && len > max * 0.55) {
      out.push(cur);
      cur = [];
      len = 0;
    }
  }
  if (cur.length) out.push(cur);
  return out;
};

export const CardCaptions: React.FC = () => {
  const tl = useTimeline();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (f / fps) * 1000;
  const all = React.useMemo(
    () =>
      tl.scenes.flatMap((s) => {
        const off = (s.from / fps) * 1000;
        const ws = s.words.map((w) => ({text: w.text, startMs: w.startMs + off, endMs: w.endMs + off}));
        const full = stageOf(s) === 'full' || s.type === 'card-hook';
        return lines(ws, tl.captions === 'bottom' ? 30 : full ? 26 : 22).map((l) => ({l, s}));
      }),
    [tl, fps],
  );
  const i = all.findIndex((x, k) => ms >= x.l[0].startMs - 60 && (ms <= x.l[x.l.length - 1].endMs + 250 || (all[k + 1] && ms < all[k + 1].l[0].startMs - 60 && ms < x.l[x.l.length - 1].endMs + 500)));
  if (i < 0) return null;
  const {l, s} = all[i];
  if (s.data?.subtitles === false) return null;
  const mode = stageOf(s);
  const hook = s.type === 'card-hook';
  if (mode === 'hidden' && !hook && s.type !== 'flow' && s.data?.capY === undefined) return null;
  const full = mode === 'full' || hook;
  const size = full ? 54 : mode === 'small' ? 34 : 40;
  const y = s.data?.capY ?? (hook ? 1480 : full ? 1430 : mode === 'small' ? 540 : MC.y + MC.h - 92);
  const x0 = full ? 90 : mode === 'small' ? RECTS.small.x + 20 : MC.x + 24;
  const x1 = full ? 930 : mode === 'small' ? RECTS.small.x + RECTS.small.w - 20 : MC.x + MC.w - 24;
  const lf = Math.round((l[0].startMs / 1000) * fps);
  const enter = spring({frame: f - lf + 2, fps, config: {damping: 16, stiffness: 240}});
  if (tl.captions === 'bottom' && s.data?.capY === undefined) {
    // one strip near the bottom of the frame (above the TikTok bottom UI at y 1650)
    const bs = 46;
    return (
      <div style={{position: 'absolute', left: X0, width: X1 - X0, top: CAP_BOTTOM_Y, display: 'flex', justifyContent: 'center', opacity: enter, transform: `translateY(${(1 - enter) * 10}px)`}}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `4px ${bs * 0.2}px`, background: CC.capBg, borderRadius: 22, padding: '10px 20px 6px', boxShadow: '0 10px 30px rgba(12,79,43,0.25)'}}>
          {l.map((w, k) => {
            const on = ms >= w.startMs - 40 && ms < (l[k + 1] ? l[k + 1].startMs - 40 : w.endMs + 300);
            return (
              <span key={k} style={{fontFamily: FONT, fontWeight: 700, fontSize: bs, lineHeight: 1.3, color: on ? CC.ink : '#FFFFFF', padding: `${bs * 0.08}px ${bs * 0.16}px 0`, borderRadius: bs * 0.2, background: on ? CC.capHi : 'transparent'}}>
                {cleanW(w.text)}
              </span>
            );
          })}
        </div>
      </div>
    );
  }
  return (
    <div style={{position: 'absolute', left: x0, width: x1 - x0, top: y - size * 0.7, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `4px ${size * 0.22}px`, opacity: enter, transform: `translateY(${(1 - enter) * 10}px)`}}>
      {l.map((w, k) => {
        const on = ms >= w.startMs - 40 && ms < (l[k + 1]?.startMs ?? w.endMs + 300);
        return (
          <span
            key={k}
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: size,
              lineHeight: 1.3,
              color: '#FFFFFF',
              padding: `${size * 0.1}px ${size * 0.18}px 0`,
              borderRadius: size * 0.2,
              background: on ? CC.deep : 'transparent',
              textShadow: on ? 'none' : '0 2px 6px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)',
            }}
          >
            {cleanW(w.text)}
          </span>
        );
      })}
    </div>
  );
};
