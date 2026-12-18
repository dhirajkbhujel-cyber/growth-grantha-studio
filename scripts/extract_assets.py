#!/usr/bin/env python3
"""Cut individual objects out of an asset sheet (characters / icons / scenes on a white background)
and save each as a transparent PNG.

  python3 scripts/extract_assets.py <sheet.png> <out_dir> [--prefix p] [--merge 14] [--min 2500] [--scale 2]

Only the white background connected to the object's outside is removed (whites inside the object,
such as shirts or paper, are kept). Writes <out_dir>/<prefix>NN.png and <out_dir>/<prefix>contact.png
(numbered preview) so the pieces can then be renamed.
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi


def bg_mask(a: np.ndarray, thr: int = 236) -> np.ndarray:
    """near-white, low-saturation pixels"""
    mx = a.max(axis=2).astype(int)
    mn = a.min(axis=2).astype(int)
    return (mn >= thr) & (mx - mn <= 18)


def bg_checker(a: np.ndarray) -> np.ndarray:
    """fake-transparency checkerboard (light grey + white squares baked into the image)"""
    mx = a.max(axis=2).astype(int)
    mn = a.min(axis=2).astype(int)
    return (mn >= 224) & (mx - mn <= 10)


def bg_near(a: np.ndarray, tol: int = 26) -> np.ndarray:
    """pixels close to the crop's own border colour (for cream / off-white sheets)"""
    edge = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]).astype(int)
    ref = np.median(edge, axis=0)
    return np.abs(a.astype(int) - ref).max(axis=2) <= tol


def cutout(rgb: Image.Image, scale: int, mode: str = 'white') -> Image.Image:
    a = np.asarray(rgb)
    if mode == 'rect':  # keep the whole panel, just round its corners
        im = rgb.convert('RGBA')
        m = Image.new('L', im.size, 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), radius=14, fill=255)
        im.putalpha(m)
        return im.resize((im.width * scale, im.height * scale), Image.LANCZOS) if scale > 1 else im
    if mode in ('ai', 'ai-u2'):  # rembg for busy/dark/gradient backgrounds (isnet; 'ai-u2' = u2net, keeps pale objects better)
        from rembg import remove, new_session
        global _RB
        if '_RB' not in globals():
            _RB = {}
        name = 'u2net' if mode == 'ai-u2' else 'isnet-general-use'
        if name not in _RB:
            _RB[name] = new_session(name)
        im = remove(rgb.resize((rgb.width * scale, rgb.height * scale), Image.LANCZOS), session=_RB[name])
        bb = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
        return im.crop(bb) if bb else im
    bg = bg_near(a) if mode == 'near' else bg_checker(a) if mode == 'checker' else bg_mask(a)
    lab, _ = ndi.label(bg)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    outside = np.isin(lab, list(border))
    alpha = (~outside).astype(np.uint8) * 255
    im = rgb.convert('RGBA')
    al = Image.fromarray(alpha).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    im.putalpha(al)
    if scale > 1:
        im = im.resize((im.width * scale, im.height * scale), Image.LANCZOS)
    return im


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('sheet')
    ap.add_argument('out')
    ap.add_argument('--prefix', default='')
    ap.add_argument('--merge', type=int, default=14, help='px gap that still joins parts of one object')
    ap.add_argument('--min', type=int, default=2500, help='min object area (px) to keep')
    ap.add_argument('--scale', type=int, default=2)
    ap.add_argument('--mode', default='white', help='white | near | checker (fake-transparency grid)')
    a = ap.parse_args()
    rgb = Image.open(a.sheet).convert('RGB')
    arr = np.asarray(rgb)
    fg = ~(bg_checker(arr) if a.mode == 'checker' else bg_mask(arr))
    fg = ndi.binary_opening(fg, iterations=1)
    joined = ndi.binary_dilation(fg, iterations=a.merge)
    lab, n = ndi.label(joined)
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    boxes = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        area = int((fg[sl] & (lab[sl] == i)).sum())
        if area < a.min:
            continue
        y0, y1 = max(0, sl[0].start - 4), min(arr.shape[0], sl[0].stop + 4)
        x0, x1 = max(0, sl[1].start - 4), min(arr.shape[1], sl[1].stop + 4)
        boxes.append((y0 // 40, x0, y0, y1, x1))
    boxes.sort()
    prev = rgb.copy()
    d = ImageDraw.Draw(prev)
    for k, (_, x0, y0, y1, x1) in enumerate(boxes, 1):
        crop = rgb.crop((x0, y0, x1, y1))
        cutout(crop, a.scale).save(out / f'{a.prefix}{k:02d}.png', optimize=True)
        d.rectangle((x0, y0, x1, y1), outline=(255, 0, 0), width=2)
        d.text((x0 + 4, y0 + 2), str(k), fill=(255, 0, 0))
    prev.save(out / f'{a.prefix}contact.png')
    print(f'{len(boxes)} objects -> {out}')


if __name__ == '__main__':
    main()
