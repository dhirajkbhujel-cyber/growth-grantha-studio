#!/usr/bin/env python3
"""Offline word timing for your voice-over (no model, no network).

Maps the narration text in project.json onto the speech detected in the
recording:
  1. ffmpeg silencedetect finds speech regions (pauses split them).
  2. The script is split into phrases (at , । ? ! : and at scene ends).
  3. Hierarchical: scenes are matched to the speech separated by the LONGEST
     pauses, then phrases inside each scene the same way, then words get time
     proportional to their spoken length (pauses skipped). Where a level has
     fewer pauses than units, words are spread over the speech time.

Usually within ~150-250 ms: fine for word-highlight captions. For exact timing
use whisper (npm run transcribe).

Usage: python3 scripts/align.py <slug>
Writes public/projects/<slug>/words/full.json (continuous voice-over) or
       public/projects/<slug>/words/<sceneId>.json (per-scene recordings).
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
    sil, start = [], None
    for line in r.stderr.splitlines():
        m = re.search(r"silence_start: (-?[\d.]+)", line)
        if m:
            start = max(0.0, float(m.group(1)))
        m = re.search(r"silence_end: ([\d.]+)", line)
        if m and start is not None:
            sil.append((start, float(m.group(1))))
            start = None
    if start is not None:
        sil.append((start, total))
    regions, t = [], 0.0
    for s, e in sil:
        if s - t > 0.05:
            regions.append([t, s])
        t = e
    if total - t > 0.05:
        regions.append([t, total])
    return regions or [[0.0, total]]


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


def warp(words, regions):
    """Spread words over speech time only (pauses skipped)."""
    speech = sum(b - a for a, b in regions)
    ws = [weight(w["text"]) for w in words]
    total = sum(ws)

    def at(frac):
        pos = frac * speech
        for a, b in regions:
            if pos <= b - a:
                return a + pos
            pos -= b - a
        return regions[-1][1]

    acc = 0.0
    for w, k in zip(words, ws):
        w["startMs"] = round(at(acc / total) * 1000)
        acc += k
        w["endMs"] = round(at(acc / total) * 1000)


def merge_to(regions, n):
    """Merge the shortest pauses until there are n regions. Returns groups of original regions."""
    groups = [[r] for r in regions]
    while len(groups) > n:
        gaps = [groups[i + 1][0][0] - groups[i][-1][1] for i in range(len(groups) - 1)]
        i = gaps.index(min(gaps))
        groups[i:i + 2] = [groups[i] + groups[i + 1]]
    return groups


def split_units(words, by_scene):
    units, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        brk = (nxt and nxt["scene"] != w["scene"]) if by_scene else bool(PHRASE_END.search(w["text"]))
        if brk:
            units.append(cur)
            cur = []
    if cur:
        units.append(cur)
    return units


def align_level(words, regions, level):
    """level 0: scenes -> level 1: phrases -> level 2: words (proportional)."""
    if level >= 2:
        warp(words, regions)
        return "word"
    units = split_units(words, by_scene=(level == 0))
    if len(units) == 1:
        return align_level(words, regions, level + 1)
    if len(regions) >= len(units):
        # the longest pauses separate the units (speakers pause most between sections)
        modes = [align_level(u, g, level + 1) for u, g in zip(units, merge_to(regions, len(units)))]
        return "scene" if level == 0 else ("phrase" if all(m != "warp" for m in modes) else "mixed")
    if level == 0:
        # fewer pauses than scenes: can't anchor scenes, try phrases over everything
        return align_level(words, regions, 1)
    warp(words, regions)
    return "warp"


def align(words, audio):
    """words: [{text, scene}] in spoken order. Fills startMs/endMs in place."""
    return align_level(words, speech_regions(audio), 0)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    a = ap.parse_args()
    proj = json.loads((ROOT / "projects" / a.slug / "project.json").read_text(encoding="utf-8"))
    base = ROOT / "public" / "projects" / a.slug
    (base / "words").mkdir(parents=True, exist_ok=True)
    full = base / "voice" / "full.mp3"
    if full.exists():
        words = [{"text": t, "scene": s["id"]} for s in proj["scenes"] for t in s["narration"].split()]
        mode = align(words, full)
        (base / "words" / "full.json").write_text(
            json.dumps({"source": f"align-{mode}", "words": words}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"aligned continuous voice-over: {len(words)} words, {len(proj['scenes'])} scenes ({mode})")
        return
    for s in proj["scenes"]:
        audio = base / "voice" / f"{s['id']}.mp3"
        if not audio.exists():
            sys.exit(f"Missing {audio}. Run: npm run import-voice -- {a.slug}")
        words = [{"text": t, "scene": s["id"]} for t in s["narration"].split()]
        mode = align(words, audio)
        for w in words:
            w.pop("scene")
        (base / "words" / f"{s['id']}.json").write_text(
            json.dumps({"source": f"align-{mode}", "words": words}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"aligned {s['id']}: {len(words)} words ({mode})")


if __name__ == "__main__":
    main()
