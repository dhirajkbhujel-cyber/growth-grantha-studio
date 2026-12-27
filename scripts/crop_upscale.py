#!/usr/bin/env python3
"""Cut named boxes out of a sheet and upscale them x2 with EDSR (opencv-contrib<5 dnn_superres) for sharper media cards.
Usage: python3 scripts/crop_upscale.py <sheet.png> <boxes.json {name: [x0,y0,x1,y1]}> <EDSR_x2.pb> [outdir=public/art/lib/scenes]"""
import json
import sys
import cv2

sheet = cv2.imread(sys.argv[1])
boxes = json.load(open(sys.argv[2]))
sr = cv2.dnn_superres.DnnSuperResImpl_create()
sr.readModel(sys.argv[3])
sr.setModel('edsr', 2)
out = sys.argv[4] if len(sys.argv) > 4 else 'public/art/lib/scenes'
for name, (x0, y0, x1, y1) in boxes.items():
    up = sr.upsample(sheet[y0:y1, x0:x1])
    cv2.imwrite(f'{out}/{name}.png', up)
    print(name, up.shape[1], up.shape[0])
