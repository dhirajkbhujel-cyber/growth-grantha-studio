#!/usr/bin/env python3
"""Prepare the Growth Grantha cinematic brand-film bundle for Remotion.

  python3 scripts/prep_brandfilm_assets.py [bundle_dir]

bundle_dir defaults to public/art/brandfilm/_bundle (the user's original files, kept in the repo).
- cinematic_keyframes -> public/art/brandfilm/kf/*.jpg  (Lanczos 3x + light unsharp: the stills are ~510 px)
- 3d_clipart, character_poses -> public/art/brandfilm/{ca,cp}/*.png  (white background cut out to alpha)
"""
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
from extract_assets import cutout  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/art/brandfilm'
src = Path(sys.argv[1]) if len(sys.argv) > 1 else OUT / '_bundle'
if src != OUT / '_bundle':
    shutil.copytree(src, OUT / '_bundle', dirs_exist_ok=True)
    src = OUT / '_bundle'
(OUT / 'kf').mkdir(parents=True, exist_ok=True)
for f in sorted((src / 'cinematic_keyframes').glob('*.png')):
    im = Image.open(f).convert('RGB')
    im = im.resize((im.width * 3, im.height * 3), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))
    im.save(OUT / 'kf' / (f.stem + '.jpg'), quality=92)
for d, k in (('3d_clipart', 'ca'), ('character_poses', 'cp')):
    (OUT / k).mkdir(parents=True, exist_ok=True)
    for f in sorted((src / d).glob('*.png')):
        cutout(Image.open(f).convert('RGB'), 2).save(OUT / k / f.name, optimize=True)
print('brand-film assets ->', OUT)
