#!/usr/bin/env python3
"""Score for "How do stock brokers make money?" (projects/stock-broker): very quiet corporate piano bed (brief: subtle music),
cash ticks on commission and revenue, a drop on the slow market, a low tone on the loss, ticks on the 4 risks."""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("stock-broker")
SRC = (HERE / "make_film_audio.py").read_text()
exec(SRC[: SRC.index("# keys: D minor")], globals())
exec(SRC[SRC.index("def chords(") : SRC.index("def melody(")], globals())
BR = (HERE / "make_brand_audio.py").read_text()
exec(BR[BR.index("def pad(") : BR.index("def sub(")], globals())
exec(BR[BR.index("def sub(") : BR.index("def progression(")], globals())
exec(BR[BR.index("def reverb(") : BR.index("def reverb(") + BR[BR.index("def reverb(") :].index("\n\n\n")], globals())


from scipy.signal import fftconvolve


def W(sid, prefix, n=1, fallback=None):
    try:
        return T(sid, prefix, n)
    except Exception:
        return fallback


def ding(t0, gain=0.06):  # payment-received notification
    bell(88, t0, gain, d=1.6, pan=0.2, bus=sfx)
    bell(93, t0 + 0.11, gain * 0.9, d=2.0, pan=0.2, bus=sfx)


def paper(t0, d=0.45, gain=0.05, pan=0.0):  # paper slide / page turn
    n = bp(noise(d), 1800, 7000) * env(d, 0.04, 0.25)
    put(sfx, n, t0, gain, pan)


def error(t0, gain=0.05):  # soft exception tone
    for i, n in enumerate([64, 61]):
        x = saw_voice(hz(n), 0.18)
        put(sfx, lp(x, 1600) * env(0.18, 0.01, 0.08), t0 + i * 0.17, gain)


def match(t0, gain=0.045, n=84):  # small satisfying check tick
    bell(n, t0, gain, d=0.8, bus=sfx)
    put(sfx, hp(noise(0.03), 3000) * env(0.03, 0.002, 0.02), t0, gain * 0.8)


Am, F, C, G, Dm, E = [45, 52, 57, 60], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 65], [40, 52, 56, 59]
BAR = 2.6
END = DUR - 0.2


def section(seq, t0, t1, gain=0.03, bright=1300, arp_g=0.03, per=4):
    i = 0
    while t0 + i * BAR < t1 - 0.4:
        ch = seq[i % len(seq)]
        d = min(BAR, t1 - (t0 + i * BAR))
        pad(ch, t0 + i * BAR, d + 0.9, gain, a=0.7, r=0.9, bright=bright)
        if arp_g:
            arp([ch], t0 + i * BAR, BAR, arp_g, per=per)
        i += 1


def shop(t0, d, gain=0.02):  # soft shop/room ambience: filtered noise bed
    n = lp(noise(d), 900) * env(d, 1.0, 1.0)
    put(amb, n, t0, gain)


def lock(t0, gain=0.08):  # metal latch + low thud
    put(sfx, bp(noise(0.06), 2000, 6000) * env(0.06, 0.001, 0.05), t0, gain)
    boom(t0 + 0.05, gain * 2.2, d=2.0)


def popcorn(t0, n=7, spread=0.9, gain=0.05):  # little pops
    import random
    rnd = random.Random(int(t0 * 100))
    for _ in range(n):
        t = t0 + rnd.random() * spread
        x = bp(noise(0.035), 1200, 5000) * env(0.035, 0.001, 0.03)
        put(sfx, x, t, gain * (0.6 + 0.6 * rnd.random()), rnd.uniform(-0.4, 0.4))


section([C, G, Am, F], S("b01"), S("b10"), 0.02, 1300, 0.018)
section([Am, F, Dm, E], S("b10"), S("b14"), 0.018, 1000, 0.012)
section([F, C, G, C], S("b14"), S("b18"), 0.02, 1400, 0.016)
t = S("b18")
for i, n in enumerate([76, 79, 84]):
    bell(n, t + 0.3 + i * 0.3, 0.03, d=2.5)
pad(C + [67], t, END - t, 0.025, a=0.6, r=2.5, bright=1400)

ding(W("b01", "कमिसन", fallback=S("b01") + 5), 0.04)
whoosh(W("b02", "सधैं", fallback=S("b02") + 1.5), 0.4, 0.035)
shimmer(W("b03", "०.२४", fallback=S("b03") + 3), 0.035)
paper(W("b04", "NEPSE", fallback=S("b04") + 4), 0.35, 0.035)
whoosh(W("b05", "Off-season", fallback=S("b05") + 3), 0.4, 0.035)
for wd, n in (("१०", 81), ("०.२४", 83), ("२०", 85)):
    tt0 = W("b07", wd)
    if tt0: match(tt0 + 0.05, 0.04, n)
ding(W("b08", "४८", fallback=S("b08") + 1.5), 0.045)
match(W("b09", "३३", fallback=S("b09") + 2.7), 0.045, 88)
error(W("b10", "झर्‍यो", fallback=S("b10") + 2.4), 0.035)
paper(W("b11", "९", fallback=S("b11") + 1), 0.3, 0.035)
boom(W("b12", "घाटा", fallback=S("b12") + 3.3), 0.07, d=1.2)
for wd in ("ग्राहकले", "Settlement", "बैंकको", "नियामकीय"):
    tt0 = W("b13", wd)
    if tt0: match(tt0 + 0.05, 0.035, 79)
shimmer(W("b15", "टिकाउन", fallback=S("b15") + 3), 0.035)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-27)"), globals())
