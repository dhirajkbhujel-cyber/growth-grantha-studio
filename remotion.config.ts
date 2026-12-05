// Remotion CLI config (studio + render). See README.md.
import {Config} from '@remotion/cli/config';
import fs from 'node:fs';

Config.setEntryPoint('src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709');
Config.setCrf(18);
Config.setAudioCodec('aac');
Config.setAudioBitrate('192k');
Config.setOverwriteOutput(true);
Config.setConcurrency(process.env.REMOTION_CONCURRENCY ? Number(process.env.REMOTION_CONCURRENCY) : null);

// Use a preinstalled Chrome Headless Shell when available (cloud sessions have one),
// otherwise Remotion downloads its own on first render.
const pwDir = '/opt/pw-browsers';
const preinstalled = fs.existsSync(pwDir)
  ? fs
      .readdirSync(pwDir)
      .filter((d) => d.startsWith('chromium_headless_shell-'))
      .sort()
      .reverse()
      .map((d) => `${pwDir}/${d}/chrome-headless-shell-linux64/chrome-headless-shell`)
  : [];
const candidates = [process.env.REMOTION_BROWSER_EXECUTABLE, ...preinstalled].filter(Boolean) as string[];
const browser = candidates.find((p) => fs.existsSync(p));
if (browser) {
  Config.setBrowserExecutable(browser);
}
