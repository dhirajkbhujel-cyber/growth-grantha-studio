#!/usr/bin/env python3
"""Offline word timing for your voice-over (no model, no network).

Maps the narration text in project.json onto the speech detected in the
recording:
  1. ffmpeg silencedetect finds speech regions (pauses split them).
  2. The script is split into phrases (at , । ? ! : and at scene ends).
  3. Hierarchical: scenes, then sentences, then phrases are matched to the
     speech regions by dynamic programming (each unit's speech duration should
     match its share of the script; cuts prefer long pauses). Words then get
     time proportional to their spoken length (pauses skipped).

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


SENTENCE_END = re.compile(r"[।!?]$")


def segment_dp(regions, units):
    """Split the speech regions (in order) into len(units) contiguous groups so each
    group's speech duration matches the unit's expected share (by spoken length),
    preferring to split at long pauses. Returns a list of region groups."""
    R, K = len(regions), len(units)
    w = [sum(weight(x["text"]) for x in u) for u in units]
    speech = [b - a for a, b in regions]
    total_w, total_s = sum(w), sum(speech)
    expect = [total_s * x / total_w for x in w]
    pre = [0.0]
    for d in speech:
        pre.append(pre[-1] + d)
    gap_after = [regions[i + 1][0] - regions[i][1] for i in range(R - 1)] + [0.0]
    INF = float("inf")
    best = [[INF] * (R + 1) for _ in range(K + 1)]
    back = [[0] * (R + 1) for _ in range(K + 1)]
    best[0][0] = 0.0
    for k in range(1, K + 1):
        for j in range(k, R - (K - k) + 1):
            for i in range(k - 1, j):
                if best[k - 1][i] == INF:
                    continue
                d = pre[j] - pre[i]
                cost = ((d - expect[k - 1]) / max(expect[k - 1], 0.3)) ** 2
                if k < K:
                    cost -= 1.5 * min(gap_after[j - 1], 1.2)  # reward cutting at a long pause
                c = best[k - 1][i] + cost
                if c < best[k][j]:
                    best[k][j], back[k][j] = c, i
    groups, j = [], R
    for k in range(K, 0, -1):
        i = back[k][j]
        groups.append(regions[i:j])
        j = i
    return groups[::-1]


def split_units(words, level):
    """level 0: scenes, 1: sentences (। ! ?), 2: phrases (, : ;)"""
    units, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        if level == 0:
            brk = bool(nxt and nxt["scene"] != w["scene"])
        elif level == 1:
            brk = bool(SENTENCE_END.search(w["text"]))
        else:
            brk = bool(PHRASE_END.search(w["text"]))
        if brk:
            units.append(cur)
            cur = []
    if cur:
        units.append(cur)
    return units


def align_level(words, regions, level):
    """scenes -> sentences -> phrases -> words (proportional, pauses skipped)."""
    if level >= 3:
        warp(words, regions)
        return "word"
    units = split_units(words, level)
    if len(units) == 1:
        return align_level(words, regions, level + 1)
    if len(regions) >= len(units):
        for u, g in zip(units, segment_dp(regions, units)):
            align_level(u, g, level + 1)
        return "dp"
    # fewer pauses than units at this level: try the next finer level, else spread
    return align_level(words, regions, level + 1) if level < 2 else (warp(words, regions) or "warp")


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
