#!/usr/bin/env node
// Word-level transcription with whisper.cpp (local, free, MIT licensed).
//
//   npm run transcribe -- <slug> [--model small] [--raw] [--write-narration]
//   npm run transcribe -- --file path/to/voiceover.m4a [--json]   (just print a transcript)
//
// Works on your imported voice-over: voice/full.mp3 (one continuous recording,
// scenes found by matching each scene's narration) or voice/<sceneId>.mp3.
//
// Default mode keeps your script text and uses whisper only for the TIMING:
// script words are mapped onto whisper's timeline by character position, so
// small recognition mistakes (common for Nepali) never reach the subtitles.
// --raw            use whisper's own words instead of the script text
// --write-narration  per-scene recordings only: copy whisper's text into the
//                  project.json narration (when you recorded without a script)
//
// First run builds whisper.cpp into ./whisper.cpp and downloads the model from
// huggingface.co (one time; small = 466 MB, base = 142 MB, medium = 1.5 GB).
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {downloadWhisperModel, installWhisperCpp, toCaptions, transcribe} from '@remotion/install-whisper-cpp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WHISPER_DIR = path.join(ROOT, 'whisper.cpp');
const WHISPER_VERSION = '1.7.6';

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : d;
};
const model = opt('model', process.env.WHISPER_MODEL || 'small');

async function ensureWhisper() {
  await installWhisperCpp({to: WHISPER_DIR, version: WHISPER_VERSION, printOutput: false});
  const modelFile = path.join(WHISPER_DIR, `ggml-${model}.bin`);
  if (!fs.existsSync(modelFile)) {
    console.log(`Downloading whisper model "${model}" (one time)...`);
    try {
      await downloadWhisperModel({model, folder: WHISPER_DIR, printOutput: false});
    } catch (e) {
      console.error(`\nCould not download the model from huggingface.co: ${e.message}`);
      console.error('Allow huggingface.co (and its download CDN) in the environment network settings,');
      console.error(`or copy ggml-${model}.bin into ${WHISPER_DIR}/ manually.`);
      console.error('Offline fallback for scripted narration: npm run align -- <slug>');
      process.exit(2);
    }
  }
}

async function whisperWords(audioPath) {
  const wav = audioPath.replace(/\.[^.]+$/, '') + '.16k.tmp.wav';
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', audioPath, '-ar', '16000', '-ac', '1', wav]);
  try {
    const out = await transcribe({
      inputPath: wav,
      whisperPath: WHISPER_DIR,
      whisperCppVersion: WHISPER_VERSION,
      model,
      tokenLevelTimestamps: true,
      language: 'ne',
      splitOnWord: true,
      printOutput: false,
    });
    const {captions} = toCaptions({whisperCppOutput: out});
    return captions
      .map((c) => ({text: c.text.trim(), startMs: Math.round(c.startMs), endMs: Math.round(c.endMs)}))
      .filter((c) => c.text.length > 0);
  } finally {
    fs.rmSync(wav, {force: true});
  }
}

// Map script words onto whisper's time axis by relative character position.
function projectScript(scriptText, ww) {
  const sw = scriptText.split(/\s+/).filter(Boolean);
  if (ww.length === 0) return [];
  const wLen = ww.reduce((a, w) => a + w.text.length, 0);
  const sLen = sw.reduce((a, w) => a + w.length, 0);
  const timeAt = (frac) => {
    // frac in [0,1] of whisper characters -> ms
    let pos = frac * wLen;
    for (const w of ww) {
      if (pos <= w.text.length) return w.startMs + (w.endMs - w.startMs) * (pos / Math.max(1, w.text.length));
      pos -= w.text.length;
    }
    return ww[ww.length - 1].endMs;
  };
  let acc = 0;
  return sw.map((text) => {
    const a = acc / sLen;
    acc += text.length;
    const b = acc / sLen;
    return {text, startMs: Math.round(timeAt(a)), endMs: Math.round(timeAt(b))};
  });
}

async function main() {
  await ensureWhisper();
  const file = opt('file');
  if (file) {
    // just print a transcript (e.g. to draft project.json narration from your recording)
    const w = await whisperWords(path.resolve(file));
    console.log(w.map((x) => x.text).join(' '));
    if (flag('json')) console.log(JSON.stringify(w, null, 1));
    return;
  }
  const slug = args.find((a) => !a.startsWith('--') && a !== opt('model'));
  if (!slug) throw new Error('Usage: npm run transcribe -- <slug>');
  const projPath = path.join(ROOT, 'projects', slug, 'project.json');
  const proj = JSON.parse(fs.readFileSync(projPath, 'utf8'));
  const base = path.join(ROOT, 'public', 'projects', slug);
  fs.mkdirSync(path.join(base, 'words'), {recursive: true});

  const full = path.join(base, 'voice', 'full.mp3');
  if (fs.existsSync(full)) {
    // continuous voice-over: map the whole script (all scenes) onto whisper's timeline
    const ww = await whisperWords(full);
    console.log(`heard: "${ww.map((w) => w.text).join(' ')}"`);
    const scriptText = proj.scenes.map((s) => s.narration).join(' ');
    const sceneOf = proj.scenes.flatMap((s) => s.narration.split(/\s+/).filter(Boolean).map(() => s.id));
    const words = projectScript(scriptText, ww).map((w, i) => ({...w, scene: sceneOf[i]}));
    fs.writeFileSync(path.join(base, 'words', 'full.json'), JSON.stringify({source: `whisper-${model}`, words}, null, 1));
    console.log(`Transcription done: ${words.length} words over ${proj.scenes.length} scenes.`);
    return;
  }
  for (const s of proj.scenes) {
    const audio = path.join(base, 'voice', `${s.id}.mp3`);
    if (!fs.existsSync(audio)) throw new Error(`Missing ${audio} - run: npm run import-voice -- ${slug}`);
    const ww = await whisperWords(audio);
    const heard = ww.map((w) => w.text).join(' ');
    console.log(`${s.id}: heard "${heard}"`);
    if (flag('write-narration')) s.narration = heard;
    const words = flag('raw') || flag('write-narration') ? ww : projectScript(s.narration, ww);
    fs.writeFileSync(path.join(base, 'words', `${s.id}.json`), JSON.stringify({source: `whisper-${model}`, words}, null, 1));
  }
  if (flag('write-narration')) fs.writeFileSync(projPath, JSON.stringify(proj, null, 2) + '\n');
  console.log('Transcription done.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
