"""The renders of the insides of the boxes to the pictures of shared links: share.py NAME.png ..."""

import sys
from pathlib import Path

from PIL import Image

SHARE = Path(__file__).resolve().parent.parent / "src/landing/share"
for path in map(Path, sys.argv[1:]):
    name = path.stem.removesuffix("-0190")
    Image.open(path).convert("RGB").save(SHARE / f"{name}.jpg", quality=88, optimize=True, progressive=True)
