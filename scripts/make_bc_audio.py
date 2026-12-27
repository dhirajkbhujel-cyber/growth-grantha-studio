#!/usr/bin/env python3
"""Original score + sound design for "Business Clinic EP01" (projects/billing-clinic): low documentary
piano/pads, payment dings, paper movement, an exception tone at the missing invoice, satisfying match ticks in the
reconciliation, a near-silence at the turning point and a warm brand lift. All synthesised; voice-ducked.

  python3 scripts/make_bc_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("billing-clinic")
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


# music: curious investigation -> problem -> reconciliation -> pause -> system -> risk -> guidance -> brand
section([Am, F, C, G], S("b01"), S("b05"), 0.028, 1100, 0.026)
section([Dm, Am, E, Am], S("b05"), S("b06"), 0.026, 900, 0.018)
section([F, C, G, Am], S("b06"), S("b08"), 0.03, 1400, 0.034, per=6)
# b08 turning point: music drops away, one held note
bell(76, S("b08") + 0.2, 0.03, d=3)
section([C, G, Am, F], S("b09"), S("b11"), 0.03, 1400, 0.032)
section([Am, F, Dm, E], S("b11"), S("b14"), 0.026, 1000, 0.02)
section([F, C, G, C], S("b14"), S("b19"), 0.03, 1500, 0.034)
t = S("b19")
shimmer(t + 0.1, 0.045)
for i, n in enumerate([72, 76, 79, 84]):
    bell(n, t + 0.3 + i * 0.35, 0.04, d=3)
pad(C + [67, 72], t, END - t, 0.038, a=0.6, r=2.5, bright=1600)
piano(48, t, 0.05, d=5)
sub(36, t, 3.0, 0.05)

# sound design on spoken words
ding(W("b02", "आइसकेको", fallback=S("b02") + 0.8))
error(W("b03", "छुटेको", fallback=S("b03") + 1.0))
ding(W("b04", "ग्राहकहरूले", fallback=S("b04")) + 0.2, 0.035)
paper(W("b04", "लिएका", fallback=S("b04") + 2))
for wd in ("कुन", "Billing", "मिलाउने"):
    tt0 = W("b05", wd)
    if tt0:
        paper(tt0, 0.35, 0.04, -0.2)
for wd in ("Bank", "Sales", "Billing"):
    tt0 = W("b06", wd)
    if tt0:
        paper(tt0, 0.4, 0.045, 0.2)
r = W("b06", "Reconcile")
if r:
    for i in range(3):
        match(r + 0.25 + i * 0.22, 0.04, 84 + i * 3)
for i, wd in enumerate(("पहिचान", "Billing", "मिलायो")):
    tt0 = W("b07", wd)
    if tt0:
        match(tt0 + 0.1, 0.05, 79 + i * 5)
error(W("b08", "पुग्दैन", fallback=S("b08") + 1.2), 0.035)
for wd in ("Payment", "Sales", "Billing"):
    tt0 = W("b09", wd)
    if tt0:
        match(tt0 + 0.1, 0.035, 81)
s = W("b09", "System")
if s:
    shimmer(s, 0.03)
ding(W("b11", "तपाईंको", fallback=S("b11")), 0.03)
error(W("b12", "Tax", fallback=S("b12") + 2), 0.04)
sub(33, W("b13", "Fine", fallback=S("b13") + 1.5), 1.6, 0.05)
paper(W("b14", "सुनिश्चित", fallback=S("b14") + 3), 0.5, 0.05)
match(W("b14", "सुनिश्चित", fallback=S("b14") + 3) + 0.3, 0.05, 86)
for wd in ("Cash", "Bank", "QR"):
    tt0 = W("b15", wd)
    if tt0:
        match(tt0 + 0.05, 0.035, 84)
match(W("b17", "Accounting", fallback=S("b17") + 2), 0.05, 88)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-21)"), globals())
