#!/usr/bin/env python3
"""Original score + sound design for the film "एक थोपा मह" (projects/ek-thopa-maha).

Everything is synthesised here (no samples, no third-party audio), so it is safe for
commercial use. Cues are placed on the real spoken words from the built timeline, and the
music is ducked under the user's voice-over envelope so the voice always stays on top.

  python3 scripts/make_film_audio.py [slug]

Writes public/projects/<slug>/score.mp3 (Remotion plays it at volume 1 under the voice).
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parent.parent
SLUG = sys.argv[1] if len(sys.argv) > 1 else "ek-thopa-maha"
PUB = ROOT / "public" / "projects" / SLUG
SR = 44100
rng = np.random.default_rng(7)

TL = json.loads((PUB / "timeline.json").read_text())
FPS = TL["fps"]
DUR = TL["durationInFrames"] / FPS + 0.2
N = int(DUR * SR)
SC = {s["id"]: s for s in TL["scenes"]}


def S(sid):
    return SC[sid]["from"] / FPS


def T(sid, prefix, n=1):
    """absolute time (s) of the n-th word in scene sid starting with prefix"""
    s = SC[sid]
    hits = [w for w in s["words"] if w["text"].startswith(prefix)]
    if len(hits) < n:
        raise KeyError(f"{sid}:{prefix}#{n}")
    return s["from"] / FPS + hits[n - 1]["startMs"] / 1000


def E(sid):
    s = SC[sid]
    return (s["from"] + s["durationInFrames"]) / FPS


# ------------------------------------------------------------------------------------ buses
music = np.zeros((2, N), np.float32)  # ducked strongly under the voice
sfx = np.zeros((2, N), np.float32)  # ducked lightly
amb = np.zeros((2, N), np.float32)  # ambience beds, ducked medium


def put(bus, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N or len(sig) == 0:
        return
    if i < 0:
        sig = sig[-i:]
        i = 0
    sig = sig[: N - i] * gain
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    bus[0, i : i + len(sig)] += sig * l * 1.414
    bus[1, i : i + len(sig)] += sig * r * 1.414


def tt(d):
    return np.arange(int(d * SR)) / SR


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def lp(x, c, order=2):
    return sosfilt(butter(order, c, "lowpass", fs=SR, output="sos"), x)


def hp(x, c, order=2):
    return sosfilt(butter(order, c, "highpass", fs=SR, output="sos"), x)


def noise(d):
    return rng.standard_normal(int(d * SR))


def hz(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def fade(x, a=0.01, r=0.05):
    n = len(x)
    ai, ri = min(n, int(a * SR)), min(n, int(r * SR))
    if ai:
        x[:ai] *= np.linspace(0, 1, ai)
    if ri:
        x[-ri:] *= np.linspace(1, 0, ri)
    return x


def env(d, a, r, curve=1.0):
    t = tt(d)
    e = np.minimum(1, t / max(a, 1e-4)) * np.minimum(1, (d - t) / max(r, 1e-4))
    return np.clip(e, 0, 1) ** curve


def smooth_curve(points, d):
    """piecewise-linear automation over [0,d] from [(t, v), ...]"""
    t = tt(d)
    xs, ys = zip(*points)
    return np.interp(t, xs, ys)


# ------------------------------------------------------------------------------------ instruments
def saw_voice(f, d, vib=0.0, vib_rate=5.0, detune=0.0):
    t = tt(d)
    fr = f * (1 + detune) * (1 + vib * np.sin(2 * np.pi * vib_rate * t + rng.uniform(0, 6)))
    ph = np.cumsum(fr) / SR
    return 2 * (ph % 1) - 1


def strings(notes, t0, d, gain=0.1, a=1.5, r=2.0, bright=1800, bus=None, trem=0.0):
    """ensemble strings: 3 detuned saws per note, slow attack, lowpassed"""
    out = np.zeros(int(d * SR))
    for n in notes:
        f = hz(n)
        for dt in (-0.004, 0.0, 0.0045):
            out += saw_voice(f, d, vib=0.003, vib_rate=4.6 + rng.uniform(-0.4, 0.4), detune=dt)
    out = lp(out, bright, 2) / (len(notes) * 3)
    if trem:
        out *= 1 - trem * 0.5 * (1 + np.sin(2 * np.pi * 9 * tt(d)))
    out *= env(d, a, r)
    for pan, g in ((-0.5, 1.0), (0.5, 0.95)):
        put(bus if bus is not None else music, out, t0 + (0.012 if pan > 0 else 0), gain * g, pan)


def piano(n, t0, gain=0.12, d=4.0, pan=0.0, bus=None):
    f = hz(n)
    t = tt(d)
    out = np.zeros_like(t)
    B = 0.0004
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + B * k * k)
        if fk > 12000:
            break
        out += np.sin(2 * np.pi * fk * t) * (1 / k**1.2) * np.exp(-t * (0.9 + 0.55 * k) * (1 + f / 900))
    hammer = lp(noise(0.02), 3000) * np.linspace(1, 0, int(0.02 * SR)) * 0.08
    out[: len(hammer)] += hammer
    out = fade(out, 0.004, 0.3)
    put(bus if bus is not None else music, out, t0, gain, pan)


def flute(n, t0, d, gain=0.1, bend=0.0, bus=None):
    """bansuri-like: soft sine with breath noise, gentle delayed vibrato, slide-in"""
    t = tt(d)
    f0 = hz(n)
    slide = 1 - bend * np.exp(-t * 14)
    vib = 1 + 0.008 * np.minimum(1, t / 0.5) * np.sin(2 * np.pi * 5.2 * t)
    ph = np.cumsum(f0 * slide * vib) / SR
    tone = np.sin(2 * np.pi * ph) + 0.18 * np.sin(4 * np.pi * ph) + 0.05 * np.sin(6 * np.pi * ph)
    breath = bp(noise(d), f0 * 0.8, min(f0 * 3.5, 16000)) * 0.25
    out = (tone + breath) * env(d, 0.09, 0.25)
    put(bus if bus is not None else music, out, t0, gain, -0.15)
    put(bus if bus is not None else music, lp(out, 4000), t0 + 0.09, gain * 0.25, 0.4)  # small room


def tanpura(root, t0, d, gain=0.05):
    """Pa-Sa-Sa-Sa plucked drone with jawari-like rich partials"""
    cyc = 3.2
    pattern = [(root + 7 - 12, 0.0), (root, 0.8), (root, 1.6), (root - 12, 2.4)]
    t = t0
    while t < t0 + d:
        for n, off in pattern:
            if t + off >= t0 + d:
                break
            dd = 3.5
            x = tt(dd)
            f = hz(n)
            sig = np.zeros_like(x)
            for k in range(1, 16):
                sig += np.sin(2 * np.pi * f * k * x * (1 + 0.0007 * k)) * (1 / k**0.7) * np.exp(-x * (0.5 + 0.12 * k)) * (1 + 0.6 * np.sin(2 * np.pi * (0.7 + k * 0.13) * x))
            put(music, fade(sig, 0.005, 0.4), t + off, gain / 6, -0.3 + 0.2 * (n % 3))
        t += cyc


def bell(n, t0, gain=0.1, d=4.0, pan=0.0, bus=None):
    f = hz(n)
    t = tt(d)
    ratios = [(1, 1.0, 1.2), (2.0, 0.6, 1.8), (2.76, 0.4, 2.4), (5.4, 0.25, 3.5), (8.93, 0.12, 5)]
    out = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * dcy) for r, a, dcy in ratios)
    put(bus if bus is not None else sfx, fade(out, 0.002, 0.3), t0, gain, pan)


def shimmer(t0, gain=0.08, up=True, notes=(74, 78, 81, 86, 90, 93)):
    seq = notes if up else notes[::-1]
    for i, n in enumerate(seq):
        bell(n, t0 + i * 0.07, gain * (0.7 + 0.3 * (i / len(seq))), d=2.5, pan=-0.6 + i * 0.25)
    put(sfx, hp(noise(1.2), 6000) * env(1.2, 0.3, 0.8) * 0.04, t0, gain * 2)


def drum(t0, gain=0.3, f0=90, d=0.9, pan=0.0):
    t = tt(d)
    fr = f0 * (1 + 1.5 * np.exp(-t * 30))
    body = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5)
    skin = lp(noise(d), 1200) * np.exp(-t * 40) * 0.5
    put(sfx, fade(body + skin, 0.001, 0.1), t0, gain * 0.6, pan)


def boom(t0, gain=0.4, d=3.0):
    t = tt(d)
    fr = 55 * (1 + 0.8 * np.exp(-t * 6))
    body = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 1.4)
    rumble = lp(noise(d), 200) * np.exp(-t * 2) * 0.6
    put(sfx, fade(body + rumble, 0.002, 0.5), t0, gain)


def riser(t_end, d=1.6, gain=0.12):
    """reversed swell into a hit"""
    x = lp(noise(d), 3000) * np.linspace(0, 1, int(d * SR)) ** 3
    put(sfx, fade(x, 0.05, 0.01), t_end - d, gain)


def heartbeat(t0, t1, bpm0=70, bpm1=None, gain=0.35):
    bpm1 = bpm1 or bpm0
    t = t0
    while t < t1:
        p = (t - t0) / max(1e-3, t1 - t0)
        bpm = bpm0 + (bpm1 - bpm0) * p
        for off, g in ((0.0, 1.0), (0.28 * 70 / bpm, 0.7)):
            d = 0.35
            x = tt(d)
            s = np.sin(2 * np.pi * 52 * x * (1 + 0.6 * np.exp(-x * 25))) * np.exp(-x * 14)
            put(sfx, lp(s, 160), t + off, gain * g * 0.6)
        t += 60 / bpm


def tick(t0, t1, every=1.0, gain=0.07, pan=0.35):
    t, i = t0, 0
    while t < t1:
        d = 0.05
        x = tt(d)
        f = 3200 if i % 2 == 0 else 2500
        s = np.sin(2 * np.pi * f * x) * np.exp(-x * 160) + hp(noise(d), 4000) * np.exp(-x * 300) * 0.4
        put(sfx, s, t, gain, pan)
        t += every
        i += 1


def footsteps(t0, t1, rate=1.9, gain=0.12, soft=False):
    t, i = t0, 0
    while t < t1:
        d = 0.16
        x = tt(d)
        thump = np.sin(2 * np.pi * 70 * x) * np.exp(-x * 40)
        crunch = bp(noise(d), 600 if soft else 900, 4000) * np.exp(-x * 30) * (0.5 + rng.uniform(0, 0.3))
        put(sfx, thump * 0.7 + crunch, t + rng.uniform(-0.015, 0.015), gain * rng.uniform(0.8, 1.1), -0.2 if i % 2 else 0.2)
        t += 1 / rate
        i += 1


def growl(t0, d=2.2, gain=0.3, roar=0.0, pan=0.0):
    t = tt(d)
    f = (70 + 40 * roar) * (1 + 0.15 * np.sin(2 * np.pi * 0.6 * t)) * (1 + 0.3 * roar * np.sin(np.pi * t / d))
    ph = np.cumsum(f) / SR
    src = 2 * (ph % 1) - 1
    rough = 1 + 0.7 * np.sin(2 * np.pi * (24 + 8 * rng.uniform()) * t) * (0.6 + 0.4 * rng.standard_normal(len(t)).clip(-1, 1))
    x = src * rough
    voc = bp(x, 180, 900) * 1.2 + bp(x, 60, 200) + bp(noise(d), 300, 1800 + 2000 * roar) * (0.3 + 0.6 * roar)
    shape = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.6
    voc = lp(voc, 2600, 4)
    put(sfx, fade(voc * shape, 0.05, 0.3), t0, gain * 0.5, pan)


def hiss(t0, d=1.8, gain=0.12, pan=0.0):
    x = hp(noise(d), 3500) * env(d, 0.15, 0.6) * (1 + 0.3 * np.sin(2 * np.pi * 7 * tt(d)))
    put(sfx, x, t0, gain, pan)


def whoosh(t0, d=0.9, gain=0.14, pan=0.0):
    t = tt(d)
    lo = lp(noise(d), 800)
    hi = bp(noise(d), 1500, 6000)
    p = np.sin(np.pi * t / d) ** 2
    put(sfx, (lo * p + hi * p**3 * 0.6), t0 - d / 2, gain, pan)


def stones(t0, n=7, spread=1.5, gain=0.12):
    for i in range(n):
        d = 0.12
        x = tt(d)
        f = rng.uniform(300, 1400)
        s = np.sin(2 * np.pi * f * x) * np.exp(-x * 60) + bp(noise(d), 1000, 5000) * np.exp(-x * 50) * 0.6
        put(sfx, s, t0 + rng.uniform(0, spread) * (i / n) ** 0.7, gain * rng.uniform(0.5, 1.0), rng.uniform(-0.6, 0.6))


def creak(t0, d=1.2, gain=0.1, pan=-0.1):
    """stick-slip friction of the vine"""
    out = np.zeros(int(d * SR))
    t = 0.0
    rate = rng.uniform(90, 140)
    while t < d - 0.01:
        i = int(t * SR)
        g = np.sin(np.pi * t / d)
        pulse = np.exp(-np.arange(200) / 30.0) * g
        out[i : i + 200] += pulse[: len(out) - i]
        t += 1 / (rate * (1 + 0.3 * np.sin(t * 9)) * rng.uniform(0.85, 1.15))
    out = bp(out, 250, 1600) * 3 + bp(out, 1600, 3200)
    put(sfx, out, t0, gain, pan)


def chew(t0, t1, gain=0.06, pan=0.0):
    t = t0
    while t < t1:
        burst = rng.uniform(0.25, 0.6)
        k = t
        while k < min(t + burst, t1):
            d = 0.03
            x = tt(d)
            s = bp(noise(d), 1800, 7000) * np.exp(-x * 200)
            put(sfx, s, k, gain * rng.uniform(0.5, 1.0), pan + rng.uniform(-0.15, 0.15))
            k += rng.uniform(0.045, 0.08)
        t += burst + rng.uniform(0.08, 0.3)


def bees(t0, d, gain=0.06, n=5):
    for i in range(n):
        x = saw_voice(rng.uniform(190, 260), d, vib=0.03, vib_rate=rng.uniform(5, 9))
        am = 0.6 + 0.4 * np.sin(2 * np.pi * rng.uniform(0.2, 0.6) * tt(d) + i)
        put(amb, bp(x, 300, 3000) * am * env(d, 0.6, 0.8), t0, gain / n * 2.5, rng.uniform(-0.7, 0.7))


def drop_plop(t0, gain=0.2):
    d = 0.25
    t = tt(d)
    fr = 500 + 1400 * (t / d) ** 0.5
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 18)
    put(sfx, s, t0, gain)


def phone_buzz(t0, n=2, gain=0.08):
    for i in range(n):
        d = 0.4
        t = tt(d)
        s = np.sign(np.sin(2 * np.pi * 160 * t)) * 0.5 + np.sin(2 * np.pi * 320 * t) * 0.3
        put(sfx, lp(s, 1200) * env(d, 0.01, 0.03), t0 + i * 0.6, gain, 0.4)


def claps(t0, d=2.5, gain=0.1):
    t = t0
    while t < t0 + d:
        dd = 0.04
        x = tt(dd)
        put(sfx, bp(noise(dd), 900, 5000) * np.exp(-x * 120), t, gain * rng.uniform(0.3, 1) * np.sin(np.pi * (t - t0) / d), rng.uniform(-0.8, 0.8))
        t += rng.uniform(0.01, 0.04)


def wind(t0, d, gain=0.08, gust=0.5):
    x = noise(d)
    lo = lp(x, 400)
    mid = bp(x, 500, 2000)
    t = tt(d)
    g1 = 0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t + 1) * np.sin(2 * np.pi * 0.07 * t)
    g2 = gust * np.clip(np.sin(2 * np.pi * 0.17 * t), 0, 1) ** 2
    put(amb, (lo * g1 + mid * g2 * 0.5) * env(d, 1.0, 1.5), t0, gain, -0.2)
    put(amb, (lp(noise(d), 400) * g1) * env(d, 1.0, 1.5), t0, gain * 0.8, 0.3)


def forest(t0, d, gain=0.06):
    wind(t0, d, gain * 0.7, 0.2)
    ins = bp(noise(d), 4500, 7500) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * tt(d))) * 0.25
    put(amb, ins * env(d, 1, 1), t0, gain, 0.5)
    t = t0 + 0.4
    while t < t0 + d - 1:
        birds_chirp(t, gain * 1.5)
        t += rng.uniform(0.7, 2.0)


def birds_chirp(t0, gain=0.08):
    n = rng.integers(2, 5)
    base = rng.uniform(2500, 4200)
    pan = rng.uniform(-0.8, 0.8)
    for i in range(n):
        d = rng.uniform(0.06, 0.12)
        t = tt(d)
        fr = base * (1 + 0.35 * np.sin(np.pi * t / d)) * rng.uniform(0.9, 1.1)
        s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / d)
        put(amb, s, t0 + i * (d + 0.03), gain, pan)


# ------------------------------------------------------------------------------------ SCORE
# keys: D minor for the parable (D F A), F / Bb warmth for honey, D major for awakening.
Dm, Bb, F, C, Gm, A7, Am = [50, 57, 62, 65], [46, 53, 58, 62], [41, 53, 57, 60], [48, 55, 60, 64], [43, 50, 58, 62], [45, 52, 55, 61], [45, 52, 57, 60]
D, G, Bm, A, Em = [50, 57, 62, 66], [43, 55, 59, 62], [47, 54, 59, 62], [45, 52, 57, 61], [40, 52, 55, 59]


def chords(seq, t0, bar, gain, bright=1600, a=1.2, r=1.6):
    for i, c in enumerate(seq):
        strings(c, t0 + i * bar, bar + r * 0.8, gain, a=a, r=r, bright=bright)


def arp(seq, t0, bar, gain=0.08, per=4, octave=12, pattern=(0, 1, 2, 3, 2, 1)):
    for i, c in enumerate(seq):
        step = bar / per
        for j in range(per):
            n = c[pattern[j % len(pattern)] % len(c)] + octave
            piano(n, t0 + i * bar + j * step, gain * (1 if j == 0 else 0.7), d=2.5, pan=-0.2 + 0.1 * (j % 3))


def melody(notes, t0, gain=0.1, inst="piano"):
    t = t0
    for n, dur in notes:
        if n is not None:
            if inst == "piano":
                piano(n, t, gain, d=max(2.0, dur * 2))
            else:
                flute(n, t, dur * 1.05, gain, bend=0.02)
        t += dur


# --- S01 hook: dark drone, heartbeat, wind, swell to "तर", question on "किन"
s01, s02 = S("s01"), S("s02")
strings([38, 45], s01, s02 - s01 + 1, 0.10, a=2.5, r=2.0, bright=700)
strings([62, 63], T("s01", "माथि") - 0.5, 6, 0.035, a=2.0, r=2.0, bright=1500, trem=0.6)  # tension cluster
strings([57, 58, 62], T("s01", "अनि") - 0.5, T("s01", "तर") - T("s01", "अनि") + 1.5, 0.05, a=2.0, r=1.0, bright=2000, trem=0.5)
heartbeat(s01 + 0.2, T("s01", "तर"), 72, 96, 0.32)
wind(s01, s02 - s01 + 1, 0.06, 0.7)
growl(T("s01", "माथि") + 0.4, 2.0, 0.22, roar=0.8)
hiss(T("s01", "तल") + 0.5, 1.6, 0.06)
chew(T("s01", "अनि") + 0.6, T("s01", "तर") - 0.2, 0.03)
creak(T("s01", "काटिँदै"), 1.0, 0.06)
piano(62, T("s01", "तर") + 0.2, 0.09)
piano(65, T("s01", "मुस्कु") + 0.4, 0.07)
piano(69, T("s01", "किन"), 0.07, d=5)
piano(64, T("s01", "थाहा") + 0.3, 0.06, d=5)

# --- S02 forest walk -> chase -> fall
s03 = S("s03")
forest(s02 - 0.5, T("s02", "अचानक") - s02 + 2.0, 0.07)
footsteps(s02 + 0.6, T("s02", "अचानक"), rate=1.8, gain=0.09, soft=True)
chords([F, C], s02, (T("s02", "अचानक") - s02) / 2, 0.05, bright=1400)
ta = T("s02", "अचानक")
strings([38, 45, 50], ta - 0.3, s03 - ta + 0.5, 0.07, a=0.3, r=0.8, bright=1200, trem=0.8)
growl(T("s02", "बाघले") - 0.2, 2.2, 0.32, roar=1.0, pan=0.3)
growl(T("s02", "दौडियो") + 0.3, 1.6, 0.2, roar=0.5, pan=0.4)
footsteps(T("s02", "लखेट्न"), T("s02", "खस्यो") - 0.3, rate=4.2, gain=0.11)
t = ta + 0.4
while t < T("s02", "खस्यो") - 0.4:  # taiko ostinato accelerates
    p = (t - ta) / (T("s02", "खस्यो") - ta)
    drum(t, 0.22 + 0.12 * p, 80, pan=-0.2)
    drum(t + 0.25 / (1 + p), 0.12, 110, pan=0.2)
    t += 0.62 - 0.25 * p
riser(T("s02", "खस्यो"), 1.4, 0.10)
whoosh(T("s02", "खस्यो") + 0.2, 1.4, 0.2)
stones(T("s02", "खस्यो"), 6, 1.2, 0.08)

# --- S03 the vine catch
s04 = S("s04")
wind(s03 - 0.5, s04 - s03 + 1, 0.09, 1.0)
whoosh(s03 + 0.3, 1.8, 0.14)
stones(s03 + 0.4, 9, 2.5, 0.09)
tc = T("s03", "पर्")
drum(tc - 0.05, 0.3, 60)
creak(tc, 1.6, 0.14)
creak(T("s03", "समात्यो"), 1.2, 0.10)
strings([50, 55, 57], tc + 0.4, s04 - tc + 0.5, 0.05, a=1.0, r=1.2, bright=1300)  # suspended
strings([50, 53, 57], T("s03", "अब") - 0.2, s04 - T("s03", "अब") + 1.2, 0.045, a=1.2, r=1.0, bright=1500)
piano(62, T("s03", "बच्यो"), 0.06, d=4)

# --- S04 trapped: tiger above, python below
s05 = S("s05")
strings([38, 45], s04, s05 - s04 + 1, 0.08, a=1.5, r=1.5, bright=650)
growl(T("s04", "बाघ") - 0.2, 2.6, 0.34, roar=1.0, pan=0.2)
boom(T("s04", "बाघ") - 0.1, 0.18)
hiss(T("s04", "अजिङ्गर") + 0.1, 2.2, 0.14, -0.2)
boom(T("s04", "मुख") - 0.05, 0.16)
strings([49, 50, 56], T("s04", "न", 1) - 0.5, s05 - T("s04", "न", 1) + 1.0, 0.06, a=1.5, r=1.0, bright=1600, trem=0.7)
heartbeat(T("s04", "न", 1), s05 + 0.3, 80, 92, 0.3)
wind(s04, s05 - s04, 0.07, 0.8)
for k in (T("s04", "न", 2) + 0.3, T("s04", "उसको") + 0.2, T("s04", "अडिएको")):
    creak(k, 0.9, 0.08)

# --- S05 the mice
s06 = S("s06")
strings([38, 45], s05, s06 - s05 + 0.5, 0.07, a=1.0, r=1.0, bright=700)
heartbeat(s05 + 0.3, s06 - 0.3, 88, 128, 0.32)
chew(T("s05", "मुसाले") - 0.3, s06 - 0.2, 0.07)
tick(T("s05", "हरेक"), s06 - 0.2, 0.5, 0.06)
strings([62, 63, 65], T("s05", "मुसाले"), s06 - T("s05", "मुसाले"), 0.035, a=2.0, r=0.8, bright=2600, trem=0.9)
for k in (T("s05", "कमजोर"), T("s05", "नजिकिँदै"), T("s05", "भरिएका")):
    creak(k, 0.7, 0.09)
riser(s06 - 0.1, 2.0, 0.06)

# --- S06 the drop of honey: magic
s07 = S("s07")
bees(s06 - 0.3, s07 - s06 + 2, 0.07)
wind(s06, s07 - s06, 0.04, 0.2)
shimmer(T("s06", "चुहियो") - 0.2, 0.06)
drop_plop(T("s06", "पर्") - 0.15, 0.12)
shimmer(T("s06", "पर्") - 0.05, 0.08)
strings([53, 57, 60, 64], T("s06", "आहा") - 0.4, s07 - T("s06", "आहा") + 1.5, 0.07, a=1.0, r=1.8, bright=2400)
arp([F, Am, Bb, C], T("s06", "आहा"), (s07 - T("s06", "आहा")) / 4 + 0.05, 0.05, per=4)
bell(81, T("s06", "मुस्कान"), 0.05, pan=0.3)

# --- S07 illusion: dreamy, then the danger returns at "तर"
s08 = S("s08")
tb = T("s07", "तर")
chords([F, C, Dm, Bb], s07, (tb - s07) / 4, 0.06, bright=2200)
melody([(72, 1.2), (74, 0.6), (76, 1.2), (72, 0.6), (77, 1.8), (76, 0.9), (74, 0.9), (72, 1.8), (69, 1.8)], s07 + 0.5, 0.06)
chew(s07 + 2, tb, 0.012)
chew(tb, s08, 0.06)
tick(tb + 0.3, s08, 0.5, 0.05)
strings([50, 53, 57, 58], tb - 0.2, s08 - tb + 1.0, 0.06, a=0.8, r=1.0, bright=1400, trem=0.4)
heartbeat(T("s07", "खतरा", 2), s08, 96, 110, 0.25)

# --- S08 reveal: silence, then a deep hit on "हामी"
s09 = S("s09")
strings([38], s08, s09 - s08 + 0.5, 0.05, a=0.5, r=1.0, bright=500)
riser(T("s08", "हामी"), 1.8, 0.1)
boom(T("s08", "हामी") - 0.03, 0.22)
piano(38, T("s08", "हामी"), 0.12, d=6)
piano(50, T("s08", "हामी"), 0.08, d=6)

# --- S09 meaning: reflective piano + strings in D minor, clock underneath
s10 = S("s10")
bar = (s10 - s09) / 8
chords([Dm, Bb, F, C, Dm, Bb, Gm, A7], s09, bar, 0.05, bright=1600)
arp([Dm, Bb, F, C, Dm, Bb, Gm, A7], s09 + 0.2, bar, 0.045, per=3, pattern=(0, 2, 3))
tick(s09 + 0.2, s10, 1.0, 0.05)
for w in ("अजिङ्गर", "लहरा", "सेतो", "कालो"):
    whoosh(T("s09", w) - 0.1, 0.7, 0.07)
bell(86, T("s09", "दिन"), 0.04, pan=0.4)
bell(74, T("s09", "रात"), 0.05, pan=-0.4)

# --- S10 modern drops: pulse + a chime on each "drop"
s11 = S("s11")
bar = (s11 - s10) / 4
chords([Dm, Bb, F, C], s10, bar, 0.045, bright=1800)
t = s10
while t < s11:
    piano(38, t, 0.05, d=1.2)
    t += 0.75
tick(s10, s11, 1.0, 0.04)
for w, n in (("थोपा", 81), ("पैसा", 84), ("पदोन्नति", 86), ("घर", 88), ("गाडी", 89), ("मानसम्मान", 91)):
    bell(n, T("s10", w) + 0.05, 0.05, d=2.5, pan=0.3)
claps(T("s10", "मानसम्मान"), 2.4, 0.05)
drop_plop(T("s10", "थोपा", 1), 0.08)

# --- S11 forget: lonely piano, phone buzz
s12 = S("s12")
strings([38, 45], s11, s12 - s11 + 1, 0.05, bright=800)
phone_buzz(T("s11", "व्यस्त"), 3, 0.07)
tick(s11, s12, 0.5, 0.05)
melody([(69, 1.0), (65, 1.0), (62, 2.0), (64, 2.0)], s11 + 0.2, 0.05)

# --- S12 lesson: warmer piano + strings
s13 = S("s13")
bar = (s13 - s12) / 6
chords([Bb, F, Gm, C, F, C], s12, bar, 0.05, bright=2000)
arp([Bb, F, Gm, C, F, C], s12, bar, 0.045, per=4)

# --- S13 what matters: emotional warm strings
s14 = S("s14")
bar = (s14 - s13) / 4
chords([F, C, Dm, Bb], s13, bar, 0.065, bright=2600)
melody([(77, 1.6), (76, 0.8), (74, 0.8), (72, 2.4), (74, 1.2), (77, 1.2)], s13 + 0.3, 0.055)

# --- S14 spirit: temple bell, tanpura drone, bansuri; the root flash cuts in on "किनकि"
s15 = S("s15")
bell(62, s14 + 0.05, 0.08, d=6, pan=-0.2)
tk = T("s14", "किनकि")
tanpura(50, s14, tk - s14 + 0.4, 0.06)
melody([(74, 0.6), (76, 0.5), (78, 1.2), (81, 0.8), (78, 0.6), (76, 1.0)], s14 + 0.3, 0.07, inst="flute")
strings([38, 45], tk - 0.1, T("s14", "छैन") + 0.6 - tk, 0.07, a=0.2, r=0.6, bright=600)
heartbeat(tk, T("s14", "छैन") + 0.6, 100, 100, 0.3)
chew(tk + 0.1, T("s14", "छैन") + 0.4, 0.05)
tanpura(50, T("s14", "छैन") + 0.6, s15 - T("s14", "छैन") + 2.0, 0.05)

# --- S15 purpose: uplifting D major, chimes on the four words
s16 = S("s16")
bar = (s16 - s15) / 4
chords([D, A, Bm, G], s15, bar, 0.07, bright=2800, a=0.8)
arp([D, A, Bm, G], s15 + bar * 0.5, bar, 0.05, per=4)
melody([(78, 1.0), (76, 0.5), (74, 0.5), (73, 1.5), (74, 1.0), (76, 1.0), (78, 2.0)], s15 + 0.5, 0.06, inst="flute")
forest(s15, 5, 0.03)
for w, n in (("प्रेम", 86), ("सेवा", 88), ("भक्ति", 90), ("सत्कर्म", 93)):
    bell(n, T("s15", w), 0.06, d=3, pan=0.2)
shimmer(T("s15", "सार्थक"), 0.05)

# --- S16 reality: slow sad piano in B minor, slow clock, fade near to silence
s17 = S("s17")
bar = (s17 - s16) / 6
chords([Bm, G, D, A, Bm, Em], s16, bar, 0.045, bright=1400)
melody([(71, 1.5), (69, 1.5), (66, 3.0), (67, 1.5), (66, 1.5), (64, 3.0), (66, 1.5), (62, 1.5), (59, 3.0)], s16 + 0.4, 0.055)
tick(s16, s17 - 1.0, 1.0, 0.045)
tick(T("s16", "गर्न", 2), T("s16", "तर", 3), 0.5, 0.04)

# --- S17 paths: rising strings into hope
s18 = S("s18")
strings([50, 57, 62, 66], s17, s18 - s17 + 1.5, 0.07, a=1.5, r=1.5, bright=2600)
strings([62, 66, 69, 74], T("s17", "दिने") - 0.3, s18 - T("s17", "दिने") + 1.5, 0.05, a=1.0, r=1.5, bright=3200)
bell(86, T("s17", "दिने"), 0.06, d=3)

# --- S18 ending: honey shimmer, then the root (heartbeat + chew), then the wide swell
s19 = S("s19")
bees(s18, T("s18", "तर") - s18 + 0.5, 0.05)
shimmer(s18 + 0.6, 0.05)
chords([F, Bb], s18, (T("s18", "तर") - s18) / 2, 0.05, bright=2200)
tr = T("s18", "तर")
strings([38, 45], tr - 0.1, s19 - tr + 0.5, 0.07, a=0.3, r=1.0, bright=700)
heartbeat(tr, T("s18", "कसैलाई") + 0.2, 92, 92, 0.3)
chew(tr + 0.1, T("s18", "कसैलाई"), 0.06)
creak(T("s18", "कति"), 1.0, 0.08)
strings([50, 57, 62], T("s18", "कसैलाई"), s19 - T("s18", "कसैलाई") + 2.0, 0.05, a=1.0, r=2.0, bright=1600)
wind(T("s18", "कसैलाई"), s19 - T("s18", "कसैलाई") + 3, 0.06, 0.5)

# --- S19 final: sparse piano, stillness, low bell on "हामी", fade to silence
end = DUR - 0.2
piano(62, s19 + 0.2, 0.07, d=5)
piano(69, T("s19", "बितिरहेको") + 0.1, 0.05, d=5)
th = T("s19", "हामी")
bell(38, th, 0.08, d=7)
piano(50, th, 0.08, d=7)
piano(57, th + 0.02, 0.06, d=7)
piano(66, th + 0.04, 0.05, d=7)
strings([50, 57, 62, 66], th - 0.2, end - th + 0.2, 0.045, a=1.5, r=3.0, bright=1500)

# ------------------------------------------------------------------------------------ MIX
def load_voice():
    v = TL["voices"][0]
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ROOT / "public" / v["src"]), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32)
    out = np.zeros(N, np.float32)
    i = int(v["fromFrame"] / FPS * SR)
    out[i : i + len(x)] = x[: N - i]
    return out


voice = load_voice()
# voice envelope (fast attack, slow release) -> 0..1
blk = int(0.02 * SR)
rms = np.sqrt(np.convolve(voice**2, np.ones(blk) / blk, "same"))
ref = np.percentile(rms[rms > 1e-4], 90)
act = np.clip(rms / (ref * 0.35), 0, 1)
envv = np.zeros_like(act)
a_att, a_rel = np.exp(-1 / (0.03 * SR)), np.exp(-1 / (0.45 * SR))
# one-pole follower, done on a decimated signal for speed
dec = 100
ad = act[::dec]
ed = np.zeros_like(ad)
aa, ar = a_att**dec, a_rel**dec
acc = 0.0
for i, x in enumerate(ad):
    acc = (aa if x > acc else ar) * acc + (1 - (aa if x > acc else ar)) * x
    ed[i] = acc
envv = np.interp(np.arange(N), np.arange(len(ed)) * dec, ed)


def db(x):
    return 10 ** (x / 20)


mix = music * db(4) * (1 - envv * (1 - db(-8))) + amb * (1 - envv * (1 - db(-8))) + sfx * (1 - envv * (1 - db(-7)))
mix = mix.astype(np.float32)
# gentle bus glue: high-pass rumble, soft clip
mix = np.stack([hp(c, 30) for c in mix]).astype(np.float32)

# level: score bed well under the voice. voice RMS (speech) vs score RMS
v_rms = np.sqrt(np.mean(voice[np.abs(voice) > 0.01] ** 2))
m_rms = np.sqrt(np.mean(mix**2))
target = v_rms * db(-17)
mix *= target / max(m_rms, 1e-9)
peak = np.max(np.abs(mix))
if peak > 0.6:
    mix = np.tanh(mix / 0.6) * 0.6
# final fade to silence
fo = int(1.2 * SR)
mix[:, -fo:] *= np.linspace(1, 0, fo)

tmp = PUB / "score.tmp.wav"
with wave.open(str(tmp), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(mix.T, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(tmp), "-c:a", "libmp3lame", "-b:a", "192k", str(PUB / "score.mp3")], check=True)
tmp.unlink()
# keep a copy next to the project source as well
(ROOT / "projects" / SLUG).mkdir(parents=True, exist_ok=True)
print(f"score -> {PUB / 'score.mp3'}  ({DUR:.1f}s, rms ratio to voice {20*np.log10(np.sqrt(np.mean(mix**2))/v_rms):.1f} dB)")
