import React from 'react';
import {linearTiming, TransitionSeries, type TransitionPresentation} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {iris} from '@remotion/transitions/iris';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, GrainPreload} from './components/Background';
import {LightBackground} from './components/LightBackground';
import {applyPalette, applyShape, CardBackground, CardCaptions, CardStage} from './components/card/kit';
import {Camera, ProgressBar, whip} from './components/fx';
import {Logo} from './components/Logo';
import {Subtitles} from './components/Subtitles';
import {AvatarTrack} from './components/avatar/Avatar';
import {Sfx} from './components/ui';
import {SceneProvider, TimelineProvider, useLayout} from './lib/context';
import {SCENES} from './scenes';
import {BrandFilm} from './scenes/brand/BrandFilm';
import {GoldenBoat} from './scenes/boat/GoldenBoat';
import type {Timeline, VideoProps} from './types';

const presentation = (name: string, W: number, H: number): TransitionPresentation<any> | null => {
  switch (name) {
    case 'none':
      return null;
    case 'slide':
      return slide({direction: 'from-right'});
    case 'slide-up':
      return slide({direction: 'from-bottom'});
    case 'wipe':
      return wipe({direction: 'from-left'});
    case 'whip':
      return whip({direction: 'left'});
    case 'whip-up':
      return whip({direction: 'up'});
    case 'iris':
      return iris({width: W, height: H});
    case 'fade':
    default:
      return fade();
  }
};

/** Music under the whole video, ducked while words are being spoken, faded in/out. */
const Music: React.FC<{tl: Timeline}> = ({tl}) => {
  const {durationInFrames, fps} = useVideoConfig();
  if (!tl.music?.file) return null;
  const vol = tl.music.volume ?? 0.16;
  const duck = tl.music.duckedVolume ?? 0.06;
  // speech windows from word timings (merged when the pause is < 0.6 s)
  const windows: [number, number][] = [];
  // preview without a voice-over: nothing to duck under
  for (const s of tl.voiceMode === 'none' ? [] : tl.scenes) {
    for (const w of s.words) {
      const a = s.from + (w.startMs / 1000) * fps;
      const b = s.from + (w.endMs / 1000) * fps;
      const last = windows[windows.length - 1];
      if (last && a - last[1] < 0.6 * fps) last[1] = Math.max(last[1], b);
      else windows.push([a, b]);
    }
  }
  const ramp = 8;
  return (
    <Audio
      src={staticFile(tl.music.file)}
      loop
      volume={(f) => {
        let dist = Infinity;
        for (const [a, b] of windows) dist = Math.min(dist, f < a ? a - f : f > b ? f - b : 0);
        const v = interpolate(dist, [0, ramp], [duck, vol], {extrapolateRight: 'clamp'});
        const fadeIn = interpolate(f, [0, 6], [0.4, 1], {extrapolateRight: 'clamp'});
        const fadeOut = interpolate(f, [durationInFrames - 30, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp'});
        return v * fadeIn * fadeOut;
      }}
    />
  );
};

const Watermark: React.FC<{tl: Timeline}> = ({tl}) => {
  const frame = useCurrentFrame();
  const L = useLayout();
  const cur = tl.scenes.find((s) => frame >= s.from && frame < s.from + s.durationInFrames);
  if (cur?.type === 'cta' || cur?.data?.hideWatermark) return null;
  if (cur?.data?.hideWatermarkLast && frame > cur.from + cur.durationInFrames - Number(cur.data.hideWatermarkLast)) return null; // big logo is on screen there
  const size = L.vertical ? 112 : 96;
  return (
    <div style={{position: 'absolute', top: L.vertical ? 90 : 36, right: L.vertical ? 40 : 40, opacity: 0.95}}>
      <Logo size={size} src={tl.brand?.logo} />
    </div>
  );
};

export const GrowthGranthaVideo: React.FC<VideoProps> = ({timeline}) => {
  const {width, height} = useVideoConfig();
  if (!timeline) return <AbsoluteFill style={{background: 'black'}} />;
  const tl = timeline;
  applyShape(tl.cardShape);
  applyPalette(tl.palette); // card colours for this video (mint default, navy)
  const T = tl.transitionFrames;

  const series: React.ReactNode[] = [];
  tl.scenes.forEach((s, i) => {
    const Comp = SCENES[s.type];
    if (!Comp) throw new Error(`Unknown scene type "${s.type}" (scene ${s.id}). Known: ${Object.keys(SCENES).join(', ')}`);
    const next = tl.scenes[i + 1];
    const nextPres = next ? presentation(next.transition, width, height) : null;
    // extend each scene by T when a transition follows, so every scene still starts at its timeline frame
    const dur = s.durationInFrames + (nextPres ? T : 0);
    series.push(
      <TransitionSeries.Sequence key={s.id} durationInFrames={dur}>
        <SceneProvider scene={s}>
          {tl.theme === 'cinema' || s.data?.noCamera ? (
            <Comp />
          ) : (
            <Camera duration={dur} seed={s.id}>
              <Comp />
            </Camera>
          )}
        </SceneProvider>
      </TransitionSeries.Sequence>,
    );
    if (nextPres) {
      series.push(<TransitionSeries.Transition key={`${s.id}-t`} presentation={nextPres} timing={linearTiming({durationInFrames: T})} />);
    }
  });

  return (
    <TimelineProvider value={tl}>
      <AbsoluteFill>
        <GrainPreload />
        {tl.theme === 'card' ? <CardBackground /> : tl.theme === 'light' ? <LightBackground /> : tl.theme === 'cinema' || tl.theme === 'brand' ? <AbsoluteFill style={{background: '#000'}} /> : <Background />}
        {/* card theme: the media card (camera recording or art) sits behind the scenes' panels */}
        {tl.theme === 'card' && <CardStage />}
        {/* brand film: one absolute-time picture track; project.json scenes only carry the narration */}
        {tl.theme === 'brand' ? ((tl as {film?: string | null}).film === 'boat' ? <GoldenBoat /> : <BrandFilm />) : <TransitionSeries>{series}</TransitionSeries>}
        <AvatarTrack />
        {tl.theme === 'card' || tl.theme === 'brand' ? <CardCaptions /> : <Subtitles />}
        <Watermark tl={tl} />
        {tl.theme !== 'cinema' && tl.theme !== 'brand' && <ProgressBar />}
        {/* your recorded voice-over: absolute positions, independent of visual transitions */}
        {tl.voices.map((v) => (
          <Sequence key={v.src} from={v.fromFrame} layout="none">
            <Audio src={staticFile(v.src)} />
          </Sequence>
        ))}
        {/* whoosh on each scene cut */}
        {tl.scenes.slice(1).map((s) =>
          s.transition !== 'none' && tl.theme !== 'brand' && (tl.theme !== 'cinema' || s.transition.startsWith('whip') || (tl.sfx as {allTransitions?: boolean} | undefined)?.allTransitions) ? (
            <Sequence key={`w-${s.id}`} from={Math.max(0, s.from - 4)} layout="none">
              <Sfx name={s.transition.startsWith('whip') ? 'whoosh' : 'swoosh'} at={0} volume={0.2} />
            </Sequence>
          ) : null,
        )}
        <Music tl={tl} />
      </AbsoluteFill>
    </TimelineProvider>
  );
};
