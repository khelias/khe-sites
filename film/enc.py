"""Frames with transparency (film/out/SHAPE/) to the page's films and first pictures, on its dark and light ground."""

import glob
import os
import sys
from pathlib import Path

import numpy as np
from encode import on_ground
from PIL import Image

HERE = Path(__file__).resolve().parent
os.chdir(HERE / "out")


def load(n):
    q = sorted(glob.glob(f"{shape}/{n}*.png"))
    a = np.stack([np.asarray(Image.open(p).convert("RGBA"), np.float32) for p in q])
    if len(q) == 1:
        return Image.fromarray(a[0].astype(np.uint8), "RGBA")
    al = a[..., 3:]
    m = al.mean(0)
    c = (a[..., :3] * al).mean(0) / np.maximum(m, 1e-3)
    return Image.fromarray(np.concatenate([c, m], -1).round().clip(0, 255).astype(np.uint8), "RGBA")


shape = sys.argv[1]
fs = sorted({p.split("/")[-1][:4] for p in glob.glob(f"{shape}/[0-9]*.png")})
out = str(HERE.parent / "src/landing/opening") + "/"
on_ground((load(n) for n in fs), out + shape)
