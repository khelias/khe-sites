"""The two sharp renders of the last frame to the page's resting pictures: stills.py WIDE.png TALL.png"""

import sys
from pathlib import Path

from PIL import Image

OPENING = Path(__file__).resolve().parent.parent / "src/landing/opening"
for name, path in zip(("wide", "tall"), sys.argv[1:], strict=True):
    Image.open(path).convert("RGBA").save(OPENING / f"end-{name}.webp", quality=84, method=6)
