#!/usr/bin/env node
// Combine project.json + per-scene voice files + word timings into
// public/projects/<slug>/timeline.json, which the Remotion compositions read.
//
//   npm run build:project -- <slug>
//
// - Scene length = lead + voice + tail (last scene also gets endHold).
// - If targetDurationSec is set, the end hold absorbs the difference (or the
//   gaps shrink a little if the voice is slightly too long).
// - Any "on" / "*On" keyword in scene data is resolved to the time that word
//   is spoken, so animations land exactly on the narration.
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
const T = {leadSec: 0.35, tailSec: 0.55, endHoldSec: 1.6, transitionFrames: 12, ...(proj.timing ?? {})};

const probe = (f) =>
  Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());
const norm = (s) => s.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]/gu, '');

const scenes = proj.scenes.map((s) => {
  const voiceFile = path.join(pub, 'voice', `${s.id}.mp3`);
  const wordsFile = path.join(pub, 'words', `${s.id}.json`);
  if (!fs.existsSync(voiceFile)) throw new Error(`Missing ${voiceFile} - run: npm run voice -- ${slug}`);
  if (!fs.existsSync(wordsFile)) throw new Error(`Missing ${wordsFile} - run: npm run transcribe -- ${slug} (or npm run align -- ${slug})`);
  const w = JSON.parse(fs.readFileSync(wordsFile, 'utf8'));
  return {...s, voiceSec: probe(voiceFile), words: w.words, wordSource: w.source};
});

// ---- durations
let lead = T.leadSec;
let tail = T.tailSec;
const voiceTotal = scenes.reduce((a, s) => a + s.voiceSec, 0);
let endHold = T.endHoldSec;
if (proj.targetDurationSec) {
  const natural = voiceTotal + scenes.length * (lead + tail) + endHold;
  const diff = proj.targetDurationSec - natural;
  if (diff >= 0) endHold += diff;
  else {
    const minGaps = scenes.length * 0.25 + 0.5; // keep at least some breathing room
    const gaps = scenes.length * (lead + tail) + endHold;
    if (gaps + diff < minGaps)
      throw new Error(
        `Voice (${voiceTotal.toFixed(2)}s) is too long for targetDurationSec=${proj.targetDurationSec}. ` +
          'Shorten the narration, speed up the voice, or raise the target.',
      );
    const k = (gaps + diff) / gaps;
    lead *= k;
    tail *= k;
    endHold *= k;
  }
}

let cursor = 0;
const out = scenes.map((s, i) => {
  const last = i === scenes.length - 1;
  const startSec = cursor;
  const lenSec = lead + s.voiceSec + tail + (last ? endHold : 0);
  const from = Math.round(startSec * fps);
  cursor += lenSec;
  const end = last && proj.targetDurationSec ? Math.round(proj.targetDurationSec * fps) : Math.round(cursor * fps);
  const leadMs = lead * 1000;
  const words = s.words.map((w) => ({text: w.text, startMs: Math.round(w.startMs + leadMs), endMs: Math.round(w.endMs + leadMs)}));
  // ---- keyword cues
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
    durationInFrames: end - from,
    voice: {src: `projects/${slug}/voice/${s.id}.mp3`, fromFrame: from + Math.round(lead * fps), durationSec: s.voiceSec},
    words,
    wordSource: s.wordSource,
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
  music: proj.music ?? null,
  brand: proj.brand ?? {},
  thumbnail: proj.thumbnail ?? null,
  scenes: out,
};
fs.writeFileSync(path.join(pub, 'timeline.json'), JSON.stringify(timeline, null, 1));
console.log(
  `timeline.json: ${out.length} scenes, ${(timeline.durationInFrames / fps).toFixed(2)}s ` +
    `(voice ${voiceTotal.toFixed(2)}s, lead ${lead.toFixed(2)}s, tail ${tail.toFixed(2)}s, end hold ${endHold.toFixed(2)}s)`,
);
for (const s of out) console.log(`  ${s.id.padEnd(10)} ${String(s.from).padStart(5)}f  +${s.durationInFrames}f  words:${s.wordSource}  cues:${JSON.stringify(s.cues)}`);
