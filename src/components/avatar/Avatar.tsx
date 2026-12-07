import React, {useMemo} from 'react';
import {Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {useMaybeTimeline} from '../../lib/context';
import type {AvatarKey, AvatarMode, AvatarPos, Timeline} from '../../types';

/**
 * The creator's cartoon avatar (sheet: public/brand/reference/avatar-sheet-original.jpg, cut into
 * public/brand/avatar/*.png). ON in every video and always "talking" with the recorded voice-over:
 * the mouth switches closed -> smile-with-teeth -> open by the loudness of the user's own recording
 * (~10 swaps/s, cartoon style) and stays closed on pauses.
 *
 * Arts (`art` on a key):
 *   head            - head + neck close-up (frontal); the whole head sprite swaps per mouth state
 *   present | idea | open | crossed | walk | kneel - full-body gesture poses; a feathered mouth patch
 *                     cut from the head sprites is laid over the face, registered per pose
 * `face: "wow"` on a key uses the surprised "O" mouth instead of the open laugh.
 * Modes: hidden | small | quarter | half | full ; positions: tl tr bl br left right center bottom.
 * project.json "avatar": {"keys": [{"scene": "s01", "word"?: "आज", "mode": "half", "pos": "left", "art": "present"}]}
 */

const DIR = 'brand/avatar/';
// head sprites (all ~495 x 702, same framing): mouth states + extra expression
const HEAD = {closed: 'head-smile', mid: 'head-smile-teeth', open: 'head-laugh', wow: 'head-wow'} as const;
const HEAD_W = 495;
const HEAD_H = 702;

type Body = {src: string; w: number; h: number; m: {s: number; x: number; y: number}};
// mouth patch registration (head sprite scale + top-left in body px), found by template matching
export const BODIES: Record<string, Body> = {
  present: {src: 'body-present', w: 603, h: 1113, m: {s: 0.5777, x: 117, y: -3}},
  idea: {src: 'body-idea', w: 510, h: 1113, m: {s: 0.5668, x: 47, y: 4}},
  open: {src: 'body-open', w: 750, h: 1110, m: {s: 0.5555, x: 218, y: 11}},
  crossed: {src: 'body-crossed', w: 381, h: 1107, m: {s: 0.528, x: 32, y: 24}},
  walk: {src: 'body-walk', w: 543, h: 1110, m: {s: 0.5777, x: 175, y: 1}},
  kneel: {src: 'body-kneel', w: 627, h: 888, m: {s: 0.5778, x: 165, y: 0}},
};
const dims = (art: string) => (!BODIES[art] ? {w: HEAD_W, h: HEAD_H, head: true} : {w: BODIES[art].w, h: BODIES[art].h, head: false});

/** Box (px) for a mode + position. Head close-ups and full-body poses have their own size tables. */
export const avatarBox = (mode: AvatarMode, pos: AvatarPos, W: number, H: number, art = 'head') => {
  const d = dims(art);
  const v = H > W;
  const table: Record<AvatarMode, number> = d.head
    ? v
      ? {hidden: 0.13, small: 0.13, quarter: 0.18, half: 0.24, full: 0.3}
      : {hidden: 0.25, small: 0.25, quarter: 0.35, half: 0.5, full: 0.65}
    : v
      ? {hidden: 0.2, small: 0.2, quarter: 0.28, half: 0.4, full: 0.52}
      : {hidden: 0.4, small: 0.4, quarter: 0.55, half: 0.75, full: 0.95};
  const h = H * table[mode];
  const w = (h * d.w) / d.h;
  const m = v ? 40 : 30;
  const top = v ? 200 : m;
  const bottom = v ? 1660 : H; // TikTok bottom UI
  const right = v ? W - 130 : W - m; // TikTok right rail
  let x = (W - w) / 2;
  let y = bottom - h;
  if (pos === 'tl' || pos === 'bl' || pos === 'left') x = m;
  if (pos === 'tr' || pos === 'br' || pos === 'right') x = right - w;
  if (pos === 'tl' || pos === 'tr') y = top;
  if (pos === 'left' || pos === 'right' || pos === 'center') y = (top + bottom - h) / 2;
  // small/quarter at the bottom sit above the subtitle band
  if (v && (mode === 'small' || mode === 'quarter') && (pos === 'bl' || pos === 'br' || pos === 'bottom')) y = 1530 - h;
  // big presenter: heads stand clear of the bottom UI; bodies stand on the UI line
  if (mode === 'half' || mode === 'full') y = v ? (d.head ? H - 140 - h : bottom - h) : H - h;
  return {x, y, w, h};
};

type Mouth = 'closed' | 'mid' | 'open';
const mouthOf = (talk: number): Mouth => (talk < 0.12 ? 'closed' : talk < 0.45 ? 'mid' : 'open');

/** Pure renderer. `talk` 0..1. */
export const AvatarArt: React.FC<{x: number; y: number; w: number; talk: number; opacity?: number; art?: string; wow?: boolean}> = ({x, y, w, talk, opacity = 1, art = 'head', wow}) => {
  const f = useCurrentFrame();
  const d = dims(art);
  const s = w / d.w;
  const h = d.h * s;
  const mouth = mouthOf(talk);
  const face = wow && mouth !== 'closed' ? HEAD.wow : HEAD[mouth];
  const bob = Math.sin(f / 24) * 3 + (mouth === 'closed' ? 0 : 2);
  const tilt = Math.sin(f / 37) * (d.head ? 1.6 : 0.8) + (mouth === 'open' ? 0.6 : 0);
  const wrap: React.CSSProperties = {position: 'absolute', left: x, top: y + bob, width: w, height: h, opacity, transform: `rotate(${tilt}deg)`, transformOrigin: d.head ? '50% 85%' : '50% 95%'};
  if (d.head) {
    const fade = 'linear-gradient(to bottom, #000 86%, transparent 100%)';
    return (
      <div style={{...wrap, WebkitMaskImage: fade, maskImage: fade}}>
        <Img src={staticFile(`${DIR}${face}.png`)} style={{position: 'absolute', left: 0, top: 0, width: w}} />
      </div>
    );
  }
  const b = BODIES[art];
  const mask = 'radial-gradient(ellipse 30% 17% at 50% 70%, #000 72%, transparent 100%)';
  return (
    <div style={wrap}>
      <Img src={staticFile(`${DIR}${b.src}.png`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
      <Img src={staticFile(`${DIR}${face}.png`)} style={{position: 'absolute', left: b.m.x * s, top: b.m.y * s, width: HEAD_W * b.m.s * s, WebkitMaskImage: mask, maskImage: mask}} />
    </div>
  );
};

/** Preload every sprite so the swaps never flash. */
const Preload: React.FC = () => (
  <div style={{position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0}}>
    {[...Object.values(HEAD), ...Object.values(BODIES).map((b) => b.src)].map((n) => (
      <Img key={n} src={staticFile(`${DIR}${n}.png`)} style={{width: 1}} />
    ))}
  </div>
);

/** Loudness (0..1) of the user's voice-over, sampled every 3rd frame (cartoon mouth timing). */
const useVoiceLevel = (tl: Timeline): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fr = frame - (frame % 3);
  const v = tl.voices.find((x) => fr >= x.fromFrame && fr < x.fromFrame + x.durationSec * fps) ?? tl.voices[0];
  const data = useAudioData(staticFile(v.src));
  if (!data) return 0;
  const level = (q: number) => {
    const rel = q - v.fromFrame;
    if (rel < 0 || rel >= data.durationInSeconds * fps) return 0;
    const bins = visualizeAudio({audioData: data, frame: rel, fps, numberOfSamples: 32, optimizeFor: 'speed'});
    const e = bins.slice(1, 12).reduce((a, b) => a + b, 0) / 11;
    return Math.min(1, Math.pow(e * 9, 0.7));
  };
  return Math.max(level(fr), level(fr + 1), level(fr + 2) * 0.8);
};

export const AvatarTrack: React.FC = () => {
  const tl = useMaybeTimeline();
  if (!tl?.avatar?.keys?.length) return null;
  return (
    <>
      <Preload />
      {tl.voices.length ? <WithVoice tl={tl} /> : <Inner tl={tl} talk={0} />}
    </>
  );
};

const WithVoice: React.FC<{tl: Timeline}> = ({tl}) => <Inner tl={tl} talk={useVoiceLevel(tl)} />;

const Inner: React.FC<{tl: Timeline; talk: number}> = ({tl, talk}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const keys = useMemo(() => {
    const ks = (tl.avatar?.keys ?? []) as AvatarKey[];
    return ks
      .map((k) => {
        const sc = tl.scenes.find((s) => s.id === k.scene);
        let at = k.frame ?? sc?.from ?? 0;
        if (sc && k.word) {
          const wd = sc.words.find((x) => x.text.replace(/[,।!?]+$/u, '').startsWith(k.word!));
          if (wd) at = sc.from + Math.round((wd.startMs / 1000) * fps);
        }
        return {...k, at, pos: k.pos ?? 'bl', art: (k.art ?? tl.avatar?.art ?? 'head') as string};
      })
      .sort((a, b) => a.at - b.at);
  }, [tl, fps]);
  if (!keys.length) return null;
  let i = 0;
  keys.forEach((k, j) => {
    if (frame >= k.at) i = j;
  });
  const cur = keys[i];
  const prev = keys[Math.max(0, i - 1)];
  const t = i === 0 && frame < cur.at ? 0 : spring({frame: frame - cur.at, fps, config: {damping: 16, stiffness: 120}});
  const A = avatarBox(prev.mode, prev.pos, W, H, prev.art);
  const B = avatarBox(cur.mode, cur.pos, W, H, cur.art);
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const visPrev = prev.mode === 'hidden' ? 0 : 1;
  const visCur = cur.mode === 'hidden' ? 0 : 1;
  const opacity = i === 0 ? (frame < cur.at ? 0 : visCur * t) : lerp(visPrev, visCur);
  if (opacity <= 0.01) return null;
  const yOff = (m: AvatarMode, b: {h: number}) => (m === 'hidden' ? b.h * 0.6 : 0);
  // pose change: cross-fade between the two arts, each in its own box
  if (prev.art !== cur.art && t < 0.999 && i > 0) {
    return (
      <>
        {visPrev > 0 && <AvatarArt x={A.x} y={A.y + yOff(prev.mode, A)} w={A.w} talk={talk} art={prev.art} wow={prev.face === 'wow'} opacity={opacity * (1 - t)} />}
        <AvatarArt x={B.x} y={B.y + yOff(cur.mode, B) + (1 - t) * 30} w={B.w} talk={talk} art={cur.art} wow={cur.face === 'wow'} opacity={opacity * t} />
      </>
    );
  }
  return <AvatarArt x={lerp(A.x, B.x)} y={lerp(A.y + yOff(prev.mode, A), B.y + yOff(cur.mode, B))} w={lerp(A.w, B.w)} talk={talk} art={cur.art} wow={cur.face === 'wow'} opacity={opacity} />;
};
