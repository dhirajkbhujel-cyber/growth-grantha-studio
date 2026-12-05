# Growth Grantha Studio: notes for Claude

This repo is the reusable Remotion production setup for the user's Growth Grantha channel (Nepali
finance explainers). Follow the user's `growth-grantha-video` skill for the creative rules (script
approval first, hook rules, brand colours, mascot, captions, thumbnails, TikTok captions). Talk to
the user in romanized Nepali; all on-screen text and voice-over are in Devanagari.

## Start of every session
1. `npm run setup` (ffmpeg/numpy/npm deps if missing; idempotent). `WHISPER=1 npm run setup` builds whisper.cpp.
2. Whisper's model download needs `huggingface.co` + `us.aws.cdn.hf.co`. If they are blocked, use
   `npm run align` (offline) and say so.

## Workflow for a new video
1. Agree the topic and get the Devanagari script approved (skill section 1). Check every number
   by running code; projections need the note "*10% वार्षिक प्रतिफल मानिएको, ग्यारेन्टी होइन".
2. Create `projects/<slug>/project.json` (copy `projects/sample-50-30-20`). Pick a scene `type`
   per scene (see README table) and set `on` cue words that actually appear in that scene's narration.
3. Get the user's recorded voice-over (uploaded file): `projects/<slug>/voiceover.<ext>` or
   `projects/<slug>/recordings/<sceneId>.<ext>`. The narration in project.json must match what they say.
   `npm run make -- <slug> [--file path]` (import -> timings -> render both formats + thumbnails -> verify).
   Without a recording, renders are PREVIEWS (script-paced, no voice, `_PREVIEW-noVO`). Say so clearly.
4. Before the full render, check key frames:
   `npx remotion still Reels out/f.png --frame=N --props='{"slug":"<slug>"}' --scale=0.5`
5. Always look at the verify contact sheets and report the verify output honestly.
6. Offer the ~60 s cut-down for Reels/Shorts and the TikTok captions (skill section 6).

## Rules
- **Voice = the user's own uploaded recording only.** Never use text-to-speech (no Bing/edge-tts, espeak,
  ElevenLabs, OpenAI). If no recording has been uploaded, ask for it; never synthesise one.
- Use only commercially permitted assets (see ASSETS.md). Generate music/SFX with the scripts and
  don't download third-party music. **Ask before using any paid API** (e.g. ElevenLabs/OpenAI TTS).
- Don't build a separate app or dashboard; this stays a CLI + Remotion project.
- Text outline: use `outline()` from `src/theme.ts` (text-shadow). `-webkit-text-stroke` does not
  render on HTML text in headless Chrome.
- No emoji in scenes (headless Chrome has no emoji font); use inline SVG icons.
- Premium effects live in `src/components/fx.tsx` (KineticText, Glass, Burst, Ring, Camera, ProgressBar,
  whip transition). Reuse them in new scenes instead of plain fades.
- Keep content clear of the TikTok right rail (x > 950) and bottom UI (y > 1650) in 9:16.
- Story videos with characters: `theme: "light"`, reuse `CAST` + `Person`, `story/kit.tsx` and `story/props.tsx`;
  time every action with `useAt()` on the real spoken word. Check `npm run stills` sheets before the full render.

## Brand (official, from the user's reference designs)
- `public/brand/logo.png` (circular, transparent corners) is the default for `<Logo>` (watermark, outros, thumbnails).
- `public/brand/endcard-9x16.png` + `<EndCard p>` (`src/components/EndCard.tsx`): end screen for every video
  (9:16 uses the artwork; 16:9 rebuilds it). Originals in `public/brand/reference/`.
- Copy in `BRAND` (`src/theme.ts`): tagline "वित्तीय निर्णय, बुझेर गरौं।", "Finance • Business • Growth",
  footer "थप व्यावहारिक वित्तीय ज्ञानका लागि", Follow / Subscribe / Like / Share.

## Creator avatar (the user's own illustrated portrait)
- **OFF by default. Do not add the avatar or lip-sync to any video unless the user explicitly asks for it
  for that video.** No `"avatar"` key in project.json otherwise. Don't suggest it unprompted either.
- When the user does ask, follow the rules below.
- Art: `public/brand/avatar.png` (original in `public/brand/reference/`). Component: `src/components/avatar/Avatar.tsx`.
- **Lip-sync to the voice-over is mandatory** whenever the avatar is on screen: `AvatarTrack` opens the mouth from
  the real audio loudness of the user's recording, frame by frame (jaw drop + mouth interior + teeth). Never show
  the avatar "talking" with a static mouth, and never over a different voice.
- **Show it per the video's need**, per scene or from a spoken word, in project.json:
  `"avatar": {"keys": [{"scene": "s01", "mode": "quarter", "pos": "bl"}, {"scene": "s02", "word": "Finance", "mode": "hidden"}]}`
  - modes: `hidden` | `small` (corner badge) | `quarter` | `half` | `full` (full screen, creator talking to camera)
  - positions: `tl` `tr` `bl` `br` `left` `right` `center` `bottom`; changes animate smoothly (move/scale/slide).
  - When asked, typical use: `full`/`half` for the hook, opinions and the CTA; `small`/`quarter` in a corner while charts or
    character scenes explain; `hidden` when the visual needs the whole screen.
- Keep it out of the TikTok right rail / bottom UI (the boxes already respect them) and don't cover the scene's
  key number. With `half`/`full` at the bottom, move subtitles up for that scene (`data.subtitleY`, e.g. 420).
- Before the full render, check a still with the avatar at a loud word and at a pause (mouth open vs closed).

## Layout
- `projects/<slug>/project.json`: the script and scene data (source of truth)
- `public/projects/<slug>/{voice,words,timeline.json}`: generated by the scripts and read by Remotion
- `src/Video.tsx`: timeline, transitions, audio and subtitles; `src/scenes/*`: scene types;
  `src/components/*`: mascot, charts, subtitles, UI
- `scripts/`: tts.py, transcribe.mjs, align.py, build-project.mjs, render.sh, verify.sh, make-video.sh,
  make_music.py, make_sfx.py, setup.sh
