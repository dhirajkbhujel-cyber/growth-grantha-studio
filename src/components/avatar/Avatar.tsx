import React, {useMemo} from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {useMaybeTimeline} from '../../lib/context';
import type {AvatarKey, AvatarMode, AvatarPos, Timeline} from '../../types';

/**
 * The creator's own illustrated avatar (two poses: brand/avatar-suit.png, brand/avatar-casual.png),
 * ON in every video: the mouth moves with the loudness of the recorded voice-over and rests on pauses.
 *
 * Lip-sync: the lower lip + beard below the lip line is a second copy of the image that
 * drops a few pixels with the voice loudness at that frame (from the actual audio), and
 * the gap is filled with a mouth interior + a hint of teeth. Closed mouth = untouched art.
 *
 * Modes: hidden | small | quarter | half | full ; positions: tl tr bl br left right center bottom.
 * Driven by project.json "avatar": {"keys": [{"scene": "s01", "word"?: "आज", "mode": "quarter", "pos": "bl", "art"?: "suit"|"casual"}]}
 * Without an "avatar" key, build-project.mjs adds a default track (set "avatar": false to opt out).
 */

// ---- geometry of each source art (art pixels). Two arts = two poses; pick per key with `art`.
export type ArtGeo = {
  src: string;
  w: number;
  h: number;
  lipL: readonly [number, number]; // left mouth corner
  lipR: readonly [number, number]; // right mouth corner
  jaw: readonly (readonly [number, number])[]; // region below the lip line that drops with the voice
  maxDrop: number; // art px at full loudness
  bust: number; // fraction of the art height above the hands (crop line when hands are hidden)
};
export const AVATAR_ARTS: Record<string, ArtGeo> = {
  // public/brand/avatar-suit.png (715 x 1441): navy blazer, arms crossed
  suit: {
    src: 'brand/avatar-suit.png', w: 715, h: 1441,
    lipL: [289, 330], lipR: [387, 334],
    jaw: [[284, 333], [300, 336], [340, 337], [388, 335], [402, 340], [412, 382], [398, 424], [340, 440], [284, 426], [270, 382]],
    maxDrop: 15,
    bust: 0.4, // head, neck and shoulder tops (crossed arms start at y ~ 690)
  },
  // public/brand/avatar-casual.png (554 x 1514): orange hoodie, thumbs up
  casual: {
    src: 'brand/avatar-casual.png', w: 554, h: 1514,
    lipL: [261, 252], lipR: [338, 244],
    jaw: [[256, 255], [275, 258], [300, 258], [338, 248], [350, 252], [360, 288], [342, 318], [300, 326], [262, 316], [250, 286]],
    maxDrop: 12,
    bust: 0.215, // pointing hand is beside the face (y 330-480): above it only the head remains
  },
  // older single portrait (public/brand/avatar.png)
  classic: {
    src: 'brand/avatar.png', w: 1086, h: 1448,
    lipL: [445, 607], lipR: [600, 575],
    jaw: [[430, 612], [452, 603], [520, 592], [600, 573], [622, 575], [630, 640], [612, 688], [440, 690], [424, 648]],
    maxDrop: 24,
    bust: 0.42,
  },
};
export const AVATAR_ART = AVATAR_ARTS.suit;
const geo = (art?: string) => AVATAR_ARTS[art ?? 'suit'] ?? AVATAR_ARTS.suit;

/** Box (px) for a mode + position in the current frame size. */
/** User's current choice: show the avatar only from the shoulders up (head, neck, shoulders). */
export const HANDS_HIDDEN = true;

