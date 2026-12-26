#!/usr/bin/env python3
"""Sound design + score for "The Golden Boat" (projects/golden-boat). Synthesised only (no samples):
calm water bed (no music in the first second) -> warm premium pad on the gold -> leak trickle and a tense low
pulse at the hole -> metallic impact + short silence when the extra bar lands -> soft pulse under the numbers ->
creaks and rising water on the shortfall -> deep underwater boom and near silence (the sinking) -> calm underwater
pad -> Growth Grantha bell signature. Reuses make_brand_audio.py / make_film_audio.py instruments and the voice ducking.

  python3 scripts/make_boat_audio.py golden-boat   -> public/projects/golden-boat/score.mp3
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.argv.append("golden-boat")
BSRC = (HERE / "make_brand_audio.py").read_text()
exec(BSRC[: BSRC.index('nagad = W(')], globals())  # film helpers, pad/sub/hit/motif/reverb, MOTIF in D
SRC = (HERE / "make_film_audio.py").read_text()


def first(sid):
    return S(sid) + SC[sid]["words"][0]["startMs"] / 1000 if SC[sid]["words"] else S(sid)


Am, F, C_, Em_ = [45, 52, 57, 60], [41, 53, 57, 60], [48, 55, 60, 64], [40, 52, 55, 59]
END = DUR - 0.2
hole, slowly, ask, biz = first("g03"), first("g04"), first("g05"), first("g06")
drop = biz - 1.6 + 0.15
nums, short, liq, remember, brand = first("g07"), W("g10", "सात", 1, first("g10")), first("g12"), first("g13"), first("g16")
sink = remember - 2.2


def water(t0, d, gain=0.05, lo=180, hi=1400, rate=0.35):
    """lapping water: band-passed noise with slow swells"""
    x = tt(d)
    s = bp(noise(d), lo, hi) * (0.6 + 0.4 * np.sin(2 * np.pi * rate * x + 1.3)) * (0.8 + 0.2 * np.sin(2 * np.pi * rate * 2.7 * x))
    s *= env(d, 0.8, 1.2)
    put(amb, s, t0, gain, -0.3)
    put(amb, s[::-1].copy(), t0, gain * 0.8, 0.3)


def trickle(t0, d, gain=0.05):
    """small leak: bright noise gated by fast random drops"""
    x = tt(d)
    gate = np.zeros(len(x))
    for k in range(int(d * 22)):
        i = int(rng.uniform(0, d) * SR)
        L = int(0.03 * SR)
        gate[i : i + L] += np.hanning(L)[: len(gate[i : i + L])] * rng.uniform(0.4, 1)
    s = bp(noise(d), 1800, 6000) * gate + 0.3 * bp(noise(d), 600, 1600) * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * x))
    put(sfx, s * env(d, 0.4, 0.6), t0, gain, 0.1)


def metal(t0, gain=0.3):
    """gold bar landing: heavy thud + inharmonic metallic ring"""
    d = 2.2
    x = tt(d)
    ring = sum(np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, k in ((523, 3.2), (1371, 4.5), (2093, 6), (2950, 8)))
    thud = lp(noise(0.25), 220) * env(0.25, 0.002, 0.2)
    put(sfx, ring / 4, t0, gain * 0.5, 0.05)
    put(sfx, thud, t0, gain * 1.4)
    boom(t0, gain * 0.5, d=1.6)


def rumble(t0, d, gain=0.2):
    put(amb, lp(noise(d), 140) * env(d, 0.6, 1.4), t0, gain)


# --- 0-1: water only; then gentle studio water all the way to the sinking
water(0, sink + 0.5, 0.06)
# --- the gold: warm premium tone
pad(C_ + [67], first("g02") - 0.3, hole - first("g02") + 0.8, 0.04, a=1.4, r=1.2, bright=1500)
bell(76, first("g02") + 0.2, 0.025, d=4)
# --- the hole: leak + slight tension
whoosh(hole + 0.25, d=0.9, gain=0.06)
trickle(hole + 0.9, drop - hole - 0.6, 0.06)
pad(Am, hole + 0.3, drop - hole - 0.35, 0.035, a=1.0, r=0.4, bright=900)
sub(33, slowly, drop - slowly - 0.1, 0.06)
# --- the extra bar: impact, then a short silence
metal(drop, 0.32)
put(sfx, bp(noise(1.2), 300, 2500) * env(1.2, 0.01, 1.0), drop + 0.05, 0.05)  # splash
# --- business: soft pulse under the numbers
pad(Am, biz + 0.6, short - biz - 0.6, 0.028, a=1.4, r=0.8, bright=1000)
for k in range(int((short - nums) / (60 / 72))):
    tk = nums + k * 60 / 72
    put(music, lp(noise(0.12), 120) * env(0.12, 0.004, 0.1), tk, 0.12)
# --- the shortfall: instability, creaks, water rising
for k, tc in enumerate((short + 0.2, short + 1.6, liq - 0.6, liq + 1.2)):
    creak(tc, d=1.1, gain=0.07, pan=(-0.3 if k % 2 else 0.3))
put(amb, bp(noise(sink - short), 200, 1200) * np.linspace(0.2, 1, int((sink - short) * SR)), short, 0.05)
pad([40, 47, 52, 55], short, sink - short + 0.3, 0.035, a=0.8, r=0.3, bright=800)
riser(sink, d=1.6, gain=0.06)
# --- WOW: the sinking. deep underwater boom, then near silence
boom(sink, 0.5, d=3.5)
rumble(sink, 3.2, 0.22)
put(sfx, bp(noise(1.5), 500, 3000) * env(1.5, 0.05, 1.3), sink, 0.06)  # bubbles burst
# --- underwater calm, the message
put(amb, lp(noise(brand - remember + 1), 300) * env(brand - remember + 1, 1.5, 1.0), remember - 0.6, 0.05)
pad(F, remember, 2.6, 0.03, a=1.2, r=1.0, bright=1000)
pad(C_ + [67], remember + 2.4, brand - remember - 2.1, 0.035, a=1.0, r=1.0, bright=1200)
# --- brand signature: the Growth Grantha motif on bells, soft pad under the logo + end card
shimmer(brand - 0.1, 0.06)
motif(brand + 0.15, 0.07, bells=True)
pad(D + [69, 74], brand, END - brand, 0.04, a=0.5, r=2.5, bright=1600)

music = reverb(music, wet=0.34)
sfx = reverb(sfx, dur=1.8, wet=0.18)
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
exec(MIX.replace("target = v_rms * db(-17)", "target = v_rms * db(-16)"), globals())
