# Growth Grantha Studio

A reusable [Remotion](https://www.remotion.dev) setup for **Growth Grantha** Nepali finance
explainer videos. You record the voice-over, write the script as JSON, and one command produces:

- `GrowthGrantha_<topic>_Reels_9x16_SFX.mp4`: TikTok / Reels / Shorts, 1080×1920, 30 fps
- `GrowthGrantha_<topic>_YouTube_16x9_SFX.mp4`: YouTube, 1920×1080, 30 fps
- thumbnail variants for A/B tests (YouTube 1280×720 + TikTok cover 1080×1920)

It's a command-line pipeline, not an app. It follows the `growth-grantha-video` skill: hook rules,
brand colours, the coin mascot, word-level subtitles, pattern interrupts and two formats every time.

## Quick start

```bash
npm run setup                              # one time per machine/session (ffmpeg, numpy, npm deps)
WHISPER=1 npm run setup                    # optional: build whisper.cpp for exact word timing
npm run make -- sample-50-30-20 --file my-voiceover.m4a   # import -> timings -> render both -> verify
npm run studio                             # live preview/editor in the browser (optional)
```

Outputs land in `out/<slug>/` (gitignored).

## Preview before the recording exists

If no voice-over has been imported, `npm run render -- <slug>` still works. Scenes are paced from
the script at a natural speaking rate (`previewPacing` in project.json), the voice track is empty
(no text-to-speech), and files are named `..._PREVIEW-noVO.mp4`. Import your recording and render
again to get the final `..._SFX.mp4`, timed to your voice.

## Making a new video

1. **Script:** copy `projects/sample-50-30-20/` to `projects/<slug>/` and edit `project.json`.
   Each scene's `narration` must be what you say in the recording (Devanagari). On-screen text uses digits.
2. **Record your voice-over.** There is no text-to-speech anywhere in this project. Either:
   - **one continuous file** (recommended, keeps your natural pacing): `projects/<slug>/voiceover.m4a`
     (or wav/mp3/aac/ogg/flac/opus/webm/mp4/mov), or pass `--file path`. Pause a little
     between scenes; cuts are placed in those pauses.
   - **one file per scene:** `projects/<slug>/recordings/<sceneId>.m4a`

   Then `npm run import-voice -- <slug> [--file path]` normalises it (mono, rumble filter, edge-silence trim).
3. **Word timings:**
   - `npm run transcribe -- <slug>`: local whisper.cpp (free, MIT). It keeps your script text and uses
     whisper only for timing. The first run downloads the model from Hugging Face, so it needs
     `huggingface.co` and `us.aws.cdn.hf.co` reachable. `npm run transcribe -- --file voiceover.m4a`
     prints a transcript, which helps you write the narration from an unscripted recording.
   - `npm run align -- <slug>`: offline fallback with no model. It matches scenes to the longest pauses,
     then phrases, then words, usually within ~0.2 s.
4. **Render + verify:** `npm run render -- <slug>`, then `npm run verify -- <slug>`
   (checks codec, resolution, fps, duration, audio, loudness and decode, and writes a contact sheet).

`npm run make -- <slug> [--file voiceover.m4a] [--timing auto|whisper|align]` runs all of it
(`auto` tries whisper, then falls back to offline align).

## Card style (default look, `"theme": "card"`)

Mint background, media card on top (your camera recording or library art), white info card below, captions inside the card.
A whole video is written in `project.json` with three scene types; every reveal takes a cue
`{"on": "spoken word", "n": 2, "d": 6, "pre": true}` (prefix match on the scene's words; `pre` = already on screen).

| type | use | `data` |
|---|---|---|
| `card-hook` | dark-green opener | `pill`, `media`, `big`, `bigCue`, `small`, `smallCue`, `bigTone`, `bigSize` |
| `card` | any explainer beat | `stage` (`card`/`full`/`small`/`hidden`), `media`, `pill`, `badges[]`, `arrows[]`, `stickers[]`, `say[]`, `panel` |
| `card-outro` | logo + tagline, then the end card | `line`, `endAt` (frame the end card starts) |

`panel.kind` (all take `title`, `pill`, `tone`, `note`, `y`, `keep` = no entry animation when the card stays from the previous scene):

| kind | fields |
|---|---|
| `stat` | `label`, `value` or `count` (+`prefix`/`suffix`/`ind`), `size`, `sub`, `chips[]`, `impact` |
| `compare` | `cols[]`: `{tag, tone, art, rows[{l,v,s}], foot{l,v}}` |
| `table` | `rows[{l, v, tone}]`, `foot{l, v}` (e.g. "IF THE RATE RISES +1%") |
| `checklist` | `items[{t, cross}]`, `button{t, tone}` ("FIXED IS FOR YOU IF ...") |
| `steps` | numbered `items[{t}]` ("ASK 4 THINGS") |
| `formula` | `tokens[{t}]` (`+ × = → ↓ ÷ ≠` render as operators), `dir: "col"`, `step`, `result{t, sub, impact}` |
| `lines` | `series[{label, shape: flat|wave|up|down|zigzag, tone}]` (fixed vs floating) |
| `text` | `lines[{t, s, tone, strike}]` |
| `icons` | `items[{art, t, sub}]`, `cols`, `artH` |
| `split` | `parts[{pct, label, tone}]`, `result{count|t, sub}` |
| `bars` | proportional vertical bars `items[{label, value, text, tone}]`, `h`, `w`, `max`; a negative value draws a common zero baseline (loss below, profit above) |
| `timeline` | day axis `items[{pos, label, sub, up, tone, day}]` + `gap{from, to, label, tone, below}` (e.g. collect Day 15, pay Day 30) |
| `people` | `count` (4.2 = 4 full + one 20% figure), `big`, `sub`, `bigCue` |

Tones: `pos` (green), `neg` (red), `gold`, `deep`, `ink`, `muted`. Overlays: `badges[{t, sub, side: l|r, tone, light}]`,
`arrows[{dir: up|down, side, tone}]`, `stickers[{art, side, w}]`, `say[{t, s, tone}]` (big words, e.g. over `stage: full`).

Palette: project `"palette": "navy"` = white / navy / gold corporate look (default mint).
Shape: project `"cardShape": "wide"` = 880x600 media card (info card at y 830) for landscape photos/sheet crops (e.g. `projects/billing-clinic`).
Sheet crops: `scripts/crop_upscale.py <sheet> <boxes.json> <EDSR_x2.pb>` cuts named boxes and upscales x2.

Subtitles: project `"captions": "bottom"` puts them in a strip at the bottom of the frame (default for new videos); otherwise they sit inside the media card.
Second picture in one scene: `data.mediaNext: {media, fit, on}` crossfades on a spoken word.
Media fit: scene art fills the card (cover); for cut-out art set `"cardFit": "contain"` (project) or `data.fit` (scene).

**Presenter video:** put your phone recording (vertical, face + voice) at `projects/<slug>/voiceover.mp4` (or `.mov`).
`npm run import-voice` keeps the picture as `public/projects/<slug>/presenter.mp4` in sync with the voice. Without it, the card shows art.
Example: `projects/finance-function-card`.

## Scene types (`"type"` in project.json)

| type | what it shows | key `data` fields |
|---|---|---|
| `hook` | big question visible at frame 0, worried mascot, notes flying away, punch-in | `pill`, `lines[]`, `highlight`, `mascot` |
| `donut` | split of a total; segments sweep in on the spoken word, amounts count up | `heading`, `total`, `segments[{label,percent,color,on}]` |
| `growth` | SIP growth line + count-up to the final value (**calculated in code**) + coin flying in + assumption note | `monthly`, `years`, `annualRate`, `label`, `resultLabel`, `coinOn`, `revealOn`, `note` |
| `bars` | comparison bars growing on cue | `heading`, `bars[{label,value,display,color,on}]`, `note` |
| `points` / `tip` | heading + cards popping in on cue (`icon: tip`/`warn`) | `heading`, `icon`, `points[{text,on,color}]` |
| `transfer` | coins flying from one account to another | `from{label,amount}`, `to{label,amount}`, `on`, `caption` |
| `cta` | big logo + tagline + save/follow buttons + waving mascot | `tagline`, `buttons[]` |

- Any `on` / `*On` value is a **word from that scene's narration**. The build step finds when it is
  spoken, so the animation lands exactly on the word.
- Per scene you can set `transition`: `none | fade | slide | slide-up | wipe | iris | whip | whip-up`
  (whip = fast motion-blurred push with a gold flash), plus
  `subtitleY` / `subtitleYH` to move captions, or `subtitles: false` to hide them.
- Mascot expressions: `happy | worried | wow | wave | think`.
- To add a scene type, create `src/scenes/MyScene.tsx` (use `useScene`, `useLayout`, `useCue`) and register it in `src/scenes/index.ts`.

## Illustrated story videos (light theme, characters)

For narrative videos (e.g. `projects/lifestyle-inflation`) set `"theme": "light"` in project.json:
premium off-white background, dark-ink subtitles with an emerald active word.

Reusable building blocks:

| file | what |
|---|---|
| `src/components/people/Person.tsx` | flat 2D character: poses (idle, phone, celebrate, shocked, wave, handshake, point, typing, thinking, holdBox, thumbsUp, armsCrossed, present, handsOnHips) blended over keys, expressions with auto-blink, walk/run cycles, sit, hand items, `dim` for "years later" |
| `src/components/people/characters.ts` | fixed cast so people look identical everywhere: `employee`, `ramesh` (blue shirt), `suresh` (emerald shirt), `wife`, `child` |
| `src/components/story/kit.tsx` | `useAt()` (frame where a word is spoken: `at('लाख')`, `at('Salary', 2)`), `Head`/`Hi` headlines, `At` pop-in, `Tag`, `Toast` bank notification, `NameTag`, `Wipe` (in-scene diagonal wipe), `Zoom`, `Sparkles`, `useShake` |
| `src/components/story/props.tsx` | BankCard, Jar, Bag, Bill, Gadget, Bike, PhoneBox, HandPhone, Desk+laptop, OfficeBackdrop, Elevator, Treadmill, Tank (leaking or filling), House, GoldBars, ChartIcon, Sun, Tree, Season |
| `src/scenes/lifestyle/Act1-3.tsx` | the 9 `li-*` scenes of the Lifestyle Inflation video: templates to copy for the next story |
| `src/scenes/mental/Act1-3.tsx` | the 11 `ma-*` scenes of the Mental Accounting video (bank, loan, interest x-ray, mental compartments, avatar presenter ending) |
| `src/components/story/finance-props.tsx` | finance props: CashStack, Note, Wallet, Calculator, LoanDoc, Pen, Meter, Scale, Shield, Icon set, Grocery, QuestionMark, MindBubble, BankInterior, HomeRoom |

Check frames quickly before a full render: `npm run stills -- <slug> 10,120,300,600` writes
`out/stills/<slug>/sheet.png`. Render only the vertical version: `npm run render -- <slug> reels --no-thumbs`.
`npx remotion still CastSheet out/cast.png` shows every character, pose and expression.

## Creator avatar (lip-synced)

Off by default: only added to a video when the creator asks for it.

`project.json`:
```json
"avatar": {"keys": [
  {"scene": "s01", "mode": "full", "pos": "bottom"},
  {"scene": "s01", "word": "आज", "mode": "small", "pos": "br"},
  {"scene": "s05", "mode": "hidden"},
  {"scene": "s09", "mode": "half", "pos": "bottom"}
]}
```
Modes `hidden | small | quarter | half | full`, positions `tl tr bl br left right center bottom`. A key starts at the
scene start, or at `word` within it, or at an absolute `frame`; changes animate. The mouth moves with the loudness
of your recorded voice (`src/components/avatar/Avatar.tsx`); the art is `public/brand/avatar.png`.


```jsonc
"targetDurationSec": 15,          // optional: minimum length (end hold is extended; your voice is never cut)
"timing": {"leadSec": 0.35, "tailSec": 0.55, "endHoldSec": 1.6, "transitionFrames": 12},
"music": {"file": "audio/music/gg-lofi-90bpm.mp3", "volume": 0.16, "duckedVolume": 0.06}, // or null (skill default: no music)
"brand": {"logo": "brand/logo.png", "handle": "@growthgrantha"},  // logo: null = vector placeholder
"thumbnail": {"variants": [{"question": "...", "title": "...", "pill": "...", "mascot": "wow"}]}
```

**Logo:** put the real round logo at `public/brand/logo.png` and set `"brand": {"logo": "brand/logo.png"}`.
Until then a vector placeholder (white circle, green leaf, gold arrow) is used.

## Premium motion layer (automatic in every scene)

- Camera: slow push-in + drift per scene; punch-in zooms and an impact shake on key words
- Kinetic typography: words spring in from a blur; highlighted words get a marker sweep on the spoken word
- Glass cards with a light sweep, glowing gradient donut, glowing line chart with milestone dots and a value tag
- Coin/sparkle bursts and shockwave rings on reveals; squash & stretch on the mascot
- Aurora background, bokeh, vignette, film grain; gold progress bar at the top

## 16:9 documentary / case study (`doc` scenes, e.g. `projects/jute-mill`)
- YouTube-only premium white / navy / gold look: project.json `"theme": "cinema", "palette": "navy"`, every scene `"type": "doc"`;
  render with `bash scripts/render.sh <slug> youtube`. Subtitles sit in a navy strip at the bottom (keep content above y ~880).
- `src/scenes/doc/Doc.tsx`. data: `kicker`, `title`, `img` + `ar` (picture card, left; `imgSide`, `sepia`, `imgTag`), `next`,
  `full` (full-bleed hero with `shade`, `itemsY`), `note` (small source line), `outro` (EndCard), `hideWatermark`.
  Items stack in the text column and reveal on spoken words (`on`, `n`, `delay`): text, badge, quote, count, stats,
  formula (rows of `[text, on, tone|'res'|'resneg', n, sub]`), bars, donut, list (icons check/x/q/up/down or `num`), pillars,
  timeline, split (VS), neq (A ≠ B), hub (centre + nodes).
- `python3 scripts/make_srt.py <slug>` writes `out/<slug>/<slug>.srt` from the same word timing; thumbnail Still `DocThumb`.

## Audio

- **Voice enhancement** (automatic in `npm run make`, or `npm run enhance-voice -- <slug> [--strength gentle|normal|strong]`):
  rumble cut, EQ for clarity (less mud, more presence), de-esser, gentle compression, -16 LUFS. The untouched
  import is kept as `voice/*.raw.mp3`, so it can be redone; word timings do not change.

- Your voice-over plays untouched on its own track (continuous mode) or per scene, independent of the visual transitions.
- Background music is **original, generated by `scripts/make_music.py`** (no samples), loops, and
  is ducked automatically under the voice. Make another with `npm run music -- --style bright --bpm 100 --seed 3`.
- SFX (whoosh on cuts, pop on reveals, coin/ding on landing, rise, tick) are generated by `scripts/make_sfx.py`.
- **Beat-synced cuts:** set `"music": {"bpm": 90}` and scene cuts snap to the beat. With a recording
  they only move within the pause before a scene, so your voice is never shifted.
- The final mix is loudness-normalised to **-15 LUFS** (true peak -1.5 dB, two-pass).

## Render details

H.264 High, yuv420p (BT.709), CRF 18, AAC 192k / 48 kHz, faststart, 30 fps. Both formats render in
parallel. A 15 s video takes about 2 min 10 s on 4 CPU cores (bundled once, both formats in parallel); the blur/glow effects cost the extra time. Set `REMOTION_CONCURRENCY` to tune, and
`REMOTION_BROWSER_EXECUTABLE` to use a specific Chrome Headless Shell (otherwise Remotion downloads its own).

## Licensing of assets

See [ASSETS.md](ASSETS.md). Everything bundled may be used commercially. No paid APIs are used;
whisper and its model are free and run locally.

## One-shot micro-film from keyframes (`film: "boat"`, e.g. `projects/golden-boat`)
- theme `brand` + `"film": "boat"` draws `src/scenes/boat/GoldenBoat.tsx` (one continuous camera) instead of BrandFilm.
- `scripts/prep_boat_frames.py <sheet> <EDSR_x2.pb>` cuts the keyframes from a storyboard sheet, paints out burned-in
  badges/captions (cv2 inpaint) and upscales x2 (opencv-contrib `<5`, EDSR model from github Saafke/EDSR_Tensorflow).
- `projects/<slug>/build_voice.py` paces the user's own recording with pauses (no speed change); `scripts/make_boat_audio.py`
  synthesises the water / leak / impact / sinking sound design and score.

## Flow style (`"type": "flow"` in a card project, e.g. `projects/brand-cashflow-flow`)
White explainer board (user's reference, Dec 2026): clip art / photos pop in on spoken words, joined by drawn arrows, optional
navy title bar top-left; watermark, bottom captions and `card-outro` + EndCard stay. `src/scenes/flow/Flow.tsx`.
`data`: `title`, `titleOn`, `chain` (arrow from previous item, default true), `arrowTone`, `note`, `items[]`:
`{art, photo, h, x, y, w, label, s, tone, sub, subTone, chip, strike, box, on, n, d, pre, from}` (x, y = centre; h = art height).
Clip art is blended with `multiply`; whiten off-white sheet backgrounds first (min channel > 218 -> white) so no grey box shows.
