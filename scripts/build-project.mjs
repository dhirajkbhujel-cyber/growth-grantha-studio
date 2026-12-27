#!/usr/bin/env node
// Combine project.json + your imported voice-over + word timings into
// public/projects/<slug>/timeline.json, which the Remotion compositions read.
//
//   npm run build:project -- <slug>
//
// Continuous voice-over (voice/full.mp3 + words/full.json):
//   your recording plays untouched as ONE track (natural pacing kept). Each scene
//   starts just before its first spoken word (cut placed in the pause before it).
// Per-scene recordings (voice/<id>.mp3 + words/<id>.json):
//   scene length = lead + recording + tail.
// In both modes the last scene gets endHold, extended to targetDurationSec if set.
// Any "on" / "*On" keyword in scene data is resolved to the time that word is
// spoken, so animations land exactly on the narration.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
if (!slug) {
  console.error('Usage: npm run build:project -- <slug>');
  process.exit(1);
}
const proj = JSON.parse(fs.readFileSync(path.join(ROOT, 'projects', slug, 'project.json'), 'utf8'));
const pub = path.join(ROOT, 'public', 'projects', slug);
const fps = proj.fps ?? 30;
const T = {leadSec: 0.35, tailSec: 0.55, endHoldSec: 1.6, transitionFrames: 12, cutBeforeWordSec: 0.25, ...(proj.timing ?? {})};
const f = (sec) => Math.round(sec * fps);
const probe = (file) =>
  Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim());
const norm = (s) => s.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]/gu, '');
const readJson = (p, hint) => {
  if (!fs.existsSync(p)) throw new Error(`Missing ${path.relative(ROOT, p)} - ${hint}`);
  return JSON.parse(fs.readFileSync(p, 'utf8'));
};
const timingHint = `run: npm run transcribe -- ${slug}  (offline: npm run align -- ${slug})`;

// ---- music beat grid (cuts snap to the beat when the speech allows it)
const bpm = proj.music?.bpm ?? null;
const beat = bpm ? 60 / bpm : null;
/** nearest beat to `t` inside [lo, hi]; t itself if no beat fits */
const snapBeat = (t, lo, hi) => {
  if (!beat) return t;
  const cands = [Math.floor(t / beat), Math.ceil(t / beat)].map((k) => k * beat).filter((b) => b >= lo - 1e-6 && b <= hi + 1e-6);
  return cands.length ? cands.sort((a, b) => Math.abs(a - t) - Math.abs(b - t))[0] : t;
};

// ---- preview pacing when no recording has been imported yet (no TTS: silent voice track)
const PACE = {charsPerSec: 13, commaSec: 0.22, sentenceSec: 0.32, ...(proj.previewPacing ?? {})};
const spoken = (w) => [...w].reduce((a, ch) => a + (/\p{L}/u.test(ch) ? 1 : /\p{M}/u.test(ch) ? 0.45 : /\p{N}/u.test(ch) ? 1.2 : 0), 0);
const estimateWords = (text) => {
  let t = 0;
  return text.split(/\s+/).filter(Boolean).map((text) => {
    const d = Math.max(0.18, spoken(text) / PACE.charsPerSec);
    const w = {text, startMs: Math.round(t * 1000), endMs: Math.round((t + d) * 1000)};
    t += d + (/[।!?]$/u.test(text) ? PACE.sentenceSec : /[,:;]$/u.test(text) ? PACE.commaSec : 0.04);
    return w;
  });
};

const fullVoice = path.join(pub, 'voice', 'full.mp3');
const continuous = fs.existsSync(fullVoice);
const scenesIn = proj.scenes;
let voices = [];
let sceneTimes = []; // [{startSec, endSec, words (ms, video time)}]
let wordSource = '';
let report = '';
let previewMode = false;

