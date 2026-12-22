"""Frames with transparency (film/out/SHAPE/) to the page's films and first pictures, on its dark and light ground."""

import glob
import os
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg as f
import numpy as np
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
W, H = load(fs[0]).size
# the encoder lands two or three steps under these in Chrome, on the page's own ground
B = {"dark": (15, 15, 16), "light": (245, 245, 241)}
P = {}
for n in B:
    P[n] = subprocess.Popen(
        [
            f.get_ffmpeg_exe(),
            "-y",
            "-loglevel",
            "error",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{W}x{H}",
            "-r",
            "30",
            "-i",
            "-",
            "-vf",
            "scale=in_range=pc:out_range=tv:out_color_matrix=bt709",
            "-pix_fmt",
            "yuv420p",
            "-colorspace",
            "bt709",
            "-color_primaries",
            "bt709",
            "-color_trc",
            "iec61966-2-1",
            "-color_range",
            "tv",
            "-movflags",
            "+faststart",
            "-preset",
            "slow",
            "-crf",
            "23",
            "-g",
            "250",
            f"{out}{shape}-{n}.mp4",
        ],
        stdin=subprocess.PIPE,
    )
for i, p in enumerate(fs):
    x = load(p)
    for n, c in B.items():
        b = Image.new("RGBA", x.size, (*c, 255))
        b.alpha_composite(x)
        r = b.convert("RGB")
        d = r.tobytes()
        P[n].stdin.write(d)
        if i == 0:
            r.save(f"{out}{shape}-{n}-start.webp", quality=82, method=6)
for q in P.values():
    q.stdin.close()
    q.wait()
