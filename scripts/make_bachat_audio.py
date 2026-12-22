#!/usr/bin/env python3
"""Original score for "बुबाको २० लाख बचत" (projects/babuko-bachat): soft emotional piano + bansuri,
low strings, a few bell accents on the numbers. Everything is synthesised (no samples, no
third-party music). Reuses the instruments, voice ducking and mix of make_film_audio.py.

  python3 scripts/make_bachat_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("babuko-bachat")
SRC = (HERE / "make_film_audio.py").read_text()
exec(SRC[: SRC.index("# keys: D minor")], globals())
exec(SRC[SRC.index("def chords(") : SRC.index("def melody(")], globals())
BR = (HERE / "make_brand_audio.py").read_text()
exec(BR[BR.index("def pad(") : BR.index("def sub(")], globals())
exec(BR[BR.index("def reverb(") : BR.index("def reverb(") + BR[BR.index("def reverb(") :].index("\n\n\n")], globals())


from scipy.signal import fftconvolve


def W(sid, prefix, n=1, fallback=None):
    try:
        return T(sid, prefix, n)
    except Exception:
        return fallback


def flute_line(notes, t0, gain=0.05):
    t = t0
    for n, d in notes:
        if n is not None:
            flute(n, t, d * 1.05, gain, bend=0.03)
        t += d


# chords (A minor / C major): warm nostalgia -> worry -> clarity -> hope
Am, F, C, G, Dm, E = [45, 52, 57, 60], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 65], [40, 52, 56, 59]
BAR = 3.2
END = DUR - 0.2

# --- b01-b03 memory and dream: C G Am F, soft piano arps, bansuri phrase
t = S("b01")
for i, ch in enumerate([C, G, Am, F]):
    pad(ch, t + i * BAR, BAR + 1.2, 0.035, a=1.0, r=1.4, bright=1300)
arp([C, G, Am, F], t, BAR, 0.05, per=4)
flute_line([(76, 1.2), (79, 0.8), (77, 1.6), (None, 0.8), (76, 0.8), (74, 0.8), (72, 2.4)], t + 1.0, 0.045)
# --- b04-b05 time changes: darker Am Dm E Am, clock ticks, sparse low piano
t = S("b04")
for i, ch in enumerate([Am, Dm, E, Am]):
    pad(ch, t + i * BAR * 0.9, BAR * 0.9 + 1.0, 0.035, a=0.6, r=1.2, bright=900)
tick(t, S("b05"), every=0.6, gain=0.04)
for i in range(6):
    piano(45 if i % 2 == 0 else 52, t + i * 1.6, 0.05, d=3)
# the question: one held flute note, then a pause
tq = S("b05")
pad(Am, tq, S("b06") - tq, 0.03, a=1.5, r=1.0, bright=800)
flute(69, tq + 1.4, 2.6, 0.04, bend=0.04)
piano(57, W("b05", "किन", 1, tq + 4), 0.06, d=4)
# --- b06-b10 the numbers: gentle pulse in A minor, bell on each landed number
t = S("b06")
seq = [Am, F, C, G, Am, F, Dm, E]
for i, ch in enumerate(seq):
    pad(ch, t + i * BAR, BAR + 1.0, 0.03, a=0.8, r=1.0, bright=1100)
    for j in range(8):
        piano(ch[2] + 12 if j % 2 == 0 else ch[3] + 12, t + i * BAR + j * BAR / 8, 0.026, d=1.4, pan=0.15 * (-1) ** j)
for sid, w in (("b07", "४"), ("b07", "६"), ("b08", "८०"), ("b08", "खातामा"), ("b09", "आजको"), ("b10", "३८")):
    x = W(sid, w)
    if x is not None:
        bell(81, x + 0.8, 0.035, d=2.0)
# --- b11-b12 the term + plan: Dm F C, a little lift
t = S("b11")
for i, ch in enumerate([Dm, F, C, G, Am]):
    pad(ch, t + i * BAR, BAR + 1.0, 0.035, a=0.7, r=1.2, bright=1400)
arp([Dm, F, C, G, Am], t, BAR, 0.035, per=4)
# --- b13-b14 emotional climax: F C G Am with bansuri melody, strings swell
t = S("b13")
for i, ch in enumerate([F, C, G, Am, F, G]):
    pad(ch, t + i * BAR, BAR + 1.4, 0.045 + 0.004 * i, a=0.9, r=1.5, bright=1500 + 100 * i)
arp([F, C, G, Am, F, G], t, BAR, 0.05, per=4)
flute_line([(72, 0.8), (74, 0.8), (76, 1.6), (79, 1.2), (77, 0.8), (76, 1.6), (74, 0.8), (72, 0.8), (76, 2.4), (None, 0.6), (74, 1.0), (72, 2.6)], t + 0.4, 0.05)
# --- b15 brand: bells over C, pad to the end
t = S("b15")
shimmer(t + 0.1, 0.06)
for i, n in enumerate([72, 76, 79, 84]):
    bell(n, t + 0.3 + i * 0.35, 0.05, d=3)
pad(C + [67, 72], t, END - t, 0.04, a=0.6, r=3.0, bright=1600)
piano(48, t, 0.07, d=6)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-19)"), globals())
