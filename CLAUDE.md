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

## Brand (official, from the user's reference designs)
- `public/brand/logo.png` (circular, transparent corners) is the default for `<Logo>` (watermark, outros, thumbnails).
- `public/brand/endcard-9x16.png` + `<EndCard p>` (`src/components/EndCard.tsx`): end screen for every video
  (9:16 uses the artwork; 16:9 rebuilds it). Originals in `public/brand/reference/`.
- Copy in `BRAND` (`src/theme.ts`): tagline "वित्तीय निर्णय, बुझेर गरौं।", "Finance • Business • Growth",
  footer "थप व्यावहारिक वित्तीय ज्ञानका लागि", Follow / Subscribe / Like / Share.

## Creator avatar (the user's own illustrated portrait): ON IN EVERY VIDEO
- **Standing order from the user: every video shows the avatar talking. Never skip it.** The mouth moves while
  the voice-over plays and stops on pauses. Accurate lip-sync is not required; it must never move over silence
  or over any voice other than the user's recording.
- Two poses (body position can change as the video needs):
  `suit` = `public/brand/avatar-suit.png` (blazer, arms crossed; hook, opinions, CTA) and
  `casual` = `public/brand/avatar-casual.png` (orange hoodie, pointing; explaining, tips). Originals in `public/brand/reference/`.
  (`classic` = the older `public/brand/avatar.png`.)
- **Current user choice: show the avatar only FROM THE SHOULDERS UP** (head, neck, shoulders; never hands; `HANDS_HIDDEN = true` in
  Avatar.tsx crops each art at its `bust` line). Use the `suit` art: in `casual` the pointing hand is beside the face,
  so its crop is only a head. `half`/`full` busts stand on the bottom edge: set `data.subtitleY: 1180` for those scenes
  and keep scene content above y ~1150. The user may send more pose images later (then add them to `AVATAR_ARTS`).
- Component: `src/components/avatar/Avatar.tsx` (`AVATAR_ARTS` holds each art's mouth corners + jaw polygon;
  `AvatarTrack` opens the jaw from the real loudness of the recording, frame by frame).
- If project.json has no `"avatar"` key, `scripts/build-project.mjs` adds a default track (suit `quarter` bl for the
  first and last scene, `small` bust bl in between, pose switching every 3 scenes). Prefer writing explicit keys per video:
  `"avatar": {"keys": [{"scene": "s01", "mode": "half", "pos": "bottom", "art": "suit"}, {"scene": "s02", "word": "तर", "mode": "small", "pos": "bl", "art": "casual"}]}`
  - modes: `hidden` (use sparingly, only when a visual truly needs the whole screen) | `small` (head-to-chest bust, sits above
    the subtitles) | `quarter` | `half` | `full`; positions `tl tr bl br left right center bottom`. Changes animate; pose changes cross-fade.
  - Typical: `half`/`full`/`quarter` suit for the hook and the CTA, `small` bust in a corner while charts explain.
- Keep it out of the TikTok right rail / bottom UI and don't cover the scene's key number. With `half`/`full` at the bottom,
  move subtitles up for that scene (`data.subtitleY`, e.g. 420).
- Before the full render, check stills at a loud word and at a pause (mouth open vs closed).
- **For every new video, plan explicit avatar keys scene by scene (user's order); don't ship the default track.**
  Vary size (`small`/`quarter`/`half`/`full`), position and pose (`suit`/`casual`) to suit each scene: big when the
  creator speaks to the viewer, small in a free corner when a chart or number needs the space. Videos made before
  this rule (udharo, tel-offer, emi-cost, habits, tax-relief) stay as they are; don't re-render them.

## Layout
- `projects/<slug>/project.json`: the script and scene data (source of truth)
- `public/projects/<slug>/{voice,words,timeline.json}`: generated by the scripts and read by Remotion
- `src/Video.tsx`: timeline, transitions, audio and subtitles; `src/scenes/*`: scene types;
  `src/components/*`: mascot, charts, subtitles, UI
- `scripts/`: tts.py, transcribe.mjs, align.py, build-project.mjs, render.sh, verify.sh, make-video.sh,
  make_music.py, make_sfx.py, setup.sh
