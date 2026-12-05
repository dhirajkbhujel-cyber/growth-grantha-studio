#!/usr/bin/env python3
"""Offline word timing (no model, no network).

Spreads the scene's narration words over the detected speech in its audio:
  1. ffmpeg silencedetect finds speech regions.
  2. If the number of regions equals the number of phrases (split on , । ? ! :),
     each phrase is mapped onto its region; otherwise one span is used.
  3. Inside a span, words get time proportional to their length (in Unicode
     letters, matras count less).

Accuracy is usually within ~150 ms - good enough for word-highlight subtitles.
For exact timing use the edge voice (built-in word boundaries) or whisper.

Usage: python3 scripts/align.py <slug> [--only <sceneId>] [--force]
"""
import argparse
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHRASE_END = re.compile(r"[,，।!?:;]$")


def duration(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def speech_regions(path, noise_db=-35, min_sil=0.14):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af",
                        f"silencedetect=noise={noise_db}dB:d={min_sil}", "-f", "null", "-"],
                       capture_output=True, text=True)
    total = duration(path)
    sil = []
    start = None
    for line in r.stderr.splitlines():
        m = re.search(r"silence_start: ([\d.]+)", line)
        if m:
            start = float(m.group(1))
        m = re.search(r"silence_end: ([\d.]+)", line)
        if m and start is not None:
            sil.append((start, float(m.group(1))))
            start = None
    if start is not None:
        sil.append((start, total))
    regions, t = [], 0.0
    for s, e in sil:
        if s - t > 0.05:
            regions.append((t, s))
        t = e
    if total - t > 0.05:
        regions.append((t, total))
    return regions or [(0.0, total)]


def weight(word):
    w = 0.0
    for ch in word:
        cat = unicodedata.category(ch)
        if cat.startswith("L"):
            w += 1.0
        elif cat in ("Mn", "Mc"):
            w += 0.45  # matras / virama
        elif cat == "Nd":
            w += 1.2
    return max(w, 0.8)


def distribute(words, t0, t1):
    ws = [weight(w) for w in words]
    total = sum(ws)
    out, t = [], t0
    for w, k in zip(words, ws):
        d = (t1 - t0) * k / total
        out.append({"text": w, "startMs": round(t * 1000), "endMs": round((t + d) * 1000)})
        t += d
    return out


def align_scene(text, audio):
    words = text.split()
    phrases, cur = [], []
    for w in words:
        cur.append(w)
        if PHRASE_END.search(w):
            phrases.append(cur)
            cur = []
    if cur:
        phrases.append(cur)
    regions = speech_regions(audio)
    if len(regions) == len(phrases):
        res = []
        for ph, (a, b) in zip(phrases, regions):
            res += distribute(ph, a, b)
        return res, "phrase"
    return distribute(words, regions[0][0], regions[-1][1]), "span"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--only")
    ap.add_argument("--force", action="store_true", help="overwrite existing (edge/whisper) timings")
    a = ap.parse_args()
    proj = json.loads((ROOT / "projects" / a.slug / "project.json").read_text(encoding="utf-8"))
    base = ROOT / "public" / "projects" / a.slug
    (base / "words").mkdir(parents=True, exist_ok=True)
    for s in proj["scenes"]:
        if a.only and s["id"] != a.only:
            continue
        audio = base / "voice" / f"{s['id']}.mp3"
        out = base / "words" / f"{s['id']}.json"
        if not audio.exists():
            sys.exit(f"Missing {audio}. Run: npm run voice -- {a.slug}")
        if out.exists() and not a.force:
            print(f"skip {s['id']} (has {json.loads(out.read_text())['source']} timings; --force to redo)")
            continue
        words, mode = align_scene(s["narration"], audio)
        out.write_text(json.dumps({"source": f"align-{mode}", "words": words}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"aligned {s['id']}: {len(words)} words ({mode})")


if __name__ == "__main__":
    main()
