#!/usr/bin/env python3
"""Generate original texture assets (commercial-safe): film grain tile.
  python3 scripts/make_textures.py -> public/brand/grain.png
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
rng = np.random.default_rng(11)
n = rng.normal(128, 38, (512, 512)).clip(0, 255).astype(np.uint8)
alpha = np.full((512, 512), 255, np.uint8)
out = ROOT / "public" / "brand"
out.mkdir(parents=True, exist_ok=True)
Image.fromarray(np.dstack([n, n, n, alpha]), "RGBA").save(out / "grain.png", optimize=True)
print("grain ->", out / "grain.png")