if (continuous) {
  const voiceSec = probe(fullVoice);
  const w = readJson(path.join(pub, 'words', 'full.json'), timingHint);
  wordSource = w.source;
  const lead = T.leadSec;
  voices = [{src: `projects/${slug}/voice/full.mp3`, fromFrame: f(lead), durationSec: voiceSec}];
  const byScene = scenesIn.map((s) => w.words.filter((x) => x.scene === s.id));
  byScene.forEach((ws, i) => {
    if (!ws.length) throw new Error(`Scene "${scenesIn[i].id}" has no words - is its narration in project.json?`);
  });
  let endHold = T.endHoldSec;
  const natural = lead + voiceSec + endHold;
  if (proj.targetDurationSec) {
    if (proj.targetDurationSec >= natural) endHold += proj.targetDurationSec - natural;
    else console.warn(`  ! voice-over makes the video ${natural.toFixed(2)}s, longer than targetDurationSec=${proj.targetDurationSec} - keeping your full recording`);
  }
  const total = lead + voiceSec + endHold;
  const starts = byScene.map((ws, i) => {
    if (i === 0) return 0;
    const first = ws[0].startMs / 1000;
    const prevEnd = byScene[i - 1][byScene[i - 1].length - 1].endMs / 1000;
    const target = Math.min(first, Math.max(prevEnd, first - T.cutBeforeWordSec));
    return lead + snapBeat(lead + target, lead + prevEnd, lead + first) - lead;
  });
  sceneTimes = byScene.map((ws, i) => ({
    startSec: starts[i],
    endSec: i + 1 < starts.length ? starts[i + 1] : total,
    words: ws.map((x) => ({text: x.text, startMs: x.startMs + lead * 1000, endMs: x.endMs + lead * 1000})),
  }));
  report = `continuous voice-over ${voiceSec.toFixed(2)}s, lead ${lead.toFixed(2)}s, end hold ${endHold.toFixed(2)}s`;
} else {
  const hasVoice = scenesIn.every((s) => fs.existsSync(path.join(pub, 'voice', `${s.id}.mp3`)));
  if (!hasVoice) {
    console.warn(`  ! No voice-over imported (npm run import-voice -- ${slug}).`);
    console.warn('    Building a PREVIEW: scenes paced from the script, no voice track. Outputs are marked _PREVIEW-noVO.');
  }
  const per = scenesIn.map((s) => {
    if (!hasVoice) {
      const words = estimateWords(s.narration);
      wordSource = 'script-estimate';
      return {voiceSec: words[words.length - 1].endMs / 1000, words, preview: true};
    }
    const voice = path.join(pub, 'voice', `${s.id}.mp3`);
    const w = readJson(path.join(pub, 'words', `${s.id}.json`), timingHint);
    wordSource = w.source;
    return {voiceSec: probe(voice), words: w.words};
  });
  previewMode = !hasVoice;
  let lead = T.leadSec;
  let tail = T.tailSec;
  let endHold = T.endHoldSec;
  const voiceTotal = per.reduce((a, p) => a + p.voiceSec, 0);
  if (proj.targetDurationSec) {
    const natural = voiceTotal + per.length * (lead + tail) + endHold;
    const diff = proj.targetDurationSec - natural;
    if (diff >= 0) endHold += diff;
    else {
      const gaps = per.length * (lead + tail) + endHold;
      const minGaps = per.length * 0.25 + 0.5;
      if (gaps + diff < minGaps) console.warn(`  ! recordings (${voiceTotal.toFixed(2)}s) are too long for targetDurationSec - keeping full length`);
      else {
        const k = (gaps + diff) / gaps;
        lead *= k;
        tail *= k;
        endHold *= k;
      }
    }
  }
  let cursor = 0;
  per.forEach((p, i) => {
    if (i > 0) cursor = snapBeat(cursor, cursor, cursor + (beat ?? 0) * 0.99);
    const startSec = cursor;
    cursor += lead + p.voiceSec + tail + (i === per.length - 1 ? endHold : 0);
    if (!p.preview) voices.push({src: `projects/${slug}/voice/${scenesIn[i].id}.mp3`, fromFrame: f(startSec + lead), durationSec: p.voiceSec});
    const off = (startSec + lead) * 1000;
    sceneTimes.push({startSec, endSec: cursor, words: p.words.map((x) => ({text: x.text, startMs: x.startMs + off, endMs: x.endMs + off}))});
  });
  // each scene runs until the next one starts (beat snapping may have moved the starts)
  for (let i = 0; i + 1 < sceneTimes.length; i++) sceneTimes[i].endSec = sceneTimes[i + 1].startSec;
  if (proj.targetDurationSec) {
    // beat snapping may have shifted things: land exactly on the target if the last
    // scene keeps at least 0.6 s after its last word
    const last = sceneTimes[sceneTimes.length - 1];
    const lastWordEnd = last.words.length ? last.words[last.words.length - 1].endMs / 1000 : last.startSec;
    if (proj.targetDurationSec >= lastWordEnd + 0.6) last.endSec = proj.targetDurationSec;
    else console.warn(`  ! cannot fit targetDurationSec=${proj.targetDurationSec}; video is ${last.endSec.toFixed(2)}s`);
  }
  report = `${previewMode ? 'PREVIEW (no voice) script-paced' : 'per-scene recordings'} ${voiceTotal.toFixed(2)}s, lead ${lead.toFixed(2)}s, tail ${tail.toFixed(2)}s, end hold ${endHold.toFixed(2)}s`;
}

