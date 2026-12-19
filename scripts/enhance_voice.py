#!/usr/bin/env python3
"""Make the recorded voice-over loud and clear while keeping it natural.

  python3 scripts/enhance_voice.py <slug> [--strength gentle|normal|strong|creator|premium]

For every public/projects/<slug>/voice/*.mp3 it keeps the untouched import as
<name>.raw.mp3 (so it can always be redone) and writes an enhanced <name>.mp3:

  1. highpass 80 Hz          - rumble / handling noise out
  2. light noise reduction   - only when the recording has an audible noise floor
  3. EQ                      - less boom/mud (~220 Hz), more presence (~3 kHz) = clarity
  4. de-esser                - tames sharp "s/sh" after the presence boost
  5. gentle compression      - evens soft and loud words (2.5:1, slow-ish attack keeps it natural)
  6. loudness                - two-pass loudnorm to -16 LUFS, true peak -1.5 dB

No time-shifting filters: word timings stay valid, no re-alignment needed.
"""
import argparse
import json
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STRENGTH = {  # (mud cut dB, presence boost dB, comp ratio)
    "gentle": (-2.0, 2.0, 2.0),
    "normal": (-3.0, 3.0, 2.5),
    "strong": (-4.0, 4.5, 3.2),
    "creator": (0, 0, 0),  # own chain below: warm, bold, close-mic "content creator" sound
    "premium": (0, 0, 0),  # own chain below: deep, bold "brand film / trailer" narration
}
TARGET = {"creator": (-14, 7), "premium": (-14, 5)}  # (LUFS, LRA); others -16 / 11


def creator_chain(denoise: bool) -> str:
    """Keeps chest/body (no mud cut, which thins the voice), adds clarity + air, two-stage
    compression (level, then peaks) so every word sits forward like a creator's mic."""
    parts = ["highpass=f=70:p=2"]
    if denoise:
        parts.append("afftdn=nr=6:nf=-50:tn=1")
    parts += [
        "equalizer=f=120:t=q:w=0.9:g=2.5",
        "equalizer=f=320:t=q:w=1.2:g=-1.5",
        "equalizer=f=2800:t=q:w=1.3:g=2",
        "equalizer=f=10500:t=q:w=1.4:g=2",
        "deesser=i=0.3:m=0.5:f=0.5",
        "acompressor=threshold=-22dB:ratio=2.5:attack=15:release=140:knee=6:makeup=2",
        "acompressor=threshold=-12dB:ratio=4:attack=3:release=60:knee=3",
    ]
    return ",".join(parts)


def premium_chain(denoise: bool) -> str:
    """Brand-film narrator: more chest and weight, de-mud, forward presence, silky air, harmonic
    excitement, heavier two-stage compression + soft clip (dense, bold), and a very short room
    so the voice sounds expensive instead of dry. Still the user's own voice: no pitch or tempo change."""
    parts = ["highpass=f=65:p=2"]
    if denoise:
        parts.append("afftdn=nr=6:nf=-50:tn=1")
    parts += [
        "bass=g=4:f=130:w=0.7",
        "equalizer=f=330:t=q:w=1.3:g=-2.5",
        "equalizer=f=900:t=q:w=1.5:g=-1",
        "equalizer=f=3300:t=q:w=1.2:g=3",
        "treble=g=3.5:f=9500:w=0.6",
        "deesser=i=0.4:m=0.5:f=0.5",
        "acompressor=threshold=-26dB:ratio=3:attack=10:release=120:knee=6:makeup=3",
        "acompressor=threshold=-14dB:ratio=5:attack=2:release=50:knee=3",
        "aexciter=amount=1.2:drive=5:blend=0:freq=2800:ceil=16000",
        "asoftclip=type=tanh:threshold=0.9",
        "aecho=1.0:0.9:23|41|67:0.07|0.05|0.03",
    ]
    return ",".join(parts)


def run(*args, capture=False):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *args], check=True, capture_output=capture, text=True)


def noise_floor_db(src: Path) -> float:
    """RMS of the quietest 10% of 50 ms windows."""
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", str(src), "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
    import array
    import math
    a = array.array("h", out)
    win = 800
    rms = sorted(math.sqrt(sum(v * v for v in a[i:i + win]) / win) / 32768 + 1e-9 for i in range(0, len(a) - win, win))
    return 20 * math.log10(rms[len(rms) // 10]) if rms else -90.0


def chain(strength: str, denoise: bool) -> str:
    if strength == "creator":
        return creator_chain(denoise)
    if strength == "premium":
        return premium_chain(denoise)
    mud, pres, ratio = STRENGTH[strength]
    parts = ["highpass=f=80:p=2"]
    if denoise:
        parts.append("afftdn=nr=10:nf=-50:tn=1")
    parts += [
        f"equalizer=f=220:t=q:w=1.0:g={mud}",
        f"equalizer=f=3200:t=q:w=1.1:g={pres}",
        "equalizer=f=7500:t=q:w=1.6:g=-1.5",
        "deesser=i=0.35:m=0.5:f=0.5",
        f"acompressor=threshold=-24dB:ratio={ratio}:attack=12:release=180:knee=6:makeup=1",
    ]
    return ",".join(parts)


def enhance(raw: Path, dst: Path, strength: str):
    nf = noise_floor_db(raw)
    base = chain(strength, denoise=nf > -60)
    I, LRA = TARGET.get(strength, (-16, 11))
    m = run("-i", str(raw), "-af", base + f",loudnorm=I={I}:TP=-1.5:LRA={LRA}:print_format=json", "-f", "null", "-", capture=True).stderr
    j = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", m, re.S).group(0))
    ln = (f"loudnorm=I={I}:TP=-1.5:LRA={LRA}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:"
          f"measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    tmp = dst.with_name(dst.stem + ".tmp.mp3")
    run("-loglevel", "error", "-i", str(raw), "-af", f"{base},{ln}", "-ar", "44100", "-ac", "1", "-c:a", "libmp3lame", "-q:a", "2", str(tmp))
    tmp.replace(dst)
    print(f"  {dst.name}: noise floor {nf:.0f} dB{' (denoised)' if nf > -60 else ''}, {j['input_i']} -> {I} LUFS")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--strength", default="normal", choices=list(STRENGTH))
    a = ap.parse_args()
    vdir = ROOT / "public" / "projects" / a.slug / "voice"
    files = [p for p in sorted(vdir.glob("*.mp3")) if not p.name.endswith(".raw.mp3")]
    if not files:
        raise SystemExit(f"No imported voice in {vdir}. Run: npm run import-voice -- {a.slug}")
    print(f"Enhancing voice ({a.strength}):")
    for f in files:
        raw = f.with_name(f.stem + ".raw.mp3")
        if not raw.exists():
            shutil.copy2(f, raw)
        enhance(raw, f, a.strength)


if __name__ == "__main__":
    main()
