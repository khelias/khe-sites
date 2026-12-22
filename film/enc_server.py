"""The home server's pictures and films (film/out/server/) to the page's own: python film/enc_server.py NAME...
NAME alone makes the picture, from its large frame; film:NAME the film too, from its folder of frames. rest is the
room's resting picture. The room is opaque, so one film serves both themes; the house is transparent, so its picture
does too, but its film and first picture are made on each theme's ground."""

import glob
import subprocess
import sys
from pathlib import Path

from encode import command, on_ground
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "src/landing/architecture/server"
OUT.mkdir(parents=True, exist_ok=True)

for arg in sys.argv[1:]:
    name = arg.removeprefix("film:")
    for shape in ("wide", "tall"):
        to, frames = f"{OUT}/{name}-{shape}", HERE / f"out/server/{name}-{shape}"
        still = Image.open(sorted(glob.glob(f"{HERE}/out/server/big/{name}-{shape}-*.png"))[-1])
        still.convert("RGBA" if name == "house" else "RGB").save(f"{to}.webp", quality=84, method=6)
        if arg == "film:house":
            on_ground((Image.open(p).convert("RGBA") for p in sorted(glob.glob(f"{frames}/[0-9]*.png"))), to)
        elif arg != name:
            subprocess.run(command(["-framerate", "30", "-i", f"{frames}/%04d.png"], f"{to}.mp4", 24), check=True)
        print(name, shape, *(f"{p.name} {p.stat().st_size // 1000} kB" for p in sorted(OUT.glob(f"{name}-{shape}*"))))
