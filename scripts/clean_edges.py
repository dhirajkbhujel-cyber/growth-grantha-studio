#!/usr/bin/env python3
"""Remove neighbour slivers that a sheet crop picked up along its edges: dark components that touch an edge and lie
entirely inside a thin band along it (default 8% of the side) are painted white. Real content that merely touches an
edge but extends further in is kept.  Usage: python3 scripts/clean_edges.py <png>... [--band 0.08]"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

args = [a for a in sys.argv[1:] if not a.startswith('--')]
band = float(sys.argv[sys.argv.index('--band') + 1]) if '--band' in sys.argv else 0.08
args = [a for a in args if a != str(band)]
for p in args:
    a = np.asarray(Image.open(p).convert('RGB')).copy()
    h, w, _ = a.shape
    mask = a.min(2) < 235
    lab, n = ndimage.label(mask)
    k = 0
    for i, sl in enumerate(ndimage.find_objects(lab)):
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        top = y0 <= 2 and y1 < band * h
        bot = y1 >= h - 2 and y0 > (1 - band) * h
        lef = x0 <= 2 and x1 < band * w
        rig = x1 >= w - 2 and x0 > (1 - band) * w
        if top or bot or lef or rig:
            a[lab == i + 1] = 255
            k += 1
    Image.fromarray(a).save(p)
    print(p.split('/')[-1], 'removed', k)
