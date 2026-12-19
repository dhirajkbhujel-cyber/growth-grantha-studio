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

## Cinematic story films (theme `cinema`, e.g. `projects/ek-thopa-maha`)
Reuse the film kit; write only the new scenes. Don't re-explore the codebase, it is all here:
- `src/components/film/kit.tsx`: `k()` keyframes, `rp()`, `camPath()` + `World`/`Layer` (camera, parallax),
  `Sky` moods, `Sun/Moon/Stars/Ridge/Fog/Rays`, `Particles`, `Grade`, `Vignette`, `FadeBlack` (uses scene frames), `MotionBlur`.
- `Figure.tsx` (side-view rig, poses `P`, `walkPose/runPose`, cast `FILM_CAST`), `FaceCU.tsx` (big faces, `WHO`),
  `Animals.tsx` (Tiger, Python, Mouse, Bees, Hive, HoneyDrop), `Cliff.tsx` (`CliffWorld`, `CLIFF`), `Forest.tsx`,
  `Closeups.tsx` (RootCU, HoneyCU, DropFall), `Sets.tsx` (Room, furniture, Phone, WallClock, Calendar, Diya, KrishnaFrame,
  SunriseLand, `Title` serif text).
- Scenes: `src/scenes/film/Act1-4.tsx`, registered in `src/scenes/film/index.ts`. Time actions with `useAt()`;
  `at(word, n)` is a PREFIX match, so pass `n` when an earlier word shares the prefix (e.g. `गर्ने` vs `गर्न`).
- Dev page for poses/faces/animals: composition `FilmLab`.
- Audio: `python3 scripts/make_film_audio.py <slug>` synthesises score + SFX cued on spoken words and ducked under
  the voice -> `public/projects/<slug>/score.mp3` (project.json music volume 1, duck 1). Write a new cue list per film.
- `data.subtitles: false` hides subtitles for a scene (e.g. a final title card).
- Gotchas: never put `letterSpacing` on Devanagari (breaks conjuncts); Tiro's reph (र्) is a tall curl, not a bug;
  `stills.mjs` needs at least 2 frames.
- Token-saving checklist: one session per video; get the final script + voice together; check ~6 key frames
  (`node scripts/stills.mjs <slug> f1,f2,...`), one short sample render, then the full render
  (`bash scripts/render.sh <slug> reels --no-thumbs`, ~15 min) and `bash scripts/verify.sh <slug>`.

## Default look for new videos: CARD STYLE (user decision, Dec 2026)
- **Every new video uses `"theme": "card"`** unless the user asks otherwise for that video. Model: the user's TikTok
  reference (talking presenter + clean number cards): light mint background, rounded green-bordered MEDIA CARD at the top,
  white INFO CARD below with one idea per scene, small captions inside the media card (spoken word on a dark-green chip),
  red/green arrows and round badges beside the card, dark-green hook screen, brand outro + `EndCard`.
- Build videos from project.json alone with the generic types `card-hook`, `card`, `card-outro` (`src/scenes/card/Scenes.tsx`,
  stage/captions in `src/components/card/kit.tsx`). Panel kinds: stat, compare, table, checklist, steps, formula, lines,
  text, icons, split, people, bars (negatives OK), timeline; `data.mediaNext` = second picture on a word; overlays: pill, badges, arrows, stickers, say. Field reference: README "Card style".
  Full example: `projects/finance-function-card/project.json`. Write a custom TSX scene only for something the kinds can't show.
- Presenter: if the user uploads a **camera recording** (`projects/<slug>/voiceover.mp4|mov` with picture), `import_voice.py`
  takes the voice from it and keeps the picture as `presenter.mp4` (same trim, lips in sync); the media card then shows the
  user's face, and `data.stage` (`card` | `full` | `small` | `hidden`) moves it per scene. `data.media` (art/scene) overrides it
  for a scene. Without a camera recording the media card shows library art (`data.media`, carried forward).
  Ask the user for a vertical phone video when they want to be on screen; never fake a presenter (no avatar unless asked).
- **Subtitles at the bottom (user decision, Dec 2026):** set `"captions": "bottom"` in every new card project.json
  (dark strip at y 1505, spoken word on gold; notes move to y 1440, so keep info cards above ~1430). `card-hook` takes `note`.
- Cut between `card` scenes (`"transition": "none"`); panels animate in themselves. Cue every reveal on a spoken word (`on`).
- **Palette:** `"palette": "navy"` (project.json) switches the card style to premium corporate white / navy #142D4E / gold #B39554
  (green/red stay for +/-), e.g. `projects/ford-transformation`. Timeline items take `day: ""` to hide the DAY line.
- Older looks stay available on request: dark navy/gold (`"theme": "dark"`, e.g. `src/scenes/vat`), green/gold documentary
  (`src/scenes/ham` kit), light, cinema.

## Brand film (theme `brand`, e.g. `projects/gg-brand-film`)
- Black/gold/emerald cinematic promo built from the user's visual bundle (`public/art/brandfilm/{kf,ca,cp}`, prepared by
  `scripts/prep_brandfilm_assets.py <bundle.zip>`: keyframes upscaled, clip art + poses cut out).
- `src/scenes/brand/BrandFilm.tsx` draws one absolute-time shot list (seconds, voice at 0 with `leadSec: 0`); project.json scenes
  are `brand-line` (narration only). Cue words via `useWord()`. Captions use the bottom strip; no watermark/progress bar.
- Score: `python3 scripts/make_brand_audio.py <slug>` (reuses make_film_audio.py instruments + ducking; warm pads, brand piano/bell
  motif, soft 84 bpm groove, hall reverb) -> `score.mp3`. Voice: `enhance_voice.py <slug> --strength premium` (bold trailer narrator).
- Ends with the logo lockup and then `<EndCard>`.

## Cartoon asset library (user's own art, reuse it)
- `public/art/lib/{characters,icons,scenes}/*.png`: transparent cut-outs of the user's 3D cartoon sheets (box-head owner,
  Customer A in navy suit, Customer B in green apron, finance icons, small scenes). List: `public/art/lib/README.md`.
- Use with `<Art name="characters/owner_thinking" h={300} float={3} />` (`src/components/Art.tsx`). Don't redraw these.
- New sheets: `scripts/extract_assets.py` (auto cut-out + contact sheet) and named boxes in `scripts/build_asset_library.py`.
  Cut-out modes: `white`, `near` (cream), `checker` (fake-transparency grid), `rect` (keep panel/photo whole),
  `ai` (rembg isnet model, for dark/gradient studio backgrounds; `ai-u2` = u2net, keeps pale buildings; `pip install rembg onnxruntime`, model from github).
  `grid(names, xs, ys)` builds boxes for evenly laid-out sheets; `python3 scripts/build_asset_library.py <sheet.png>...` rebuilds only those.
- Green/gold documentary kit (palette, `F`, `Kicker`, `Box`, `Note`, `Pill`, `Icon`): exported from `src/scenes/ham/Scenes.tsx`;
  examples: `src/scenes/{poverty,econprofit,custprofit}/Scenes.tsx`.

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
