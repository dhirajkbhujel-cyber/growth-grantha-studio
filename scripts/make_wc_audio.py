#!/usr/bin/env python3
"""Original score + sound design for "Working Capital Loan" (projects/working-capital): calm corporate piano + pads,
calendar ticks on the day counts, a tension tone on the 60-day funding gap, calculator ticks, a lightbulb on the 3 tips,
falling ticks on "lower" benefits, warm brand lift. All synthesised; voice-ducked.

  python3 scripts/make_wc_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("working-capital")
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


section([C, G, Am, F], S("w01"), S("w06"), 0.028, 1300, 0.03)
section([Am, F, Dm, E], S("w06"), S("w08"), 0.026, 1000, 0.022)
section([F, C, G, Am], S("w08"), S("w10"), 0.028, 1300, 0.03)
section([C, G, Am, F], S("w10"), S("w15"), 0.03, 1500, 0.034)
section([Am, F, C, G], S("w15"), S("w18"), 0.027, 1200, 0.026)
section([F, C, G, C], S("w18"), S("w20"), 0.031, 1600, 0.036)
t = S("w20")
shimmer(t + 0.1, 0.045)
for i, n in enumerate([72, 76, 79, 84]):
    bell(n, t + 0.3 + i * 0.35, 0.04, d=3)
pad(C + [67, 72], t, END - t, 0.038, a=0.6, r=2.5, bright=1600)
piano(48, t, 0.05, d=5)
sub(36, t, 3.0, 0.05)

error(W("w01", "Loan", fallback=S("w01") + 2), 0.03)
shimmer(W("w02", "Working", fallback=S("w02") + 1.5), 0.035)
paper(W("w04", "Supplier", fallback=S("w04")), 0.4, 0.04)
match(W("w04", "१५", fallback=S("w04") + 2), 0.045, 84)
for wd in ("सामान", "ग्राहकबाट", "लाग्छ"):
    tt0 = W("w05", wd)
    if tt0:
        match(tt0 + 0.05, 0.04, 81)
error(W("w06", "१५औं", fallback=S("w06") + 2), 0.03)
ding(W("w06", "७५औं", fallback=S("w06") + 4), 0.035)
boom(W("w06", "प्राप्त", fallback=S("w06") + 5), 0.1, d=1.6)
ding(W("w07", "Cash", fallback=S("w07") + 1.5), 0.045)
tick(S("w08") + 0.2, S("w08") + 3.0, 0.35, 0.03)
ding(W("w08", "सञ्चालन", fallback=S("w08") + 4), 0.045)
match(W("w09", "Loan", fallback=S("w09") + 3.5), 0.045, 86)
shimmer(W("w10", "तीनवटा", fallback=S("w10") + 1), 0.04)
for sid in ("w11", "w12", "w13"):
    match(S(sid) + 0.15, 0.05, 84)
for i, wd in enumerate(("यसले", "आवश्यकता", "ब्याज")):
    tt0 = W("w14", wd)
    if tt0:
        match(tt0 + 0.05, 0.04, 86 - 4 * i)
match(W("w15", "याद", fallback=S("w15")), 0.04, 84)
error(W("w15", "निरन्तर", fallback=S("w15") + 3), 0.035)
whoosh(W("w16", "होइनन्", fallback=S("w16") + 1), 0.6, 0.045)
ding(W("w17", "Cash", fallback=S("w17") + 1.5), 0.035)
match(W("w19", "सही", fallback=S("w19")), 0.04, 86)
error(W("w19", "गलत", fallback=S("w19") + 3), 0.03)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-21)"), globals())