export const avatarBox = (mode: AvatarMode, pos: AvatarPos, W: number, H: number, art?: string) => {
  const g = geo(art);
  const ASPECT = g.w / g.h;
  const v = H > W;
  const hFrac: Record<AvatarMode, number> = HANDS_HIDDEN && v
    ? {hidden: 0.15, small: 0.15, quarter: 0.2, half: 0.26, full: 0.32}
    : v
    ? {hidden: 0.16, small: 0.17, quarter: 0.3, half: 0.5, full: 0.78}
    : {hidden: 0.3, small: 0.3, quarter: 0.5, half: 0.75, full: 1.0};
  const h = H * hFrac[mode];
  // small = bust (head to chest) so the face and the talking mouth stay readable
  const vf = HANDS_HIDDEN ? g.bust : mode === 'small' || mode === 'hidden' ? Math.min(0.4, g.bust + 0.1) : 1; // visible fraction of the art height
  const w = (h / vf) * ASPECT;
  const m = v ? 40 : 30; // margin
  const top = v ? 200 : m; // keep clear of the top bar / watermark
  const bottom = v ? 1660 : H; // TikTok bottom UI
  const right = v ? W - 130 : W - m; // TikTok right rail
  let x = (W - w) / 2;
  let y = bottom - h;
  if (pos.includes('l')) x = m;
  if (pos.includes('r') && pos !== 'center') x = right - w;
  if (v && (mode === 'small' || (HANDS_HIDDEN && mode === 'quarter')) && (pos === 'bl' || pos === 'br' || pos === 'bottom')) y = 1530 - h; // sit above the subtitle band
  if (pos === 'tl' || pos === 'tr') y = top;
  if (pos === 'left' || pos === 'right' || pos === 'center') y = (top + bottom - h) / 2;
  if (pos === 'left') x = m;
  if (pos === 'right') x = right - w;
  if (pos === 'center') x = (W - w) / 2;
  if (mode === 'full' || mode === 'half') {
    x = pos.includes('l') || pos === 'left' ? Math.min(m, x) : pos.includes('r') || pos === 'right' ? Math.max(right - w, W - w) : (W - w) / 2;
    y = H - h - (v && HANDS_HIDDEN ? 140 : 0); // stand on the bottom edge (shoulder bust: lifted clear of the TikTok bottom UI)
  }
  return {x, y, w, h, vf};
};

/** Pure avatar renderer: box + talk level (0..1). */
export const AvatarArt: React.FC<{x: number; y: number; w: number; talk: number; opacity?: number; art?: string; ring?: boolean; vis?: number}> = ({x, y, w, talk, opacity = 1, art, vis = 1}) => {
  const f = useCurrentFrame();
  const g = geo(art);
  const src = g.src;
  const s = w / g.w; // art px -> screen px
  const h = g.h * s;
  const drop = Math.max(0, Math.min(1, talk)) * g.maxDrop;
  const mw = g.lipR[0] - g.lipL[0]; // mouth width (art px)
  const [lx, ly] = g.lipL;
  const [rx, ry] = g.lipR;
  const mx = (lx + rx) / 2;
  const my = (ly + ry) / 2;
  // mouth interior: lens between the corners, opening by `drop` at the centre
  const mouth = `M${lx} ${ly} Q${mx} ${my - drop * 0.25} ${rx} ${ry} Q${mx} ${my + drop * 2.3} ${lx} ${ly} Z`;
  const ti = mw * 0.26;
  const teeth = `M${lx + ti} ${ly - 2} Q${mx} ${my - 3} ${rx - ti} ${ry - 2} Q${mx} ${my + drop * 0.5} ${lx + ti} ${ly - 2} Z`;
  const bob = Math.sin(f / 26) * 3 + talk * 2;
  const tilt = Math.sin(f / 41) * 0.6 + talk * 0.8;
  const imgStyle: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: w, height: h};
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, width: w, height: h * vis, overflow: 'hidden', opacity, ...(vis < 0.98 ? {WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent)', maskImage: 'linear-gradient(to bottom, #000 82%, transparent)'} : {}), transform: `rotate(${tilt}deg)`, transformOrigin: '50% 90%', filter: 'drop-shadow(0 18px 30px rgba(19,36,26,0.22))'}}>
      <Img src={staticFile(src)} style={imgStyle} />
      {drop > 0.4 && (
        <>
          <svg viewBox={`0 0 ${g.w} ${g.h}`} width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={mouth} fill="#3A0F12" />
            {drop > g.maxDrop * 0.4 && <path d={teeth} fill="#F1E9E0" opacity={0.85} />}
          </svg>
          {/* jaw copy: lower lip + beard, shifted down with the voice */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: drop * s,
              width: w,
              height: h,
              clipPath: `polygon(${g.jaw.map(([px, py]) => `${(px * 100) / g.w}% ${(py * 100) / g.h}%`).join(', ')})`,
            }}
          >
            <Img src={staticFile(src)} style={imgStyle} />
          </div>
        </>
      )}
    </div>
  );
};

