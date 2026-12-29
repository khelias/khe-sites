"""The renders of the decisions' stages (film/out/pair/) and of the shelf (film/out/shelf/) to their pages' pictures:
python film/enc_stills.py"""

from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
PAGES = HERE.parent / "src/landing/architecture"
for renders, to, mode in (("pair/*-[ab].png", "decisions/pairs", "RGBA"), ("shelf/*.png", "services", "RGB")):
    for path in sorted((HERE / "out").glob(renders)):
        picture = PAGES / to / f"{path.stem}.webp"
        Image.open(path).convert(mode).save(picture, quality=84, method=6)
        print(picture.name, picture.stat().st_size // 1000, "kB")
