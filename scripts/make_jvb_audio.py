#!/usr/bin/env python3
"""Original score for "Job vs Business" (projects/job-vs-business): calm piano + pads,
tension under the struggle, a quiet pause on the "what if it fails" line, confident ending. Everything is synthesised (no samples, no
third-party music). Reuses the instruments, voice ducking and mix of make_film_audio.py.

  python3 scripts/make_jvb_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("job-vs-business")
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



Am, F, C, G, Dm, E = [45, 52, 57, 60], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 65], [40, 52, 56, 59]
BAR = 2.8
END = DUR - 0.2


def section(seq, t0, t1, gain=0.032, bright=1300, arp_g=0.04, per=4):
    i = 0
    while t0 + i * BAR < t1 - 0.5:
        ch = seq[i % len(seq)]
        d = min(BAR, t1 - (t0 + i * BAR))
        pad(ch, t0 + i * BAR, d + 1.0, gain, a=0.7, r=1.0, bright=bright)
        if arp_g:
            arp([ch], t0 + i * BAR, BAR, arp_g, per=per)
        i += 1


section([C, G, Am, F], S("j01"), S("j06"))                       # curiosity, steady job
section([Am, Dm, E, Am], S("j06"), S("j08"), 0.03, 900, 0.03)   # struggle: darker
tick(S("j06"), S("j08"), every=0.7, gain=0.03)
section([C, G, F, C], S("j08"), S("j13"), 0.032, 1500, 0.04)    # progress
piano(45, S("j13"), 0.05, d=4)                                   # the pause: almost nothing
section([Am, F, Dm, E], S("j14"), S("j17"), 0.03, 1000, 0.025)
section([F, C, G, Am, F, G, C], S("j17"), S("j20"), 0.035, 1600, 0.045)
t = S("j20")
shimmer(t + 0.1, 0.05)
for i, n in enumerate([72, 76, 79, 84]):
    bell(n, t + 0.3 + i * 0.35, 0.045, d=3)
pad(C + [67, 72], t, END - t, 0.04, a=0.6, r=2.5, bright=1600)
piano(48, t, 0.06, d=5)

music = reverb(music, wet=0.3)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-21)"), globals())
