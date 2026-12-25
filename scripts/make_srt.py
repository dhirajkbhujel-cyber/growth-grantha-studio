#!/usr/bin/env python3
"""Subtitle file (.srt) from the timeline the video was rendered with (same word timing as the burned-in subtitles).

Usage: python3 scripts/make_srt.py <slug> [max_words_per_line]  -> out/<slug>/<slug>.srt
Lines break at , । ? ! and after max_words (default 9).
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
slug = sys.argv[1]
maxw = int(sys.argv[2]) if len(sys.argv) > 2 else 9
tl = json.load(open(ROOT / f'public/projects/{slug}/timeline.json'))
fps = tl.get('fps', 30)

words = []
for s in tl['scenes']:
    off = s['from'] / fps * 1000
    for w in s['words']:
        words.append((w['text'], w['startMs'] + off, w['endMs'] + off))

lines, cur = [], []
for w in words:
    cur.append(w)
    if w[0][-1:] in ',।?!' or len(cur) >= maxw:
        lines.append(cur)
        cur = []
if cur:
    lines.append(cur)


def ts(ms):
    ms = max(0, int(round(ms)))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


out = []
for i, ln in enumerate(lines):
    end = ln[-1][2] + 300
    if i + 1 < len(lines):
        end = min(end, lines[i + 1][0][1] - 20)
    out.append(f'{i + 1}\n{ts(ln[0][1])} --> {ts(end)}\n{" ".join(w[0] for w in ln)}\n')
dst = ROOT / f'out/{slug}/{slug}.srt'
dst.parent.mkdir(parents=True, exist_ok=True)
dst.write_text('\n'.join(out), encoding='utf-8')
print(f'{len(out)} cues -> {dst}')
