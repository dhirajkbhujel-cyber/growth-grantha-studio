import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Background} from './components/Background';
import {Donut} from './components/charts';
import {Logo} from './components/Logo';
import {Mascot, type Expression} from './components/Mascot';
import {Pill, Txt} from './components/ui';
import {C} from './theme';
import type {VideoProps} from './types';

type Variant = {question: string; title: string; pill?: string; mascot?: Expression; segments?: {percent: number; color: string}[]};

/**
 * Thumbnails (YouTube 1280x720 and TikTok cover 1080x1920).
 * project.json "thumbnail": { "variants": [ {question, title, pill, mascot, segments?} ] }
 * Render variant N with --props='{"slug":"...","variant":N}' for YouTube "Test & compare".
 * Rules: high contrast, max ~3 elements, 2-5 words of big text, same layout every time.
 */
export const Thumbnail: React.FC<VideoProps & {variant?: number}> = ({timeline, variant = 0}) => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const vs: Variant[] = timeline?.thumbnail?.variants ?? [{question: timeline?.title ?? '', title: timeline?.title ?? ''}];
  const v = vs[Math.min(variant, vs.length - 1)];
  const segs = (v.segments ?? [
    {percent: 50, color: 'green'},
    {percent: 30, color: 'bronze'},
    {percent: 20, color: 'gold'},
  ]).map((s) => ({...s, at: -100}));
  const visual = (size: number) => (
    <Donut size={size} segments={segs} enterAt={null} center={<Mascot expression={v.mascot ?? 'wow'} size={size * 0.5} enterAt={null} />} />
  );

  if (vertical) {
    // keep key content inside the centre 3:4 area (y 240..1680)
    return (
      <AbsoluteFill>
        <Background />
        <div style={{position: 'absolute', top: 120, right: 60}}>
          <Logo size={130} src={timeline?.brand?.logo} />
        </div>
        <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
          <Pill size={64}>{v.question}</Pill>
        </div>
        <div style={{position: 'absolute', top: 440, left: 60, right: 60, textAlign: 'center'}}>
          <Txt size={170} stroke={16} c={C.gold} style={{lineHeight: 1.1}}>
            {v.title}
          </Txt>
        </div>
        <div style={{position: 'absolute', top: 820, left: width / 2 - 330}}>{visual(660)}</div>
        {v.pill && (
          <div style={{position: 'absolute', top: 1540, width: '100%', textAlign: 'center'}}>
            <Pill bg="gold" fg={C.stroke} size={66}>
              {v.pill}
            </Pill>
          </div>
        )}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Background />
      <div style={{position: 'absolute', top: 30, right: 30}}>
        <Logo size={110} src={timeline?.brand?.logo} />
      </div>
      <div style={{position: 'absolute', top: 60, left: 60}}>
        <Pill size={46}>{v.question}</Pill>
      </div>
      <div style={{position: 'absolute', top: 160, left: 50, width: 720}}>
        <Txt size={150} stroke={14} c={C.gold} style={{lineHeight: 1.08}}>
          {v.title}
        </Txt>
      </div>
      {v.pill && (
        <div style={{position: 'absolute', bottom: 60, left: 60}}>
          <Pill bg="gold" fg={C.stroke} size={52}>
            {v.pill}
          </Pill>
        </div>
      )}
      <div style={{position: 'absolute', top: 150, left: 790}}>{visual(470)}</div>
    </AbsoluteFill>
  );
};
