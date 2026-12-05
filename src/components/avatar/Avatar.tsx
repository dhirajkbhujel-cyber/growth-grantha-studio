import React, {useMemo} from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {useMaybeTimeline} from '../../lib/context';
import type {AvatarKey, AvatarMode, AvatarPos, Timeline} from '../../types';

/**
 * The creator's own illustrated avatar (public/brand/avatar.png), lip-synced to the
 * recorded voice-over and placed per the video's needs.
 *
 * Lip-sync: the lower lip + beard below the lip line is a second copy of the image that
 * drops a few pixels with the voice loudness at that frame (from the actual audio), and
 * the gap is filled with a mouth interior + a hint of teeth. Closed mouth = untouched art.
 *
 * Modes: hidden | small | quarter | half | full ; positions: tl tr bl br left right center bottom.
 * Driven by project.json "avatar": {"keys": [{"scene": "s01", "word"?: "आज", "mode": "quarter", "pos": "bl"}]}
 */

// ---- geometry of the source art (public/brand/avatar.png, 1086 x 1448)
export const AVATAR_ART = {
  src: 'brand/avatar.png',
  w: 1086,
  h: 1448,
  // lip line from the left corner to the right corner (art pixels)
  lipL: [445, 607] as const,
  lipR: [600, 575] as const,
  // region that drops with the jaw (below the lip line, above the hand)
  jaw: [[430, 612], [452, 603], [520, 592], [600, 573], [622, 575], [630, 640], [612, 688], [440, 690], [424, 648]] as const,
  maxDrop: 24,
};

const ASPECT = AVATAR_ART.w / AVATAR_ART.h;

/** Box (px) for a mode + position in the current frame size. */
export const avatarBox = (mode: AvatarMode, pos: AvatarPos, W: number, H: number) => {
  const v = H > W;
  const hFrac: Record<AvatarMode, number> = v
    ? {hidden: 0.16, small: 0.17, quarter: 0.3, half: 0.5, full: 0.78}
    : {hidden: 0.3, small: 0.3, quarter: 0.5, half: 0.75, full: 1.0};
  const h = H * hFrac[mode];
  const w = h * ASPECT;
  const m = v ? 40 : 30; // margin
  const top = v ? 200 : m; // keep clear of the top bar / watermark
  const bottom = v ? 1660 : H; // TikTok bottom UI
  const right = v ? W - 130 : W - m; // TikTok right rail
  let x = (W - w) / 2;
  let y = bottom - h;
  if (pos.includes('l')) x = m;
  if (pos.includes('r') && pos !== 'center') x = right - w;
  if (pos === 'tl' || pos === 'tr') y = top;
  if (pos === 'left' || pos === 'right' || pos === 'center') y = (top + bottom - h) / 2;
  if (pos === 'left') x = m;
  if (pos === 'right') x = right - w;
  if (pos === 'center') x = (W - w) / 2;
  if (mode === 'full' || mode === 'half') {
    x = pos.includes('l') || pos === 'left' ? Math.min(m, x) : pos.includes('r') || pos === 'right' ? Math.max(right - w, W - w) : (W - w) / 2;
    y = (v ? H : H) - h; // stand on the bottom edge
  }
  return {x, y, w, h};
};

/** Pure avatar renderer: box + talk level (0..1). */
export const AvatarArt: React.FC<{x: number; y: number; w: number; talk: number; opacity?: number; src?: string; ring?: boolean}> = ({x, y, w, talk, opacity = 1, src = AVATAR_ART.src}) => {
  const f = useCurrentFrame();
  const s = w / AVATAR_ART.w; // art px -> screen px
  const h = AVATAR_ART.h * s;
  const drop = Math.max(0, Math.min(1, talk)) * AVATAR_ART.maxDrop;
  const [lx, ly] = AVATAR_ART.lipL;
  const [rx, ry] = AVATAR_ART.lipR;
  const mx = (lx + rx) / 2;
  const my = (ly + ry) / 2;
  // mouth interior: lens between the corners, opening by `drop` at the centre
  const mouth = `M${lx} ${ly} Q${mx} ${my - drop * 0.25} ${rx} ${ry} Q${mx} ${my + drop * 2.3} ${lx} ${ly} Z`;
  const teeth = `M${lx + 40} ${ly - 7} Q${mx} ${my - 4} ${rx - 40} ${ry} Q${mx} ${my + drop * 0.45} ${lx + 40} ${ly - 7} Z`;
  const bob = Math.sin(f / 26) * 3 + talk * 2;
  const tilt = Math.sin(f / 41) * 0.6 + talk * 0.8;
  const imgStyle: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: w, height: h};
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, width: w, height: h, opacity, transform: `rotate(${tilt}deg)`, transformOrigin: '50% 90%', filter: 'drop-shadow(0 18px 30px rgba(19,36,26,0.22))'}}>
      <Img src={staticFile(src)} style={imgStyle} />
      {drop > 0.4 && (
        <>
          <svg viewBox={`0 0 ${AVATAR_ART.w} ${AVATAR_ART.h}`} width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={mouth} fill="#3A0F12" />
            {drop > 9 && <path d={teeth} fill="#F1E9E0" opacity={0.85} />}
          </svg>
          {/* jaw copy: lower lip + beard, shifted down with the voice */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: drop * s,
              width: w,
              height: h,
              clipPath: `polygon(${AVATAR_ART.jaw.map(([px, py]) => `${(px * 100) / AVATAR_ART.w}% ${(py * 100) / AVATAR_ART.h}%`).join(', ')})`,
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
  const A = avatarBox(prev.mode, prev.pos, W, H);
  const B = avatarBox(cur.mode, cur.pos, W, H);
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const visPrev = prev.mode === 'hidden' ? 0 : 1;
  const visCur = cur.mode === 'hidden' ? 0 : 1;
  const opacity = i === 0 ? (frame < cur.at ? 0 : visCur * t) : lerp(visPrev, visCur);
  if (opacity <= 0.01) return null;
  // hidden boxes slide down out of frame
  const yOff = (m: AvatarMode, b: {h: number}) => (m === 'hidden' ? b.h * 0.6 : 0);
  return (
    <AvatarArt
      x={lerp(A.x, B.x)}
      y={lerp(A.y + yOff(prev.mode, A), B.y + yOff(cur.mode, B))}
      w={lerp(A.w, B.w)}
      talk={interpolate(talk, [0, 1], [0, 1])}
      opacity={opacity}
      src={tl?.avatar?.src}
    />
  );
};
