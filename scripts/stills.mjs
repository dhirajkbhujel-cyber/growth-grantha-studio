// Render several key-frame stills from one bundle (fast frame checks before a full render).
//   node scripts/stills.mjs <slug> <frame,frame,...> [Reels|YouTube]  -> out/stills/<slug>/f<N>.png + sheet.png
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'child_process';
import fs from 'fs';
import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [slug, list, comp = 'Reels'] = process.argv.slice(2);
if (!slug || !list) throw new Error('usage: node scripts/stills.mjs <slug> <frame,frame,...> [Reels|YouTube]');
const frames = list.split(',').map(Number);
const outDir = path.join(root, 'out/stills', slug);
fs.mkdirSync(outDir, {recursive: true});
const pw = '/opt/pw-browsers';
const shell = fs.existsSync(pw) ? fs.readdirSync(pw).find((d) => d.startsWith('chromium_headless_shell-')) : null;
const browserExecutable = shell ? path.join(pw, shell, 'chrome-headless-shell-linux64', 'chrome-headless-shell') : undefined;
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), outDir: path.join(root, '.cache/stillbundle'), publicDir: path.join(root, 'public')});
const inputProps = {slug};
const composition = await selectComposition({serveUrl, id: comp, inputProps, browserExecutable});
const files = frames.map((f) => path.join(outDir, `f${String(f).padStart(4, '0')}.png`));
await Promise.all(frames.map((frame, i) => renderStill({serveUrl, composition, frame, inputProps, output: files[i], scale: 0.5, browserExecutable, imageFormat: 'png'})));
// contact sheet (5 per row)
execFileSync('ffmpeg', ['-v', 'error', '-y', ...files.flatMap((f) => ['-i', f]), '-filter_complex', `${files.map((_, i) => `[${i}:v]`).join('')}xstack=inputs=${files.length}:layout=${files.map((_, i) => `${(i % 5) === 0 ? '0' : Array.from({length: i % 5}, () => 'w0').join('+')}_${Math.floor(i / 5) === 0 ? '0' : Array.from({length: Math.floor(i / 5)}, () => 'h0').join('+')}`).join('|')}:fill=white`, path.join(outDir, 'sheet.png')]);
console.log(`stills -> ${outDir} (sheet.png)`);
