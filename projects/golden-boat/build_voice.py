"""Pace the user's recording for the 60 s film: keep speed 1.0x, cut it at the sentence pauses and add silence
where the picture needs time (gold bar drop, the sinking). Writes voiceover.mp3 + anchors.json (scene -> [start, end] s)."""
import json
import subprocess

SRC = '/root/.claude/uploads/6a253f40-e434-56e4-8a12-ff383eb6739d/d51deba3-growth_grantha_cashflow_shocking_male_1.wav'
INTRO = 1.0  # water only, no voice
# (scene id, start, end in the original recording, pause after)
SEG = [
    ('g01', 0.00, 2.70, 0.3), ('g02', 2.70, 5.60, 0.4), ('g03', 5.60, 8.65, 0.2), ('g04', 8.65, 10.65, 0.3),
    ('g05', 10.65, 15.45, 1.8), ('g06', 15.45, 17.30, 0.4), ('g07', 17.30, 23.60, 0.3), ('g08', 23.60, 29.25, 0.4),
    ('g09', 29.25, 31.50, 0.2), ('g10', 31.50, 34.00, 0.5), ('g11', 34.00, 36.40, 0.2), ('g12', 36.40, 39.90, 2.6),
    ('g13', 39.90, 41.18, 0.4), ('g14', 41.18, 43.49, 0.3), ('g15', 43.49, 45.63, 1.2), ('g16', 45.63, 48.47, 0.0),
]
parts, filt, t, anch = [], [], INTRO, {}
filt.append(f'anullsrc=r=48000:cl=mono,atrim=0:{INTRO}[s0]')
labels = ['[s0]']
for i, (sid, a, b, p) in enumerate(SEG):
    filt.append(f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono[v{i}]')
    labels.append(f'[v{i}]')
    anch[sid] = [round(t, 3), round(t + (b - a) - 0.05, 3)]
    t += b - a
    if p:
        filt.append(f'anullsrc=r=48000:cl=mono,atrim=0:{p}[p{i}]')
        labels.append(f'[p{i}]')
        t += p
filt.append(''.join(labels) + f'concat=n={len(labels)}:v=0:a=1[out]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', ';'.join(filt), '-map', '[out]', '-b:a', '192k',
                'projects/golden-boat/voiceover.mp3'], check=True)
json.dump(anch, open('projects/golden-boat/anchors.json', 'w'))
print(f'voice {t:.2f}s', anch['g12'], anch['g16'])
