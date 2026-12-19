#!/usr/bin/env python3
"""Original score for the Growth Grantha brand film (projects/gg-brand-film).
v2: warm pads + sub bass, a recurring Growth Grantha piano/bell motif, a soft 84 bpm groove
(kick, snap, hats, plucks) and a synthetic hall reverb.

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


from scipy.signal import fftconvolve

D, G, Bm, A, Em = [50, 57, 62, 66], [43, 55, 59, 62], [47, 54, 59, 62], [45, 52, 57, 61], [40, 52, 55, 59]
Dm = [50, 57, 62, 65]
BEAT = 60 / 84
BAR = BEAT * 4
# the Growth Grantha motif (rising, hopeful): F#  A  D  C#  B  A  ... played on reveal, in the build, on the piano bridge and the lockup
MOTIF = [(66, 0.5), (69, 0.5), (74, 1.0), (73, 0.5), (71, 0.5), (69, 1.0)]


def pad(notes, t0, d, gain=0.05, a=1.2, r=1.8, bright=1400):
    """warm pad: detuned sine + soft triangle per note, slow filter, wide stereo (softer than saw strings)"""
    x = tt(d)
    out = np.zeros(len(x))
    for n in notes:
        f = hz(n)
        for dt in (-0.003, 0.0, 0.0035):
            ph = 2 * np.pi * f * (1 + dt) * x + rng.uniform(0, 6)
            out += np.sin(ph) + 0.25 * (2 / np.pi) * np.arcsin(np.sin(ph * 2))
    out = lp(out, bright, 2) / (len(notes) * 3)
    out *= env(d, a, r) * (1 + 0.06 * np.sin(2 * np.pi * 0.25 * x))
    put(music, out, t0, gain, -0.55)
    put(music, out, t0 + 0.017, gain * 0.95, 0.55)


def sub(note, t0, d, gain=0.09):
    x = tt(d)
    s = np.sin(2 * np.pi * hz(note) * x) + 0.2 * np.sin(4 * np.pi * hz(note) * x)
    put(music, s * env(d, 0.04, 0.4), t0, gain)


def progression(seq, t0, bars, gain=0.045, bass=0.08, bright=1500):
    for i in range(bars):
        c = seq[i % len(seq)]
        pad(c, t0 + i * BAR, BAR + 1.2, gain, a=0.8, r=1.4, bright=bright)
        sub(c[0] - 12, t0 + i * BAR, BAR * 0.95, bass)


def kick(t0, gain=0.2):
    x = tt(0.45)
    fr = 48 * (1 + 2.2 * np.exp(-x * 38))
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-x * 7)
    put(sfx, fade(s, 0.001, 0.05), t0, gain)


def hat(t0, gain=0.035, pan=0.3):
    x = tt(0.06)
    put(sfx, hp(noise(0.06), 7000) * np.exp(-x * 90), t0, gain, pan)


def snap(t0, gain=0.06):
    x = tt(0.18)
    s = bp(noise(0.18), 1200, 5000) * np.exp(-x * 30) + np.sin(2 * np.pi * 190 * x) * np.exp(-x * 25) * 0.4
    put(sfx, s, t0, gain, -0.1)


def groove(t0, t1, gain=1.0, hats=True, snaps=True):
    """soft, catchy 84 bpm groove: kick 1 & 3 (+ the 'and' of 4), snap on 2 & 4, 8th hats"""
    t, i = t0, 0
    while t < t1 - 0.05:
        b = i % 8  # 8ths
        if b in (0, 4, 7):
            kick(t, 0.18 * gain)
        if snaps and b in (2, 6):
            snap(t, 0.05 * gain)
        if hats:
            hat(t, (0.035 if b % 2 else 0.022) * gain, 0.3 if b % 2 else -0.3)
        t += BEAT / 2
        i += 1


def motif(t0, gain=0.09, step=BEAT / 2, octave=0, bells=False):
    t = t0
    for n, L in MOTIF:
        piano(n + octave, t, gain, d=3.0, pan=0.1)
        if bells:
            bell(n + octave + 12, t, gain * 0.35, d=3.0, pan=-0.3)
        t += L * step * 2


def pluck_arp(seq, t0, bars, gain=0.035, pattern=(0, 2, 1, 3, 2, 1, 3, 2)):
    """gentle 8th-note plucks an octave up (the catchy bed)"""
    for i in range(bars):
        c = seq[i % len(seq)]
        for j in range(8):
            n = c[pattern[j] % len(c)] + 12
            x = tt(0.6)
            f = hz(n)
            sig = (np.sin(2 * np.pi * f * x) + 0.3 * np.sin(4 * np.pi * f * x)) * np.exp(-x * 7)
            put(music, fade(sig, 0.002, 0.1), t0 + i * BAR + j * BEAT / 2, gain * (1 if j % 2 == 0 else 0.7), -0.35 if j % 2 else 0.35)


def hit(t0, big=1.0, chord=D):
    boom(t0, 0.42 * big, d=2.6)
    kick(t0, 0.35 * big)
    put(sfx, hp(noise(0.3), 2500) * env(0.3, 0.002, 0.25), t0, 0.05 * big)
    pad([c + 12 for c in chord], t0, 2.2, 0.06 * big, a=0.01, r=1.8, bright=2600)
    bell(chord[-1] + 12, t0, 0.05 * big, d=3)


def reverb(bus, dur=2.6, wet=0.32, pre=0.025):
    n = int(dur * SR)
    x = np.arange(n) / SR
    out = np.zeros_like(bus)
    for c in range(2):
        ir = rng.standard_normal(n) * np.exp(-x * 6.9 / dur)
        ir = lp(ir, 5500)
        ir[: int(pre * SR)] = 0
        ir /= np.sqrt(np.sum(ir**2))
        out[c] = fftconvolve(bus[c], ir)[: bus.shape[1]]
    return (bus * (1 - wet * 0.4) + out * wet * 1.6).astype(np.float32)


nagad = W("b02", "नगद", 1, 5.35)
nirnaya = W("b05", "निर्णय", 1, 14.02)
growth = W("b06", "Growth", 1, 17.51)
samadhan = W("b09", "समाधान", 1, 35.95)
nadinu = W("b14", "नदिनुहोस्", 1, 51.63)
e1 = W("b16", "सही", 1, 54.38)
e2 = W("b16", "सही", 2, 55.33)
e3 = W("b16", "दिगो", 1, 56.6)
LOCK, END = 57.6, DUR - 0.2

# --- 0-9.8 question / tension: minor pad, heartbeat-like low pulse, a clock
pad([38, 45, 50, 53, 57], 0.0, 10.2, 0.045, a=1.0, r=2.0, bright=900)
sub(38, 0.0, 9.6, 0.06)
for k_ in range(13):
    kick(0.35 + k_ * BEAT, 0.09 if k_ % 2 else 0.13)
piano(69, 0.4, 0.05, d=4)
piano(65, 1.8, 0.045, d=4)
boom(2.75, 0.18)
kick(nagad, 0.25)
bell(77, nagad, 0.03, d=3)
tick(6.5, 9.8, every=BEAT / 2, gain=0.04)
# --- 9.8-12.75 dawn (warm major) -> late night (soft piano)
pad(D, 9.8, 3.2, 0.04, a=0.5, r=1.6, bright=1700)
for i, n in enumerate([62, 66, 69, 74]):
    piano(n, 9.85 + i * 0.3, 0.06, d=3)
piano(59, 11.3, 0.05, d=3)
piano(54, 11.9, 0.045, d=3)
# --- 12.75-16.1 the right decision: lift, hit on "निर्णय", rise into the brand
pad(A, 12.7, 1.6, 0.045, a=0.6, r=0.6, bright=1800)
riser(nirnaya, d=1.1, gain=0.08)
hit(nirnaya, 0.55, G)
pad(G, nirnaya, 2.3, 0.045, a=0.4, r=1.0, bright=1900)
riser(growth, d=1.6, gain=0.12)
# --- brand reveal: big hit + the motif on piano and bells
hit(growth, 1.0, D)
shimmer(growth + 0.05, 0.07)
motif(growth + 0.1, 0.085, bells=True)
pad(D + [69, 74], growth, 2.0, 0.05, a=0.2, r=1.6, bright=2300)
# --- 18.9-24.3 pillars: a hit per word, then the groove starts
for tx, n in ((19.17, 74), (19.68, 76), (20.2, 78)):
    kick(tx, 0.25)
    bell(n, tx, 0.05, d=1.8)
progression([D, Bm], 20.2, 2, 0.04)
pluck_arp([D, Bm], 20.2, 2, 0.03)
groove(20.2, 24.2, 0.8, snaps=False)
# --- 24.3-37.9 inspiration: D  Bm  G  A loop, plucks, full groove, motif up an octave
progression([D, Bm, G, A], 24.3, 5, 0.042)
pluck_arp([D, Bm, G, A], 24.3, 5, 0.032)
groove(24.3, 37.7, 1.0)
motif(24.3 + BAR * 2, 0.06, octave=12)
hit(samadhan, 0.45, G)
# --- 37.9-46.95 numbers -> insights -> decisions -> growth: lift (G A Bm A) then sustain on D
progression([G, A, Bm, A], 37.9, 2, 0.045, bright=1900)
pluck_arp([G, A, Bm, A], 37.9, 2, 0.036, pattern=(0, 1, 2, 3, 0, 1, 2, 3))
groove(37.9, 46.6, 1.1)
riser(43.2, d=1.5, gain=0.09)
progression([D, G, A], 43.2, 1, 0.05, bright=2200)
pad(D + [74], 43.2 + BAR, 46.95 - 43.2 - BAR + 0.8, 0.05, a=0.3, r=1.0, bright=2200)
motif(43.3, 0.07, octave=12, bells=True)
# --- 46.95-49.7 piano bridge: the motif alone, slow and tender
pad(Bm, 46.95, 2.9, 0.03, a=0.6, r=1.2, bright=1100)
motif(47.0, 0.07, step=BEAT * 0.62)
# --- storm, 0.4 s of near silence, then the shield lights
put(amb, lp(noise(1.6), 260) * env(1.6, 0.5, 0.6), 49.7, 0.22)
boom(50.2, 0.25)
boom(50.9, 0.17)
pad([38, 45, 50, 53], 49.7, nadinu - 0.45 - 49.7, 0.04, a=0.3, r=0.3, bright=700)
hit(nadinu, 0.85, D)
# --- follow: confident lift into the three impacts
progression([A], 52.55, 1, 0.045, bright=2200)
groove(52.55, e1 - 0.05, 0.9, hats=True, snaps=True)
riser(e1, d=1.6, gain=0.11)
for tx, ch in ((e1, D), (e2, G), (e3, A)):
    hit(tx, 1.05, ch)
# --- audio logo: the motif on bells over D, then a soft pad under the end card
shimmer(LOCK + 0.02, 0.08)
motif(LOCK + 0.15, 0.08, bells=True)
sub(38, LOCK, 3.0, 0.07)
pad(D + [69, 74], LOCK, END - LOCK, 0.045, a=0.5, r=3.0, bright=1700)

music = reverb(music, wet=0.34)
sfx = reverb(sfx, dur=1.6, wet=0.14)

# mix (voice ducking, levels, mp3) from make_film_audio.py; the brand score sits a little higher
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-14)"), globals())