const out = scenesIn.map((s, i) => {
  const {startSec, endSec, words: abs} = sceneTimes[i];
  const from = f(startSec);
  const startMs = (from / fps) * 1000;
  const words = abs.map((w) => ({text: w.text, startMs: Math.round(w.startMs - startMs), endMs: Math.round(w.endMs - startMs)}));
  const cues = {};
  const visit = (o) => {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if ((k === 'on' || /On$/.test(k)) && typeof v === 'string') {
        // "word" = first occurrence, "word@2" = second occurrence in this scene
        const [needle, nth] = v.split('@');
        const hit = words.filter((w) => norm(w.text).includes(norm(needle)))[Number(nth || 1) - 1];
        if (!hit) console.warn(`  ! scene "${s.id}": cue word "${v}" not found in narration - using fallback timing`);
        cues[v] = hit ? hit.startMs : null;
      } else visit(v);
    }
  };
  visit(s.data);
  return {
    id: s.id,
    type: s.type,
    transition: s.transition ?? 'fade',
    data: s.data ?? {},
    narration: s.narration,
    from,
    durationInFrames: f(endSec) - from,
    words,
    cues,
  };
});

const timeline = {
  slug,
  topic: proj.topic ?? slug,
  title: proj.title ?? slug,
  fps,
  durationInFrames: out.reduce((a, s) => a + s.durationInFrames, 0),
  transitionFrames: T.transitionFrames,
  voiceMode: continuous ? 'continuous' : previewMode ? 'none' : 'per-scene',
  bpm,
  wordSource,
  voices,
  music: proj.music ?? null,
  sfx: proj.sfx ?? null,
  avatar: proj.avatar ?? null,
  // camera recording imported by import_voice.py (theme "card"): starts with the voice track
  presenter: continuous && fs.existsSync(path.join(pub, 'presenter.mp4')) ? {src: `projects/${slug}/presenter.mp4`, fromFrame: voices[0].fromFrame} : null,
  brand: proj.brand ?? {},
  theme: proj.theme ?? 'dark',
  palette: proj.palette ?? null, // theme card: "navy" = white / navy / gold corporate look
  captions: proj.captions ?? null, // theme card: "bottom" = subtitles in a strip at the bottom of the video
  film: proj.film ?? null, // theme brand: which one-shot film draws the picture (default BrandFilm; "boat" = GoldenBoat)
  cardShape: proj.cardShape ?? null, // theme card: "wide" = 880x600 media card for landscape photos
  cardFit: proj.cardFit ?? null, // theme card: "contain" = show scene art whole in the media card
  thumbnail: proj.thumbnail ?? null,
  scenes: out,
};
fs.mkdirSync(pub, {recursive: true});
fs.writeFileSync(path.join(pub, 'timeline.json'), JSON.stringify(timeline, null, 1));
console.log(`timeline.json: ${out.length} scenes, ${(timeline.durationInFrames / fps).toFixed(2)}s (${report}; timings: ${wordSource})`);
for (const s of out) console.log(`  ${s.id.padEnd(10)} ${String(s.from).padStart(5)}f  +${s.durationInFrames}f  cues:${JSON.stringify(s.cues)}`);
