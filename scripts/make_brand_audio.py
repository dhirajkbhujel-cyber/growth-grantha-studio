#!/usr/bin/env python3
"""Original score for the Growth Grantha brand film (projects/gg-brand-film).

Everything is synthesised (no samples, no third-party music). It reuses the instruments, the
voice ducking and the mix of make_film_audio.py, with a cue list for this film:
curiosity -> tension (pulse, clock) -> rising decision -> brand reveal hit -> rhythmic pillars ->
inspiration arps -> soft piano -> storm and silence -> confident rise -> three impacts
(EDUCATE / SOLVE / TRANSFORM on the spoken words) -> audio logo.

  python3 scripts/make_brand_audio.py [slug]     -> public/projects/<slug>/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("gg-brand-film")
SRC = (HERE / "make_film_audio.py").read_text()
# helpers + instruments (everything before the ek-thopa-maha cue list)
exec(SRC[: SRC.index("# keys: D minor")], globals())
exec(SRC[SRC.index("def chords(") : SRC.index("def melody(")], globals())


def W(sid, prefix, n=1, fallback=None):
    try:
        return T(sid, prefix, n)
    except KeyError:
        return fallback


Dm, Bb, F, C = [50, 57, 62, 65], [46, 53, 58, 62], [41, 53, 57, 60], [48, 55, 60, 64]
D, G, Bm, A = [50, 57, 62, 66], [43, 55, 59, 62], [47, 54, 59, 62], [45, 52, 57, 61]
BEAT = 60 / 84


def kicks(t0, t1, every=BEAT, gain=0.22, f0=58):
    t = t0
    while t < t1:
        drum(t, gain, f0=f0, d=0.6)
        t += every


def pulse(t0, t1, note=38, every=BEAT / 2, gain=0.05):
    """low synth pulse (tension)"""
    t = t0
    while t < t1:
        d = every * 0.9
        x = tt(d)
        s = lp(saw_voice(hz(note), d), 500) * np.exp(-x * 6)
        put(music, fade(s, 0.003, 0.05), t, gain)
        t += every


def hit(t0, big=1.0, note=50):
    boom(t0, 0.5 * big, d=2.6)
    drum(t0, 0.45 * big, f0=70, d=1.0)
    put(sfx, hp(noise(0.25), 3000) * env(0.25, 0.002, 0.2), t0, 0.06 * big)
    strings([note - 12, note, note + 7], t0, 1.4, 0.05 * big, a=0.01, r=1.0, bright=2400)


nagad = W("b02", "नगद", 1, 5.35)
nirnaya = W("b05", "निर्णय", 1, 14.02)
growth = W("b06", "Growth", 1, 17.51)
nadinu = W("b14", "नदिनुहोस्", 1, 51.63)
e1 = W("b16", "सही", 1, 54.38)
e2 = W("b16", "सही", 2, 55.33)
e3 = W("b16", "दिगो", 1, 56.6)
LOCK, END = 57.6, DUR - 0.2

# --- 0-9.8 curiosity -> tension: dark pad, low pulse, clock ticks
strings([38, 45, 50, 53], 0.0, 10.2, 0.05, a=1.2, r=2.0, bright=900)
pulse(0.3, 9.6, 38, gain=0.045)
boom(2.75, 0.22)
drum(nagad, 0.4, f0=60)
tick(6.5, 9.8, every=BEAT / 2, gain=0.05)
# --- 9.8-12.75 dawn, then the late night: sparse piano
for i, n in enumerate([62, 69, 66, 74]):
    piano(n, 9.85 + i * 0.36, 0.07, d=3)
strings(D, 9.8, 3.0, 0.035, a=0.6, r=1.4, bright=1500)
piano(57, 11.25, 0.06, d=3)
piano(53, 11.95, 0.05, d=3)
tick(11.2, 12.7, every=0.5, gain=0.05)
# --- 12.75-16.1 the right decision: rising strings, hit on "निर्णय"
strings([45, 52, 57, 61], 12.7, 1.6, 0.05, a=0.8, r=0.6, bright=1600)
riser(nirnaya, d=1.2, gain=0.1)
hit(nirnaya, 0.7, 50)
strings([43, 50, 55, 59, 62], nirnaya, 2.4, 0.05, a=0.6, r=1.0, bright=1900)
# --- brand reveal on "Growth"
riser(growth, d=1.5, gain=0.14)
hit(growth, 1.0, 50)
shimmer(growth + 0.05, 0.09)
bell(74, growth + 0.1, 0.08, d=4)
strings(D + [74], growth, 2.0, 0.05, a=0.2, r=1.4, bright=2400)
# --- 18.9-24.3 pillars: a hit on each word, then a build
for tt_ in (19.17, 19.68, 20.2):
    drum(tt_, 0.35, f0=75, d=0.7)
    bell(74 if tt_ < 20 else 78, tt_, 0.05, d=1.5)
kicks(20.2, 24.3, every=BEAT / 2, gain=0.12)
arp([D, G], 21.45, BEAT * 4, gain=0.05)
strings(D, 21.45, 3.0, 0.04, a=0.8, r=1.0, bright=1700)
# --- 24.3-37.9 inspiration: arps + soft kick
seq = [D, Bm, G, A]
arp(seq * 2, 24.3, BEAT * 4, gain=0.05)
chords(seq * 2, 24.3, BEAT * 4, 0.035, bright=1500)
kicks(24.3, 37.6, every=BEAT, gain=0.13)
hit(W("b09", "समाधान", 1, 35.95), 0.45, 50)
# --- 37.9-46.95 numbers -> insights -> decisions -> growth: build and swell
arp([G, A, Bm, A], 37.9, BEAT * 4, gain=0.055, per=8, pattern=(0, 1, 2, 3, 2, 1, 2, 3))
kicks(37.9, 46.7, every=BEAT / 2, gain=0.12)
riser(43.2, d=1.4, gain=0.1)
chords([D, G, A], 43.2, 1.25, 0.05, bright=2200, a=0.5, r=1.2)
# --- 46.95-49.7 soft piano, music dips
for i, n in enumerate([66, 62, 57, 62, 64, 62]):
    piano(n, 47.0 + i * 0.44, 0.06, d=3)
strings(Bm, 46.95, 2.8, 0.03, a=0.6, r=1.2, bright=1200)
# --- storm, 0.4 s of silence, then the shield lights
put(amb, lp(noise(1.6), 260) * env(1.6, 0.5, 0.6), 49.7, 0.25)
boom(50.2, 0.3)
boom(50.9, 0.2)
pulse(49.8, nadinu - 0.45, 38, every=BEAT / 3, gain=0.05)
hit(nadinu, 0.9, 50)
strings([50, 57, 62, 66, 69], nadinu, 1.0, 0.05, a=0.1, r=0.6, bright=2400)
# --- follow: confident rise into the three impacts
strings([45, 52, 57, 61, 64], 52.55, 1.9, 0.045, a=0.5, r=0.4, bright=2200)
riser(e1, d=1.6, gain=0.13)
for tx, n in ((e1, 50), (e2, 55), (e3, 57)):
    hit(tx, 1.1, n)
# --- audio logo, then a soft pad under the end card
shimmer(LOCK + 0.05, 0.1)
for i, n in enumerate([62, 66, 69, 74]):
    bell(n, LOCK + 0.1 + i * 0.12, 0.06, d=4)
piano(50, LOCK, 0.08, d=6)
strings(D + [74], LOCK, END - LOCK, 0.04, a=0.6, r=3.0, bright=1600)

# mix (voice ducking, levels, mp3) from make_film_audio.py; the brand score sits a little higher
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-14)"), globals())
