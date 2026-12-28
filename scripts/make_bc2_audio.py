#!/usr/bin/env python3
"""Original score + sound design for "Business Clinic EP02" (projects/brand-cashflow): low documentary
piano/pads, shop ambience, payment dings, a hollow drawer + near-silence at the contradiction,
analysis ticks, a deep lock/thud for "cash locked in inventory" (WOW), a slowing pulse for working-capital pressure and a warm brand lift. All synthesised; voice-ducked.

  python3 scripts/make_bc2_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("brand-cashflow")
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


# music: problem -> normal business -> contradiction (drop) -> investigation -> discovery -> WOW -> principle -> service -> brand
shop(0, S("c05"), 0.018)
section([Am, F, C, G], S("c01"), S("c04"), 0.028, 1200, 0.028)
bell(69, S("c04") + 0.15, 0.025, d=3)  # contradiction: music drops away
section([Dm, Am, E, Am], S("c05"), S("c06"), 0.027, 1100, 0.026, per=6)
bell(76, S("c06") + 0.2, 0.03, d=3)  # discovery: near-silence, one note
section([Am, Dm, E, Am], S("c07"), S("c10"), 0.026, 950, 0.02)
section([F, C, G, Am], S("c10"), S("c13"), 0.029, 1300, 0.03)
section([C, G, Am, F], S("c13"), S("c19"), 0.031, 1500, 0.034)
t = S("c19")
shimmer(t + 0.1, 0.045)
for i, n in enumerate([72, 76, 79, 84]):
    bell(n, t + 0.3 + i * 0.35, 0.04, d=3)
pad(C + [67, 72], t, END - t, 0.038, a=0.6, r=2.5, bright=1600)
piano(48, t, 0.05, d=5)
sub(36, t, 3.0, 0.05)

# sound design on spoken words
for i, wd in enumerate(("दसवटा", "Brand")):
    tt0 = W("c02", wd)
    if tt0:
        match(tt0 + 0.1, 0.035, 79 + 5 * i)
ding(W("c03", "बिक्री", fallback=S("c03") + 1.2), 0.045)
paper(W("c03", "पसलमा", fallback=S("c03") + 2.5), 0.4, 0.04)
put(sfx, lp(noise(0.25), 500) * env(0.25, 0.005, 0.2), W("c04", "Cash", fallback=S("c04") + 1), 0.09)  # hollow drawer
error(W("c04", "समस्या", fallback=S("c04") + 1.6), 0.035)
for wd in ("Sales", "Profit", "Turnover", "Holding"):
    tt0 = W("c05", wd)
    if tt0:
        match(tt0 + 0.05, 0.04, 81)
paper(S("c05") + 0.2, 0.45, 0.045)
whoosh(W("c06", "रोचक", fallback=S("c06") + 0.8), 0.7, 0.06)
error(W("c07", "कम", fallback=S("c07") + 1.4), 0.035)
match(W("c07", "Margin", fallback=S("c07") + 1), 0.04, 86)
lock(W("c08", "अड्किरहेको", fallback=S("c08") + 3.0), 0.07)
riser(W("c08", "अड्किरहेको", fallback=S("c08") + 3.0), 1.4, 0.05)
for k in range(5):  # slowing heartbeat-like pulse under working capital pressure
    drum(S("c09") + 0.3 + k * (0.55 + 0.12 * k), 0.12, f0=70, d=0.5)
tick(S("c11"), S("c11") + 3.0, 0.5, 0.03)
for wd in ("Profitability", "Inventory", "आधारमा", "Financial"):
    tt0 = W("c12", wd)
    if tt0:
        match(tt0 + 0.05, 0.035, 84)
paper(S("c13") + 0.3, 0.45, 0.04)
ding(W("c14", "ग्राहक", fallback=S("c14") + 1), 0.03)
whoosh(S("c16") + 0.1, 0.7, 0.05)
shimmer(W("c18", "सहयोग", fallback=S("c18") + 3), 0.03)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-21)"), globals())
