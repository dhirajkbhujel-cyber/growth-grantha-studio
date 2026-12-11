#!/usr/bin/env python3
"""Original cinematic score + sound design for "AI ले संसार चलाउँदा मानिसले पैसा कसरी कमाउँछ?" (projects/ai-economy).

Reuses the synth instruments, buses and the voice-ducked mix of scripts/make_film_audio.py (everything is
synthesised: no samples, no third-party audio). Cues sit on the real spoken words from the built timeline.

  python3 scripts/make_ai_audio.py ai-economy

Writes public/projects/<slug>/score.mp3 (Remotion plays it at volume 1 under the voice).
"""
import sys
from pathlib import Path

SRC = (Path(__file__).resolve().parent / "make_film_audio.py").read_text()
LIB = SRC.split("# --- S01 hook")[0]  # helpers, instruments, buses, chord helpers
MIX = SRC[SRC.index("# ------------------------------------------------------------------------------------ MIX") :]
if len(sys.argv) < 2:
    sys.argv.append("ai-economy")
exec(compile(LIB, "make_film_audio.py:lib", "exec"))

# ------------------------------------------------------------------------------------ cues
Fm = [41, 48, 53, 56]
Db = [37, 49, 53, 56]
Eb = [39, 46, 51, 55]
Cm = [36, 48, 51, 55]
Ab = [44, 51, 56, 60]
Dmaj = [50, 57, 62, 66]


def pad(notes, t0, t1, gain=0.06, bright=1200, trem=0.0):
    strings(notes, t0, max(0.5, t1 - t0) + 1.5, gain, a=1.8, r=1.8, bright=bright, trem=trem)


def W(sid, prefix, n=1):
    return T(sid, prefix, n)


# 1. opening: futuristic ambience (F minor, airy), shimmer on "Imagine", swell into the question
pad([41, 48], S("s01"), S("s04"), 0.07, 700)
pad([60, 67, 72], S("s01") + 0.5, S("s03"), 0.03, 2600)
shimmer(S("s01") + 0.2, 0.07)
for i, (sid, w) in enumerate([("s02", "औषधि"), ("s02", "मेसिनले"), ("s02", "Robot"), ("s02", "न्यून")]):
    bell([72, 75, 79, 77][i], W(sid, w), 0.035, d=3, pan=-0.4 + i * 0.25)
riser(W("s03", "यदि"), 1.4, 0.06)
boom(W("s03", "यदि"), 0.16)
piano(65, W("s03", "पैसा"), 0.08, d=5)
piano(68, W("s03", "पैसा") + 0.4, 0.06, d=5)

# 2. intelligence revolution: slow strings, low pulse, hit on "Wealth"
chords([Fm, Db, Eb, Cm], S("s04"), (S("s08") - S("s04")) / 4, 0.06, bright=1400)
drum(W("s05", "औद्योगिक"), 0.18, 70)
drum(W("s06", "AI"), 0.2, 80)
whoosh(S("s05") - 0.3, 0.8, 0.05)
whoosh(S("s06") - 0.3, 0.8, 0.05)
bell(77, W("s07", "Wealth"), 0.05, d=4)
boom(W("s07", "Wealth"), 0.12)

# 3. financial example: soft digital counting under each spoken figure
pad([41, 53, 60], S("s08"), S("s12"), 0.04, 1000)
for sid, w in [("s08", "एक"), ("s08", "पचास"), ("s09", "तीस"), ("s09", "दस"), ("s10", "पच्चीस"), ("s11", "पैंतीस")]:
    t0 = W(sid, w)
    tick(t0, t0 + 0.75, 0.06, 0.035)
    bell(84, t0 + 0.8, 0.03, d=1.5, pan=0.3)
piano(72, W("s10", "पच्चीस") + 0.9, 0.06, d=4)  # saving: bright
piano(53, W("s11", "पैंतीस") + 0.9, 0.08, d=5)  # displaced: low

