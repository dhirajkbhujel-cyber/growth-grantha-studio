import {FilmLab} from './FilmLab';
import React from 'react';
import {CalculateMetadataFunction, Composition, continueRender, delayRender, staticFile, Still} from 'remotion';
import {fontsLoaded} from './lib/fonts';
import {Thumbnail} from './Thumbnail';
import {CastSheet} from './dev/CastSheet';
import {LifestyleThumb} from './thumbs/LifestyleThumb';
import {VatThumb} from './thumbs/VatThumb';
import {BizFinThumb} from './thumbs/BizFinThumb';
import {AiEcoThumb} from './thumbs/AiEcoThumb';
import type {Timeline, VideoProps} from './types';
import {GrowthGranthaVideo} from './Video';

const fontHandle = delayRender('Loading Mukta fonts');
fontsLoaded.then(() => continueRender(fontHandle)).catch((e) => {
  console.error(e);
  continueRender(fontHandle);
});

/** Loads public/projects/<slug>/timeline.json (made by `npm run build:project`). */
const loadTimeline: CalculateMetadataFunction<VideoProps> = async ({props}) => {
  const res = await fetch(staticFile(`projects/${props.slug}/timeline.json`));
  if (!res.ok) throw new Error(`No timeline for "${props.slug}". Run: npm run build:project -- ${props.slug}`);
  const timeline = (await res.json()) as Timeline;
  return {durationInFrames: timeline.durationInFrames, fps: timeline.fps, props: {...props, timeline}};
};

const defaultProps: VideoProps = {slug: 'sample-50-30-20'};

export const RemotionRoot: React.FC = () => (
  <>
    {/* TikTok / Reels / Shorts - Full HD vertical */}
    <Composition
      id="Reels"
      component={GrowthGranthaVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={300}
      defaultProps={defaultProps}
      calculateMetadata={loadTimeline}
    />
    {/* YouTube - Full HD horizontal */}
    <Composition
      id="YouTube"
      component={GrowthGranthaVideo}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={300}
      defaultProps={defaultProps}
      calculateMetadata={loadTimeline}
    />
    {/* Thumbnails */}
    <Still id="ThumbYouTube" component={Thumbnail} width={1280} height={720} defaultProps={defaultProps} calculateMetadata={loadTimeline} />
    {/* light-theme story thumbnails: --props='{"variant":0|1|2}' */}
    <Still id="StoryThumbTikTok" component={LifestyleThumb} width={1080} height={1920} defaultProps={{variant: 0}} />
    <Still id="StoryThumbYouTube" component={LifestyleThumb} width={1280} height={720} defaultProps={{variant: 0}} />
    <Composition id="FilmLab" component={FilmLab} width={1080} height={1920} fps={30} durationInFrames={600} />
    <Still id="ThumbVat" component={VatThumb} width={1080} height={1920} />
    <Still id="ThumbBizFin" component={BizFinThumb} width={1080} height={1920} />
    <Still id="ThumbAiEco" component={AiEcoThumb} width={1080} height={1920} />
    <Still id="CastSheet" component={CastSheet} width={1080} height={1920} />
    <Still id="ThumbTikTok" component={Thumbnail} width={1080} height={1920} defaultProps={defaultProps} calculateMetadata={loadTimeline} />
  </>
);
