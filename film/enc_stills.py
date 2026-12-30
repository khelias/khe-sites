"""The renders of the decisions' stages (film/out/pair/), of the shelf (film/out/shelf/) and of the landing's boxes past the
eighth (film/out/more/) and the games hub's (film/out/games/) to their pages' pictures:
python film/enc_stills.py"""

from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
PAGES = HERE.parent / "src/landing"
for renders, to, mode in (
    ("pair/*-[ab].png", "architecture/decisions/pairs/", "RGBA"),
    ("shelf/*.png", "architecture/services/", "RGB"),
    ("more/*.png", "opening/box-", "RGBA"),
    ("games/*.png", "../games/box-", "RGBA"),
):
    for path in sorted((HERE / "out").glob(renders)):
        picture = PAGES / f"{to}{path.stem}.webp"
        Image.open(path).convert(mode).save(picture, quality=84, method=6)
        print(picture.name, picture.stat().st_size // 1000, "kB")