# 4. three perspectives
for i, w in enumerate(["Efficiency", "Displacement", "Distribution"]):
    bell([77, 68, 72][i], W("s12", w), 0.045, d=3)
pad(Ab, S("s12"), S("s13"), 0.04, 1200)

# 5. paradox: low thoughtful tension
pad([36, 43], S("s13"), S("s16"), 0.07, 600)
strings([60, 61], S("s14"), S("s16") - S("s14") + 0.5, 0.025, a=2.0, r=2.0, bright=1500, trem=0.4)
for sid, w in [("s13", "उत्पादन"), ("s13", "रोजगारीले"), ("s13", "आम्दानी"), ("s13", "Consumption"), ("s13", "बढाउँछ")]:
    piano(60 + [0, 3, 7, 10, 12][[ "उत्पादन", "रोजगारीले", "आम्दानी", "Consumption", "बढाउँछ"].index(w)], W(sid, w), 0.05, d=3)
heartbeat(W("s14", "Purchasing"), W("s14", "किन्छ") + 1.0, 62, 70, 0.18)
boom(W("s15", "गर्दैन"), 0.12)

# 6. future of wealth: warmer, rising
chords([Db, Ab, Eb, Fm], S("s16"), (S("s20") - S("s16")) / 4, 0.055, bright=1700)
arp([Db, Ab, Eb, Fm], S("s16"), (S("s20") - S("s16")) / 4, 0.035, per=4)
bell(80, W("s19", "Capital"), 0.04, d=3)

# 7. policy cards
pad(Ab, S("s20"), S("s21"), 0.05, 1500)
for w in ["Universal", "Profit", "Capital"]:
    bell(79, W("s20", w), 0.035, d=2.5)

# 8. Nepal: subtle optimistic (D major)
D_, G_, Bm_, A_ = [50, 57, 62, 66], [43, 55, 59, 62], [47, 54, 59, 62], [45, 52, 57, 61]
nb = (S("s24") - S("s21")) / 6
chords([D_, G_, Bm_, A_, G_, D_], S("s21"), nb, 0.055, bright=1900)
arp([D_, G_, Bm_, A_, G_, D_], S("s21") + nb, nb, 0.03, per=4)
shimmer(W("s23", "अघि"), 0.05)

# 9. philosophy: music drops to minimal piano + air
pad([45, 52], S("s24"), S("s28"), 0.035, 800)
for i, n in enumerate([69, 64, 67, 62, 64, 60, 62, 57]):
    piano(n, S("s24") + 0.6 + i * (S("s28") - S("s24") - 1.5) / 8, 0.05, d=5, pan=-0.2 + 0.05 * i)
bell(81, W("s27", "Wisdom"), 0.03, d=4)

# 10. defining question: building strings, three hits on the three words
chords([Dmaj, [47, 54, 59, 62], [43, 55, 59, 62], [45, 52, 57, 61]], S("s28"), (S("s31") - S("s28")) / 4, 0.05, bright=1600)
pad([38, 45, 50], S("s31"), S("s32"), 0.07, 1400)
for w in ["स्वामित्व", "सम्पत्ति", "वितरण"]:
    drum(W("s31", w), 0.22, 70)
    bell(74, W("s31", w), 0.03, d=2)

# 11. conclusion: rising cinematic strings, clean brand signature
pad([38, 45, 50, 57], S("s32"), S("s35"), 0.07, 1600)
strings([62, 66, 69, 74], S("s33"), S("s35") - S("s33") + 1, 0.04, a=3.0, r=2.0, bright=2400)
riser(S("s35"), 1.8, 0.07)
boom(S("s35"), 0.12)
shimmer(W("s35", "Growth"), 0.06)
for i, n in enumerate([62, 66, 69, 74]):
    piano(n, W("s35", "Beyond") + i * 0.18, 0.06, d=5)
bell(86, T("s35", "Numbers") + 1.0, 0.05, d=4)

exec(compile(MIX, "make_film_audio.py:mix", "exec"))
