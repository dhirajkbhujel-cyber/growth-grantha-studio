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

const fullVoice = path.join(pub, 'voice', 'full.mp3');
const continuous = fs.existsSync(fullVoice);
const scenesIn = proj.scenes;
let voices = [];
let sceneTimes = []; // [{startSec, endSec, words (ms, video time)}]
let wordSource = '';
let report = '';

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
    return lead + Math.min(first, Math.max(prevEnd, first - T.cutBeforeWordSec));
  });
  sceneTimes = byScene.map((ws, i) => ({
    startSec: starts[i],
    endSec: i + 1 < starts.length ? starts[i + 1] : total,
    words: ws.map((x) => ({text: x.text, startMs: x.startMs + lead * 1000, endMs: x.endMs + lead * 1000})),
  }));
  report = `continuous voice-over ${voiceSec.toFixed(2)}s, lead ${lead.toFixed(2)}s, end hold ${endHold.toFixed(2)}s`;
} else {
  const per = scenesIn.map((s) => {
    const voice = path.join(pub, 'voice', `${s.id}.mp3`);
    if (!fs.existsSync(voice)) throw new Error(`No voice-over imported - run: npm run import-voice -- ${slug}`);
    const w = readJson(path.join(pub, 'words', `${s.id}.json`), timingHint);
    wordSource = w.source;
    return {voiceSec: probe(voice), words: w.words};
  });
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
    const startSec = cursor;
    cursor += lead + p.voiceSec + tail + (i === per.length - 1 ? endHold : 0);
    voices.push({src: `projects/${slug}/voice/${scenesIn[i].id}.mp3`, fromFrame: f(startSec + lead), durationSec: p.voiceSec});
    const off = (startSec + lead) * 1000;
    sceneTimes.push({startSec, endSec: cursor, words: p.words.map((x) => ({text: x.text, startMs: x.startMs + off, endMs: x.endMs + off}))});
  });
  if (proj.targetDurationSec && Math.abs(cursor - proj.targetDurationSec) < 0.01) sceneTimes[sceneTimes.length - 1].endSec = proj.targetDurationSec;
  report = `per-scene recordings ${voiceTotal.toFixed(2)}s, lead ${lead.toFixed(2)}s, tail ${tail.toFixed(2)}s, end hold ${endHold.toFixed(2)}s`;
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
        const hit = words.find((w) => norm(w.text).includes(norm(v)));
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
  voiceMode: continuous ? 'continuous' : 'per-scene',
  wordSource,
  voices,
  music: proj.music ?? null,
  brand: proj.brand ?? {},
  thumbnail: proj.thumbnail ?? null,
  scenes: out,
};
fs.writeFileSync(path.join(pub, 'timeline.json'), JSON.stringify(timeline, null, 1));
console.log(`timeline.json: ${out.length} scenes, ${(timeline.durationInFrames / fps).toFixed(2)}s (${report}; timings: ${wordSource})`);
for (const s of out) console.log(`  ${s.id.padEnd(10)} ${String(s.from).padStart(5)}f  +${s.durationInFrames}f  cues:${JSON.stringify(s.cues)}`);
