"""A room's frames (film/out/rooms/NAME-SHAPE/) and its larger last frame to its film, first picture and still.
python film/enc_rooms.py NAME...; the rooms are opaque, so one film serves both themes."""

import glob
import subprocess
import sys
from pathlib import Path

from encode import command
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "src/landing/agents/rooms"
OUT.mkdir(parents=True, exist_ok=True)

for name in sys.argv[1:]:
    for shape in ("wide", "tall"):
        frames = HERE / f"out/rooms/{name}-{shape}"
        first, last = sorted(glob.glob(f"{frames}/[0-9]*.png"))[0], sorted(glob.glob(f"{HERE}/out/rooms/big/{name}-{shape}-*.png"))[-1]
        to = f"{OUT}/{name}-{shape}"
        Image.open(first).convert("RGB").save(f"{to}-start.webp", quality=72, method=6)
        Image.open(last).convert("RGB").save(f"{to}.webp", quality=84, method=6)
        subprocess.run(command(["-framerate", "30", "-i", f"{frames}/%04d.png"], f"{to}.mp4", 24), check=True)
        print(name, shape, *(f"{p.name} {p.stat().st_size // 1000} kB" for p in sorted(OUT.glob(f"{name}-{shape}*"))))
