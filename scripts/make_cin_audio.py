#!/usr/bin/env python3
"""Original score + sound design for "Ticket Rs. 400, Popcorn Rs. 500" (projects/cinema-popcorn): light, curious
piano + pads, popcorn pops, ticket/cash/ding hits on the numbers, a lightbulb shimmer on the Financial Funda and the
business lesson, warm brand lift. All synthesised; voice-ducked.

  python3 scripts/make_cin_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("cinema-popcorn")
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


section([C, G, Am, F], S("p01"), S("p05"), 0.028, 1500, 0.034)
section([F, C, G, Am], S("p05"), S("p11"), 0.027, 1300, 0.03)
section([Am, F, C, G], S("p11"), S("p13"), 0.027, 1200, 0.026)
section([C, Am, F, G], S("p13"), S("p20"), 0.028, 1400, 0.032)
section([F, C, G, C], S("p20"), S("p22"), 0.031, 1600, 0.036)
t = S("p22")
shimmer(t + 0.1, 0.045)
for i, n in enumerate([72, 76, 79, 84]):
    bell(n, t + 0.3 + i * 0.35, 0.04, d=3)
pad(C + [67, 72], t, END - t, 0.038, a=0.6, r=2.5, bright=1600)
piano(48, t, 0.05, d=5)
sub(36, t, 3.0, 0.05)

# sound design on spoken words
paper(W("p01", "टिकटको", fallback=S("p01") + 0.8), 0.35, 0.05)
match(W("p01", "४००", fallback=S("p01") + 1.3), 0.05, 84)
popcorn(W("p02", "पपकर्नको", fallback=S("p02") + 0.6), 9, 1.0, 0.06)
error(W("p02", "५००", fallback=S("p02") + 1.5), 0.035)
whoosh(W("p03", "किन", fallback=S("p03") + 0.4), 0.6, 0.05)
shimmer(W("p04", "रोचक", fallback=S("p04") + 1.0), 0.04)  # lightbulb
for wd in ("निर्माता", "वितरकलाई", "जान्छ"):
    tt0 = W("p06", wd)
    if tt0:
        match(tt0 + 0.05, 0.04, 81)
popcorn(S("p07") + 0.2, 6, 0.8, 0.04)
ding(W("p07", "अधिकांश", fallback=S("p07") + 1.5), 0.04)
match(W("p08", "२००", fallback=S("p08") + 2.5), 0.05, 84)
paper(W("p09", "बेच्दा", fallback=S("p09") + 2), 0.35, 0.04)
ding(W("p09", "४२०", fallback=S("p09") + 3), 0.05)
for i, wd in enumerate(("Financial", "Contribution")):
    tt0 = W("p10", wd)
    if tt0:
        match(tt0 + 0.1, 0.045, 79 + 5 * i)
error(W("p11", "विकल्प", fallback=S("p11") + 3), 0.03)
boom(W("p12", "Captive", fallback=S("p12") + 0.5), 0.12, d=1.6)
shimmer(S("p13") + 0.2, 0.04)  # business lesson lightbulb
for wd in ("आकर्षित", "बढाउन"):
    tt0 = W("p15", wd)
    if tt0:
        match(tt0 + 0.05, 0.04, 86)
error(W("p16", "मात्र", fallback=S("p16") + 3), 0.03)
for i, wd in enumerate(("आकर्षित", "सञ्चालन", "बढाइरहेको")):
    tt0 = W("p17", wd)
    if tt0:
        match(tt0 + 0.05, 0.04, 79 + 4 * i)
whoosh(W("p18", "नाफा", fallback=S("p18") + 3), 0.6, 0.04)
for wd in ("बुझ्न", "निर्णय", "नाफा"):
    tt0 = W("p20", wd)
    if tt0:
        match(tt0 + 0.05, 0.035, 84)
ding(W("p21", "Follow", fallback=S("p21") + 4), 0.04)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-21)"), globals())
