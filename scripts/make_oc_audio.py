#!/usr/bin/env python3
"""Original score + sound design for "1 crore: where to invest?" (projects/one-crore): light corporate piano + pads,
a cash shimmer on the crore, a chime per option, green ticks on the pros and a soft warning tone on each risk,
a thinking pause on the big question, warm brand lift. All synthesised; voice-ducked.

  python3 scripts/make_oc_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("one-crore")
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


section([C, G, Am, F], S("k01"), S("k11"), 0.028, 1400, 0.032)
section([Am, F, Dm, E], S("k11"), S("k13"), 0.025, 1000, 0.02)
section([F, C, G, C], S("k13"), S("k15"), 0.031, 1600, 0.036)
t = S("k15")
shimmer(t + 0.1, 0.045)
for i, n in enumerate([72, 76, 79, 84]):
    bell(n, t + 0.3 + i * 0.35, 0.04, d=3)
pad(C + [67, 72], t, END - t, 0.038, a=0.6, r=2.5, bright=1600)
piano(48, t, 0.05, d=5)
sub(36, t, 3.0, 0.05)

shimmer(W("k01", "एक", fallback=S("k01") + 1.5), 0.05)
ding(W("k01", "करोड", fallback=S("k01") + 2), 0.045)
whoosh(W("k02", "कहाँ", fallback=S("k02") + 0.5), 0.6, 0.045)
for sid, n in (("k03", 79), ("k05", 81), ("k07", 84), ("k09", 86)):
    bell(n, S(sid) + 0.15, 0.04, d=2, bus=sfx)
for sid, ws in (("k04", ("बढ्न", "भाडाबाट", "बेच्न")), ("k06", ("Dividend", "Capital", "घट्दा")),
                ("k08", ("उच्च", "विस्तारको", "समय")), ("k10", ("तुलनात्मक", "स्थिर", "मुद्रास्फीतिका"))):
    for i, wd in enumerate(ws):
        tt0 = W(sid, wd)
        if tt0:
            (error(tt0 + 0.05, 0.035) if i == 2 else match(tt0 + 0.05, 0.04, 84 + 2 * i))
paper(S("k11") + 0.1, 0.4, 0.04)
for wd in ("लक्ष्य", "जोखिम", "नगद", "अवधिमा"):
    tt0 = W("k12", wd)
    if tt0:
        match(tt0 + 0.05, 0.04, 81)
boom(W("k13", "सुरक्षा", fallback=S("k13") + 2), 0.09, d=1.4)
ding(W("k14", "कहाँ", fallback=S("k14") + 2), 0.04)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-21)"), globals())
