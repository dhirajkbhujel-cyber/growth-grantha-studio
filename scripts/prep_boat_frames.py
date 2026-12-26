#!/usr/bin/env python3
"""Cut the 6 keyframes out of the Golden Boat sheet, paint out the burned-in badges/captions (cv2 inpaint)
and upscale x2 with EDSR (opencv dnn_superres). Usage: python3 scripts/prep_boat_frames.py <sheet.png> <EDSR_x2.pb>
-> public/art/boat/kf1..kf6.jpg"""
import sys
import cv2
import numpy as np

sheet = cv2.imread(sys.argv[1])
sr = cv2.dnn_superres.DnnSuperResImpl_create()
sr.readModel(sys.argv[2])
sr.setModel('edsr', 2)
# panel boxes (x0, y0, x1, y1) on the 1536x1024 sheet
P = [(2, 2, 507, 352), (516, 2, 1016, 352), (1025, 2, 1534, 352), (2, 366, 507, 723), (516, 366, 1016, 723), (1025, 366, 1534, 723)]
# areas to paint out, relative to each panel: badge (top-left) + caption (bottom); panel 6 also its headline
MASKS = {
    0: [(0, 0, 215, 64), (100, 288, 420, 342)],
    1: [(0, 0, 215, 64), (115, 288, 395, 342)],
    2: [(0, 0, 215, 64), (85, 288, 440, 342)],
    3: [(0, 0, 215, 64), (105, 290, 415, 345)],
    4: [(0, 0, 215, 64), (82, 292, 430, 345)],
    5: [(0, 0, 215, 64), (55, 70, 470, 200)],
}
for i, (x0, y0, x1, y1) in enumerate(P):
    im = sheet[y0:y1, x0:x1].copy()
    m = np.zeros(im.shape[:2], np.uint8)
    for (a, b, c, d) in MASKS[i]:
        m[b:d, a:c] = 255
    im = cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)
    # soften the painted area so it does not read as a smear
    blur = cv2.GaussianBlur(im, (0, 0), 6)
    mm = cv2.GaussianBlur(m, (0, 0), 6).astype(np.float32)[..., None] / 255
    im = (im * (1 - mm) + blur * mm).astype(np.uint8)
    up = sr.upsample(im)
    cv2.imwrite(f'public/art/boat/kf{i + 1}.jpg', up, [cv2.IMWRITE_JPEG_QUALITY, 94])
    print(i + 1, up.shape)