/** Loudness (0..1) of the voice-over at the current absolute frame. */
const useVoiceLevel = (tl: Timeline | null): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const v = tl?.voices.find((x) => frame >= x.fromFrame && frame < x.fromFrame + x.durationSec * fps) ?? tl?.voices[0];
  const data = useAudioData(staticFile(v!.src));
  if (!v || !data) return 0;
  const level = (fr: number) => {
    const rel = fr - v.fromFrame;
    if (rel < 0 || rel >= data.durationInSeconds * fps) return 0;
    const bins = visualizeAudio({audioData: data, frame: rel, fps, numberOfSamples: 32, optimizeFor: 'speed'});
    // speech energy lives in the lower bins
    const e = bins.slice(1, 12).reduce((a, b) => a + b, 0) / 11;
    return Math.min(1, Math.pow(e * 9, 0.7));
  };
  // light smoothing (attack fast, release slower) for natural jaw motion
  const raw = level(frame) * 0.6 + level(frame - 1) * 0.3 + level(frame - 2) * 0.1;
  return raw < 0.08 ? 0 : raw;
};

/** Resolves project avatar keys to frames and renders the avatar with smooth mode/position changes. */
export const AvatarTrack: React.FC = () => {
  const tl = useMaybeTimeline();
  if (!tl?.avatar?.keys?.length) return null;
  // no voice-over yet (preview): mouth stays closed
  return tl.voices.length ? <WithVoice tl={tl} /> : <AvatarTrackInner tl={tl} talk={0} />;
};

const WithVoice: React.FC<{tl: Timeline}> = ({tl}) => <AvatarTrackInner tl={tl} talk={useVoiceLevel(tl)} />;

const AvatarTrackInner: React.FC<{tl: Timeline; talk: number}> = ({tl, talk}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const keys = useMemo(() => {
    const ks = (tl?.avatar?.keys ?? []) as AvatarKey[];
    return ks
      .map((k) => {
        const sc = tl!.scenes.find((s) => s.id === k.scene);
        let at = k.frame ?? sc?.from ?? 0;
        if (sc && k.word) {
          const w = sc.words.find((x) => x.text.replace(/[,।!?]+$/u, '').startsWith(k.word!));
          if (w) at = sc.from + Math.round((w.startMs / 1000) * fps);
        }
        return {...k, at, pos: k.pos ?? 'bl'};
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
  const artPrev = prev.art ?? tl?.avatar?.art;
  const artCur = cur.art ?? tl?.avatar?.art;
  const A = avatarBox(prev.mode, prev.pos, W, H, artPrev);
  const B = avatarBox(cur.mode, cur.pos, W, H, artCur);
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const visPrev = prev.mode === 'hidden' ? 0 : 1;
  const visCur = cur.mode === 'hidden' ? 0 : 1;
  const opacity = i === 0 ? (frame < cur.at ? 0 : visCur * t) : lerp(visPrev, visCur);
  if (opacity <= 0.01) return null;
  // hidden boxes slide down out of frame
  const yOff = (m: AvatarMode, b: {h: number}) => (m === 'hidden' ? b.h * 0.6 : 0);
  const props = {
    x: lerp(A.x, B.x),
    y: lerp(A.y + yOff(prev.mode, A), B.y + yOff(cur.mode, B)),
    talk: interpolate(talk, [0, 1], [0, 1]),
    vis: lerp(A.vf, B.vf),
  };
  // pose change (different art): cross-fade, each art keeps its own height
  if (artPrev !== artCur && t < 0.999) {
    const hh = lerp(A.h / A.vf, B.h / B.vf);
    const wOf = (a?: string) => hh * (geo(a).w / geo(a).h);
    return (
      <>
        {visPrev > 0 && <AvatarArt {...props} w={wOf(artPrev)} art={artPrev} opacity={opacity * (1 - t)} />}
        <AvatarArt {...props} w={wOf(artCur)} art={artCur} opacity={opacity * t} />
      </>
    );
  }
  return <AvatarArt {...props} w={lerp(A.w, B.w)} art={artCur} opacity={opacity} />;
};
